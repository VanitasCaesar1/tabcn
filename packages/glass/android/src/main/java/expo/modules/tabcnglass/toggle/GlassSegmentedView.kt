package expo.modules.tabcnglass.toggle

import android.content.Context
import android.graphics.Canvas
import android.graphics.Color
import android.graphics.Paint
import android.graphics.RectF
import android.graphics.Typeface
import android.text.TextPaint
import android.text.TextUtils
import android.view.HapticFeedbackConstants
import android.view.MotionEvent
import android.view.ViewConfiguration
import expo.modules.kotlin.AppContext
import expo.modules.kotlin.records.Field
import expo.modules.kotlin.records.Record
import expo.modules.kotlin.viewevent.EventDispatcher
import expo.modules.kotlin.views.ExpoView
import expo.modules.tabcnglass.GlassCapability
import expo.modules.tabcnglass.motion.GlassSpring
import expo.modules.tabcnglass.motion.GlassSpringSpec
import kotlin.math.abs

/** Sizes in dp from `src/metrics.ts`, measured from iOS 26's segmented control. */
internal class GlassSegmentedMetricsRecord : Record {
  @Field val height: Float = 32f
  @Field val inset: Float = 3f
  @Field val fontSize: Float = 13f
  /** How much taller than the track the lens grows. */
  @Field val lensGrow: Float = 8f
  @Field val overflow: Float = 12f
  @Field val magnify: Float = 1.1f
  @Field val travelResponse: Float = 0.32f
  @Field val travelDamping: Float = 0.8f
  @Field val pressResponse: Float = 0.25f
  @Field val pressDamping: Float = 0.8f
}

/**
 * iOS 26's segmented control, drawn natively: a capsule track holding the labels and a white pill
 * under the selected one. Pressing the pill turns it into the shared lens, which follows the finger
 * across the segments and settles on the nearest when let go; tapping another segment slides the pill
 * there.
 *
 * Controlled: it reports `onSelect` and moves toward the new segment; if `selectedIndex` doesn't
 * follow, it goes back.
 */
class GlassSegmentedView(context: Context, appContext: AppContext) : ExpoView(context, appContext) {
  private val onSegmentSelect by EventDispatcher<Map<String, Any?>>()
  private val onGlassUnavailable by EventDispatcher<Map<String, Any?>>()

  private val density = resources.displayMetrics.density
  private val touchSlop = ViewConfiguration.get(context).scaledTouchSlop
  private fun px(dp: Float) = dp * density

  internal var metrics = GlassSegmentedMetricsRecord()
    set(next) {
      field = next
      travelSpec = GlassSpringSpec(next.travelDamping, next.travelResponse)
      pressSpec = GlassSpringSpec(next.pressDamping, next.pressResponse)
      labelPaint.textSize = px(next.fontSize)
      invalidate()
    }
  internal var segments: List<String> = emptyList()
    set(next) {
      field = next
      invalidate()
    }
  internal var selectedIndex = 0
    set(next) {
      field = next
      pending = null
      if (!attached) position.reset(next.toFloat()) else if (!dragging) position.target(next.toFloat(), travelSpec)
      kick()
    }
  internal var disabled = false
    set(next) {
      field = next
      alpha = if (next) 0.5f else 1f
    }
  internal var dark = false
    set(next) {
      field = next
      labelPaint.color = if (next) Color.WHITE else Color.BLACK
      invalidate()
    }

  private var travelSpec = GlassSpringSpec(0.8f, 0.32f)
  private var pressSpec = GlassSpringSpec(0.8f, 0.25f)
  private val position = GlassSpring(0.001f, 0.01f)
  private val press = GlassSpring(0.002f, 0.02f)
  private var attached = false
  private var dragging = false
  private var onPill = false
  private var downX = 0f
  private var dragCenter = 0f
  private var pending: Int? = null
  private var lastFrame = 0L

  private val track = RectF()
  private val pill = RectF()
  private val trackPaint = Paint(Paint.ANTI_ALIAS_FLAG)
  private val labelPaint = TextPaint(Paint.ANTI_ALIAS_FLAG).apply {
    color = Color.BLACK
    typeface = Typeface.create(Typeface.DEFAULT, 500, false)
    textAlign = Paint.Align.CENTER
  }
  private val lens = GlassLens(density, "GlassSegmented")

  private companion object {
    val DragFollow = GlassSpringSpec(0.85f, 0.12f)
  }

  private val revert = Runnable {
    val wanted = pending ?: return@Runnable
    pending = null
    if (wanted != selectedIndex) {
      position.target(selectedIndex.toFloat(), travelSpec)
      kick()
    }
  }

  init {
    setWillNotDraw(false)
    importantForAccessibility = IMPORTANT_FOR_ACCESSIBILITY_NO_HIDE_DESCENDANTS
  }

  override fun onAttachedToWindow() {
    super.onAttachedToWindow()
    attached = true
  }

