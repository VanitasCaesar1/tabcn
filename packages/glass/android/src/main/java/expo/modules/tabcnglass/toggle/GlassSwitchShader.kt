package expo.modules.tabcnglass.toggle

/**
 * The switch's thumb as a lens, iOS 26 style: inside a rounded rect it shows the track beneath,
 * magnified, bent outward toward its edge, with a light frost and a lit rim. Outside it is clear.
 *
 * `content` is the track, drawn at the same coordinates. Colours are premultiplied, as AGSL
 * hands them over.
 */
internal const val GlassSwitchLensShader = """
uniform shader content;
uniform float2 center;
uniform float2 halfSize;
uniform float radius;
uniform float amount;
uniform float magnify;
uniform float rimWidth;
uniform float4 rimColor;
uniform float frost;

float roundedBox(float2 p, float2 b, float r) {
  float2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

half4 main(float2 coord) {
  float2 p = coord - center;
  float d = roundedBox(p, halfSize, radius);
  if (d > 1.0) return half4(0.0);

  float inner = max(min(halfSize.x, halfSize.y), 1.0);
  float depth = clamp(-d / inner, 0.0, 1.0);
  float edge = 1.0 - depth;
  // Magnified in the middle; toward the rim the sample point swings outward, which reads as the
  // glass bending light at its edge.
  float scale = 1.0 / magnify + 0.55 * edge * edge * edge;
  half4 color = content.eval(center + p * scale);

  // A thin frost so the lens is visible where there is no track behind it.
  half4 body = half4(frost, frost, frost, frost);
  color = color + body * (1.0 - color.a);
  color.rgb = min(color.rgb + 0.05 * color.a, color.a);

  // Lit rim, brighter on the upper edge.
  float rim = smoothstep(-rimWidth, 0.0, d) * (0.75 + 0.25 * clamp(-p.y / halfSize.y, -1.0, 1.0));
  half4 rimPremul = half4(rimColor.rgb * rimColor.a, rimColor.a) * rim;
  color = color * (1.0 - rimPremul.a) + rimPremul;

  float cover = clamp(0.5 - d, 0.0, 1.0);
  return color * cover * amount;
}
"""
