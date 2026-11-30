// Forked from rit3zh/expo-glass-custom-menu at 0021efd (MIT). See packages/glass/NOTICE.
package expo.modules.tabcnglass

import expo.modules.tabcnglass.records.GlassMenuConfigRecord
import expo.modules.tabcnglass.records.GlassMenuItemRecord
import expo.modules.tabcnglass.records.GlassTriggerConfigRecord
import expo.modules.tabcnglass.toggle.GlassSegmentedMetricsRecord
import expo.modules.tabcnglass.toggle.GlassSegmentedView
import expo.modules.tabcnglass.toggle.GlassSliderMetricsRecord
import expo.modules.tabcnglass.toggle.GlassSliderView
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
    View(GlassSliderView::class) {
      Events("onValueChange", "onSlidingComplete", "onGlassUnavailable")

      Prop("value") { view: GlassSliderView, value: Float? -> view.value = value ?: 0f }
      Prop("min") { view: GlassSliderView, min: Float? -> view.min = min ?: 0f }
      Prop("max") { view: GlassSliderView, max: Float? -> view.max = max ?: 1f }
      Prop("step") { view: GlassSliderView, step: Float? -> view.step = step ?: 0f }
      Prop("disabled") { view: GlassSliderView, disabled: Boolean? -> view.disabled = disabled ?: false }
      Prop("fillColor") { view: GlassSliderView, color: Color? ->
        view.fillColor = color?.toArgb() ?: Color.rgb(0, 122, 255)
      }
      Prop("colorScheme") { view: GlassSliderView, scheme: String? -> view.dark = scheme == "dark" }
      Prop("metrics") { view: GlassSliderView, metrics: GlassSliderMetricsRecord? ->
        view.metrics = metrics ?: GlassSliderMetricsRecord()
      }
    }

    View(GlassSegmentedView::class) {
      Events("onSegmentSelect", "onGlassUnavailable")

      Prop("segments") { view: GlassSegmentedView, segments: List<String>? ->
        view.segments = segments ?: emptyList()
      }
      Prop("selectedIndex") { view: GlassSegmentedView, index: Int? -> view.selectedIndex = index ?: 0 }
      Prop("disabled") { view: GlassSegmentedView, disabled: Boolean? -> view.disabled = disabled ?: false }
      Prop("colorScheme") { view: GlassSegmentedView, scheme: String? -> view.dark = scheme == "dark" }
      Prop("metrics") { view: GlassSegmentedView, metrics: GlassSegmentedMetricsRecord? ->
        view.metrics = metrics ?: GlassSegmentedMetricsRecord()
      }
    }
  }
}
