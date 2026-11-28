// Forked from rit3zh/expo-glass-custom-menu at 0021efd (MIT). See packages/glass/NOTICE.
package expo.modules.tabcnglass

import expo.modules.tabcnglass.records.GlassMenuConfigRecord
import expo.modules.tabcnglass.records.GlassMenuItemRecord
import expo.modules.tabcnglass.records.GlassTriggerConfigRecord
import expo.modules.tabcnglass.toggle.GlassSwitchMetricsRecord
import expo.modules.tabcnglass.toggle.GlassSwitchView
import android.graphics.Color
import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition

class TabcnGlassModule : Module() {
  override fun definition() = ModuleDefinition {
    Name("TabcnGlass")

    Constant("supportsGlass") { GlassCapability.supported(appContext.reactContext) }
    Constant("apiVersion") { GlassCapability.ApiVersion }

    View(GlassMenuAndroidView::class) {
      Events("onItemSelect", "onMenuOpenChange", "onGlassUnavailable")

      Prop("items") { view: GlassMenuAndroidView, items: List<GlassMenuItemRecord>? ->
        view.items = items ?: emptyList()
      }
      Prop("glass") { view: GlassMenuAndroidView, glass: Boolean? ->
        view.glass = glass ?: true
      }
      Prop("cornerRadius") { view: GlassMenuAndroidView, radius: Float? ->
        view.cornerRadius = radius
      }
      Prop("colorScheme") { view: GlassMenuAndroidView, scheme: String? ->
        view.colorScheme = scheme ?: "auto"
      }
      Prop("menuWidth") { view: GlassMenuAndroidView, width: Float? ->
        view.menuWidth = width
      }
      Prop("fontFamily") { view: GlassMenuAndroidView, family: String? ->
        view.fontFamily = family
      }
      Prop("config") { view: GlassMenuAndroidView, config: GlassMenuConfigRecord? ->
        view.config = config ?: GlassMenuConfigRecord()
      }
      Prop("triggerConfig") { view: GlassMenuAndroidView, config: GlassTriggerConfigRecord? ->
        view.triggerConfig = config ?: GlassTriggerConfigRecord()
      }
      Prop("alignment") { view: GlassMenuAndroidView, alignment: String? ->
        view.alignment = alignment ?: "auto"
      }

      AsyncFunction("open") { view: GlassMenuAndroidView, x: Double?, y: Double?, width: Double?, height: Double? ->
        view.post { view.open(x, y, width, height) }
      }
      AsyncFunction("close") { view: GlassMenuAndroidView ->
        view.post { view.close() }
      }
    }
    View(GlassSwitchView::class) {
      Events("onValueChange", "onGlassUnavailable")

      Prop("value") { view: GlassSwitchView, value: Boolean? ->
        view.value = value ?: false
      }
      Prop("disabled") { view: GlassSwitchView, disabled: Boolean? ->
        view.disabled = disabled ?: false
      }
      Prop("onColor") { view: GlassSwitchView, color: Color? ->
        view.onColor = color?.toArgb() ?: Color.rgb(52, 199, 89)
      }
      Prop("colorScheme") { view: GlassSwitchView, scheme: String? ->
        view.dark = scheme == "dark"
      }
      Prop("metrics") { view: GlassSwitchView, metrics: GlassSwitchMetricsRecord? ->
        view.metrics = metrics ?: GlassSwitchMetricsRecord()
      }
    }
  }
}
