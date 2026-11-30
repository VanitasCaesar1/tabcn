package expo.modules.tabcnglass.overlay

import android.graphics.Canvas
import android.graphics.Color
import android.graphics.Matrix
import android.graphics.RectF
import android.graphics.RenderNode
import android.os.Build
import android.view.View
import android.view.ViewGroup
import android.widget.HorizontalScrollView
import android.widget.ScrollView
import androidx.annotation.RequiresApi
import com.facebook.react.uimanager.ReactOverflowView
import com.facebook.react.views.view.ReactViewGroup
import expo.modules.tabcnglass.GlassMenuAndroidView
import kotlin.math.ceil
import kotlin.math.floor

/**
 * Records what the window draws before a glass surface, in the surface's own coordinates, so the
 * surface can draw its glass in the page (docs/designs/android-glass-in-page.md, "The backdrop").
 *
 * The walk goes from the window's root down to the target. Ancestors are re-recorded (their
 * backgrounds, and their glass if they are resting surfaces); every view drawn before the target is
 * drawn with `View.draw`, which records its own drawing and refers to its children's display lists.
 * Nothing the walk refers to can contain the target, so the display lists form no cycle.
 *
 * UI thread only.
 */
@RequiresApi(Build.VERSION_CODES.TIRAMISU)
internal object GlassBackdrop {
  /** True while a backdrop is being recorded: glass views then replay their glass instead of
   * re-recording it. */
  var recording = false
    private set

  private val path = ArrayList<View>()
  private val inverse = Matrix()
  private val window = Matrix()
  private val childMatrix = Matrix()
  private val captureWindow = RectF()
  private val clipWindow = RectF()
  private val scratch = RectF()
  /** True when no part of the capture area can show: every sibling is culled. */
  private var culled = false

  /** One matrix per depth for the walk down the path, and one per depth for [reaches]. */
  private val pathMatrices = ArrayList<Matrix>()
  private val reachMatrices = ArrayList<Matrix>()
  private val drawMatrices = ArrayList<Matrix>()

  /** Glass views and their ancestors (see [drawView]); set for the length of one [record]. */
  private var trees: Set<View> = emptySet()
  private val orders = ArrayList<ArrayList<View>>()

  /**
   * Records [target]'s backdrop into [node]. [capture] is in the target's local coordinates and
   * already includes the renderer's blur guard. False, with nothing recorded, when the target's
   * window transform can't be inverted (an ancestor at zero scale).
   */
  fun record(
    target: View, node: RenderNode, capture: RectF, dark: Boolean, session: View?, glassTrees: Set<View>,
  ): Boolean {
    windowMatrix(target, window)
    if (!window.invert(inverse)) return false
    val left = floor(capture.left).toInt()
    val top = floor(capture.top).toInt()
    val right = ceil(capture.right).toInt()
    val bottom = ceil(capture.bottom).toInt()
    if (right <= left || bottom <= top) return false
    window.mapRect(captureWindow, capture)
    val slack = CullSlack * target.resources.displayMetrics.density
    captureWindow.inset(-slack, -slack)
    // Nothing outside the target's clipping ancestors can show in its glass.
    culled = !ancestorClip(target, clipWindow) || !captureWindow.intersect(clipWindow)

    path.clear()
    var view: View? = target
    while (view != null) {
      path.add(0, view)
      view = view.parent as? View
    }

    trees = glassTrees
    node.setPosition(left, top, right, bottom)
    val canvas = node.beginRecording(right - left, bottom - top)
    recording = true
    try {
      canvas.translate(-left.toFloat(), -top.toFloat())
      canvas.concat(inverse)
      canvas.drawColor(if (dark) Color.BLACK else Color.WHITE)
      matrixAt(pathMatrices, 0).reset()
      recordBehind(canvas, 0, target, session)
    } finally {
      recording = false
      trees = emptySet()
      // Hold no views past the recording: a closed window's tree would stay reachable until the
      // next one.
      path.clear()
      for (order in orders) order.clear()
      node.endRecording()
    }
    return true
  }

  /** Maps [target]'s local coordinates to the window's, the transforms the walk applies on the way down. */
  fun windowMatrix(target: View, out: Matrix) {
    out.reset()
    var view = target
    while (true) {
      if (!view.matrix.isIdentity) out.postConcat(view.matrix)
      val parent = view.parent as? View
      out.postTranslate(
        (view.left - (parent?.scrollX ?: 0)).toFloat(),
        (view.top - (parent?.scrollY ?: 0)).toFloat(),
      )
      view = parent ?: break
    }
  }

