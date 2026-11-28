package expo.modules.tabcnglass.toggle

import expo.modules.kotlin.records.Field
import expo.modules.kotlin.records.Record

/**
 * Sizes in dp, measured from iOS 26's switch and passed from `src/metrics.ts` so the JS layout
 * and the drawing never disagree.
 */
internal class GlassSwitchMetricsRecord : Record {
  @Field val trackWidth: Float = 63f
  @Field val trackHeight: Float = 28f
  @Field val thumbWidth: Float = 38f
  @Field val thumbHeight: Float = 24f
  @Field val lensWidth: Float = 57f
  @Field val lensHeight: Float = 38f
  /** Room drawn around the track for the lens to grow into. */
  @Field val overflow: Float = 14f
  @Field val magnify: Float = 1.25f
  /** Thumb travel spring, as SwiftUI states one. */
  @Field val travelResponse: Float = 0.35f
  @Field val travelDamping: Float = 0.75f
  @Field val pressResponse: Float = 0.25f
  @Field val pressDamping: Float = 0.8f
}
