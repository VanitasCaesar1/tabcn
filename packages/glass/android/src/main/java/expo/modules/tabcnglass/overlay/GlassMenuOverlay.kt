// Forked from rit3zh/expo-glass-custom-menu at 0021efd (MIT). See packages/glass/NOTICE.
package expo.modules.tabcnglass.overlay

import android.content.Context
import android.graphics.Canvas
import android.graphics.Color
import android.graphics.Rect
import android.graphics.RectF
import android.graphics.RenderNode
import android.os.Build
import android.os.Bundle
import android.os.Trace
import android.provider.Settings
import android.view.Choreographer
import android.view.HapticFeedbackConstants
import android.view.KeyEvent
import android.view.MotionEvent
import android.view.View
import android.view.ViewGroup
import android.view.ViewTreeObserver
import android.view.WindowInsets
import android.window.OnBackInvokedCallback
import android.window.OnBackInvokedDispatcher
import androidx.annotation.RequiresApi
import androidx.core.view.ViewCompat
import androidx.core.view.accessibility.AccessibilityNodeInfoCompat
import androidx.customview.widget.ExploreByTouchHelper
import expo.modules.tabcnglass.GlassCapability
import expo.modules.tabcnglass.GlassFieldStep
import expo.modules.tabcnglass.GlassMenuAndroidView
import expo.modules.tabcnglass.render.GlassRenderer
import java.util.WeakHashMap
import kotlin.math.min

