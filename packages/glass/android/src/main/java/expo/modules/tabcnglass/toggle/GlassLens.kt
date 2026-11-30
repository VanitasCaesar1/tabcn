package expo.modules.tabcnglass.toggle

import android.graphics.Canvas
import android.graphics.Color
import android.graphics.Paint
import android.graphics.Path
import android.graphics.RectF
import android.graphics.RenderEffect
import android.graphics.RenderNode
import android.graphics.RuntimeShader
import android.os.Build
import androidx.annotation.RequiresApi

/**
 * iOS 26's thumb-to-lens, shared by the switch, the slider and the segmented control.
 *
 * At rest the control draws its track and a white thumb. As [draw]'s `amount` rises the white thumb
 * fades and a lens takes its place: the track inside it magnified and bent at the rim, a thin dark
 * outline, a white band along the bottom edge, and a soft shadow. Under the lens the track is left
 * out, since it is translucent and the lens already draws it.
 */
internal class GlassLens(private val density: Float, private val name: String) {
  private val hole = Path()
  private val thumbPaint = Paint(Paint.ANTI_ALIAS_FLAG).apply { color = Color.WHITE }
  // Nearly clear fill with a translucent shadow colour: the shadow keeps its own alpha.
  private val shadowPaint = Paint(Paint.ANTI_ALIAS_FLAG).apply { color = Color.argb(1, 0, 0, 0) }
  private var trackNode: RenderNode? = null
  private var lensNode: RenderNode? = null
  private var shader: RuntimeShader? = null

  private fun px(dp: Float) = dp * density

  /**
   * Draws the track, then the thumb or the lens at [thumb].
   *
   * [drawThumbContent] paints over the white thumb at rest (the segmented control's selected label).
   * [glass] false draws the flat version only: where the lens can't run, or after it failed.
   */
  fun draw(
    canvas: Canvas,
    width: Int,
    height: Int,
    thumb: RectF,
    amount: Float,
    dark: Boolean,
    magnify: Float,
    glass: Boolean,
    drawTrack: (Canvas) -> Unit,
    drawThumbContent: ((Canvas, Float) -> Unit)? = null,
    thumbColor: Int = Color.WHITE,
  ) {
    thumbPaint.color = thumbColor
    val lensAmount = if (glass) amount.coerceIn(0f, 1f) else 0f
    if (lensAmount <= 0.01f || Build.VERSION.SDK_INT < Build.VERSION_CODES.TIRAMISU) {
      drawTrack(canvas)
      drawThumb(canvas, thumb, 0f, drawThumbContent)
      return
    }
    drawLens(canvas, width, height, thumb, lensAmount, dark, magnify, drawTrack, drawThumbContent)
  }

  private fun drawThumb(
    canvas: Canvas,
    thumb: RectF,
    lensAmount: Float,
    drawThumbContent: ((Canvas, Float) -> Unit)?,
  ) {
    val opacity = (1f - lensAmount).coerceIn(0f, 1f)
    if (opacity <= 0f) return
    val radius = thumb.height() / 2f
    thumbPaint.alpha = (255 * opacity).toInt()
    thumbPaint.setShadowLayer(px(3f), 0f, px(1.5f), Color.argb((40 * opacity).toInt(), 0, 0, 0))
    canvas.drawRoundRect(thumb, radius, radius, thumbPaint)
    drawThumbContent?.invoke(canvas, opacity)
  }

  @RequiresApi(Build.VERSION_CODES.TIRAMISU)
  private fun drawLens(
    canvas: Canvas,
    width: Int,
    height: Int,
    thumb: RectF,
    lensAmount: Float,
    dark: Boolean,
    magnify: Float,
    drawTrack: (Canvas) -> Unit,
    drawThumbContent: ((Canvas, Float) -> Unit)?,
  ) {
    val track = trackNode ?: RenderNode("$name.track").also { trackNode = it }
    track.setPosition(0, 0, width, height)
    val recording = track.beginRecording(width, height)
    drawTrack(recording)
    track.endRecording()

    val radius = thumb.height() / 2f
    hole.rewind()
    hole.addRoundRect(thumb, radius, radius, Path.Direction.CW)
    val save = canvas.save()
    if (lensAmount >= 0.99f) canvas.clipOutPath(hole)
    canvas.drawRenderNode(track)
    canvas.restoreToCount(save)
    drawThumb(canvas, thumb, lensAmount, drawThumbContent)

    shadowPaint.setShadowLayer(
      px(8f),
      0f,
      px(3f),
      Color.argb(((if (dark) 90 else 45) * lensAmount).toInt(), 0, 0, 0),
    )
    // The shadow only falls outside the lens: drawn under the translucent lens it greys the inside,
    // which iOS's doesn't.
    val shadowSave = canvas.save()
    canvas.clipOutPath(hole)
    canvas.drawRoundRect(thumb, radius, radius, shadowPaint)
    canvas.restoreToCount(shadowSave)

    val lens = shader ?: RuntimeShader(GlassSwitchLensShader).also { shader = it }
    lens.setFloatUniform("center", thumb.centerX(), thumb.centerY())
    lens.setFloatUniform("halfSize", thumb.width() / 2f, thumb.height() / 2f)
    lens.setFloatUniform("radius", radius)
    lens.setFloatUniform("amount", lensAmount)
    lens.setFloatUniform("magnify", magnify)
    lens.setFloatUniform("bandWidth", px(4.5f))
    lens.setFloatUniform("edgeWidth", px(1.2f))
    lens.setFloatUniform("rimColor", 1f, 1f, 1f, if (dark) 0.6f else 0.95f)
    lens.setFloatUniform("edgeDark", if (dark) 0.25f else 0.4f)
    lens.setFloatUniform("frost", 0.04f)

    val node = lensNode ?: RenderNode("$name.lens").also { lensNode = it }
    node.setPosition(0, 0, width, height)
    node.setRenderEffect(RenderEffect.createRuntimeShaderEffect(lens, "content"))
    val lensCanvas = node.beginRecording(width, height)
    lensCanvas.drawRenderNode(track)
    node.endRecording()
    canvas.drawRenderNode(node)
  }

  fun release() {
    trackNode?.discardDisplayList()
    lensNode?.discardDisplayList()
    trackNode = null
    lensNode = null
    shader = null
  }
}