  override fun onDetachedFromWindow() {
    attached = false
    removeCallbacks(revert)
    lens.release()
    super.onDetachedFromWindow()
  }

  private fun kick() = postInvalidateOnAnimation()

  private val count get() = segments.size.coerceAtLeast(1)
  private val segmentWidth get() = (track.width() - 2f * px(metrics.inset)) / count

  private fun indexAt(x: Float) =
    ((x - track.left - px(metrics.inset)) / segmentWidth).toInt().coerceIn(0, count - 1)

  override fun onTouchEvent(event: MotionEvent): Boolean {
    if (disabled || segments.isEmpty()) return false
    when (event.actionMasked) {
      MotionEvent.ACTION_DOWN -> {
        downX = event.x
        dragging = false
        onPill = indexAt(event.x) == Math.round(position.value)
        press.target(1f, pressSpec)
        parent?.requestDisallowInterceptTouchEvent(true)
      }
      MotionEvent.ACTION_MOVE -> {
        if (!dragging && onPill && abs(event.x - downX) > touchSlop) dragging = true
        if (dragging) {
          // The lens trails the finger on a quick spring, as iOS's does, rather than sitting under it.
          val center = (event.x - track.left - px(metrics.inset)) / segmentWidth - 0.5f
          dragCenter = center.coerceIn(0f, (count - 1).toFloat())
          position.target(dragCenter, DragFollow)
        }
      }
      MotionEvent.ACTION_UP -> {
        // Settle where the finger is, not where the trailing lens has got to.
        val next = if (dragging) Math.round(dragCenter) else indexAt(event.x)
        dragging = false
        press.target(0f, pressSpec)
        position.target(next.toFloat(), travelSpec)
        if (next != selectedIndex) {
          performHapticFeedback(HapticFeedbackConstants.CLOCK_TICK)
          pending = next
          onSegmentSelect(mapOf("index" to next))
          removeCallbacks(revert)
          postDelayed(revert, 350L)
        }
        performClick()
      }
      MotionEvent.ACTION_CANCEL -> {
        dragging = false
        press.target(0f, pressSpec)
        position.target(selectedIndex.toFloat(), travelSpec)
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
    position.advance(seconds)
    press.advance(seconds)

    val o = px(metrics.overflow)
    val h = px(metrics.height)
    val top = (height - h) / 2f
    track.set(o, top, width - o, top + h)
    trackPaint.color = if (dark) Color.argb(61, 118, 118, 128) else Color.argb(31, 118, 118, 128)

    val inset = px(metrics.inset)
    val grow = press.value.coerceIn(0f, 1.2f)
    val restW = segmentWidth
    val restH = h - 2f * inset
    val cx = track.left + inset + restW * (position.value + 0.5f)
    val w = restW + px(metrics.lensGrow) * 1.5f * grow
    val ph = restH + px(metrics.lensGrow) * grow
    pill.set(cx - w / 2f, track.centerY() - ph / 2f, cx + w / 2f, track.centerY() + ph / 2f)

    try {
      lens.draw(
        canvas,
        width,
        height,
        pill,
        amount = grow * 1.4f,
        dark = dark,
        magnify = metrics.magnify,
        glass = !GlassCapability.broken,
        drawTrack = ::drawTrack,
        drawThumbContent = ::drawSelectedLabel,
        // iOS's selected pill is white in light mode and mid-grey (#69696F) in dark.
        thumbColor = if (dark) Color.rgb(105, 105, 111) else Color.WHITE,
      )
    } catch (error: Throwable) {
      GlassCapability.markBroken(error)
      onGlassUnavailable(emptyMap())
    }
    if (!position.isSettled || !press.isSettled) postInvalidateOnAnimation()
  }

  private fun drawTrack(canvas: Canvas) {
    val radius = track.height() / 2f
    canvas.drawRoundRect(track, radius, radius, trackPaint)
    segments.forEachIndexed { index, _ -> drawLabel(canvas, index, 1f) }
  }

  /** The selected segment's label over the white pill, which otherwise covers it. */
  private fun drawSelectedLabel(canvas: Canvas, opacity: Float) {
    drawLabel(canvas, Math.round(position.value).coerceIn(0, count - 1), opacity)
  }

  private fun drawLabel(canvas: Canvas, index: Int, opacity: Float) {
    val label = segments.getOrNull(index) ?: return
    val x = track.left + px(metrics.inset) + segmentWidth * (index + 0.5f)
    val baseline = track.centerY() - (labelPaint.descent() + labelPaint.ascent()) / 2f
    val fitted = TextUtils.ellipsize(label, labelPaint, segmentWidth - px(12f), TextUtils.TruncateAt.END)
    val alpha = labelPaint.alpha
    labelPaint.alpha = (255 * opacity).toInt()
    canvas.drawText(fitted, 0, fitted.length, x, baseline, labelPaint)
    labelPaint.alpha = alpha
  }
}
