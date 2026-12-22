#import <UIKit/UIKit.h>
#import <WebKit/WebKit.h>

FOUNDATION_EXPORT NSString * const NPOrigin;
FOUNDATION_EXPORT BOOL NPPage(NSURL *url);

@interface NPContent : NSObject <WKURLSchemeHandler, WKScriptMessageHandlerWithReply>
@property (nonatomic, weak) UIViewController *presenter;
@end