  /**
   * The part of the window [target] can show, by the same clipping rules as the walk, in window
   * coordinates. False when none of it is visible.
   */
  fun ancestorClip(target: View, out: RectF): Boolean {
    out.set(-Float.MAX_VALUE, -Float.MAX_VALUE, Float.MAX_VALUE, Float.MAX_VALUE)
    var parent = target.parent as? View
    while (parent != null) {
      if (parent is ViewGroup && clips(parent)) {
        windowMatrix(parent, scratchMatrix)
        scratch.set(0f, 0f, parent.width.toFloat(), parent.height.toFloat())
        scratchMatrix.mapRect(scratch)
        if (!out.intersect(scratch)) return false
      }
      parent = parent.parent as? View
    }
    return true
  }

  private val scratchMatrix = Matrix()

  /** How far, in dp, views may draw past their bounds and still be kept (shadows). */
  private const val CullSlack = 24f

  /** Draws, into [canvas] (in `path[depth]`'s coordinates), everything `path[depth]` draws before the target. */
  private fun recordBehind(canvas: Canvas, depth: Int, target: View, session: View?) {
    val group = path[depth]
    group.background?.draw(canvas)
    if (group !== target && group is GlassMenuAndroidView && group !== session) group.drawRecordedGlass(canvas)
    if (group !is ViewGroup) return
    clip(canvas, group)
    val next = path[depth + 1]
    val groupToWindow = pathMatrices[depth]
    for (child in drawingOrder(group, depth)) {
      if (child === next) {
        if (child === target) return
        val save = canvas.save()
        transform(canvas, child, group)
        childToWindow(matrixAt(pathMatrices, depth + 1), groupToWindow, child, group)
        recordBehind(canvas, depth + 1, target, session)
        canvas.restoreToCount(save)
        return
      }
      if (culled || child.visibility != View.VISIBLE || child.alpha <= 0f || child is GlassMenuOverlay) continue
      childToWindow(childMatrix, groupToWindow, child, group)
      drawChild(canvas, child, group, childMatrix, 0)
    }
  }

  /** Draws [child] of [group], with [toWindow] mapping the child to the window, unless it is culled. */
  private fun drawChild(canvas: Canvas, child: View, group: ViewGroup, toWindow: Matrix, depth: Int) {
    if (!reaches(child, toWindow, 0)) return
    val save = canvas.save()
    transform(canvas, child, group)
    if (child.alpha < 1f) {
      canvas.saveLayerAlpha(0f, 0f, child.width.toFloat(), child.height.toFloat(), (child.alpha * 255).toInt())
    }
    if (child.clipToOutline) canvas.clipRect(0, 0, child.width, child.height)
    drawView(canvas, child, toWindow, depth)
    canvas.restoreToCount(save)
  }

  /**
   * Draws [view] as the page does, but referring to as few of the page's render nodes as it can
   * (docs/designs/android-glass-in-page.md, "Neighbours in a backdrop"):
   * - A glass view's display list refers to its glass, and its glass to its backdrop, so referring
   *   to one would nest every neighbour's backdrop in this one (the render thread walks every
   *   reference: about 2^n for n glass rows). Views in [trees] are drawn here, child by child, and
   *   each glass view as its stand-in ([GlassMenuAndroidView.drawInBackdrop]). Only the target's own
   *   glass ancestors keep their real glass ([recordBehind]); they are few.
   * - A node the page also draws is reached twice in a frame, which damages every layer above it,
   *   so the glass re-renders every frame even when nothing in it changed. Plain React Native view
   *   groups (which draw nothing of their own but their background) are drawn child by child too,
   *   so their text is recorded here rather than referred to.
   * Anything else is drawn with `View.draw`, which refers to its children's display lists.
   */
  private fun drawView(canvas: Canvas, view: View, toWindow: Matrix, depth: Int) {
    if (view !in trees && view.javaClass !== ReactViewGroup::class.java) {
      // `View.draw` expects the view's own scroll applied (the page's draw does it before calling
      // it); without it a scrolled list would be drawn at its top.
      canvas.translate(-view.scrollX.toFloat(), -view.scrollY.toFloat())
      view.draw(canvas)
      return
    }
    if (view is GlassMenuAndroidView) {
      view.drawInBackdrop(canvas) { drawChildren(it, view, toWindow, depth) }
      return
    }
    view.background?.draw(canvas)
    if (view !is ViewGroup) return
    val save = canvas.save()
    clip(canvas, view)
    drawChildren(canvas, view, toWindow, depth)
    canvas.restoreToCount(save)
  }

