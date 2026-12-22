#import "NPContent.h"
#import <CommonCrypto/CommonDigest.h>

NSString * const NPOrigin = @"nightpass://localhost";
static NSString * const NPGateway = @"https://ioorldngfyihbylocaok.supabase.co/functions/v1/";

static BOOL Local(NSURL *url) {
    return [url.scheme isEqual:@"nightpass"] && [url.host isEqual:@"localhost"] &&
        !url.port && !url.user && !url.password;
}

BOOL NPPage(NSURL *url) {
    return Local(url) && [@[@"/index.html", @"/world.html", @"/race.html", @"/privacy.html",
                            @"/support.html", @"/delete.html", @"/rights.html"] containsObject:url.path];
}

static NSString *Type(NSString *ext) {
    return @{@"html":@"text/html; charset=utf-8", @"js":@"text/javascript; charset=utf-8",
             @"css":@"text/css; charset=utf-8", @"json":@"application/json", @"png":@"image/png",
             @"webmanifest":@"application/manifest+json", @"webp":@"image/webp", @"jpg":@"image/jpeg",
             @"jpeg":@"image/jpeg", @"svg":@"image/svg+xml", @"mp3":@"audio/mpeg", @"ttf":@"font/ttf",
             @"woff2":@"font/woff2", @"mp4":@"video/mp4", @"txt":@"text/plain; charset=utf-8"}[ext];
}

// Resolve only packaged files. Neither user data nor arbitrary bundle resources are reachable.
static NSURL *Resource(NSURL *url) {
    if (!Local(url) || !Type(url.pathExtension.lowercaseString)) return nil;
    NSString *path = [NSURLComponents componentsWithURL:url resolvingAgainstBaseURL:NO].percentEncodedPath;
    NSCharacterSet *bad = [NSCharacterSet characterSetWithCharactersInString:
        @"0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz_./+-"].invertedSet;
    if (![path hasPrefix:@"/"] || [path rangeOfCharacterFromSet:bad].location != NSNotFound ||
        [path containsString:@"//"] || [path containsString:@"/."]) return nil;
    if ([url.pathExtension.lowercaseString isEqual:@"html"] && !NPPage(url)) return nil;
    NSURL *root = [NSBundle.mainBundle.resourceURL URLByAppendingPathComponent:@"web" isDirectory:YES];
    return [root URLByAppendingPathComponent:[path substringFromIndex:1] isDirectory:NO];
}

// A media element probes byte ranges before seeking. Reject multipart/invalid requests.
static NSRange ByteRange(NSString *range, NSUInteger size) {
    if (!range.length) return NSMakeRange(0, size);
    NSRange invalid = NSMakeRange(NSNotFound, 0);
    if (![range hasPrefix:@"bytes="] || size == 0 || range.length > 50) return invalid;
    NSArray<NSString *> *parts = [[range substringFromIndex:6] componentsSeparatedByString:@"-"];
    NSCharacterSet *bad = [NSCharacterSet characterSetWithCharactersInString:@"0123456789"].invertedSet;
    if (parts.count != 2 || [parts[0] rangeOfCharacterFromSet:bad].location != NSNotFound ||
        [parts[1] rangeOfCharacterFromSet:bad].location != NSNotFound) return invalid;
    if (!parts[0].length) {
        NSUInteger amount = MIN(size, (NSUInteger)parts[1].longLongValue);
        return amount ? NSMakeRange(size-amount, amount) : invalid;
    }
    NSUInteger a = (NSUInteger)parts[0].longLongValue;
    NSUInteger b = parts[1].length ? MIN(size-1, (NSUInteger)parts[1].longLongValue) : size-1;
    return a <= b ? NSMakeRange(a, b-a+1) : invalid;
}

