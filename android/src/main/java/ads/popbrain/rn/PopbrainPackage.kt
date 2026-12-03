package ads.popbrain.rn

import com.facebook.react.ReactPackage
import com.facebook.react.bridge.NativeModule
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.uimanager.ViewManager

class PopbrainPackage : ReactPackage {

  override fun createNativeModules(context: ReactApplicationContext): List<NativeModule> =
    listOf(PopbrainModule(context))

  override fun createViewManagers(context: ReactApplicationContext): List<ViewManager<*, *>> =
    emptyList()
}
