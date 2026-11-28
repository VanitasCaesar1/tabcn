package expo.modules.tabcnglass.toggle

import android.content.Context
import android.graphics.Canvas
import android.graphics.Color
import android.graphics.Paint
import android.graphics.Path
import android.graphics.RectF
import android.graphics.RenderEffect
import android.graphics.RenderNode
import android.graphics.RuntimeShader
import android.os.Build
import android.view.HapticFeedbackConstants
import android.view.MotionEvent
import android.view.ViewConfiguration
import androidx.annotation.RequiresApi
import expo.modules.kotlin.AppContext
import expo.modules.kotlin.viewevent.EventDispatcher
import expo.modules.kotlin.views.ExpoView
import expo.modules.tabcnglass.GlassCapability
import expo.modules.tabcnglass.motion.GlassSpring
import expo.modules.tabcnglass.motion.GlassSpringSpec
import kotlin.math.abs
import kotlin.math.max

/**
 * iOS 26's switch, drawn natively: a capsule track whose colour follows the thumb, a white thumb
 * at rest, and a thumb that widens into a clear lens over the track while touched, stretches toward
 * the drag, and springs to its side on release.
 *
 * The view never changes `value` itself. It reports `onValueChange` and moves the thumb toward the
 * new side; if `value` hasn't followed shortly after, the thumb goes back, so the control stays
 * controlled the way PanelUI's is.
 */
class GlassSwitchView(context: Context, appContext: AppContext) : ExpoView(context, appContext) {
  private val onValueChange by EventDispatcher<Map<String, Any?>>()
  private val onGlassUnavailable by EventDispatcher<Map<String, Any?>>()

  private val density = resources.displayMetrics.density
  private val touchSlop = ViewConfiguration.get(context).scaledTouchSlop

  internal var metrics = GlassSwitchMetricsRecord()
    set(next) {
      field = next
      travelSpec = GlassSpringSpec(next.travelDamping, next.travelResponse)
      pressSpec = GlassSpringSpec(next.pressDamping, next.pressResponse)
      invalidate()
    }

  internal var value = false
    set(next) {
      field = next
      pending = null
      // The first value is where the thumb starts; later ones are where it springs to.
      if (!attached) {
        position.reset(if (next) 1f else 0f)
        tint.reset(if (next) 1f else 0f)
      } else {
        if (!dragging) position.target(if (next) 1f else 0f, travelSpec)
        tint.target(if (next) 1f else 0f, travelSpec)
      }
      kick()
    }

  internal var disabled = false
    set(next) {
      field = next
      alpha = if (next) 0.5f else 1f
    }

  internal var onColor = Color.rgb(52, 199, 89)
    set(next) {
      field = next
      invalidate()
    }

  internal var dark = false
    set(next) {
      field = next
      invalidate()
    }

  private var travelSpec = GlassSpringSpec(0.75f, 0.35f)
  private var pressSpec = GlassSpringSpec(0.8f, 0.25f)
  private val position = GlassSpring(0.001f, 0.01f)
  private val press = GlassSpring(0.002f, 0.02f)
  private val lean = GlassSpring(0.002f, 0.02f)
  // The track's colour follows the value, not the thumb: on iOS it stays grey while you drag and
  // turns green when you let go.
  private val tint = GlassSpring(0.001f, 0.01f)

  private var attached = false
  private var dragging = false
  private var downX = 0f
  private var startPosition = 0f
  private var lastX = 0f
  private var lastTime = 0L
  private var pending: Boolean? = null
  private var lastFrame = 0L

  private val track = RectF()
  private val lensHole = Path()
  private val thumb = RectF()
  private val trackPaint = Paint(Paint.ANTI_ALIAS_FLAG)
  private val thumbPaint = Paint(Paint.ANTI_ALIAS_FLAG).apply { color = Color.WHITE }
  // Nearly clear fill with a translucent shadow colour: the shadow keeps its own alpha.
  private val lensShadowPaint = Paint(Paint.ANTI_ALIAS_FLAG).apply { color = Color.argb(1, 0, 0, 0) }

  private var trackNode: RenderNode? = null
  private var lensNode: RenderNode? = null
  private var lens: RuntimeShader? = null

  private val revert = Runnable {
    val wanted = pending ?: return@Runnable
    pending = null
    if (wanted != value) {
      position.target(if (value) 1f else 0f, travelSpec)
      tint.target(if (value) 1f else 0f, travelSpec)
      kick()
    }
  }

  init {
    setWillNotDraw(false)
    importantForAccessibility = IMPORTANT_FOR_ACCESSIBILITY_NO_HIDE_DESCENDANTS
    position.reset(0f)
  }

  override fun onAttachedToWindow() {
    super.onAttachedToWindow()
    attached = true
  }