// Prevent forwarding request headers or payloads across redirects.
@interface NPNoRedirect : NSObject <NSURLSessionTaskDelegate>
@end
@implementation NPNoRedirect
- (void)URLSession:(NSURLSession *)session task:(NSURLSessionTask *)task
 willPerformHTTPRedirection:(NSHTTPURLResponse *)r newRequest:(NSURLRequest *)req
 completionHandler:(void (^)(NSURLRequest *))completion {
    completion(nil);
}
@end

typedef void (^Reply)(id, NSString *);
@interface NPContent ()
@property (nonatomic, strong) NSHashTable *pending;
@property (nonatomic, strong) NSURLSession *session;
@property (nonatomic, strong) NSMutableDictionary<NSString *,NSURLSessionTask *> *requests;
@property (nonatomic, assign) BOOL sharing;
@end

@implementation NPContent
- (instancetype)init {
    self = [super init];
    if (self) {
        _pending = [NSHashTable hashTableWithOptions:NSHashTableStrongMemory | NSHashTableObjectPointerPersonality];
        _requests = [NSMutableDictionary dictionary];
        NSURLSessionConfiguration *config = NSURLSessionConfiguration.ephemeralSessionConfiguration;
        config.URLCache = nil;
        config.HTTPCookieStorage = nil;
        config.URLCredentialStorage = nil;
        config.HTTPShouldSetCookies = NO;
        config.timeoutIntervalForResource = 45;
        _session = [NSURLSession sessionWithConfiguration:config delegate:[NPNoRedirect new] delegateQueue:NSOperationQueue.mainQueue];
    }
    return self;
}
- (void)dealloc { [_session invalidateAndCancel]; }

- (void)webView:(WKWebView *)view startURLSchemeTask:(id<WKURLSchemeTask>)task {
    NSURL *url = task.request.URL;
    NSURL *file = Resource(url);
    NSString *method = task.request.HTTPMethod;
    BOOL head = [method isEqual:@"HEAD"];
    if (!file || (!head && ![method isEqual:@"GET"])) {
        [task didFailWithError:[NSError errorWithDomain:NSURLErrorDomain code:NSURLErrorUnsupportedURL userInfo:nil]];
        return;
    }
    NSString *range = [task.request valueForHTTPHeaderField:@"Range"];
    [self.pending addObject:task];
    dispatch_async(dispatch_get_global_queue(QOS_CLASS_USER_INITIATED, 0), ^{
        NSData *data = [NSData dataWithContentsOfURL:file options:NSDataReadingMappedIfSafe error:NULL];
        NSRange bytes = ByteRange(range, data.length);
        NSInteger status = !data ? 404 : bytes.location == NSNotFound ? 416 : range.length ? 206 : 200;
        NSMutableDictionary *headers = [@{@"Content-Type":Type(url.pathExtension.lowercaseString),
            @"X-Content-Type-Options":@"nosniff", @"Accept-Ranges":@"bytes",
            @"Cache-Control":@"no-store", @"Access-Control-Allow-Origin":NPOrigin,
            @"Content-Length":@(bytes.length).stringValue} mutableCopy];
        if (status == 206) headers[@"Content-Range"] = [NSString stringWithFormat:@"bytes %lu-%lu/%lu",
            (unsigned long)bytes.location, (unsigned long)NSMaxRange(bytes)-1, (unsigned long)data.length];
        if (status == 416) headers[@"Content-Range"] = [NSString stringWithFormat:@"bytes */%lu", (unsigned long)data.length];
        NSHTTPURLResponse *response = [[NSHTTPURLResponse alloc] initWithURL:url statusCode:status
            HTTPVersion:@"HTTP/1.1" headerFields:headers];
        NSData *body = head || status >= 400 ? nil : status == 206 ? [data subdataWithRange:bytes] : data;
        dispatch_async(dispatch_get_main_queue(), ^{
            if (![self.pending containsObject:task]) return;
            [task didReceiveResponse:response];
            if (body && [self.pending containsObject:task]) [task didReceiveData:body];
            if ([self.pending containsObject:task]) {
                [self.pending removeObject:task];
                [task didFinish];
            }
        });
    });
}
- (void)webView:(WKWebView *)view stopURLSchemeTask:(id<WKURLSchemeTask>)task {
    [self.pending removeObject:task];
}

