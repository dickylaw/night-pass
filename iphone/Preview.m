#import <UIKit/UIKit.h>
#import <WebKit/WebKit.h>

// Offline preview of the public web release. No native account or file bridge.
static BOOL own(NSURL *url) {
    return [url.scheme isEqualToString:@"nightpass"] && [url.host isEqualToString:@"localhost"] &&
           !url.user && !url.password && !url.port;
}
@interface LocalFiles : NSObject<WKURLSchemeHandler>
@end
@implementation LocalFiles
- (void)webView:(WKWebView *)view stopURLSchemeTask:(id<WKURLSchemeTask>)task {}
- (void)webView:(WKWebView *)view startURLSchemeTask:(id<WKURLSchemeTask>)task {
    NSURLRequest *request = task.request;
    NSURL *u = request.URL;
    NSString *path = u.path;
    NSString *mime = @{@"html":@"text/html; charset=utf-8",@"js":@"text/javascript; charset=utf-8",
        @"css":@"text/css; charset=utf-8",@"webmanifest":@"application/manifest+json",
        @"ttf":@"font/ttf",@"webp":@"image/webp",@"svg":@"image/svg+xml",@"mp3":@"audio/mpeg",
        @"txt":@"text/plain; charset=utf-8",@"png":@"image/png"}[path.pathExtension ?: @""];
    BOOL head = [request.HTTPMethod isEqualToString:@"HEAD"];
    NSData *data = nil;
    if (own(u) && mime && ([request.HTTPMethod isEqualToString:@"GET"] || head) &&
        [path hasPrefix:@"/"] && ![path containsString:@"/."] && ![path containsString:@"//"]) {
        NSString *base = [NSBundle.mainBundle.resourcePath stringByAppendingPathComponent:@"r99"];
        NSString *target = [[base stringByAppendingPathComponent:[path substringFromIndex:1]] stringByStandardizingPath];
        if ([target hasPrefix:[base stringByAppendingString:@"/"]])
            data = [NSData dataWithContentsOfFile:target options:NSDataReadingMappedIfSafe error:nil];
    }
    if (!data) {
        [task didFailWithError:[NSError errorWithDomain:NSURLErrorDomain code:NSURLErrorFileDoesNotExist userInfo:nil]];
        return;
    }
    NSMutableDictionary *fields = [@{@"Content-Type":mime,@"Accept-Ranges":@"bytes"} mutableCopy];
    NSString *range = [request valueForHTTPHeaderField:@"Range"];
    NSInteger status = 200;
    if ([range hasPrefix:@"bytes="] && ![range containsString:@","]) {
        NSArray<NSString *> *pair = [[range substringFromIndex:6] componentsSeparatedByString:@"-"];
        if (pair.count == 2 && pair.firstObject.length && data.length) {
            long long start = pair.firstObject.longLongValue;
            long long end = (long long)data.length - 1;
            if (pair.lastObject.length) end = MIN(end,pair.lastObject.longLongValue);
            if (start >= 0 && start <= end) {
                status = 206;
                fields[@"Content-Range"] = [NSString stringWithFormat:@"bytes %lld-%lld/%lu",start,end,(unsigned long)data.length];
                data = [data subdataWithRange:NSMakeRange(start,end-start+1)];
            }
        }
    }
    fields[@"Content-Length"] = @(data.length).stringValue;
    [task didReceiveResponse:[[NSHTTPURLResponse alloc] initWithURL:u statusCode:status HTTPVersion:@"HTTP/1.1" headerFields:fields]];
    if (!head) [task didReceiveData:data];
    [task didFinish];
}
@end

@interface PreviewController : UIViewController<WKNavigationDelegate>
@property(strong,nonatomic) WKWebView *page;
@end
@implementation PreviewController
- (BOOL)prefersStatusBarHidden { return YES; }
- (BOOL)prefersHomeIndicatorAutoHidden { return YES; }
- (void)viewDidLoad {
    [super viewDidLoad];
    self.view.backgroundColor = UIColor.blackColor;
    WKWebViewConfiguration *configuration = [WKWebViewConfiguration new];
    configuration.allowsInlineMediaPlayback = YES;
    configuration.mediaTypesRequiringUserActionForPlayback = WKAudiovisualMediaTypeNone;
    [configuration setURLSchemeHandler:[LocalFiles new] forURLScheme:@"nightpass"];
    self.page = [[WKWebView alloc] initWithFrame:self.view.bounds configuration:configuration];
    self.page.autoresizingMask = UIViewAutoresizingFlexibleWidth | UIViewAutoresizingFlexibleHeight;
    self.page.scrollView.contentInsetAdjustmentBehavior = UIScrollViewContentInsetAdjustmentNever;
    self.page.scrollView.bounces = NO;
    self.page.opaque = NO;
    self.page.navigationDelegate = self;
    [self.view addSubview:self.page];
    [self.page loadRequest:[NSURLRequest requestWithURL:[NSURL URLWithString:@"nightpass://localhost/index.html"]]];
}
- (void)webView:(WKWebView *)view decidePolicyForNavigationAction:(WKNavigationAction *)item decisionHandler:(void (^)(WKNavigationActionPolicy))reply {
    reply(own(item.request.URL) ? WKNavigationActionPolicyAllow : WKNavigationActionPolicyCancel);
}
- (void)webViewWebContentProcessDidTerminate:(WKWebView *)view { [view reload]; }
@end

@interface PreviewScene : UIResponder<UIWindowSceneDelegate>
@property(strong,nonatomic) UIWindow *window;
@end
@implementation PreviewScene
- (void)scene:(UIScene *)scene willConnectToSession:(UISceneSession *)session options:(UISceneConnectionOptions *)options {
    self.window = [[UIWindow alloc] initWithWindowScene:(UIWindowScene *)scene];
    self.window.rootViewController = [PreviewController new];
    [self.window makeKeyAndVisible];
}
@end

@interface PreviewApp : UIResponder<UIApplicationDelegate>
@end
@implementation PreviewApp
@end
int main(int argc,char **argv) {
    @autoreleasepool { return UIApplicationMain(argc,argv,nil,NSStringFromClass(PreviewApp.class)); }
}