  override fun onDetachedFromWindow() {
    attached = false
    removeCallbacks(revert)
    trackNode?.discardDisplayList()
    lensNode?.discardDisplayList()
    trackNode = null
    lensNode = null
    lens = null
    super.onDetachedFromWindow()
  }

  private fun kick() = postInvalidateOnAnimation()

  private fun px(dp: Float) = dp * density

  private val offColor
    // Light: measured #C5C5C7 over white on iOS 26.5. Dark: iOS's systemFill at the same weight.
    get() = if (dark) Color.argb(120, 120, 120, 128) else Color.argb(110, 120, 120, 128)

  private val travel
    get() = px(metrics.trackWidth - metrics.thumbWidth) - 2f * inset

  private val inset
    get() = px(metrics.trackHeight - metrics.thumbHeight) / 2f

  override fun onTouchEvent(event: MotionEvent): Boolean {
    if (disabled) return false
    when (event.actionMasked) {
      MotionEvent.ACTION_DOWN -> {
        downX = event.x
        lastX = event.x
        lastTime = event.eventTime
        startPosition = position.value
        dragging = false
        press.target(1f, pressSpec)
        parent?.requestDisallowInterceptTouchEvent(true)
      }
      MotionEvent.ACTION_MOVE -> {
        val dx = event.x - downX
        if (!dragging && abs(dx) > touchSlop) dragging = true
        if (dragging && travel > 0f) {
          position.reset((startPosition + dx / travel).coerceIn(0f, 1f))
          val seconds = max((event.eventTime - lastTime) / 1000f, 1f / 120f)
          val speed = (event.x - lastX) / seconds
          lean.target((speed / px(1600f)).coerceIn(-1f, 1f), LeanFollow)
        }
        lastX = event.x
        lastTime = event.eventTime
      }
      MotionEvent.ACTION_UP -> {
        val next = if (dragging) position.value > 0.5f else !value
        finishTouch()
        position.target(if (next) 1f else 0f, travelSpec)
        if (next != value) {
          performHapticFeedback(
            if (Build.VERSION.SDK_INT >= 34) {
              if (next) HapticFeedbackConstants.TOGGLE_ON else HapticFeedbackConstants.TOGGLE_OFF
            } else {
              HapticFeedbackConstants.CLOCK_TICK
            },
          )
          pending = next
          tint.target(if (next) 1f else 0f, travelSpec)
          onValueChange(mapOf("value" to next))
          removeCallbacks(revert)
          postDelayed(revert, RevertDelay)
        }
        performClick()
      }
      MotionEvent.ACTION_CANCEL -> {
        finishTouch()
        position.target(if (value) 1f else 0f, travelSpec)
      }
    }
    kick()
    return true
  }

  override fun performClick(): Boolean = super.performClick()

  private fun finishTouch() {
    dragging = false
    press.target(0f, pressSpec)
    lean.target(0f, LeanBack)
  }

  override fun onDraw(canvas: Canvas) {
    val now = System.nanoTime()
    val seconds = if (lastFrame == 0L) 0f else ((now - lastFrame) / 1e9f).coerceIn(0f, 1f / 30f)
    lastFrame = now
    position.advance(seconds)
    press.advance(seconds)
    lean.advance(seconds)
    tint.advance(seconds)

    val p = position.value.coerceIn(0f, 1f)
    val trackWidth = px(metrics.trackWidth)
    val trackHeight = px(metrics.trackHeight)
    val left = (width - trackWidth) / 2f
    val top = (height - trackHeight) / 2f
    track.set(left, top, left + trackWidth, top + trackHeight)
    trackPaint.color = blend(offColor, onColor, tint.value)

    // The thumb: rest size growing to the lens size with the press, widened in the drag direction.
    val grow = press.value.coerceIn(0f, 1.2f)
    val restWidth = px(metrics.thumbWidth)
    val restHeight = px(metrics.thumbHeight)
    val stretch = abs(lean.value) * px(10f)
    val thumbWidth = restWidth + (px(metrics.lensWidth) - restWidth) * grow + stretch
    val thumbHeight = restHeight + (px(metrics.lensHeight) - restHeight) * grow - stretch * 0.3f
    val centerX = left + inset + restWidth / 2f + p * travel + lean.value * px(3f)
    val centerY = track.centerY()
    thumb.set(
      centerX - thumbWidth / 2f,
      centerY - thumbHeight / 2f,
      centerX + thumbWidth / 2f,
      centerY + thumbHeight / 2f,
    )

    try {
      if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU && !GlassCapability.broken) {
        drawGlass(canvas, grow)
      } else {
        drawFlat(canvas, 0f)
      }
    } catch (error: Throwable) {
      GlassCapability.markBroken(error)
      onGlassUnavailable(emptyMap())
      runCatching { drawFlat(canvas, 0f) }
    }

