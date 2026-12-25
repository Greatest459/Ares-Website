import { useEffect, useRef, type MutableRefObject } from 'react'
import {
  SPONSORSHIP_DOT_WAVE_CONFIG,
  type DotGridWaveConfig,
} from '../data/teamContent'

export interface DotWavePointerState {
  /** Normalized 0..1 X within the Sponsorships section */
  x: number
  /** Normalized 0..1 Y within the Sponsorships section */
  y: number
  /** Whether the mouse pointer is currently over the section */
  active: boolean
}

interface SponsorshipDotWaveCanvasProps {
  config?: DotGridWaveConfig
  pointerRef: MutableRefObject<DotWavePointerState>
  reducedMotion: boolean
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
uniform float u_dpr;
uniform float u_time;
uniform vec3 u_colorTrough;
uniform vec3 u_colorCrest;
uniform vec3 u_bg;
uniform float u_bgAlpha;
uniform float u_spacing;
uniform float u_dotSize;
uniform float u_waveScale;
uniform float u_waveSpeed;
uniform vec2 u_waveDir;
uniform float u_falloff;
uniform float u_mouseStrength;
uniform vec2 u_mousePos;
uniform float u_mouseActive;

void main() {
  // Top-left pixel coordinates in device pixels
  vec2 fragPx = vec2(gl_FragCoord.x, u_resolution.y - gl_FragCoord.y);

  // Uniform square dot grid determined by normalized spacing (0..1)
  float cellCss = mix(14.0, 44.0, clamp(u_spacing, 0.0, 1.0));
  float cellPx = max(6.0, cellCss * u_dpr);

  vec2 cellIndex = floor(fragPx / cellPx);
  vec2 local = fract(fragPx / cellPx) - 0.5;
  vec2 cellCenterPx = (cellIndex + 0.5) * cellPx;

  // Aspect-corrected normalized coordinates centered in the section
  float refDim = max(1.0, min(u_resolution.x, u_resolution.y));
  vec2 normPos = (cellCenterPx - 0.5 * u_resolution) / refDim;

  // Directional traveling diagonal wave shaped by falloff
  float proj = dot(normPos, u_waveDir);
  float phase = proj * u_waveScale * 6.2831853 - u_time * u_waveSpeed * 2.2;
  float rawWave = 0.5 + 0.5 * sin(phase);
  float sharpness = mix(3.4, 0.65, clamp(u_falloff, 0.0, 1.0));
  float wave = pow(clamp(rawWave, 0.0, 1.0), sharpness);

  // Subtle magnetic-lens gaussian boost near the pointer
  vec2 mousePx = u_mousePos * u_resolution;
  vec2 mouseNorm = (mousePx - 0.5 * u_resolution) / refDim;
  float distToMouse = length(normPos - mouseNorm);
  float gaussian = exp(-distToMouse * distToMouse * 14.0);
  float lensBoost = gaussian * u_mouseStrength * 1.55 * u_mouseActive;

  float intensity = clamp(wave + lensBoost, 0.0, 1.0);

  // Anti-aliased circular dot scaled up to dotSize relative to each cell
  float maxRadius = 0.48 * clamp(u_dotSize, 0.05, 1.0);
  float minRadius = maxRadius * 0.24;
  float radius = mix(minRadius, maxRadius, intensity);

  float dist = length(local);
  float aa = max(0.015, 1.25 / cellPx);
  float dotMask = 1.0 - smoothstep(radius - aa, radius + aa, dist);

  // Interpolate trough (#FF8700) -> crest (#EE0E0E) with balanced foreground readability
  vec3 rampColor = mix(u_colorTrough, u_colorCrest, smoothstep(0.06, 0.94, intensity));
  float dotBrightness = mix(0.20, 0.58, intensity);
  vec3 litDot = rampColor * dotBrightness;

  vec3 finalRgb = mix(u_bg, litDot, dotMask);
  float finalAlpha = clamp(u_bgAlpha + dotMask * (1.0 - u_bgAlpha), 0.0, 1.0);

  gl_FragColor = vec4(finalRgb, finalAlpha);
}
`

function hexToRgb01(hex: string): [number, number, number] {
  const clean = hex.replace('#', '').trim()
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean
  const num = Number.parseInt(full, 16)
  if (Number.isNaN(num)) return [0, 0, 0]
  return [((num >> 16) & 255) / 255, ((num >> 8) & 255) / 255, (num & 255) / 255]
}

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

export function SponsorshipDotWaveCanvas({
  config = SPONSORSHIP_DOT_WAVE_CONFIG,
  pointerRef,
  reducedMotion,
}: SponsorshipDotWaveCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const gl = canvas.getContext('webgl', {
      alpha: true,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: 'high-performance',
      preserveDrawingBuffer: false,
    })

    const troughRgb = hexToRgb01(config.colors[0])
    const crestRgb = hexToRgb01(config.colors[1])
    const bgRgb = hexToRgb01(config.bg)
    const angleRad = (config.angle * Math.PI) / 180
    const dirX = Math.cos(angleRad)
    const dirY = Math.sin(angleRad)

    let program: WebGLProgram | null = null
    let vertShader: WebGLShader | null = null
    let fragShader: WebGLShader | null = null
    let buffer: WebGLBuffer | null = null
    let uniforms: {
      resolution: WebGLUniformLocation | null
      dpr: WebGLUniformLocation | null
      time: WebGLUniformLocation | null
      colorTrough: WebGLUniformLocation | null
      colorCrest: WebGLUniformLocation | null
      bg: WebGLUniformLocation | null
      bgAlpha: WebGLUniformLocation | null
      spacing: WebGLUniformLocation | null
      dotSize: WebGLUniformLocation | null
      waveScale: WebGLUniformLocation | null
      waveSpeed: WebGLUniformLocation | null
      waveDir: WebGLUniformLocation | null
      falloff: WebGLUniformLocation | null
      mouseStrength: WebGLUniformLocation | null
      mousePos: WebGLUniformLocation | null
      mouseActive: WebGLUniformLocation | null
    } | null = null

    const initWebGL = () => {
      if (!gl || gl.isContextLost()) return false

      vertShader = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER_SRC)
      fragShader = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER_SRC)
      if (!vertShader || !fragShader) {
        if (vertShader) gl.deleteShader(vertShader)
        if (fragShader) gl.deleteShader(fragShader)
        vertShader = null
        fragShader = null
        return false
      }

      program = gl.createProgram()
      if (!program) {
        gl.deleteShader(vertShader)
        gl.deleteShader(fragShader)
        vertShader = null
        fragShader = null
        return false
      }

      gl.attachShader(program, vertShader)
      gl.attachShader(program, fragShader)
      gl.linkProgram(program)
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        gl.deleteProgram(program)
        gl.deleteShader(vertShader)
        gl.deleteShader(fragShader)
        program = null
        vertShader = null
        fragShader = null
        return false
      }

      gl.useProgram(program)
      buffer = gl.createBuffer()
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
      gl.bufferData(
        gl.ARRAY_BUFFER,
        new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
        gl.STATIC_DRAW
      )
      const aPos = gl.getAttribLocation(program, 'a_pos')
      gl.enableVertexAttribArray(aPos)
      gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0)

      uniforms = {
        resolution: gl.getUniformLocation(program, 'u_resolution'),
        dpr: gl.getUniformLocation(program, 'u_dpr'),
        time: gl.getUniformLocation(program, 'u_time'),
        colorTrough: gl.getUniformLocation(program, 'u_colorTrough'),
        colorCrest: gl.getUniformLocation(program, 'u_colorCrest'),
        bg: gl.getUniformLocation(program, 'u_bg'),
        bgAlpha: gl.getUniformLocation(program, 'u_bgAlpha'),
        spacing: gl.getUniformLocation(program, 'u_spacing'),
        dotSize: gl.getUniformLocation(program, 'u_dotSize'),
        waveScale: gl.getUniformLocation(program, 'u_waveScale'),
        waveSpeed: gl.getUniformLocation(program, 'u_waveSpeed'),
        waveDir: gl.getUniformLocation(program, 'u_waveDir'),
        falloff: gl.getUniformLocation(program, 'u_falloff'),
        mouseStrength: gl.getUniformLocation(program, 'u_mouseStrength'),
        mousePos: gl.getUniformLocation(program, 'u_mousePos'),
        mouseActive: gl.getUniformLocation(program, 'u_mouseActive'),
      }

      gl.uniform3fv(uniforms.colorTrough, troughRgb)
      gl.uniform3fv(uniforms.colorCrest, crestRgb)
      gl.uniform3fv(uniforms.bg, bgRgb)
      gl.uniform1f(uniforms.bgAlpha, config.bgAlpha)
      gl.uniform1f(uniforms.spacing, config.spacing)
      gl.uniform1f(uniforms.dotSize, config.dotSize)
      gl.uniform1f(uniforms.waveScale, config.waveScale)
      gl.uniform1f(uniforms.waveSpeed, config.waveSpeed)
      gl.uniform2f(uniforms.waveDir, dirX, dirY)
      gl.uniform1f(uniforms.falloff, config.falloff)
      gl.uniform1f(uniforms.mouseStrength, config.mouse)
      return true
    }

    initWebGL()

    // Fallback 2D context only if WebGL itself is unavailable on this browser
    const ctx2d = !gl ? canvas.getContext('2d') : null

    const maxRenderDim = gl
      ? Math.min(
          4096,
          Number(gl.getParameter(gl.MAX_RENDERBUFFER_SIZE)) || 4096,
          Number(gl.getParameter(gl.MAX_TEXTURE_SIZE)) || 4096
        )
      : 4096

    let widthPx = 1
    let heightPx = 1
    let dpr = 1
    let isVisible = true
    let isTabVisible = !document.hidden
    let rafId: number | null = null
    let elapsedSec = 0
    let lastTimestamp = 0

    // Smoothly damped magnetic-lens pointer state
    let dampedX = 0.5
    let dampedY = 0.5
    let dampedActive = 0

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const cssW = Math.max(1, rect.width)
      const cssH = Math.max(1, rect.height)
      const rawDpr = Math.min(window.devicePixelRatio || 1, 2)
      dpr = Math.min(rawDpr, maxRenderDim / Math.max(cssW, cssH))
      widthPx = Math.max(1, Math.round(cssW * dpr))
      heightPx = Math.max(1, Math.round(cssH * dpr))
      if (canvas.width !== widthPx || canvas.height !== heightPx) {
        canvas.width = widthPx
        canvas.height = heightPx
      }
      if (gl && !gl.isContextLost() && program && uniforms) {
        gl.useProgram(program)
        gl.viewport(0, 0, widthPx, heightPx)
        gl.uniform2f(uniforms.resolution, widthPx, heightPx)
        gl.uniform1f(uniforms.dpr, dpr)
      }
    }

    const draw2dFallback = (timeSec: number) => {
      if (!ctx2d) return
      ctx2d.clearRect(0, 0, widthPx, heightPx)
      if (config.bgAlpha > 0) {
        ctx2d.fillStyle = config.bg
        ctx2d.globalAlpha = config.bgAlpha
        ctx2d.fillRect(0, 0, widthPx, heightPx)
        ctx2d.globalAlpha = 1
      }

      const cellCss = 14 + (44 - 14) * Math.min(1, Math.max(0, config.spacing))
      const cellPx = Math.max(6, cellCss * dpr)
      const cols = Math.ceil(widthPx / cellPx)
      const rows = Math.ceil(heightPx / cellPx)
      const refDim = Math.max(1, Math.min(widthPx, heightPx))
      const sharpness = 3.4 + (0.65 - 3.4) * Math.min(1, Math.max(0, config.falloff))
      const maxRadius = 0.48 * Math.min(1, Math.max(0.05, config.dotSize)) * cellPx
      const minRadius = maxRadius * 0.24
      const mouseNormX = (dampedX * widthPx - 0.5 * widthPx) / refDim
      const mouseNormY = (dampedY * heightPx - 0.5 * heightPx) / refDim

      for (let r = 0; r < rows; r += 1) {
        const cy = (r + 0.5) * cellPx
        const ny = (cy - 0.5 * heightPx) / refDim
        for (let c = 0; c < cols; c += 1) {
          const cx = (c + 0.5) * cellPx
          const nx = (cx - 0.5 * widthPx) / refDim
          const proj = nx * dirX + ny * dirY
          const phase = proj * config.waveScale * Math.PI * 2 - timeSec * config.waveSpeed * 2.2
          const rawWave = 0.5 + 0.5 * Math.sin(phase)
          const wave = Math.pow(Math.min(1, Math.max(0, rawWave)), sharpness)

          const dx = nx - mouseNormX
          const dy = ny - mouseNormY
          const lensBoost =
            Math.exp(-(dx * dx + dy * dy) * 14) * config.mouse * 1.55 * dampedActive

          const intensity = Math.min(1, Math.max(0, wave + lensBoost))
          const radius = minRadius + (maxRadius - minRadius) * intensity
          const lum = 0.20 + (0.58 - 0.20) * intensity
          const red = Math.round((troughRgb[0] + (crestRgb[0] - troughRgb[0]) * intensity) * lum * 255)
          const green = Math.round((troughRgb[1] + (crestRgb[1] - troughRgb[1]) * intensity) * lum * 255)
          const blue = Math.round((troughRgb[2] + (crestRgb[2] - troughRgb[2]) * intensity) * lum * 255)

          ctx2d.fillStyle = `rgb(${red}, ${green}, ${blue})`
          ctx2d.beginPath()
          ctx2d.arc(cx, cy, radius, 0, Math.PI * 2)
          ctx2d.fill()
        }
      }
    }

    const renderFrame = (timeSec: number) => {
      if (gl && !gl.isContextLost() && program && uniforms) {
        gl.useProgram(program)
        gl.uniform1f(uniforms.time, timeSec)
        gl.uniform2f(uniforms.mousePos, dampedX, dampedY)
        gl.uniform1f(uniforms.mouseActive, dampedActive)
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
      } else if (ctx2d) {
        draw2dFallback(timeSec)
      }
    }

    const stopLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId)
        rafId = null
      }
      lastTimestamp = 0
    }

    const tick = (now: number) => {
      if (!isVisible || !isTabVisible || reducedMotion) {
        stopLoop()
        return
      }

      if (lastTimestamp === 0) {
        lastTimestamp = now
      }
      const dt = Math.min(0.05, Math.max(0, (now - lastTimestamp) / 1000))
      lastTimestamp = now
      elapsedSec += dt

      const ptr = pointerRef.current
      const targetActive = ptr.active ? 1 : 0
      const smoothing = 1 - Math.exp(-dt * 9)
      if (ptr.active) {
        dampedX += (ptr.x - dampedX) * smoothing
        dampedY += (ptr.y - dampedY) * smoothing
      }
      dampedActive += (targetActive - dampedActive) * smoothing

      renderFrame(elapsedSec)
      rafId = window.requestAnimationFrame(tick)
    }

    const startLoop = () => {
      if (reducedMotion || !isVisible || !isTabVisible || rafId !== null) return
      lastTimestamp = 0
      rafId = window.requestAnimationFrame(tick)
    }

    resize()
    renderFrame(0)
    startLoop()

    const resizeObserver = new ResizeObserver(() => {
      resize()
      renderFrame(elapsedSec)
    })
    resizeObserver.observe(canvas)

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = Boolean(entries[0]?.isIntersecting)
        if (isVisible) {
          startLoop()
        } else {
          stopLoop()
        }
      },
      { threshold: 0.01 }
    )
    intersectionObserver.observe(canvas)

    const handleVisibilityChange = () => {
      isTabVisible = !document.hidden
      if (isTabVisible) {
        startLoop()
      } else {
        stopLoop()
      }
    }
    document.addEventListener('visibilitychange', handleVisibilityChange)

    const handleContextLost = (event: Event) => {
      event.preventDefault()
      stopLoop()
    }
    const handleContextRestored = () => {
      if (initWebGL()) {
        resize()
        renderFrame(elapsedSec)
        startLoop()
      }
    }
    canvas.addEventListener('webglcontextlost', handleContextLost)
    canvas.addEventListener('webglcontextrestored', handleContextRestored)

    return () => {
      stopLoop()
      resizeObserver.disconnect()
      intersectionObserver.disconnect()
      document.removeEventListener('visibilitychange', handleVisibilityChange)
      canvas.removeEventListener('webglcontextlost', handleContextLost)
      canvas.removeEventListener('webglcontextrestored', handleContextRestored)
      if (gl && !gl.isContextLost()) {
        if (buffer) gl.deleteBuffer(buffer)
        if (program) gl.deleteProgram(program)
        if (vertShader) gl.deleteShader(vertShader)
        if (fragShader) gl.deleteShader(fragShader)
      }
    }
  }, [config, pointerRef, reducedMotion])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 h-full w-full"
    />
  )
}
