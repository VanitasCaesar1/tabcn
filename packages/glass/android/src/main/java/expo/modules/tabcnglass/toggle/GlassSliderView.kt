package expo.modules.tabcnglass.toggle

import android.content.Context
import android.graphics.Canvas
import android.graphics.Color
import android.graphics.Paint
import android.graphics.RectF
import android.view.HapticFeedbackConstants
import android.view.MotionEvent
import expo.modules.kotlin.AppContext
import expo.modules.kotlin.records.Field
import expo.modules.kotlin.records.Record
import expo.modules.kotlin.viewevent.EventDispatcher
import expo.modules.kotlin.views.ExpoView
import expo.modules.tabcnglass.GlassCapability
import expo.modules.tabcnglass.motion.GlassSpring
import expo.modules.tabcnglass.motion.GlassSpringSpec
import kotlin.math.abs
import kotlin.math.roundToInt

/** Sizes in dp from `src/metrics.ts`, measured from iOS 26's slider. */
internal class GlassSliderMetricsRecord : Record {
  @Field val trackHeight: Float = 6f
  @Field val thumbWidth: Float = 37f
  @Field val thumbHeight: Float = 24f
  @Field val lensWidth: Float = 52f
  @Field val lensHeight: Float = 36f
  /** Room on every side of the track for the lens to grow into. */
  @Field val overflow: Float = 14f
  @Field val magnify: Float = 1.25f
  @Field val pressResponse: Float = 0.25f
  @Field val pressDamping: Float = 0.8f
}

/**
 * iOS 26's slider, drawn natively: a thin track filled with the accent up to a white capsule thumb,
 * which turns into the shared lens while dragged. Tapping the track moves the thumb there.
 *
 * Controlled: it reports `onValueChange` while dragging and `onSlidingComplete` on release, and
 * shows the `value` prop whenever no finger is on it.
 */
class GlassSliderView(context: Context, appContext: AppContext) : ExpoView(context, appContext) {
  private val onValueChange by EventDispatcher<Map<String, Any?>>()
  private val onSlidingComplete by EventDispatcher<Map<String, Any?>>()
  private val onGlassUnavailable by EventDispatcher<Map<String, Any?>>()

  private val density = resources.displayMetrics.density
  private fun px(dp: Float) = dp * density

  internal var metrics = GlassSliderMetricsRecord()
    set(next) {
      field = next
      pressSpec = GlassSpringSpec(next.pressDamping, next.pressResponse)
      invalidate()
    }
  internal var min = 0f
  internal var max = 1f
  internal var step = 0f
  internal var value = 0f
    set(next) {
      field = next
      if (!dragging) shown = next
      invalidate()
    }
  internal var disabled = false
    set(next) {
      field = next
      alpha = if (next) 0.5f else 1f
    }
  internal var fillColor = Color.rgb(0, 122, 255)
  internal var dark = false

  private var pressSpec = GlassSpringSpec(0.8f, 0.25f)
  private val press = GlassSpring(0.002f, 0.02f)
  private val lean = GlassSpring(0.002f, 0.02f)
  private var shown = 0f
  // Where the thumb is drawn: it trails `shown` on a quick spring while dragged, as iOS's does.
  private val thumbAt = GlassSpring(0.0005f, 0.005f)
  private var placed = false
  private var dragging = false
  private var lastX = 0f
  private var lastTime = 0L
  private var lastStepIndex = Int.MIN_VALUE
  private var lastFrame = 0L

  private val track = RectF()
  private val fill = RectF()
  private val thumb = RectF()
  private val trackPaint = Paint(Paint.ANTI_ALIAS_FLAG)
  private val fillPaint = Paint(Paint.ANTI_ALIAS_FLAG)
  private val lens = GlassLens(density, "GlassSlider")

  init {
    setWillNotDraw(false)
    importantForAccessibility = IMPORTANT_FOR_ACCESSIBILITY_NO_HIDE_DESCENDANTS
  }

  override fun onDetachedFromWindow() {
    lens.release()
    super.onDetachedFromWindow()
  }

  private fun kick() = postInvalidateOnAnimation()

  private val trackLeft get() = px(metrics.overflow) + px(metrics.thumbWidth) / 2f
  private val trackRight get() = width - px(metrics.overflow) - px(metrics.thumbWidth) / 2f

  private fun fraction(v: Float) = if (max > min) ((v - min) / (max - min)).coerceIn(0f, 1f) else 0f

  private fun valueAt(x: Float): Float {
    val span = (trackRight - trackLeft).coerceAtLeast(1f)
    val raw = min + ((x - trackLeft) / span).coerceIn(0f, 1f) * (max - min)
    if (step <= 0f) return raw
    return (min + ((raw - min) / step).roundToInt() * step).coerceIn(min, max)
  }

