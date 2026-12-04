#import <React/RCTBridgeModule.h>

// Popbrain Ads is an Android-only SDK (Google Play Install Referrer).
// This iOS module is a no-op stub so the JS bridge links cleanly and
// calls from cross-platform code are safe on iOS.
@interface RCT_EXTERN_MODULE(Popbrain, NSObject)
@end

@implementation RCT_EXTERN_MODULE(Popbrain, NSObject)

RCT_EXPORT_METHOD(trackEvent:(NSString *)eventName params:(NSDictionary *)params) {}

RCT_EXPORT_METHOD(initAnalytics:(NSString *)clickId advertiserId:(NSString *)advertiserId) {}

RCT_EXPORT_METHOD(setAdvertiserId:(NSString *)advertiserId) {}

RCT_EXPORT_METHOD(setLoggingEnabled:(BOOL)enabled) {}

RCT_EXPORT_METHOD(getClickId:(RCTPromiseResolveBlock)resolve
                  rejecter:(RCTPromiseRejectBlock)reject) {
  resolve([NSNull null]);
}

+ (BOOL)requiresMainQueueSetup { return NO; }

@end