internal class GlassMenuOverlay private constructor(
  context: Context,
  private val root: ViewGroup,
) : View(context), ViewTreeObserver.OnPreDrawListener, Choreographer.FrameCallback {
  private val anchors = ArrayList<GlassMenuAndroidView>()

  /** Every glass view in the window and all its ancestors, rebuilt each time backdrops are recorded. */
  private val glassTrees = HashSet<View>()
  private val density = resources.displayMetrics.density
  private val limits = Rect()
  private val location = IntArray(2)
  private val visible = Rect()
  private val probe = RectF()
  private val supportsGlass = Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU
  private val backdrop: RenderNode? = if (supportsGlass) RenderNode("GlassMenu.backdrop") else null
  private var session: GlassMenuSession? = null
  private var framePending = false
  private var lastFrameNanos = 0L
  private val accessibility = MenuAccessibility()
  private var backCallback: Any? = null
  private var animationScale = 1f
  private var startupFrames = 0
  private var sessionRendererRef: Any? = null
  private val handoffClip = RectF()

  init {
    setWillNotDraw(false)
    isClickable = false
    importantForAccessibility = IMPORTANT_FOR_ACCESSIBILITY_NO
    ViewCompat.setAccessibilityDelegate(this, accessibility)
  }

  val menuSession get() = session

  fun register(anchor: GlassMenuAndroidView) {
    if (anchor !in anchors) anchors.add(anchor)
    invalidate()
  }

  fun unregister(anchor: GlassMenuAndroidView) {
    // An anchor also detaches without unmounting (an inactive tab, a recycled row): JS keeps its
    // menu's open state until told.
    if (session?.anchor === anchor) finishSession(notify = true)
    anchors.remove(anchor)
    if (anchors.isEmpty() && !root.isAttachedToWindow) {
      // A detached root runs posted work only if it attaches again: remove the overlay now, or the
      // map would keep the closed window.
      overlays.remove(root)
      root.removeView(this)
    } else if (anchors.isEmpty()) {
      root.post {
        if (anchors.isEmpty()) {
          overlays.remove(root)
          root.removeView(this)
        }
      }
    } else {
      invalidate()
    }
  }

  override fun onAttachedToWindow() {
    super.onAttachedToWindow()
    viewTreeObserver.addOnPreDrawListener(this)
  }

  override fun onDetachedFromWindow() {
    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
      (sessionRendererRef as? GlassRenderer)?.release()
      sessionRendererRef = null
    }
    viewTreeObserver.removeOnPreDrawListener(this)
    Choreographer.getInstance().removeFrameCallback(this)
    framePending = false
    super.onDetachedFromWindow()
  }

  override fun onPreDraw(): Boolean {
    // Upstream checked this on every frame. Nothing is recorded while no menu is open and
    // no trigger is drawn as glass, so there is nothing to invalidate either.
    if (!needsBackdrop()) return true
    if (backdropChanged() or anchorsMoved()) invalidate()
    return true
  }

  private fun needsBackdrop(): Boolean =
    session != null || anchors.any { it.drawsGlass }

  private fun backdropChanged(): Boolean {
    for (index in 0 until root.childCount) {
      val child = root.getChildAt(index)
      if (child !== this && child.isDirty) return true
    }
    return false
  }

  private fun anchorsMoved(): Boolean {
    var moved = false
    for (anchor in anchors) {
      if (!anchor.drawsGlass && session?.anchor !== anchor) continue
      anchorRect(anchor, probe)
      val alpha = if (anchor.isShown) anchor.effectiveAlpha() else 0f
      if (probe != anchor.placement || alpha != anchor.placementAlpha) {
        anchor.placement.set(probe)
        anchor.placementAlpha = alpha
        moved = true
      }
    }
    return moved
  }

  override fun onDraw(canvas: Canvas) {
    limits.set(0, 0, width, height)
    val active = session
    if (!supportsGlass || GlassCapability.broken || !canvas.isHardwareAccelerated) {
      active?.drawFallback(canvas)
      return
    }
    if (!needsBackdrop()) return
    try {
      // Resting surfaces draw their own glass in the page. This view is the root's last child, so
      // it runs after the page has drawn (after every scroll view's fling step) and before the frame
      // is synced: re-record each surface's backdrop here so it is current this frame.
      Trace.beginSection("GlassBackdrops")
      try {
        recordBackdrops(active)
      } finally {
        Trace.endSection()
      }
      if (active != null) drawSession(canvas, active)
    } catch (error: Throwable) {
      glassFailed(error)
      runCatching { active?.drawFallback(canvas) }
    }
  }

  /**
   * A shader or driver failure must not take the app down. Turn glass off for the process, tell
   * every anchor so JS can remount PanelUI's controls, and draw flat until then.
   */
  fun glassFailed(error: Throwable) {
    GlassCapability.markBroken(error)
    anchors.toList().forEach { it.notifyGlassUnavailable() }
    invalidate()
  }

  @RequiresApi(Build.VERSION_CODES.TIRAMISU)
  private fun recordBackdrops(active: GlassMenuSession?) {
    glassTrees.clear()
    for (anchor in anchors) {
      var view: View? = anchor
      while (view != null && glassTrees.add(view)) view = view.parent as? View
    }
    for (anchor in anchors.toList()) {
      if (!anchor.drawsGlass || anchor === active?.anchor || !anchor.isShown) continue
      if (!anchor.getGlobalVisibleRect(visible) || anchor.effectiveAlpha() <= 0f) continue
      anchor.recordBackdrop(glassTrees)
    }
  }

  @RequiresApi(Build.VERSION_CODES.TIRAMISU)
  private fun drawSession(canvas: Canvas, active: GlassMenuSession) {
    val node = backdrop ?: return
    node.setPosition(limits)
    val recording = node.beginRecording(width, height)
    recording.drawColor(if (anchors.firstOrNull()?.isDark() != false) Color.BLACK else Color.WHITE)
    root.background?.draw(recording)
    for (index in 0 until root.childCount) {
      val child = root.getChildAt(index)
      if (child !== this && child.visibility == VISIBLE && child.id != android.R.id.statusBarBackground &&
        child.id != android.R.id.navigationBarBackground
      ) child.draw(recording)
    }
    node.endRecording()
    val renderer = sessionRenderer()
    if (renderer.warmPipelines(canvas)) post { invalidate() }
    // While the menu is still the trigger's shape, clip it as the trigger is clipped in the page,
    // so a partly scrolled-out trigger doesn't pop out of its scroll view.
    val save = canvas.save()
    if (active.handoff && GlassBackdrop.ancestorClip(active.anchor, handoffClip)) {
      getLocationInWindow(location)
      handoffClip.offset(-location[0].toFloat(), -location[1].toFloat())
      canvas.clipRect(handoffClip)
    }
    active.draw(canvas, node, limits)
    canvas.restoreToCount(save)
  }

  /** One renderer for menu sessions, separate from every trigger's. */
  @RequiresApi(Build.VERSION_CODES.TIRAMISU)
  fun sessionRenderer(): GlassRenderer =
    sessionRendererRef as? GlassRenderer ?: GlassRenderer(density, density * GlassFieldStep).also { sessionRendererRef = it }

  /**
   * Where the anchor is drawn, in this overlay's coordinates, with every ancestor's transform
   * applied. `getLocationInWindow` moves only the top-left corner through a scale, so a panel
   * zooming in (a dialog growing from 110%) drew its glass at full size, sliding into place.
   */
  fun anchorRect(anchor: View, out: RectF) {
    out.set(0f, 0f, anchor.width.toFloat(), anchor.height.toFloat())
    var view: View = anchor
    while (true) {
      if (!view.matrix.isIdentity) view.matrix.mapRect(out)
      out.offset(view.left.toFloat(), view.top.toFloat())
      val parent = view.parent as? View ?: break
      out.offset(-parent.scrollX.toFloat(), -parent.scrollY.toFloat())
      view = parent
    }
    getLocationInWindow(location)
    out.offset(-location[0].toFloat(), -location[1].toFloat())
  }

  fun open(anchor: GlassMenuAndroidView, through: RectF?) {
    if (session?.anchor !== anchor) finishSession(notify = true)
    val current = session
    if (current != null) {
      current.reopen()
    } else {
      session = GlassMenuSession(this, anchor, density, supportsGlass, through, width, height, insets())
    }
    startupFrames = StartupFrames
    isFocusable = true
    isFocusableInTouchMode = true
    requestFocus()
    registerBack()
    importantForAccessibility = IMPORTANT_FOR_ACCESSIBILITY_YES
    accessibility.invalidateRoot()
    anchor.notifyOpenChange(true)
    requestFrame()
    invalidate()
  }

  private fun insets(): Rect {
    val window = rootWindowInsets ?: return Rect()
    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
      val insets = window.getInsets(WindowInsets.Type.systemBars())
      return Rect(insets.left, insets.top, insets.right, insets.bottom)
    }
    @Suppress("DEPRECATION")
    return Rect(window.systemWindowInsetLeft, window.systemWindowInsetTop, window.systemWindowInsetRight, window.systemWindowInsetBottom)
  }

  fun requestClose() {
    val active = session ?: return
    if (!active.expanded) return
    active.close()
    releaseInput()
    active.anchor.notifyOpenChange(false)
    requestFrame()
  }

  private fun releaseInput() {
    clearFocus()
    isFocusable = false
    isFocusableInTouchMode = false
    unregisterBack()
    importantForAccessibility = IMPORTANT_FOR_ACCESSIBILITY_NO
  }

  private fun finishSession(notify: Boolean) {
    val active = session ?: return
    active.release()
    session = null
    releaseInput()
    if (notify && active.expanded) active.anchor.notifyOpenChange(false)
    active.anchor.onSessionFinished()
    invalidate()
  }

  fun requestFrame() {
    if (framePending || !isAttachedToWindow) return
    framePending = true
    lastFrameNanos = 0L
    animationScale = Settings.Global.getFloat(context.contentResolver, Settings.Global.ANIMATOR_DURATION_SCALE, 1f)
    Choreographer.getInstance().postFrameCallback(this)
  }

  override fun doFrame(frameTimeNanos: Long) {
    framePending = false
    val scale = animationScale
    val interval = 1f / (display?.refreshRate ?: DefaultRefreshRate).coerceAtLeast(MinimumRefreshRate)
    val elapsed = if (lastFrameNanos == 0L) interval / 2f else (frameTimeNanos - lastFrameNanos) / 1_000_000_000f
    val limit = interval * (if (startupFrames > 0) 1f else MaxSkippedFrames)
    startupFrames = (startupFrames - 1).coerceAtLeast(0)
    val seconds = if (scale == 0f) 10f else min(elapsed, limit) / scale
    lastFrameNanos = frameTimeNanos
    var running = false
    for (anchor in anchors) {
      // Pressed glass is drawn in the page now: redraw each surface whose jelly was moving at the
      // start of this frame, so the frame it comes to rest in is drawn too.
      val moving = !anchor.jelly.isSettled
      anchor.jelly.advance(seconds * anchor.config.speed)
      if (moving) anchor.invalidate()
      if (!anchor.jelly.isSettled) running = true
    }
    val active = session
    if (active != null) {
      val speed = active.anchor.config.speed
      if (active.tick(seconds * speed)) finishSession(notify = false) else running = running || active.needsFrame
    }
    invalidate()
    if (running) {
      framePending = true
      Choreographer.getInstance().postFrameCallback(this)
    }
  }

  override fun onSizeChanged(w: Int, h: Int, oldw: Int, oldh: Int) {
    super.onSizeChanged(w, h, oldw, oldh)
    if (oldw != 0 && oldh != 0) finishSession(notify = true)
  }

  override fun onTouchEvent(event: MotionEvent): Boolean {
    val active = session ?: return false
    if (!active.expanded) return false
    active.onTouch(event)
    requestFrame()
    return true
  }

  fun hapticTick() {
    val constant = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.UPSIDE_DOWN_CAKE) {
      HapticFeedbackConstants.SEGMENT_FREQUENT_TICK
    } else {
      HapticFeedbackConstants.CLOCK_TICK
    }
    performHapticFeedback(constant)
  }

  override fun dispatchKeyEvent(event: KeyEvent): Boolean {
    if (session?.expanded == true && event.keyCode == KeyEvent.KEYCODE_BACK) {
      if (event.action == KeyEvent.ACTION_UP) requestClose()
      return true
    }
    return super.dispatchKeyEvent(event)
  }

  private fun registerBack() {
    if (Build.VERSION.SDK_INT < Build.VERSION_CODES.TIRAMISU || backCallback != null) return
    val dispatcher = findOnBackInvokedDispatcher() ?: return
    val callback = OnBackInvokedCallback { requestClose() }
    dispatcher.registerOnBackInvokedCallback(OnBackInvokedDispatcher.PRIORITY_OVERLAY, callback)
    backCallback = callback
  }

  private fun unregisterBack() {
    if (Build.VERSION.SDK_INT < Build.VERSION_CODES.TIRAMISU) return
    val callback = backCallback as? OnBackInvokedCallback ?: return
    findOnBackInvokedDispatcher()?.unregisterOnBackInvokedCallback(callback)
    backCallback = null
  }

  override fun dispatchHoverEvent(event: MotionEvent): Boolean =
    accessibility.dispatchHoverEvent(event) || super.dispatchHoverEvent(event)

  private inner class MenuAccessibility : ExploreByTouchHelper(this) {
    override fun getVirtualViewAt(x: Float, y: Float): Int =
      session?.rowIndexAt(x, y)?.takeIf { it >= 0 } ?: INVALID_ID

    override fun getVisibleVirtualViews(ids: MutableList<Int>) {
      session?.accessibleRows()?.forEach { ids.add(it.index) }
    }

    override fun onPopulateNodeForVirtualView(id: Int, node: AccessibilityNodeInfoCompat) {
      val row = session?.accessibleRows()?.firstOrNull { it.index == id }
      node.text = row?.item?.title ?: ""
      node.className = "android.widget.Button"
      node.isCheckable = row?.item?.checked != null
      node.isChecked = row?.item?.checked == true
      node.isEnabled = row?.selectable == true
      node.isClickable = row?.selectable == true
      if (row?.selectable == true) node.addAction(AccessibilityNodeInfoCompat.ACTION_CLICK)
      val bounds = session?.screenRect(row) ?: Rect(0, 0, 1, 1)
      @Suppress("DEPRECATION")
      node.setBoundsInParent(bounds)
    }

    override fun onPerformActionForVirtualView(id: Int, action: Int, arguments: Bundle?): Boolean {
      if (action != AccessibilityNodeInfoCompat.ACTION_CLICK) return false
      session?.select(id) ?: return false
      return true
    }
  }

  companion object {
    private const val DefaultRefreshRate = 60f
    private const val MinimumRefreshRate = 30f
    private const val MaxSkippedFrames = 2.5f
    private const val StartupFrames = 4

    private val overlays = WeakHashMap<ViewGroup, GlassMenuOverlay>()

    fun obtain(root: ViewGroup): GlassMenuOverlay = overlays.getOrPut(root) {
      GlassMenuOverlay(root.context, root).also { overlay ->
        root.post {
          if (overlay.parent == null && overlay.anchors.isNotEmpty()) {
            root.addView(overlay, ViewGroup.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT))
          }
        }
      }
    }
  }
}