  private fun moveTo(x: Float) {
    val next = valueAt(x)
    if (next == shown) return
    shown = next
    // A tick per step crossed, as iOS's stepped slider gives.
    if (step > 0f) {
      val index = ((next - min) / step).roundToInt()
      if (index != lastStepIndex && lastStepIndex != Int.MIN_VALUE) {
        performHapticFeedback(HapticFeedbackConstants.CLOCK_TICK)
      }
      lastStepIndex = index
    }
    onValueChange(mapOf("value" to next.toDouble()))
  }

  override fun onTouchEvent(event: MotionEvent): Boolean {
    if (disabled) return false
    when (event.actionMasked) {
      MotionEvent.ACTION_DOWN -> {
        dragging = true
        lastX = event.x
        lastTime = event.eventTime
        lastStepIndex = if (step > 0f) ((shown - min) / step).roundToInt() else Int.MIN_VALUE
        press.target(1f, pressSpec)
        parent?.requestDisallowInterceptTouchEvent(true)
        moveTo(event.x)
      }
      MotionEvent.ACTION_MOVE -> {
        val seconds = ((event.eventTime - lastTime) / 1000f).coerceAtLeast(1f / 120f)
        lean.target(((event.x - lastX) / seconds / px(1600f)).coerceIn(-1f, 1f), LeanFollow)
        lastX = event.x
        lastTime = event.eventTime
        moveTo(event.x)
      }
      MotionEvent.ACTION_UP, MotionEvent.ACTION_CANCEL -> {
        dragging = false
        press.target(0f, pressSpec)
        lean.target(0f, LeanBack)
        onSlidingComplete(mapOf("value" to shown.toDouble()))
        // Show the prop again; JS updated it while dragging, or keeps its own value.
        shown = value
        if (event.actionMasked == MotionEvent.ACTION_UP) performClick()
      }
    }
    kick()
    return true
  }

  override fun performClick(): Boolean = super.performClick()

  override fun onDraw(canvas: Canvas) {
    val now = System.nanoTime()
    val seconds = if (lastFrame == 0L) 0f else ((now - lastFrame) / 1e9f).coerceIn(0f, 1f / 30f)
    lastFrame = now
    press.advance(seconds)
    lean.advance(seconds)
    val target = fraction(shown)
    if (!placed || !dragging && press.value < 0.01f) {
      thumbAt.reset(target)
      placed = true
    } else {
      thumbAt.target(target, ThumbFollow)
    }
    thumbAt.advance(seconds)

    val centerY = height / 2f
    val half = px(metrics.trackHeight) / 2f
    track.set(trackLeft - px(metrics.thumbWidth) / 2f, centerY - half, trackRight + px(metrics.thumbWidth) / 2f, centerY + half)
    val thumbX = trackLeft + thumbAt.value * (trackRight - trackLeft)
    // The fill ends at the thumb, so it runs on inside the lens, magnified, as on iOS.
    fill.set(track.left, track.top, thumbX, track.bottom)
    // Measured on iOS 26.5: #E6E6E6 over white, #323234 over the dark card.
    trackPaint.color = if (dark) Color.argb(61, 120, 120, 128) else Color.argb(46, 120, 120, 128)
    fillPaint.color = fillColor

    val grow = press.value.coerceIn(0f, 1.2f)
    val stretch = abs(lean.value) * px(10f)
    val w = px(metrics.thumbWidth) + (px(metrics.lensWidth) - px(metrics.thumbWidth)) * grow + stretch
    val h = px(metrics.thumbHeight) + (px(metrics.lensHeight) - px(metrics.thumbHeight)) * grow - stretch * 0.3f
    val cx = thumbX + lean.value * px(3f)
    thumb.set(cx - w / 2f, centerY - h / 2f, cx + w / 2f, centerY + h / 2f)

    try {
      lens.draw(
        canvas,
        width,
        height,
        thumb,
        amount = grow * 1.4f,
        dark = dark,
        magnify = metrics.magnify,
        glass = !GlassCapability.broken,
        drawTrack = ::drawTrack,
      )
    } catch (error: Throwable) {
      GlassCapability.markBroken(error)
      onGlassUnavailable(emptyMap())
    }
    if (!press.isSettled || !lean.isSettled || !thumbAt.isSettled) postInvalidateOnAnimation()
  }

  private fun drawTrack(canvas: Canvas) {
    val radius = track.height() / 2f
    canvas.drawRoundRect(track, radius, radius, trackPaint)
    if (fill.width() > 0f) canvas.drawRoundRect(fill, radius, radius, fillPaint)
  }

  private companion object {
    val LeanFollow = GlassSpringSpec(0.7f, 0.12f)
    val ThumbFollow = GlassSpringSpec(0.85f, 0.12f)
    val LeanBack = GlassSpringSpec(0.55f, 0.35f)
  }
}