    if (!position.isSettled || !press.isSettled || !lean.isSettled || !tint.isSettled) {
      postInvalidateOnAnimation()
    }
  }

  private fun drawTrack(canvas: Canvas) {
    val radius = track.height() / 2f
    canvas.drawRoundRect(track, radius, radius, trackPaint)
  }

  /** Track and white thumb. Also the whole drawing where the lens can't run. */
  private fun drawFlat(canvas: Canvas, lensAmount: Float) {
    drawTrack(canvas)
    val opacity = (1f - lensAmount).coerceIn(0f, 1f)
    if (opacity <= 0f) return
    val radius = thumb.height() / 2f
    thumbPaint.alpha = (255 * opacity).toInt()
    thumbPaint.setShadowLayer(px(3f), 0f, px(1.5f), Color.argb((40 * opacity).toInt(), 0, 0, 0))
    canvas.drawRoundRect(thumb, radius, radius, thumbPaint)
  }

  @RequiresApi(Build.VERSION_CODES.TIRAMISU)
  private fun drawGlass(canvas: Canvas, grow: Float) {
    val lensAmount = (grow * 1.4f).coerceIn(0f, 1f)
    if (lensAmount <= 0.01f) {
      drawFlat(canvas, 0f)
      return
    }
    val trackRecording = trackNode ?: RenderNode("GlassSwitch.track").also { trackNode = it }
    trackRecording.setPosition(0, 0, width, height)
    val recording = trackRecording.beginRecording(width, height)
    drawTrack(recording)
    trackRecording.endRecording()

    // The white thumb fades out as the lens fades in; the lens casts a soft shadow, as on iOS.
    // The track is translucent, so under the lens it is left out: the lens draws it, magnified,
    // and drawing it twice would darken it.
    val holeRadius = thumb.height() / 2f
    lensHole.rewind()
    lensHole.addRoundRect(thumb, holeRadius, holeRadius, Path.Direction.CW)
    val save = canvas.save()
    if (lensAmount >= 0.99f) canvas.clipOutPath(lensHole)
    canvas.drawRenderNode(trackRecording)
    canvas.restoreToCount(save)
    drawThumbOnly(canvas, lensAmount)
    val lensRadius = thumb.height() / 2f
    lensShadowPaint.setShadowLayer(
      px(8f),
      0f,
      px(3f),
      Color.argb(((if (dark) 90 else 45) * lensAmount).toInt(), 0, 0, 0),
    )
    canvas.drawRoundRect(thumb, lensRadius, lensRadius, lensShadowPaint)

    val shader = lens ?: RuntimeShader(GlassSwitchLensShader).also { lens = it }
    shader.setFloatUniform("center", thumb.centerX(), thumb.centerY())
    shader.setFloatUniform("halfSize", thumb.width() / 2f, thumb.height() / 2f)
    shader.setFloatUniform("radius", thumb.height() / 2f)
    shader.setFloatUniform("amount", lensAmount)
    shader.setFloatUniform("magnify", metrics.magnify)
    shader.setFloatUniform("bandWidth", px(4.5f))
    shader.setFloatUniform("edgeWidth", px(1.2f))
    shader.setFloatUniform("rimColor", 1f, 1f, 1f, if (dark) 0.6f else 0.95f)
    shader.setFloatUniform("edgeDark", if (dark) 0.25f else 0.4f)
    shader.setFloatUniform("frost", 0.04f)

    val node = lensNode ?: RenderNode("GlassSwitch.lens").also { lensNode = it }
    node.setPosition(0, 0, width, height)
    node.setRenderEffect(RenderEffect.createRuntimeShaderEffect(shader, "content"))
    val lensCanvas = node.beginRecording(width, height)
    lensCanvas.drawRenderNode(trackRecording)
    node.endRecording()
    canvas.drawRenderNode(node)
  }

  private fun drawThumbOnly(canvas: Canvas, lensAmount: Float) {
    val opacity = (1f - lensAmount).coerceIn(0f, 1f)
    if (opacity <= 0f) return
    val radius = thumb.height() / 2f
    thumbPaint.alpha = (255 * opacity).toInt()
    thumbPaint.setShadowLayer(px(3f), 0f, px(1.5f), Color.argb((40 * opacity).toInt(), 0, 0, 0))
    canvas.drawRoundRect(thumb, radius, radius, thumbPaint)
  }

  private fun blend(from: Int, to: Int, amount: Float): Int {
    val t = amount.coerceIn(0f, 1f)
    fun channel(shift: Int): Int {
      val a = (from shr shift) and 0xff
      val b = (to shr shift) and 0xff
      return (a + (b - a) * t).toInt()
    }
    return (channel(24) shl 24) or (channel(16) shl 16) or (channel(8) shl 8) or channel(0)
  }

  private companion object {
    const val RevertDelay = 350L
    val LeanFollow = GlassSpringSpec(0.7f, 0.12f)
    val LeanBack = GlassSpringSpec(0.55f, 0.35f)
  }
}
