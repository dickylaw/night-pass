// Simulator-only smoke test. Collect a snapshot only from the app's own WKWebView.
- (NSURL *)testFile:(NSString *)name {
    NSURL *dir = [NSFileManager.defaultManager URLsForDirectory:NSDocumentDirectory inDomains:NSUserDomainMask].firstObject;
    return [dir URLByAppendingPathComponent:name];
}
- (void)event:(NSString *)msg {
    [msg writeToURL:[self testFile:@"R99-progress.txt"] atomically:YES encoding:NSUTF8StringEncoding error:nil];
}
- (void)watchMenu:(int)retry {
    if (retry > 90) { [self event:@"Menu timed out"]; return; }
    [self.game evaluateJavaScript:@"JSON.stringify({menu:!!document.querySelector('[data-a=story]')?.offsetWidth,ready:document.readyState,engine:!!window.npKitStarted925,gate:!!document.querySelector('#boot47'),error:!!document.querySelector('#boot47[data-error]'),body:document.body?.innerText?.length||0,width:innerWidth,height:innerHeight})" completionHandler:^(id result,NSError *error) {
        NSString *info = [result isKindOfClass:NSString.class] ? result : @"No page";
        [self event:[NSString stringWithFormat:@"Probe %d / %ld / %@",retry,(long)error.code,info]];
        if ([info containsString:@"\"menu\":true"] && [info containsString:@"\"gate\":false"]) {
            [self capture:@"01-Home" next:^{
                [self touch:@"story" after:3 next:^{
                    [self capture:@"02-Story" next:^{
                        [self loadGame];
                        [self waitForClock:0];
                    }];
                }];
            }];
        } else {
            dispatch_after(dispatch_time(DISPATCH_TIME_NOW,2*NSEC_PER_SEC),dispatch_get_main_queue(),^{ [self watchMenu:retry+1]; });
        }
    }];
}
- (void)waitForClock:(int)i {
    if (i>60) { [self event:@"Clock menu timed out"]; return; }
    dispatch_after(dispatch_time(DISPATCH_TIME_NOW,2*NSEC_PER_SEC),dispatch_get_main_queue(),^{
        [self.game evaluateJavaScript:@"!!document.querySelector('[data-a=clock]')?.offsetWidth && !document.getElementById('boot47')" completionHandler:^(id ok,NSError *error){
            if (![ok isKindOfClass:NSNumber.class] || ![ok boolValue]) { [self waitForClock:i+1]; return; }
            [self touch:@"clock" after:2 next:^{
                [self touch:@"rain1" after:2 next:^{
                    [self capture:@"03-Clock" next:^{
                        [self touch:@"start" after:12 next:^{
                            [self capture:@"04-Race" next:^{
                                dispatch_after(dispatch_time(DISPATCH_TIME_NOW,12*NSEC_PER_SEC),dispatch_get_main_queue(),^{
                                    [self capture:@"05-Race" next:^{ [self loadGame]; [self waitForSchool:0]; }];
                                });
                            }];
                        }];
                    }];
                }];
            }];
        }];
    });
}
- (void)waitForSchool:(int)i {
    if (i>60) { [self event:@"School menu timed out"]; return; }
    dispatch_after(dispatch_time(DISPATCH_TIME_NOW,2*NSEC_PER_SEC),dispatch_get_main_queue(),^{
        [self.game evaluateJavaScript:@"!!document.querySelector('[data-a=school65]')?.offsetWidth && !document.getElementById('boot47')" completionHandler:^(id ok,NSError *error){
            if (![ok isKindOfClass:NSNumber.class] || ![ok boolValue]) { [self waitForSchool:i+1]; return; }
            [self touch:@"school65" after:12 next:^{
                [self capture:@"06-School" next:^{ [self event:@"Finished"]; }];
            }];
        }];
    });
}
- (void)touch:(NSString *)button after:(int)delay next:(dispatch_block_t)next {
    [self event:[@"Menu " stringByAppendingString:button]];
    [self.game evaluateJavaScript:[NSString stringWithFormat:@"document.querySelector('[data-a=%@]')?.click();true",button] completionHandler:^(id result,NSError *error){
        dispatch_after(dispatch_time(DISPATCH_TIME_NOW,delay*NSEC_PER_SEC),dispatch_get_main_queue(),next);
    }];
}
- (void)capture:(NSString *)name next:(dispatch_block_t)next {
    [self event:[@"Capture " stringByAppendingString:name]];
    dispatch_after(dispatch_time(DISPATCH_TIME_NOW,2*NSEC_PER_SEC),dispatch_get_main_queue(),^{
        UIGraphicsImageRenderer *draw = [[UIGraphicsImageRenderer alloc] initWithBounds:self.view.bounds];
        NSData *png=[draw PNGDataWithActions:^(UIGraphicsImageRendererContext *context) {
            [self.view drawViewHierarchyInRect:self.view.bounds afterScreenUpdates:YES];
        }];
        [png writeToURL:[self testFile:[name stringByAppendingPathExtension:@"png"]] atomically:YES];
        next();
    });
}