static BOOL Allowed(NSString *path) {
    NSArray<NSString *> *parts = [path componentsSeparatedByString:@"/"];
    if (parts.count != 2) return NO;
    BOOL account = [parts[0] isEqual:@"np99-account"];
    if (!account && ![parts[0] isEqual:@"np99-guest"]) return NO;
    if ([@[@"profile", @"board", @"start", @"finish", @"ghost", @"erase", @"unshare"] containsObject:parts[1]]) return YES;
    return account && [@[@"login", @"register", @"logout", @"change", @"save", @"state", @"link",
                         @"recovery", @"reset", @"delete"] containsObject:parts[1]];
}

static NSString *StringField(NSDictionary *body, NSString *key) {
    id value = body[key];
    return [value isKindOfClass:NSString.class] ? value : nil;
}

- (void)post:(NSDictionary *)msg reply:(Reply)reply {
    NSString *path = StringField(msg, @"path");
    NSString *auth = StringField(msg, @"auth");
    NSString *ticket = StringField(msg, @"ticket");
    NSData *body = [StringField(msg, @"body") dataUsingEncoding:NSUTF8StringEncoding];
    if (!Allowed(path) || !ticket.length || ticket.length > 80 || self.requests[ticket] ||
        !body.length || body.length > 24500000 || self.requests.count >= 12 ||
        (auth.length && (auth.length != 71 || ![auth hasPrefix:@"Bearer "] ||
         [[auth substringFromIndex:7] rangeOfCharacterFromSet:
          [NSCharacterSet characterSetWithCharactersInString:@"abcdef0123456789"].invertedSet].location != NSNotFound))) {
        reply(nil, @"Invalid operation");
        return;
    }
    NSURL *url = [NSURL URLWithString:[NPGateway stringByAppendingString:path]];
    NSMutableURLRequest *req = [NSMutableURLRequest requestWithURL:url];
    req.HTTPMethod = @"POST";
    req.HTTPBody = body;
    req.cachePolicy = NSURLRequestReloadIgnoringLocalCacheData;
    [req setValue:@"application/json" forHTTPHeaderField:@"Content-Type"];
    [req setValue:NPOrigin forHTTPHeaderField:@"Origin"];
    if (auth.length) [req setValue:auth forHTTPHeaderField:@"Authorization"];
    __weak typeof(self) weakSelf = self;
    NSURLSessionDataTask *task = [self.session dataTaskWithRequest:req completionHandler:
       ^(NSData *data, NSURLResponse *res, NSError *error) {
        [weakSelf.requests removeObjectForKey:ticket];
        NSInteger status = [res isKindOfClass:NSHTTPURLResponse.class] ? ((NSHTTPURLResponse *)res).statusCode : 0;
        if (error || ![res.URL isEqual:url] || status < 200 || (status >= 300 && status < 400) ||
            data.length > 25000000) { reply(nil, @"Network unavailable"); return; }
        NSString *json = [[NSString alloc] initWithData:data encoding:NSUTF8StringEncoding];
        if (!json) { reply(nil, @"Invalid service response"); return; }
        reply(@{@"status":@(status), @"text":json}, nil);
    }];
    self.requests[ticket] = task;
    [task resume];
}

