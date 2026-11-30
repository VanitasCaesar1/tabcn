// Forked from rit3zh/expo-glass-custom-menu at 0021efd (MIT). See packages/glass/NOTICE.
package expo.modules.tabcnglass

import android.content.Context
import android.content.res.Configuration
import android.graphics.Canvas
import android.graphics.Rect
import android.graphics.RectF
import android.graphics.RenderNode
import android.os.Build
import android.os.SystemClock
import android.view.MotionEvent
import android.view.View
import android.view.ViewGroup
import androidx.annotation.RequiresApi
import com.facebook.react.R
import expo.modules.tabcnglass.motion.GlassJelly
import expo.modules.tabcnglass.overlay.GlassBackdrop
import expo.modules.tabcnglass.overlay.GlassMenuOverlay
import expo.modules.tabcnglass.records.GlassMenuConfigRecord
import expo.modules.tabcnglass.records.GlassMenuItemRecord
import expo.modules.tabcnglass.records.GlassTriggerConfigRecord
import expo.modules.tabcnglass.render.GlassRenderer
import expo.modules.tabcnglass.render.GlassSurfaceState
import expo.modules.kotlin.AppContext
import expo.modules.kotlin.viewevent.EventDispatcher
import expo.modules.kotlin.views.ExpoView
import kotlin.math.min

/** The Gaussian field's minimum step, in dp, shared by every renderer. */
internal const val GlassFieldStep = 4f

class GlassMenuAndroidView(context: Context, appContext: AppContext) : ExpoView(context, appContext) {
  private val onItemSelect by EventDispatcher<Map<String, Any?>>()
  private val onMenuOpenChange by EventDispatcher<Map<String, Any?>>()
  private val onGlassUnavailable by EventDispatcher<Map<String, Any?>>()

  private var overlay: GlassMenuOverlay? = null
  private var glassRenderer: Any? = null
  private var contentNode: Any? = null
  private var backdropNode: Any? = null
  private val surfaceCapture = RectF()
  private val backdropArea = RectF()

  /** Where this view's resting glass last drew, shadow included, in local coordinates; empty
   * before the first draw. The backdrop walk culls by it. */
  internal val drawnArea: RectF get() = backdropArea
  private val deformed = RectF()
  private val limitsRect = Rect()
  private var contentLeft = 0f
  private var contentTop = 0f
  private var lastCaptureWidth = 0f
  private var lastCaptureHeight = 0f
  private var menuActive = false
  private val density = resources.displayMetrics.density
  internal val jelly = GlassJelly()
  private var pressX = 0f
  private var pressY = 0f
  private var pressTime = 0L
  internal val placement = RectF()
  internal var placementAlpha = -1f
  internal var triggerConfig = GlassTriggerConfigRecord()
    set(value) {
      field = value
      refreshDrawing()
    }
  internal var config = GlassMenuConfigRecord()
    set(value) {
      field = value
      refreshDrawing()
    }

  internal val surfaceState = GlassSurfaceState()
  internal var items: List<GlassMenuItemRecord> = emptyList()
    set(value) {
      field = value
      overlay?.menuSession?.takeIf { it.anchor === this }?.refreshItems()
    }
  internal var glass = true
    set(value) {
      field = value
      refreshDrawing()
    }
  internal var cornerRadius: Float? = null
    set(value) {
      field = value
      refreshDrawing()
    }
  internal var colorScheme = "auto"
    set(value) {
      field = value
      refreshDrawing()
    }
  internal var menuWidth: Float? = null
  internal var fontFamily: String? = null
  internal var alignment = "auto"

  private val supportsGlass get() = GlassCapability.apiSupportsGlass

  internal val drawsGlass get() = glass && supportsGlass

  // The overlay draws this view's children only while its menu is open; at rest the view draws
  // its own glass and content in the page (docs/designs/android-glass-in-page.md).
  private val overlayDrawsChildren get() = supportsGlass && overlay != null && menuActive

  init {
    setWillNotDraw(false)
    // The shadow and the press swell reach past the bounds; ExpoView (a LinearLayout) would clip them.
    clipChildren = false
  }

  override fun onConfigurationChanged(newConfig: Configuration?) {
    super.onConfigurationChanged(newConfig)
    if (colorScheme == "auto") refreshDrawing()
  }

  override fun onAttachedToWindow() {
    super.onAttachedToWindow()
    val root = rootView as? ViewGroup ?: return
    overlay = GlassMenuOverlay.obtain(root).also { it.register(this) }
    refreshDrawing()
  }

