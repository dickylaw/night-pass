#import <UIKit/UIKit.h>
#import <AVFoundation/AVFoundation.h>
#import "NPContent.h"

@interface NPGame : UIViewController <WKNavigationDelegate, WKUIDelegate>
@property (nonatomic, strong) WKWebView *game;
@property (nonatomic, strong) UIVisualEffectView *cover;
@property (nonatomic) BOOL warningShown;
@property (nonatomic) BOOL retryUsed;
- (void)pause;
- (void)activate;
@end

@implementation NPGame
- (BOOL)prefersStatusBarHidden { return YES; }
- (BOOL)prefersHomeIndicatorAutoHidden { return YES; }
- (UIRectEdge)preferredScreenEdgesDeferringSystemGestures { return UIRectEdgeLeft | UIRectEdgeRight; }
- (UIInterfaceOrientationMask)supportedInterfaceOrientations { return UIInterfaceOrientationMaskLandscape; }

- (void)viewDidLoad {
    [super viewDidLoad];
    self.view.backgroundColor = [UIColor colorWithRed:.035 green:.047 blue:.07 alpha:1];
    NPContent *content = [NPContent new];
    content.presenter = self;
    WKWebViewConfiguration *config = [WKWebViewConfiguration new];
    config.websiteDataStore = WKWebsiteDataStore.defaultDataStore;
    config.allowsInlineMediaPlayback = YES;
    config.allowsPictureInPictureMediaPlayback = NO;
    config.mediaTypesRequiringUserActionForPlayback = WKAudiovisualMediaTypeNone;
    config.preferences.javaScriptCanOpenWindowsAutomatically = NO;
    [config setURLSchemeHandler:content forURLScheme:@"nightpass"];
    [config.userContentController addScriptMessageHandlerWithReply:content contentWorld:WKContentWorld.pageWorld name:@"nightPass"];
    NSString *code = [NSString stringWithContentsOfURL:[NSBundle.mainBundle URLForResource:@"host" withExtension:@"js"]
                                            encoding:NSUTF8StringEncoding error:NULL];
    if (!code.length) { dispatch_async(dispatch_get_main_queue(), ^{ [self showRecovery]; }); return; }
    [config.userContentController addUserScript:[[WKUserScript alloc] initWithSource:code
                injectionTime:WKUserScriptInjectionTimeAtDocumentStart forMainFrameOnly:YES]];
    WKWebView *w = [[WKWebView alloc] initWithFrame:self.view.bounds configuration:config];
    self.game = w;
    w.autoresizingMask = UIViewAutoresizingFlexibleWidth | UIViewAutoresizingFlexibleHeight;
    w.navigationDelegate = self;
    w.UIDelegate = self;
    w.opaque = NO;
    w.backgroundColor = self.view.backgroundColor;
    w.scrollView.backgroundColor = self.view.backgroundColor;
    w.scrollView.bounces = NO;
    // kit925.css and board.css use env(safe-area-inset-*). Do not inset them twice.
    w.scrollView.contentInsetAdjustmentBehavior = UIScrollViewContentInsetAdjustmentNever;
    w.allowsBackForwardNavigationGestures = NO;
    w.allowsLinkPreview = NO;
    [self.view addSubview:w];
    self.cover = [[UIVisualEffectView alloc] initWithEffect:[UIBlurEffect effectWithStyle:UIBlurEffectStyleSystemChromeMaterialDark]];
    self.cover.frame = self.view.bounds;
    self.cover.autoresizingMask = UIViewAutoresizingFlexibleWidth | UIViewAutoresizingFlexibleHeight;
    self.cover.hidden = YES;
    [self.view addSubview:self.cover];
    [NSNotificationCenter.defaultCenter addObserver:self selector:@selector(interruption:)
            name:AVAudioSessionInterruptionNotification object:nil];
    [self loadGame];
}

- (void)loadGame {
    NSURL *url = [NSURL URLWithString:[NPOrigin stringByAppendingString:@"/index.html"]];
    [self.game loadRequest:[NSURLRequest requestWithURL:url]];
}

- (void)showRecovery {
    if (self.warningShown || self.presentedViewController || !self.view.window) return;
    self.warningShown = YES;
    UIAlertController *alert = [UIAlertController alertControllerWithTitle:@"未能開啟遊戲"
        message:@"可重新載入內置遊戲。已儲存的進度會保留，未完成的賽事可能需要重新起跑。"
        preferredStyle:UIAlertControllerStyleAlert];
    __weak typeof(self) weakSelf = self;
    [alert addAction:[UIAlertAction actionWithTitle:@"重新載入" style:UIAlertActionStyleDefault handler:^(UIAlertAction *action) {
        weakSelf.warningShown = NO;
        if (weakSelf.game) [weakSelf loadGame];
        else [weakSelf showRecovery];
    }]];
    [self presentViewController:alert animated:YES completion:nil];
}

- (void)webViewWebContentProcessDidTerminate:(WKWebView *)webView {
    if (self.retryUsed) { [self showRecovery]; return; }
    self.retryUsed = YES;
    [self loadGame];
}
- (void)webView:(WKWebView *)view didFailProvisionalNavigation:(WKNavigation *)nav withError:(NSError *)error {
    if (error.code != NSURLErrorCancelled) [self showRecovery];
}
- (void)webView:(WKWebView *)view didFailNavigation:(WKNavigation *)nav withError:(NSError *)error {
    if (error.code != NSURLErrorCancelled) [self showRecovery];
}