  private fun drawChildren(canvas: Canvas, group: ViewGroup, toWindow: Matrix, depth: Int) {
    // The path's groups use the first lists; these come after them.
    for (child in drawingOrder(group, path.size + depth)) {
      if (child.visibility != View.VISIBLE || child.alpha <= 0f || child is GlassMenuOverlay) continue
      if (group is GlassMenuAndroidView && group.isIconHost(child)) continue
      val childToWindow = matrixAt(drawMatrices, depth)
      childToWindow(childToWindow, toWindow, child, group)
      drawChild(canvas, child, group, childToWindow, depth + 1)
    }
  }

  private fun transform(canvas: Canvas, child: View, parent: View) {
    canvas.translate((child.left - parent.scrollX).toFloat(), (child.top - parent.scrollY).toFloat())
    if (!child.matrix.isIdentity) canvas.concat(child.matrix)
  }

  private fun childToWindow(out: Matrix, groupToWindow: Matrix, child: View, group: View) {
    out.set(groupToWindow)
    out.preTranslate((child.left - group.scrollX).toFloat(), (child.top - group.scrollY).toFloat())
    if (!child.matrix.isIdentity) out.preConcat(child.matrix)
  }

  /**
   * Whether anything [view] draws can reach the capture area: its own bounds (a glass view's
   * shadow and glass), or, unless it clips them, any descendant's. [toWindow] maps [view] to the
   * window. React Native views don't clip by default, so a row's button can't be culled by the row's
   * bounds alone; walking the views is far cheaper than drawing them. [captureWindow] is grown by
   * [CullSlack] for what views draw past their bounds (shadows).
   */
  private fun reaches(view: View, toWindow: Matrix, depth: Int): Boolean {
    val area = (view as? GlassMenuAndroidView)?.drawnArea
    if (area != null && !area.isEmpty) scratch.set(area)
    else scratch.set(0f, 0f, view.width.toFloat(), view.height.toFloat())
    toWindow.mapRect(scratch)
    if (RectF.intersects(scratch, captureWindow)) return true
    if (view !is ViewGroup || clips(view)) return false
    val childToWindow = matrixAt(reachMatrices, depth)
    for (index in 0 until view.childCount) {
      val child = view.getChildAt(index)
      if (child.visibility != View.VISIBLE || child.alpha <= 0f) continue
      childToWindow(childToWindow, toWindow, child, view)
      if (reaches(child, childToWindow, depth + 1)) return true
    }
    return false
  }

  private fun matrixAt(pool: ArrayList<Matrix>, depth: Int): Matrix {
    while (pool.size <= depth) pool.add(Matrix())
    return pool[depth]
  }

  /** Index order, then a stable sort by Z when any child has one, as `ViewGroup` paints. */
  private fun drawingOrder(group: ViewGroup, depth: Int): List<View> {
    while (orders.size <= depth) orders.add(ArrayList())
    val list = orders[depth]
    list.clear()
    var anyZ = false
    for (index in 0 until group.childCount) {
      val child = group.getChildAt(index)
      if (child.z != 0f) anyZ = true
      list.add(child)
    }
    if (anyZ) list.sortBy { it.z }
    return list
  }

  private fun clips(group: ViewGroup): Boolean =
    group is ScrollView || group is HorizontalScrollView || group.clipChildren || group.clipToOutline ||
      group.clipBounds != null || (group is ReactOverflowView && group.overflow.let { it == "hidden" || it == "scroll" })

  private fun clip(canvas: Canvas, group: ViewGroup) {
    if (clips(group)) canvas.clipRect(0, 0, group.width, group.height)
    group.clipBounds?.let { canvas.clipRect(it) }
    if (group.clipToPadding && (group.paddingLeft or group.paddingTop or group.paddingRight or group.paddingBottom) != 0) {
      canvas.clipRect(group.paddingLeft, group.paddingTop, group.width - group.paddingRight, group.height - group.paddingBottom)
    }
  }
}