  override fun onDetachedFromWindow() {
    overlay?.unregister(this)
    overlay = null
    menuActive = false
    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) releaseGraphics()
    super.onDetachedFromWindow()
  }

  @RequiresApi(Build.VERSION_CODES.TIRAMISU)
  private fun releaseGraphics() {
    (glassRenderer as? GlassRenderer)?.release()
    glassRenderer = null
    (contentNode as? RenderNode)?.discardDisplayList()
    contentNode = null
    (backdropNode as? RenderNode)?.discardDisplayList()
    backdropNode = null
  }

  private fun refreshDrawing() {
    invalidate()
    overlay?.invalidate()
  }

  override fun dispatchTouchEvent(event: MotionEvent): Boolean {
    if (event.actionMasked == MotionEvent.ACTION_DOWN) {
      pressX = event.x
      pressY = event.y
      pressTime = SystemClock.uptimeMillis()
    }
    if (drawsGlass) {
      when (event.actionMasked) {
        MotionEvent.ACTION_DOWN -> {
          jelly.down(event.x, event.y)
          overlay?.requestFrame()
        }
        MotionEvent.ACTION_MOVE -> {
          jelly.move(event.x, event.y)
          overlay?.requestFrame()
        }
        MotionEvent.ACTION_UP, MotionEvent.ACTION_CANCEL -> {
          jelly.release()
          overlay?.requestFrame()
        }
      }
    }
    return super.dispatchTouchEvent(event)
  }

  internal fun applyLight(state: GlassSurfaceState, origin: RectF, opacity: Float) {
    val glow = jelly.glowValue * opacity * triggerConfig.shine
    state.pressX = origin.left + jelly.lightPositionX
    state.pressY = origin.top + jelly.lightPositionY
    state.pressRadius = LightRadius * density
    state.poolGain = LightPool * glow
    state.pressLift = LightLift * glow
    state.rimLift = LightRimLift * glow
  }

  override fun onMeasure(widthMeasureSpec: Int, heightMeasureSpec: Int) {
    setMeasuredDimension(MeasureSpec.getSize(widthMeasureSpec), MeasureSpec.getSize(heightMeasureSpec))
  }

  override fun onLayout(changed: Boolean, l: Int, t: Int, r: Int, b: Int) = Unit

  private fun iconHost(): ViewGroup? {
    for (index in 0 until childCount) {
      val child = getChildAt(index)
      if (child.getTag(R.id.view_tag_native_id) == IconHostId) return child as? ViewGroup
    }
    return null
  }

  internal fun iconView(slot: Int): View? = iconHost()?.getChildAt(slot)

  override fun drawChild(canvas: Canvas, child: View, drawingTime: Long): Boolean {
    if (child.getTag(R.id.view_tag_native_id) == IconHostId) return false
    return super.drawChild(canvas, child, drawingTime)
  }

  override fun dispatchDraw(canvas: Canvas) {
    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU && drawsGlass && !menuActive) {
      if (GlassBackdrop.recording) {
        // Never re-record glass while another surface records its backdrop.
        if (!replayInBackdrop(canvas)) super.dispatchDraw(canvas)
        return
      }
      if (drawRestingGlass(canvas)) return
    }
    if (overlayDrawsChildren) return
    super.dispatchDraw(canvas)
  }

  /** While another surface records its backdrop: this view's last glass and content, re-recording nothing. */
  @RequiresApi(Build.VERSION_CODES.TIRAMISU)
  private fun replayInBackdrop(canvas: Canvas): Boolean {
    if (!drawRecordedGlass(canvas)) return false
    val content = contentNode as? RenderNode ?: return true
    val save = canvas.save()
    canvas.translate(contentLeft, contentTop)
    canvas.drawRenderNode(content)
    canvas.restoreToCount(save)
    return true
  }

  /**
   * This view inside a neighbour's backdrop, without its glass: its shadow, a flat fill of its face
   * and tint, then its children, drawn by [children] (with the content's jelly offset and scale
   * applied). Its real glass would refer to its own backdrop, which refers to its neighbours' glass,
   * and so on; the render thread walks every reference, so a list of glass rows cost about 2^rows
   * (docs/designs/android-glass-in-page.md, "Neighbours in a backdrop").
   */
  @RequiresApi(Build.VERSION_CODES.TIRAMISU)
  internal fun drawInBackdrop(canvas: Canvas, children: (Canvas) -> Unit) {
    // The overlay draws the open menu's trigger; the page draws nothing there.
    if (menuActive) return
    val save = canvas.save()
    if (drawsGlass && (glassRenderer as? GlassRenderer)?.drawStandIn(canvas) == true) {
      val content = contentNode as? RenderNode
      canvas.translate(contentLeft, contentTop)
      canvas.scale(content?.scaleX ?: 1f, content?.scaleY ?: 1f)
    }
    children(canvas)
    canvas.restoreToCount(save)
  }

  /** The menu's icon host, a child this view never draws. */
  internal fun isIconHost(child: View): Boolean = child.getTag(R.id.view_tag_native_id) == IconHostId

  /** This view's last recorded shadow and glass (the walk replays a glass ancestor this way). */
  @RequiresApi(Build.VERSION_CODES.TIRAMISU)
  internal fun drawRecordedGlass(canvas: Canvas): Boolean =
    drawsGlass && !menuActive && (glassRenderer as? GlassRenderer)?.drawRecorded(canvas) == true

  /**
   * Draws the resting glass in the page: shadow and glass first, outside ExpoView's padding-box clip,
   * then the content scaled with the jelly. False when glass can't be drawn (the caller then draws
   * the children plainly).
   */
  @RequiresApi(Build.VERSION_CODES.TIRAMISU)
  private fun drawRestingGlass(canvas: Canvas): Boolean {
    if (GlassCapability.broken || !canvas.isHardwareAccelerated || width == 0 || height == 0) return false
    return try {
      val state = surfaceState
      prepareState(state)
      val renderer = renderer(density)
      renderer.prepare(state)
      limitsRect.set(
        kotlin.math.floor(backdropArea.left).toInt(), kotlin.math.floor(backdropArea.top).toInt(),
        kotlin.math.ceil(backdropArea.right).toInt(), kotlin.math.ceil(backdropArea.bottom).toInt(),
      )
      renderer.drawGlass(canvas, backdrop(), state, limitsRect)
      if (renderer.warmPipelines(canvas)) post { invalidate() }
      val content = recordContent()
      content.alpha = 1f
      content.setScaleX(state.incoming.width() / width)
      content.setScaleY(state.incoming.height() / height)
      contentLeft = state.incoming.left
      contentTop = state.incoming.top
      val save = canvas.save()
      canvas.translate(contentLeft, contentTop)
      canvas.drawRenderNode(content)
      canvas.restoreToCount(save)
      true
    } catch (error: Throwable) {
      overlay?.glassFailed(error) ?: GlassCapability.markBroken(error)
      false
    }
  }

  /** The resting surface state in local coordinates; also sets the capture and backdrop areas. */
  @RequiresApi(Build.VERSION_CODES.TIRAMISU)
  private fun prepareState(state: GlassSurfaceState) {
    state.incoming.set(0f, 0f, width.toFloat(), height.toFloat())
    state.lockedFieldStep = 0f
    jelly.deformControl(state.incoming, density, triggerConfig.jelly)
    surfaceCapture.set(0f, 0f, width.toFloat(), height.toFloat())
    surfaceCapture.union(state.incoming)
    surfaceCapture.inset(-RestCaptureMargin * density, -RestCaptureMargin * density)
    state.captureBounds.set(surfaceCapture)
    val radius = cornerRadiusPx(state.incoming)
    state.radiusX = radius
    state.radiusY = radius
    state.hasSource = false
    state.smoothing = 0f
    state.lensHeight = 0f
    state.lensAmount = 0f
    state.materialProgress = 0f
    // The view system applies every ancestor's opacity to this drawing.
    state.surfaceOpacity = 1f
    state.dark = isDark()
    state.config = config
    state.trigger = triggerConfig
    deformed.set(0f, 0f, 0f, 0f)
    applyLight(state, deformed, 1f)
    val guard = renderer(density).guardPx(state)
    backdropArea.set(surfaceCapture)
    backdropArea.inset(-guard, -guard)
  }

  @RequiresApi(Build.VERSION_CODES.TIRAMISU)
  private fun backdrop(): RenderNode =
    backdropNode as? RenderNode ?: RenderNode("GlassMenu.backdrop").also { backdropNode = it }

  /**
   * Re-records this view's backdrop: what the window draws before it. Called by the overlay after
   * the page has drawn, every frame the window draws. The view's display list refers to the node, so
   * this needs no invalidation unless the area's size changed.
   */
  @RequiresApi(Build.VERSION_CODES.TIRAMISU)
  internal fun recordBackdrop(glassTrees: Set<View>) {
    if (!drawsGlass || width == 0 || height == 0) return
    prepareState(surfaceState)
    val node = backdrop()
    val session = overlay?.menuSession?.anchor
    if (!GlassBackdrop.record(this, node, backdropArea, isDark(), session, glassTrees)) node.discardDisplayList()
    if (backdropArea.width() != lastCaptureWidth || backdropArea.height() != lastCaptureHeight) {
      lastCaptureWidth = backdropArea.width()
      lastCaptureHeight = backdropArea.height()
      invalidate()
    }
  }

  @RequiresApi(Build.VERSION_CODES.TIRAMISU)
  internal fun recordContent(): RenderNode {
    val node = contentNode as? RenderNode ?: RenderNode("GlassMenu.trigger").also { contentNode = it }
    node.setPosition(0, 0, width, height)
    node.setPivotX(0f)
    node.setPivotY(0f)
    node.setScaleX(1f)
    node.setScaleY(1f)
    node.setTranslationX(0f)
    node.setTranslationY(0f)
    node.setRenderEffect(null)
    val recording = node.beginRecording(width, height)
    super.dispatchDraw(recording)
    node.endRecording()
    return node
  }

  @RequiresApi(Build.VERSION_CODES.TIRAMISU)
  internal fun renderer(pixelDensity: Float): GlassRenderer =
    glassRenderer as? GlassRenderer ?: GlassRenderer(pixelDensity, pixelDensity * GlassFieldStep).also { glassRenderer = it }

  internal fun isDark(): Boolean = when (colorScheme) {
    "dark" -> true
    "light" -> false
    else -> resources.configuration.uiMode and Configuration.UI_MODE_NIGHT_MASK == Configuration.UI_MODE_NIGHT_YES
  }

  internal fun cornerRadiusPx(bounds: RectF): Float {
    val capsule = min(bounds.width(), bounds.height()) / 2f
    return min(cornerRadius?.times(density) ?: capsule, capsule)
  }

  internal fun effectiveAlpha(): Float {
    var result = 1f
    var current: View? = this
    while (current != null) {
      result *= current.alpha
      current = current.parent as? View
    }
    return result
  }

  fun open(x: Double?, y: Double?, width: Double?, height: Double?) {
    val target = overlay ?: return
    if (items.isEmpty() || this.width == 0 || this.height == 0) return
    if (menuActive && target.menuSession?.expanded == true) return
    val pressed = if (followsPress) pressedRect(target) else null
    val through = pressed ?: if (x != null && y != null && width != null && height != null) {
      RectF(
        (x * density).toFloat(), (y * density).toFloat(),
        ((x + width) * density).toFloat(), ((y + height) * density).toFloat(),
      )
    } else null
    menuActive = true
    target.open(this, through)
    invalidate()
  }

  internal val followsPress get() = triggerConfig.morphOrigin == MorphFromPress

  private fun pressedRect(target: GlassMenuOverlay): RectF? {
    if (SystemClock.uptimeMillis() - pressTime > PressMemory) return null
    val bounds = RectF()
    target.anchorRect(this, bounds)
    val half = min(bounds.height() / 2f, PressRadius * density)
    val centerX = (bounds.left + pressX).coerceIn(bounds.left + half, bounds.right - half)
    val centerY = (bounds.top + pressY).coerceIn(bounds.top + half, bounds.bottom - half)
    return RectF(centerX - half, centerY - half, centerX + half, centerY + half)
  }

  fun close() {
    overlay?.takeIf { it.menuSession?.anchor === this }?.requestClose()
  }

  internal fun notifySelect(item: GlassMenuItemRecord, index: Int) {
    onItemSelect(mapOf("id" to item.id, "index" to index, "title" to item.title))
  }

  internal fun notifyGlassUnavailable() {
    onGlassUnavailable(emptyMap())
    refreshDrawing()
  }

  internal fun notifyOpenChange(open: Boolean) {
    onMenuOpenChange(mapOf("open" to open))
  }

  internal fun onSessionFinished() {
    menuActive = false
    invalidate()
  }

  private companion object {
    const val RestCaptureMargin = 16f
    const val IconHostId = "tabcn-menu-icons"
    const val PressMemory = 1000L
    const val MorphFromPress = "press"
    const val PressRadius = 22f
    const val LightRadius = 38f
    const val LightLift = .055f
    const val LightPool = .07f
    const val LightRimLift = .3f
  }
}
