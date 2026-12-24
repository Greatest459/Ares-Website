import { useEffect, useRef } from 'react'
import {
  GALLERY_BAYER_CONFIG,
  type GalleryBayerConfig,
} from '../data/galleryContent'

function hexToRgb01(hex: string): [number, number, number] {
  const clean = hex.replace('#', '').trim()
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((ch) => ch + ch)
          .join('')
      : clean
  const num = Number.parseInt(full, 16)
  if (Number.isNaN(num)) return [0.027, 0.024, 0.024]
  return [
    ((num >> 16) & 255) / 255,
    ((num >> 8) & 255) / 255,
    (num & 255) / 255,
  ]
}

const VERTEX_SHADER_SRC = `
attribute vec2 a_pos;
void main() {
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`

const FRAGMENT_SHADER_SRC = `
precision highp float;

uniform vec2 u_resolution;
uniform float u_time;
uniform float u_pixelSize;
uniform float u_matrixSize;
uniform float u_levels;
uniform float u_scale;
uniform float u_contrast;
uniform float u_speed;
uniform float u_flowAngleRad;
uniform float u_detail;
uniform float u_glow;
uniform float u_bgAlpha;
uniform vec3 u_bgColor;
uniform vec3 u_color0;
uniform vec3 u_color1;
uniform vec3 u_color2;
uniform vec3 u_color3;

// Hash & 2D value noise (pure GLSL ES 1.00, no reserved identifiers)
float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float valueNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);

  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));

  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm2(vec2 p) {
  float acc = 0.0;
  float amp = 0.54;
  mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
  for (int idx = 0; idx < 4; idx++) {
    acc += amp * valueNoise(p);
    p = rot * p * 2.03 + vec2(17.1, 31.7);
    amp *= 0.5;
  }
  return acc;
}

// Exact integer 2x2 Bayer cell value in {0, 1, 2, 3}: [0, 2; 3, 1]
float bayer2Int(vec2 cell) {
  vec2 p = floor(mod(cell, 2.0));
  return 2.0 * p.x + 3.0 * p.y - 4.0 * p.x * p.y;
}

// Ordered Bayer threshold in [0, 1) supporting 2x2, 4x4, and 8x8 matrices
float bayerThreshold(vec2 cell, float matSize) {
  float b2 = bayer2Int(cell);
  if (matSize < 3.0) {
    return (b2 + 0.5) / 4.0;
  }
  float b4 = 4.0 * b2 + bayer2Int(floor(cell * 0.5));
  if (matSize < 6.0) {
    return (b4 + 0.5) / 16.0;
  }
  float b8 = 4.0 * b4 + bayer2Int(floor(cell * 0.25));
  return (b8 + 0.5) / 64.0;
}

// Map normalized ramp coordinate t in [0, 1] across the 4-stop ARES risograph ink ramp
vec3 sampleInkRamp(float t) {
  float scaled = clamp(t, 0.0, 1.0) * 3.0;
  if (scaled < 1.0) {
    return mix(u_color0, u_color1, scaled);
  }
  if (scaled < 2.0) {
    return mix(u_color1, u_color2, scaled - 1.0);
  }
  return mix(u_color2, u_color3, scaled - 2.0);
}

void main() {
  // 1. Pixel grid snapping into uniform square halftone cells
  float px = max(1.0, u_pixelSize);
  vec2 cellCoord = floor(gl_FragCoord.xy / px);
  vec2 snappedPos = (cellCoord + 0.5) * px;

  // Normalize by width so diagonal ribbons stay proportionate even on tall gallery pages
  vec2 uv = (snappedPos - 0.5 * u_resolution) / max(1.0, u_resolution.x);

  // 2. Oriented organic flow field & secondary turbulence
  float ca = cos(u_flowAngleRad);
  float sa = sin(u_flowAngleRad);
  mat2 flowRot = mat2(ca, -sa, sa, ca);
  vec2 flowPos = flowRot * (uv * u_scale * 2.15);

  float t = u_time * u_speed;

  // Domain-warped diagonal bands drifting slowly along flow axis
  float warpA = fbm2(flowPos * 0.85 + vec2(t * 0.42, -t * 0.24));
  float warpB = fbm2(flowPos * 1.45 + vec2(-t * 0.31, t * 0.38) + warpA * 1.35);

  float ribbonWave =
    0.5 + 0.5 * sin(flowPos.y * 5.6 + warpA * 4.4 + warpB * 2.2 - t * 1.15);
  float secondaryWave =
    0.5 + 0.5 * cos(flowPos.y * 2.9 - flowPos.x * 0.85 + warpB * 3.2 + t * 0.65);

  float baseField = mix(ribbonWave, secondaryWave, 0.38);

  // Fine secondary turbulence controlled by detail
  float fineNoise = fbm2(flowPos * 3.4 + vec2(t * 0.55, -t * 0.48));
  float field = mix(
    baseField,
    baseField * 0.62 + fineNoise * 0.52,
    clamp(u_detail, 0.0, 1.0)
  );

  // 3. Seamless slowly drifting focal glow pockets (smooth periodic harmonic, zero vertical seams)
  float glowX = 0.5 + 0.5 * cos((uv.x - 0.24 * cos(t * 0.48)) * 4.2);
  float glowY = 0.5 + 0.5 * sin((uv.y + 0.18 * sin(t * 0.37)) * 3.2 - t * 0.35);
  float radialGlow = pow(glowX * glowY, 1.65) * clamp(u_glow, 0.0, 1.0);
  field = clamp(field * 0.8 + radialGlow * 0.45, 0.0, 1.0);

  // 4. Contrast shaping — preserves generous calm dark negative space alongside rich ink clusters
  float shaped = clamp((field - 0.57) * u_contrast + 0.41, 0.0, 1.0);

  // Softly calm the very top header band so typography & metadata always read cleanly
  float distFromTop = 1.0 - (snappedPos.y / max(1.0, u_resolution.y));
  float headerCalm = mix(0.68, 1.0, smoothstep(0.0, 0.11, distFromTop));
  shaped = clamp(shaped * headerCalm, 0.0, 1.0);

  // 5. Ordered Bayer dithering & discrete quantization
  float threshold = bayerThreshold(cellCoord, u_matrixSize);
  float lvl = max(2.0, floor(u_levels + 0.5));
  float dithered = clamp(shaped + (threshold - 0.5) / (lvl - 1.0), 0.0, 1.0);
  float quantized = floor(dithered * (lvl - 1.0) + 0.5) / (lvl - 1.0);

  if (quantized <= 0.001) {
    gl_FragColor = vec4(u_bgColor * u_bgAlpha, u_bgAlpha);
    return;
  }

  // Map non-zero quantized steps across the 4-color ARES risograph ink ramp
  float rampT =
    (quantized - (1.0 / (lvl - 1.0))) / max(0.001, 1.0 - (1.0 / (lvl - 1.0)));
  vec3 inkColor = sampleInkRamp(rampT);
  gl_FragColor = vec4(inkColor, 1.0);
}
`

function compileShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string
): WebGLShader | null {
  const shader = gl.createShader(type)
  if (!shader) return null
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader)
    return null
  }
  return shader
}

export function GalleryBayerBackdrop(props: GalleryBayerConfig) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  const pixelSize = props.pixelSize ?? GALLERY_BAYER_CONFIG.pixelSize
  const matrix = props.matrix ?? GALLERY_BAYER_CONFIG.matrix
  const levels = props.levels ?? GALLERY_BAYER_CONFIG.levels
  const scale = props.scale ?? GALLERY_BAYER_CONFIG.scale
  const contrast = props.contrast ?? GALLERY_BAYER_CONFIG.contrast
  const speed = props.speed ?? GALLERY_BAYER_CONFIG.speed
  const flowAngle = props.flowAngle ?? GALLERY_BAYER_CONFIG.flowAngle
  const detail = props.detail ?? GALLERY_BAYER_CONFIG.detail
  const glow = props.glow ?? GALLERY_BAYER_CONFIG.glow
  const bgAlpha = props.bgAlpha ?? GALLERY_BAYER_CONFIG.bgAlpha
  const bg = props.bg ?? GALLERY_BAYER_CONFIG.bg
  const colors = props.colors ?? GALLERY_BAYER_CONFIG.colors
  const color0Hex = colors[0]
  const color1Hex = colors[1]
  const color2Hex = colors[2]
  const color3Hex = colors[3]

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const gl = canvas.getContext('webgl', {
      alpha: true,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: 'low-power',
      preserveDrawingBuffer: false,
    })
    if (!gl) return

    const vert = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER_SRC)
    const frag = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER_SRC)
    if (!vert || !frag) {
      if (vert) gl.deleteShader(vert)
      if (frag) gl.deleteShader(frag)
      return
    }

    const program = gl.createProgram()
    if (!program) {
      gl.deleteShader(vert)
      gl.deleteShader(frag)
      return
    }

    gl.attachShader(program, vert)
    gl.attachShader(program, frag)
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program)
      gl.deleteShader(vert)
      gl.deleteShader(frag)
      return
    }

    // Full-bleed quad covering clip space
    const buffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    )

    const posLoc = gl.getAttribLocation(program, 'a_pos')
    gl.enableVertexAttribArray(posLoc)
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0)

    const uniforms = {
      resolution: gl.getUniformLocation(program, 'u_resolution'),
      time: gl.getUniformLocation(program, 'u_time'),
      pixelSize: gl.getUniformLocation(program, 'u_pixelSize'),
      matrixSize: gl.getUniformLocation(program, 'u_matrixSize'),
      levels: gl.getUniformLocation(program, 'u_levels'),
      scale: gl.getUniformLocation(program, 'u_scale'),
      contrast: gl.getUniformLocation(program, 'u_contrast'),
      speed: gl.getUniformLocation(program, 'u_speed'),
      flowAngleRad: gl.getUniformLocation(program, 'u_flowAngleRad'),
      detail: gl.getUniformLocation(program, 'u_detail'),
      glow: gl.getUniformLocation(program, 'u_glow'),
      bgAlpha: gl.getUniformLocation(program, 'u_bgAlpha'),
      bgColor: gl.getUniformLocation(program, 'u_bgColor'),
      color0: gl.getUniformLocation(program, 'u_color0'),
      color1: gl.getUniformLocation(program, 'u_color1'),
      color2: gl.getUniformLocation(program, 'u_color2'),
      color3: gl.getUniformLocation(program, 'u_color3'),
    }

    const bgRgb = hexToRgb01(bg)
    const c0Rgb = hexToRgb01(color0Hex)
    const c1Rgb = hexToRgb01(color1Hex)
    const c2Rgb = hexToRgb01(color2Hex)
    const c3Rgb = hexToRgb01(color3Hex)

    const maxRenderDim = Math.min(
      3840,
      Number(gl.getParameter(gl.MAX_RENDERBUFFER_SIZE)) || 3840,
      Number(gl.getParameter(gl.MAX_TEXTURE_SIZE)) || 3840
    )

    const reducedMotionQuery = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    )
    let prefersReduced = reducedMotionQuery.matches
    let isInViewport = true
    let effectivePixelSize = pixelSize
    let rafId: number | null = null
    let lastTs = 0
    let simTime = 0

    const resize = () => {
      const parent = canvas.parentElement
      if (!parent) return
      const rect = parent.getBoundingClientRect()
      const cssW = Math.max(1, rect.width)
      const cssH = Math.max(1, rect.height)
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)

      const dimScale = Math.min(dpr, maxRenderDim / Math.max(cssW, cssH))
      const bufW = Math.max(1, Math.round(cssW * dimScale))
      const bufH = Math.max(1, Math.round(cssH * dimScale))

      if (canvas.width !== bufW || canvas.height !== bufH) {
        canvas.width = bufW
        canvas.height = bufH
      }
      effectivePixelSize = Math.max(1, pixelSize * (dimScale / dpr))
      gl.viewport(0, 0, bufW, bufH)
    }

    const draw = (timeSec: number) => {
      if (canvas.width <= 0 || canvas.height <= 0) return

      gl.useProgram(program)
      gl.uniform2f(uniforms.resolution, canvas.width, canvas.height)
      gl.uniform1f(uniforms.time, timeSec)
      gl.uniform1f(uniforms.pixelSize, effectivePixelSize)
      gl.uniform1f(uniforms.matrixSize, matrix)
      gl.uniform1f(uniforms.levels, levels)
      gl.uniform1f(uniforms.scale, scale)
      gl.uniform1f(uniforms.contrast, contrast)
      gl.uniform1f(uniforms.speed, speed)
      gl.uniform1f(uniforms.flowAngleRad, (flowAngle * Math.PI) / 180)
      gl.uniform1f(uniforms.detail, detail)
      gl.uniform1f(uniforms.glow, glow)
      gl.uniform1f(uniforms.bgAlpha, bgAlpha)
      gl.uniform3f(uniforms.bgColor, bgRgb[0], bgRgb[1], bgRgb[2])
      gl.uniform3f(uniforms.color0, c0Rgb[0], c0Rgb[1], c0Rgb[2])
      gl.uniform3f(uniforms.color1, c1Rgb[0], c1Rgb[1], c1Rgb[2])
      gl.uniform3f(uniforms.color2, c2Rgb[0], c2Rgb[1], c2Rgb[2])
      gl.uniform3f(uniforms.color3, c3Rgb[0], c3Rgb[1], c3Rgb[2])

      gl.drawArrays(gl.TRIANGLES, 0, 6)
    }

    const stopLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId)
        rafId = null
      }
    }

    const tick = (ts: number) => {
      if (lastTs === 0) lastTs = ts
      const dt = Math.min(0.05, Math.max(0, (ts - lastTs) / 1000))
      lastTs = ts

      if (!prefersReduced && isInViewport && !document.hidden) {
        simTime += dt
        draw(simTime)
      }

      if (!prefersReduced && isInViewport) {
        rafId = window.requestAnimationFrame(tick)
      } else {
        rafId = null
      }
    }

    const startLoop = () => {
      if (prefersReduced || !isInViewport || rafId !== null) return
      lastTs = 0
      rafId = window.requestAnimationFrame(tick)
    }

    resize()
    draw(simTime)

    const resizeObserver = new ResizeObserver(() => {
      resize()
      draw(simTime)
    })
    if (canvas.parentElement) {
      resizeObserver.observe(canvas.parentElement)
    }

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isInViewport = entries[0]?.isIntersecting ?? true
        if (isInViewport) {
          draw(simTime)
          startLoop()
        } else {
          stopLoop()
        }
      },
      { threshold: 0.01 }
    )
    intersectionObserver.observe(canvas)

    const handleVisibilityChange = () => {
      if (document.hidden) {
        stopLoop()
      } else if (isInViewport && !prefersReduced) {
        lastTs = 0
        startLoop()
      }
    }
    document.addEventListener('visibilitychange', handleVisibilityChange)

    const handleMotionChange = (event: MediaQueryListEvent) => {
      prefersReduced = event.matches
      if (prefersReduced) {
        stopLoop()
        draw(simTime)
      } else {
        startLoop()
      }
    }
    reducedMotionQuery.addEventListener('change', handleMotionChange)

    if (!prefersReduced) {
      startLoop()
    }

    return () => {
      stopLoop()
      resizeObserver.disconnect()
      intersectionObserver.disconnect()
      document.removeEventListener('visibilitychange', handleVisibilityChange)
      reducedMotionQuery.removeEventListener('change', handleMotionChange)
      gl.deleteBuffer(buffer)
      gl.deleteProgram(program)
      gl.deleteShader(vert)
      gl.deleteShader(frag)
    }
  }, [
    pixelSize,
    matrix,
    levels,
    scale,
    contrast,
    speed,
    flowAngle,
    detail,
    glow,
    bgAlpha,
    bg,
    color0Hex,
    color1Hex,
    color2Hex,
    color3Hex,
  ])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[-1] h-full w-full"
      style={{ imageRendering: 'pixelated' }}
    />
  )
}