- (void)share:(NSDictionary *)msg reply:(Reply)reply {
    NSString *name = StringField(msg, @"name");
    NSString *encoded = StringField(msg, @"data");
    if (self.sharing || !self.presenter.view.window || self.presenter.presentedViewController ||
        !name.length || name.length > 110 || !encoded.length || encoded.length > 16000000 ||
        [name rangeOfString:@"^NightPass-[a-zA-Z0-9-]+\\.(json|jpg)$" options:NSRegularExpressionSearch].location == NSNotFound) {
        reply(nil, @"Export unavailable"); return;
    }
    NSData *data = [[NSData alloc] initWithBase64EncodedString:encoded options:0];
    BOOL save = [name.pathExtension isEqual:@"json"];
    const unsigned char *header = data.bytes;
    if (data.length < 3 || data.length > 12000000 ||
        (save ? header[0] != '{' : (header[0] != 0xff || header[1] != 0xd8))) {
        reply(nil, @"Invalid file"); return;
    }
    NSFileManager *files = NSFileManager.defaultManager;
    NSURL *root = [files.temporaryDirectory URLByAppendingPathComponent:@"NPShare" isDirectory:YES];
    NSURL *dir = [root URLByAppendingPathComponent:NSUUID.UUID.UUIDString isDirectory:YES];
    NSURL *file = [dir URLByAppendingPathComponent:name];
    if (![files createDirectoryAtURL:dir withIntermediateDirectories:NO attributes:nil error:NULL] ||
        ![data writeToURL:file options:NSDataWritingAtomic | NSDataWritingFileProtectionComplete error:NULL]) {
        [files removeItemAtURL:dir error:NULL]; reply(nil, @"Save failed"); return;
    }
    self.sharing = YES;
    UIActivityViewController *sheet = [[UIActivityViewController alloc] initWithActivityItems:@[file] applicationActivities:nil];
    UIView *v = self.presenter.view;
    sheet.popoverPresentationController.sourceView = v;
    sheet.popoverPresentationController.sourceRect = CGRectMake(CGRectGetMidX(v.bounds), CGRectGetMidY(v.bounds), 1, 1);
    __weak typeof(self) weakSelf = self;
    sheet.completionWithItemsHandler = ^(UIActivityType type, BOOL completed, NSArray *items, NSError *error) {
        [files removeItemAtURL:dir error:NULL];
        weakSelf.sharing = NO;
    };
    [self.presenter presentViewController:sheet animated:YES completion:nil];
    reply(@YES, nil);
}

- (void)userContentController:(WKUserContentController *)controller
      didReceiveScriptMessage:(WKScriptMessage *)message replyHandler:(Reply)reply {
    if (!message.frameInfo.isMainFrame || !NPPage(message.frameInfo.request.URL) ||
        ![message.body isKindOfClass:NSDictionary.class]) { reply(nil, @"Unsupported origin"); return; }
    NSDictionary *msg = message.body;
    NSString *kind = StringField(msg, @"type");
    if ([kind isEqual:@"post"]) { [self post:msg reply:reply]; return; }
    if ([kind isEqual:@"cancel"]) {
        NSString *key = StringField(msg, @"ticket");
        if (key) [self.requests[key] cancel];
        reply(@YES, nil); return;
    }
    if ([kind isEqual:@"share"]) { [self share:msg reply:reply]; return; }
    if ([kind isEqual:@"sha256"]) {
        NSString *raw = StringField(msg, @"data");
        if (!raw || raw.length > 32000000) { reply(nil, @"Data too large"); return; }
        dispatch_async(dispatch_get_global_queue(QOS_CLASS_USER_INITIATED, 0), ^{
            NSData *input = [[NSData alloc] initWithBase64EncodedString:raw options:0];
            unsigned char digest[CC_SHA256_DIGEST_LENGTH];
            if (input) CC_SHA256(input.bytes, (CC_LONG)input.length, digest);
            NSString *result = input ? [[NSData dataWithBytes:digest length:sizeof(digest)] base64EncodedStringWithOptions:0] : nil;
            dispatch_async(dispatch_get_main_queue(), ^{ reply(result, result ? nil : @"Bad input"); });
        });
        return;
    }
    if ([kind isEqual:@"haptic"]) {
        [[UISelectionFeedbackGenerator new] selectionChanged];
        reply(@YES, nil); return;
    }
    reply(nil, @"Unknown operation");
}
@end