- (void)webView:(WKWebView *)view decidePolicyForNavigationAction:(WKNavigationAction *)action
  decisionHandler:(void (^)(WKNavigationActionPolicy))answer {
    NSURL *url = action.request.URL;
    if (NPPage(url) && [action.request.HTTPMethod isEqual:@"GET"] && action.targetFrame.isMainFrame) {
        answer(WKNavigationActionPolicyAllow); return;
    }
    BOOL link = action.navigationType == WKNavigationTypeLinkActivated && action.sourceFrame.isMainFrame;
    // Some display modes attempt to create a nested ranking page. Only the
    // main view has access to the bridge, so promote the local leaderboard.
    BOOL world = action.targetFrame && !action.targetFrame.isMainFrame &&
                 [url.path isEqual:@"/world.html"] && [view.URL.path isEqual:@"/index.html"];
    if (NPPage(url) && [action.request.HTTPMethod isEqual:@"GET"] && (world || (link && !action.targetFrame))) {
        answer(WKNavigationActionPolicyCancel);
        [view loadRequest:action.request]; return;
    }
    BOOL site = [url.scheme isEqual:@"https"] && url.host.length && !url.user && !url.password && !url.port &&
        [@[@"github.com", @"dickylaw.github.io", @"www.openstreetmap.org", @"data.gov.hk",
           @"www.landsd.gov.hk", @"download.geofabrik.de", @"www.geofabrik.de", @"opendatacommons.org"]
            containsObject:url.host.lowercaseString];
    answer(WKNavigationActionPolicyCancel);
    if (link && (site || [url.scheme isEqual:@"mailto"])) {
        [UIApplication.sharedApplication openURL:url options:@{} completionHandler:nil];
    }
}

- (void)webView:(WKWebView *)webView runJavaScriptAlertPanelWithMessage:(NSString *)message
   initiatedByFrame:(WKFrameInfo *)frame completionHandler:(void (^)(void))done {
    if (!frame.isMainFrame || !NPPage(frame.request.URL) || self.presentedViewController) { done(); return; }
    UIAlertController *alert = [UIAlertController alertControllerWithTitle:@"港山夜行" message:message preferredStyle:UIAlertControllerStyleAlert];
    [alert addAction:[UIAlertAction actionWithTitle:@"確定" style:UIAlertActionStyleDefault handler:^(UIAlertAction *a) { done(); }]];
    [self presentViewController:alert animated:YES completion:nil];
}
- (void)webView:(WKWebView *)webView runJavaScriptConfirmPanelWithMessage:(NSString *)message
    initiatedByFrame:(WKFrameInfo *)frame completionHandler:(void (^)(BOOL))done {
    if (!frame.isMainFrame || !NPPage(frame.request.URL) || self.presentedViewController) { done(NO); return; }
    UIAlertController *alert = [UIAlertController alertControllerWithTitle:@"港山夜行" message:message preferredStyle:UIAlertControllerStyleAlert];
    [alert addAction:[UIAlertAction actionWithTitle:@"取消" style:UIAlertActionStyleCancel handler:^(UIAlertAction *a) { done(NO); }]];
    [alert addAction:[UIAlertAction actionWithTitle:@"確定" style:UIAlertActionStyleDefault handler:^(UIAlertAction *a) { done(YES); }]];
    [self presentViewController:alert animated:YES completion:nil];
}

- (void)interruption:(NSNotification *)event {
    if ([event.userInfo[AVAudioSessionInterruptionTypeKey] unsignedIntegerValue] == AVAudioSessionInterruptionTypeBegan) {
        dispatch_async(dispatch_get_main_queue(), ^{
            [self.game evaluateJavaScript:@"window.nightPassPause?.()" completionHandler:nil];
        });
    }
}
- (void)pause {
    self.cover.hidden = NO;
    [self.game evaluateJavaScript:@"window.dispatchEvent(new Event('blur'))" completionHandler:nil];
    [self.game setAllMediaPlaybackSuspended:YES completionHandler:nil];
    [AVAudioSession.sharedInstance setActive:NO withOptions:AVAudioSessionSetActiveOptionNotifyOthersOnDeactivation error:NULL];
}
- (void)activate {
    AVAudioSession *audio = AVAudioSession.sharedInstance;
    [audio setCategory:AVAudioSessionCategoryAmbient error:NULL];
    [audio setActive:YES error:NULL];
    [self.game setAllMediaPlaybackSuspended:NO completionHandler:nil];
    self.cover.hidden = YES;
}
@end

@interface NPScene : UIResponder <UIWindowSceneDelegate>
@property (nonatomic, strong) UIWindow *window;
@property (nonatomic, strong) NPGame *game;
@end
@implementation NPScene
- (void)scene:(UIScene *)scene willConnectToSession:(UISceneSession *)session options:(UISceneConnectionOptions *)options {
    if (![scene isKindOfClass:UIWindowScene.class]) return;
    self.window = [[UIWindow alloc] initWithWindowScene:(UIWindowScene *)scene];
    self.game = [NPGame new];
    self.window.rootViewController = self.game;
    [self.window makeKeyAndVisible];
}
- (void)sceneWillResignActive:(UIScene *)scene { [self.game pause]; }
- (void)sceneDidBecomeActive:(UIScene *)scene { [self.game activate]; }
@end

@interface NPApp : UIResponder <UIApplicationDelegate>
@end
@implementation NPApp
- (BOOL)application:(UIApplication *)app didFinishLaunchingWithOptions:(NSDictionary *)options {
    // Clean up a local share sheet interrupted by force quit before its callback.
    NSFileManager *files = NSFileManager.defaultManager;
    NSURL *root = [files.temporaryDirectory URLByAppendingPathComponent:@"NPShare" isDirectory:YES];
    [files removeItemAtURL:root error:NULL];
    return YES;
}
@end

int main(int argc, char *argv[]) {
    @autoreleasepool {
        return UIApplicationMain(argc, argv, nil, NSStringFromClass(NPApp.class));
    }
}
