package ads.popbrain.rn

import ads.popbrain.sdk.PopbrainAdsSDK
import ads.popbrain.sdk.PopbrainAnalyticsManager
import com.facebook.react.bridge.Promise
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod
import com.facebook.react.bridge.ReadableMap

class PopbrainModule(context: ReactApplicationContext) : ReactContextBaseJavaModule(context) {

  override fun getName() = "Popbrain"

  @ReactMethod
  fun trackEvent(eventName: String, params: ReadableMap?) {
    val map = params?.toHashMap()
      ?.mapNotNull { (key, value) -> value?.let { key to it } }
      ?.toMap()
    PopbrainAdsSDK.trackEvent(eventName, map)
  }

  @ReactMethod
  fun getClickId(promise: Promise) {
    promise.resolve(PopbrainAdsSDK.getClickId())
  }

  @ReactMethod
  fun initAnalytics(clickId: String, advertiserId: String?) {
    PopbrainAnalyticsManager.initAnalytics(clickId, advertiserId)
  }

  @ReactMethod
  fun setAdvertiserId(advertiserId: String) {
    PopbrainAdsSDK.setAdvertiserId(advertiserId)
  }

  @ReactMethod
  fun setLoggingEnabled(enabled: Boolean) {
    PopbrainAdsSDK.setLoggingEnabled(enabled)
  }
}
