import { useEffect, useRef } from 'react'

interface HeroForgeCanvasProps {
  paused: boolean
  reducedMotion: boolean
  pointerNormRef: React.MutableRefObject<{
    x: number
    y: number
    active: boolean
  }>
}

interface StarPoint {
  x: number
  /** Normalized y within the upper Intro sky [0.02 .. 0.96] relative to horizonY */
  y: number
  radius: number
  baseAlpha: number
  twinkleSpeed: number
  phase: number
  depth: number
  sparkle: boolean
  tone: 0 | 1 | 2
}

interface ContinentDef {
  /** Angular offset along the curved Earth sphere in radians */
  lon: number
  /** Normalized depth from horizon rim (0 = horizon, 1 = bottom of Who We Are) */
  lat: number
  /** Angular half-width in radians */
  lonSpan: number
  /** Radial half-thickness fraction */
  latSpan: number
  /** Deterministic coastline harmonic seed */
  seed: number
  /** Number of golden city light nodes on this landmass */
  cityCount: number
}

interface CityLight {
  lon: number
  lat: number
  radius: number
  intensity: number
  isHub: boolean
  linkTo?: number
}

interface CloudBand {
  lon: number
  lat: number
  lonSpan: number
  thickness: number
  alpha: number
  speedMul: number
  seed: number
}

function hash01(seed: number): number {
  const s = Math.sin(seed * 127.1 + 311.7) * 43758.5453123
  return s - Math.floor(s)
}

function createStars(count: number): StarPoint[] {
  const list: StarPoint[] = []
  for (let i = 0; i < count; i++) {
    const r1 = hash01(i * 3.17 + 1.3)
    const r2 = hash01(i * 5.41 + 7.9)
    const r3 = hash01(i * 9.83 + 2.1)
    const r4 = hash01(i * 13.37 + 4.5)

    const x = 0.015 + r1 * 0.97
    const y = 0.03 + Math.pow(r2, 1.15) * 0.94

    const isAnchor = i < Math.max(6, Math.round(count * 0.11))
    const isBrightest = i < 4 && (x < 0.34 || x > 0.66 || y < 0.24)
    const tone: 0 | 1 | 2 = r4 < 0.62 ? 0 : r4 < 0.88 ? 1 : 2

    list.push({
      x,
      y,
      radius: isAnchor ? 1.15 + r3 * 0.6 : 0.45 + r3 * 0.65,
      baseAlpha: isAnchor ? 0.62 + r4 * 0.32 : 0.24 + r4 * 0.48,
      twinkleSpeed: 0.65 + r3 * 1.05,
      phase: r1 * Math.PI * 2 + r2 * Math.PI,
      depth: isAnchor ? 0.75 + r3 * 0.25 : 0.22 + r3 * 0.4,
      sparkle: isBrightest,
      tone,
    })
  }
  return list
}

const STAR_COLORS: Record<0 | 1 | 2, [number, number, number]> = {
  0: [255, 249, 238],
  1: [255, 234, 186],
  2: [255, 214, 174],
}

// Sculpted Earth landmasses spanning continuously from the Intro horizon down to the bottom of Who We Are
const CONTINENTS: ContinentDef[] = [
  // Upper northern limb (visible across Intro & top of Who We Are)
  { lon: -0.34, lat: 0.12, lonSpan: 0.14, latSpan: 0.11, seed: 11.4, cityCount: 40 },
  { lon: -0.14, lat: 0.06, lonSpan: 0.08, latSpan: 0.05, seed: 23.7, cityCount: 14 },
  { lon: 0.04, lat: 0.11, lonSpan: 0.16, latSpan: 0.1, seed: 37.2, cityCount: 52 },
  { lon: 0.34, lat: 0.1, lonSpan: 0.17, latSpan: 0.1, seed: 68.5, cityCount: 44 },
  { lon: -0.62, lat: 0.11, lonSpan: 0.16, latSpan: 0.1, seed: 84.1, cityCount: 30 },
  { lon: 0.64, lat: 0.12, lonSpan: 0.15, latSpan: 0.1, seed: 97.6, cityCount: 30 },

  // Mid-hemisphere continents (sweeping gracefully behind Who We Are photo & narrative)
  { lon: -0.44, lat: 0.44, lonSpan: 0.2, latSpan: 0.17, seed: 121.3, cityCount: 50 },
  { lon: -0.05, lat: 0.38, lonSpan: 0.18, latSpan: 0.16, seed: 51.9, cityCount: 48 },
  { lon: 0.36, lat: 0.46, lonSpan: 0.22, latSpan: 0.18, seed: 143.8, cityCount: 54 },
  { lon: -0.74, lat: 0.48, lonSpan: 0.16, latSpan: 0.15, seed: 162.4, cityCount: 28 },
  { lon: 0.72, lat: 0.45, lonSpan: 0.16, latSpan: 0.15, seed: 179.2, cityCount: 28 },

  // Lower hemisphere landmasses (flowing smoothly toward the bottom edge of Who We Are)
  { lon: -0.26, lat: 0.78, lonSpan: 0.22, latSpan: 0.16, seed: 204.6, cityCount: 42 },
  { lon: 0.18, lat: 0.76, lonSpan: 0.21, latSpan: 0.16, seed: 229.1, cityCount: 44 },
  { lon: 0.56, lat: 0.82, lonSpan: 0.18, latSpan: 0.14, seed: 251.5, cityCount: 26 },
  { lon: -0.62, lat: 0.8, lonSpan: 0.18, latSpan: 0.14, seed: 274.9, cityCount: 26 },
]

function coastShape(angle: number, seed: number): number {
  return (
    1 +
    0.24 * Math.sin(angle * 2 + seed) +
    0.16 * Math.cos(angle * 3 - seed * 1.4) +
    0.11 * Math.sin(angle * 5 + seed * 0.7) +
    0.06 * Math.cos(angle * 7 - seed * 2.1)
  )
}

function buildCityLights(): CityLight[] {
  const cities: CityLight[] = []

  for (let cIdx = 0; cIdx < CONTINENTS.length; cIdx++) {
    const cont = CONTINENTS[cIdx]
    const hubStartIdx = cities.length
    const hubCount = Math.max(3, Math.round(cont.cityCount * 0.18))

    const hubs: Array<{ lon: number; lat: number }> = []
    for (let h = 0; h < hubCount; h++) {
      const a = hash01(cont.seed * 7 + h * 11.3) * Math.PI * 2
      const radialFrac = 0.2 + hash01(cont.seed * 13 + h * 5.7) * 0.62
      const shapeR = coastShape(a, cont.seed) * radialFrac
      const lon = cont.lon + Math.cos(a) * cont.lonSpan * shapeR
      const lat = Math.max(
        0.02,
        Math.min(0.96, cont.lat + Math.sin(a) * cont.latSpan * shapeR)
      )
      hubs.push({ lon, lat })

      cities.push({
        lon,
        lat,
        radius: 1.2 + hash01(cont.seed + h * 19.1) * 0.7,
        intensity: 0.68 + hash01(cont.seed + h * 29.3) * 0.3,
        isHub: true,
        linkTo: h > 0 ? hubStartIdx + h - 1 : undefined,
      })
    }

    const sprawlCount = cont.cityCount - hubCount
    for (let s = 0; s < sprawlCount; s++) {
      const hub = hubs[s % hubs.length]
      const a = hash01(cont.seed * 31 + s * 4.7) * Math.PI * 2
      const dist = Math.pow(hash01(cont.seed * 43 + s * 8.9), 1.4)
      const lon = hub.lon + Math.cos(a) * cont.lonSpan * 0.34 * dist
      const lat = Math.max(
        0.02,
        Math.min(0.97, hub.lat + Math.sin(a) * cont.latSpan * 0.36 * dist)
      )

      cities.push({
        lon,
        lat,
        radius: 0.5 + hash01(cont.seed + s * 17.3) * 0.65,
        intensity: 0.34 + hash01(cont.seed + s * 23.9) * 0.44,
        isHub: false,
      })
    }
  }

  return cities
}

function buildCloudBands(): CloudBand[] {
  const bands: CloudBand[] = []
  const count = 26
  for (let i = 0; i < count; i++) {
    const r1 = hash01(i * 6.3 + 2.4)
    const r2 = hash01(i * 11.7 + 9.1)
    const r3 = hash01(i * 17.9 + 3.8)
    bands.push({
      lon: -0.78 + (i / count) * 1.56 + (r1 - 0.5) * 0.08,
      lat: 0.04 + r2 * 0.86,
      lonSpan: 0.1 + r3 * 0.16,
      thickness: 0.022 + r1 * 0.036,
      alpha: 0.065 + r2 * 0.095,
      speedMul: 1.25 + r3 * 0.5,
      seed: i * 14.3 + 5.1,
    })
  }
  return bands
}

const ALL_CITY_LIGHTS = buildCityLights()
const ALL_CLOUD_BANDS = buildCloudBands()

export function HeroForgeCanvas({
  paused,
  reducedMotion,
  pointerNormRef,
}: HeroForgeCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const pausedRef = useRef(paused)
  const reducedRef = useRef(reducedMotion)

  useEffect(() => {
    pausedRef.current = paused
  }, [paused])

  useEffect(() => {
    reducedRef.current = reducedMotion
  }, [reducedMotion])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d', { alpha: true })
    if (!ctx) return

    const isCompactViewport = () => window.innerWidth < 768
    let stars = createStars(isCompactViewport() ? 66 : 122)

    let width = 0
    let height = 0
    let heroHeight = 832
    let dpr = 1
    let rafId: number | null = null
    let lastTimestamp = 0
    let simTime = 0
    let isInViewport = true

    // Smoothly damped cursor spotlight state
    let smoothX = 0.5
    let smoothY = 0.45
    let smoothIntensity = 0

    const resize = () => {
      const parent = canvas.parentElement
      if (!parent) return
      const rect = parent.getBoundingClientRect()
      width = Math.max(1, Math.round(rect.width))
      height = Math.max(1, Math.round(rect.height))

      // Measure #hero directly so Earth's horizon always locks precisely to the Intro viewport
      const heroEl = parent.querySelector<HTMLElement>('#hero')
      heroHeight = heroEl
        ? Math.max(360, Math.round(heroEl.getBoundingClientRect().height))
        : Math.min(height, Math.round(window.innerHeight - 68))

      // Cap vertical buffer safely below 3200px while staying crisp on desktop & mobile
      const rawDpr = Math.min(window.devicePixelRatio || 1, 1.5)
      dpr = Math.min(rawDpr, 3000 / Math.max(1, height))

      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      stars = createStars(isCompactViewport() ? 66 : 122)
    }

    /** Project planet polar (lon, lat) onto curved Earth dome spanning from Intro horizon to bottom of Who We Are */
    const projectEarthPoint = (
      lon: number,
      lat: number,
      cx: number,
      cy: number,
      arcR: number,
      earthSpan: number
    ) => {
      // Gentle foreshortening near the top horizon rim, opening smoothly down through Who We Are
      const curvedDepth = Math.pow(Math.max(0, lat), 1.18) * earthSpan
      const r = Math.max(40, arcR - curvedDepth)
      const theta = -Math.PI * 0.5 + lon
      return {
        x: cx + Math.cos(theta) * r,
        y: cy + Math.sin(theta) * r,
      }
    }

    const drawFrame = (timeSec: number) => {
      if (width <= 0 || height <= 0) return

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, width, height)

      // Keep Earth's horizon at the exact iconic position inside the Intro section
      const horizonY = heroHeight * (width < 640 ? 0.77 : 0.75)
      // Earth body extends continuously from Intro's horizon all the way to the bottom edge of Who We Are
      const earthSpan = Math.max(240, height - horizonY)
      // Radius large enough to keep the wide sweeping horizon in Intro AND cover Who We Are smoothly
      const arcRadius = Math.max(width * 1.05, earthSpan * 1.18, heroHeight * 1.32)
      const arcCenterX = width * 0.5
      const arcCenterY = horizonY + arcRadius

      // Slow organic orbital sunrise breathing + smooth pointer solar-peak glide
      const breathe = 0.5 + 0.5 * Math.sin(timeSec * 0.5)
      const autoDriftLon = Math.sin(timeSec * 0.28) * 0.065
      const pointerLon = (smoothX - 0.5) * 0.44
      const sunLon =
        autoDriftLon * (1 - smoothIntensity) + pointerLon * smoothIntensity
      const sunTheta = -Math.PI * 0.5 + sunLon
      const sunX = arcCenterX + Math.cos(sunTheta) * arcRadius
      const sunY = arcCenterY + Math.sin(sunTheta) * arcRadius

      // 1. Orbital sunrise atmospheric glow rising into the Intro sky behind Earth's horizon
      const dawnCorona = ctx.createRadialGradient(
        sunX,
        sunY + 14,
        10,
        sunX,
        sunY,
        Math.max(width * 0.56, heroHeight * 0.52)
      )
      dawnCorona.addColorStop(0, `rgba(255, 138, 42, ${0.24 + breathe * 0.04})`)
      dawnCorona.addColorStop(0.22, `rgba(255, 58, 30, ${0.15 + breathe * 0.025})`)
      dawnCorona.addColorStop(0.48, 'rgba(66, 132, 214, 0.075)')
      dawnCorona.addColorStop(1, 'rgba(7, 6, 6, 0)')
      ctx.fillStyle = dawnCorona
      ctx.fillRect(0, 0, width, height)

      // Outer Rayleigh-blue atmospheric scattering halo hugging Earth's curved upper limb
      const atmoOuter = ctx.createRadialGradient(
        arcCenterX,
        arcCenterY,
        arcRadius - 8,
        arcCenterX,
        arcCenterY,
        arcRadius + 68
      )
      atmoOuter.addColorStop(0, 'rgba(84, 168, 255, 0.34)')
      atmoOuter.addColorStop(0.28, 'rgba(54, 128, 224, 0.16)')
      atmoOuter.addColorStop(0.62, 'rgba(30, 74, 152, 0.05)')
      atmoOuter.addColorStop(1, 'rgba(7, 6, 6, 0)')
      ctx.fillStyle = atmoOuter
      ctx.fillRect(0, 0, width, height)

      // 2. Quiet forge backlight strictly behind the ARES Spartan emblem in Intro
      const crestY = heroHeight * (width < 640 ? 0.24 : 0.25)
      const crestGlow = ctx.createRadialGradient(
        arcCenterX + (smoothX - 0.5) * 24,
        crestY + (smoothY - 0.5) * 14,
        8,
        arcCenterX,
        crestY,
        Math.min(width * 0.32, 280)
      )
      crestGlow.addColorStop(0, `rgba(255, 62, 28, ${0.15 + breathe * 0.025})`)
      crestGlow.addColorStop(0.45, 'rgba(255, 107, 26, 0.05)')
      crestGlow.addColorStop(1, 'rgba(7, 6, 6, 0)')
      ctx.fillStyle = crestGlow
      ctx.fillRect(0, 0, width, heroHeight * 0.58)

      // 3. Layered cosmic starfield in the Intro sky strictly above Earth's curved horizon
      const parallaxX = (smoothX - 0.5) * -10 * smoothIntensity
      const parallaxY = (smoothY - 0.5) * -6 * smoothIntensity

      for (let i = 0; i < stars.length; i++) {
        const st = stars[i]
        const sx = st.x * width + parallaxX * st.depth
        const sy = st.y * horizonY + parallaxY * st.depth

        const dxArc = sx - arcCenterX
        const rimSq = arcRadius * arcRadius - dxArc * dxArc
        if (rimSq > 0) {
          const localHorizonY = arcCenterY - Math.sqrt(rimSq)
          if (sy > localHorizonY - 14) continue
        }

        const dxCenter = Math.abs(st.x - 0.5)
        const inTitleZone =
          sy > heroHeight * 0.35 && sy < heroHeight * 0.65 && dxCenter < 0.25
        const centerAttenuation = inTitleZone ? 0.32 : 1
        const horizonClearance = Math.max(
          0,
          Math.min(1, (horizonY - sy) / (heroHeight * 0.18))
        )
        const twinkle =
          0.78 + 0.22 * Math.sin(timeSec * st.twinkleSpeed + st.phase)
        const alpha =
          st.baseAlpha * twinkle * horizonClearance * centerAttenuation
        if (alpha <= 0.02) continue

        const [r, g, b] = STAR_COLORS[st.tone]

        if (st.radius > 1.1) {
          const haloR = st.radius * 4.2
          const halo = ctx.createRadialGradient(sx, sy, 0, sx, sy, haloR)
          halo.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${(alpha * 0.34).toFixed(3)})`)
          halo.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`)
          ctx.fillStyle = halo
          ctx.beginPath()
          ctx.arc(sx, sy, haloR, 0, Math.PI * 2)
          ctx.fill()
        }

        if (st.sparkle) {
          const arm = st.radius * 4.8 * (0.85 + 0.15 * twinkle)
          ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${(alpha * 0.42).toFixed(3)})`
          ctx.lineWidth = 0.75
          ctx.beginPath()
          ctx.moveTo(sx - arm, sy)
          ctx.lineTo(sx + arm, sy)
          ctx.moveTo(sx, sy - arm)
          ctx.lineTo(sx, sy + arm)
          ctx.stroke()
        }

        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`
        ctx.beginPath()
        ctx.arc(sx, sy, st.radius, 0, Math.PI * 2)
        ctx.fill()
      }

      // 4. CONTINUOUS STYLIZED CYBER-EARTH SPHERE — extends from Intro horizon all the way to the bottom of Who We Are
      ctx.save()
      ctx.beginPath()
      ctx.arc(arcCenterX, arcCenterY, arcRadius, 0, Math.PI * 2)
      ctx.clip()

      // 4a. Deep orbital twilight-to-midnight Earth ocean gradient across the full two-section hemisphere
      const oceanGrad = ctx.createRadialGradient(
        arcCenterX,
        arcCenterY,
        Math.max(10, arcRadius - earthSpan * 1.08),
        arcCenterX,
        arcCenterY,
        arcRadius
      )
      oceanGrad.addColorStop(0, '#040914')
      oceanGrad.addColorStop(0.35, '#061326')
      oceanGrad.addColorStop(0.68, '#091E3B')
      oceanGrad.addColorStop(0.88, '#10315C')
      oceanGrad.addColorStop(0.96, '#1D508A')
      oceanGrad.addColorStop(1, '#3D84C6')
      ctx.fillStyle = oceanGrad
      ctx.fillRect(0, horizonY - 20, width, height - horizonY + 40)

      // Warm sunrise reflection dancing on Earth's upper twilight ocean
      const oceanSunrise = ctx.createRadialGradient(
        sunX,
        sunY + 14,
        8,
        sunX,
        sunY + 72,
        Math.min(width * 0.42, 520)
      )
      oceanSunrise.addColorStop(0, `rgba(255, 198, 108, ${0.34 + smoothIntensity * 0.12})`)
      oceanSunrise.addColorStop(0.28, 'rgba(255, 96, 36, 0.2)')
      oceanSunrise.addColorStop(0.65, 'rgba(34, 96, 174, 0.08)')
      oceanSunrise.addColorStop(1, 'rgba(4, 10, 22, 0)')
      ctx.fillStyle = oceanSunrise
      ctx.fillRect(0, horizonY - 20, width, Math.min(height - horizonY + 40, 620))

      // Glacial planetary rotation
      const spinPeriod = 1.56
      const earthDrift = (timeSec * 0.0038) % spinPeriod
      const wrapLon = (rawLon: number) => {
        let l = rawLon + earthDrift
        while (l > spinPeriod * 0.5) l -= spinPeriod
        while (l < -spinPeriod * 0.5) l += spinPeriod
        return l
      }

      // 4b. Sculpted stylized continents curving across both Intro and Who We Are
      const segments = 32
      for (let c = 0; c < CONTINENTS.length; c++) {
        const cont = CONTINENTS[c]
        const shiftedLon = wrapLon(cont.lon)
        if (Math.abs(shiftedLon) > 0.88) continue

        ctx.beginPath()
        for (let s = 0; s <= segments; s++) {
          const a = (s / segments) * Math.PI * 2
          const mult = coastShape(a, cont.seed)
          const pLon = shiftedLon + Math.cos(a) * cont.lonSpan * mult
          const pLat = Math.max(0.008, cont.lat + Math.sin(a) * cont.latSpan * mult)
          const pt = projectEarthPoint(
            pLon,
            pLat,
            arcCenterX,
            arcCenterY,
            arcRadius,
            earthSpan
          )
          if (s === 0) ctx.moveTo(pt.x, pt.y)
          else ctx.lineTo(pt.x, pt.y)
        }
        ctx.closePath()

        const centerPt = projectEarthPoint(
          shiftedLon,
          cont.lat,
          arcCenterX,
          arcCenterY,
          arcRadius,
          earthSpan
        )
        const sunProx = Math.max(
          0,
          (1 - Math.abs(shiftedLon - sunLon) * 2.4) * Math.max(0, 1 - cont.lat * 1.4)
        )
        const landGrad = ctx.createRadialGradient(
          centerPt.x,
          centerPt.y - 40,
          10,
          centerPt.x,
          centerPt.y + 40,
          Math.max(140, width * 0.18)
        )
        landGrad.addColorStop(0, sunProx > 0.2 ? '#1B2524' : '#0F1B22')
        landGrad.addColorStop(0.55, '#0B141B')
        landGrad.addColorStop(1, '#060B12')

        ctx.fillStyle = landGrad
        ctx.fill()

        ctx.strokeStyle = `rgba(98, 174, 186, ${(0.11 + sunProx * 0.1).toFixed(3)})`
        ctx.lineWidth = 1
        ctx.stroke()
      }

      // 4c. Golden city lights & transit network filaments across the full night-side hemisphere
      ctx.lineWidth = 0.6
      for (let i = 0; i < ALL_CITY_LIGHTS.length; i++) {
        const city = ALL_CITY_LIGHTS[i]
        if (city.linkTo === undefined) continue
        const target = ALL_CITY_LIGHTS[city.linkTo]
        const lonA = wrapLon(city.lon)
        const lonB = wrapLon(target.lon)
        if (Math.abs(lonA - lonB) > 0.5 || Math.abs(lonA) > 0.78) continue

        const ptA = projectEarthPoint(
          lonA,
          city.lat,
          arcCenterX,
          arcCenterY,
          arcRadius,
          earthSpan
        )
        const ptB = projectEarthPoint(
          lonB,
          target.lat,
          arcCenterX,
          arcCenterY,
          arcRadius,
          earthSpan
        )

        // Keep right corner of Intro calm under the unboxed FIRST Tech Challenge logo
        if (
          ptA.x > width * 0.72 &&
          ptA.y > heroHeight - 135 &&
          ptA.y < heroHeight + 20
        ) {
          continue
        }

        ctx.strokeStyle = 'rgba(255, 176, 68, 0.13)'
        ctx.beginPath()
        ctx.moveTo(ptA.x, ptA.y)
        ctx.lineTo(ptB.x, ptB.y)
        ctx.stroke()
      }

      for (let i = 0; i < ALL_CITY_LIGHTS.length; i++) {
        const city = ALL_CITY_LIGHTS[i]
        const lon = wrapLon(city.lon)
        if (Math.abs(lon) > 0.8) continue

        const pt = projectEarthPoint(
          lon,
          city.lat,
          arcCenterX,
          arcCenterY,
          arcRadius,
          earthSpan
        )
        if (pt.y > height + 10 || pt.x < -20 || pt.x > width + 20) continue

        const logoFade =
          pt.x > width * 0.68 &&
          pt.y > heroHeight - 140 &&
          pt.y < heroHeight + 25
            ? Math.max(0, 1 - (pt.x - width * 0.68) / (width * 0.12))
            : 1
        const edgeFade = Math.max(0, 1 - Math.abs(lon) * 1.28)
        const limbFade = Math.min(1, city.lat / 0.04)
        const bottomFade = Math.min(1, (height - pt.y) / 90)
        const alpha =
          city.intensity * edgeFade * limbFade * logoFade * bottomFade
        if (alpha <= 0.03) continue

        if (city.isHub) {
          const glowR = city.radius * 7.5
          const hubGlow = ctx.createRadialGradient(pt.x, pt.y, 0, pt.x, pt.y, glowR)
          hubGlow.addColorStop(0, `rgba(255, 224, 132, ${(alpha * 0.5).toFixed(3)})`)
          hubGlow.addColorStop(0.35, `rgba(255, 148, 42, ${(alpha * 0.22).toFixed(3)})`)
          hubGlow.addColorStop(1, 'rgba(255, 107, 26, 0)')
          ctx.fillStyle = hubGlow
          ctx.beginPath()
          ctx.arc(pt.x, pt.y, glowR, 0, Math.PI * 2)
          ctx.fill()
        }

        ctx.fillStyle = city.isHub
          ? `rgba(255, 244, 206, ${(alpha * 0.9).toFixed(3)})`
          : `rgba(255, 198, 92, ${(alpha * 0.7).toFixed(3)})`
        ctx.beginPath()
        ctx.arc(pt.x, pt.y, city.radius, 0, Math.PI * 2)
        ctx.fill()
      }

      // 4d. Translucent orbital weather cloud swirls drifting across the full Earth body
      for (let i = 0; i < ALL_CLOUD_BANDS.length; i++) {
        const band = ALL_CLOUD_BANDS[i]
        let cloudLon = band.lon + ((timeSec * 0.0038 * band.speedMul) % spinPeriod)
        while (cloudLon > spinPeriod * 0.5) cloudLon -= spinPeriod
        while (cloudLon < -spinPeriod * 0.5) cloudLon += spinPeriod
        if (Math.abs(cloudLon) > 0.84) continue

        const sunProx = Math.max(
          0,
          (1 - Math.abs(cloudLon - sunLon) * 2.2) * Math.max(0, 1 - band.lat * 1.6)
        )
        const edgeFade = Math.max(0, 1 - Math.abs(cloudLon) * 1.22)
        const bottomFade = Math.min(1, (1 - band.lat) / 0.14)
        const alpha = band.alpha * edgeFade * bottomFade * (0.75 + sunProx * 0.55)
        if (alpha <= 0.015) continue

        const pStart = projectEarthPoint(
          cloudLon - band.lonSpan,
          band.lat + 0.015,
          arcCenterX,
          arcCenterY,
          arcRadius,
          earthSpan
        )
        const pMid = projectEarthPoint(
          cloudLon,
          band.lat - 0.014 * Math.sin(band.seed),
          arcCenterX,
          arcCenterY,
          arcRadius,
          earthSpan
        )
        const pEnd = projectEarthPoint(
          cloudLon + band.lonSpan,
          band.lat + 0.012,
          arcCenterX,
          arcCenterY,
          arcRadius,
          earthSpan
        )

        const cloudGrad = ctx.createLinearGradient(
          pStart.x,
          pStart.y,
          pEnd.x,
          pEnd.y
        )
        const r = Math.round(198 + sunProx * 57)
        const g = Math.round(218 + sunProx * 12)
        const b = Math.round(244 - sunProx * 58)
        cloudGrad.addColorStop(0, `rgba(${r}, ${g}, ${b}, 0)`)
        cloudGrad.addColorStop(0.32, `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`)
        cloudGrad.addColorStop(0.68, `rgba(${r}, ${g}, ${b}, ${(alpha * 0.85).toFixed(3)})`)
        cloudGrad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`)

        ctx.strokeStyle = cloudGrad
        ctx.lineCap = 'round'
        ctx.lineWidth = band.thickness * earthSpan * 0.45
        ctx.beginPath()
        ctx.moveTo(pStart.x, pStart.y)
        ctx.quadraticCurveTo(pMid.x, pMid.y, pEnd.x, pEnd.y)
        ctx.stroke()
      }

      // 4e. Inner atmospheric horizon scatter rim right inside Earth's upper curve
      const innerAtmo = ctx.createRadialGradient(
        arcCenterX,
        arcCenterY,
        arcRadius - 34,
        arcCenterX,
        arcCenterY,
        arcRadius
      )
      innerAtmo.addColorStop(0, 'rgba(62, 146, 238, 0)')
      innerAtmo.addColorStop(0.68, 'rgba(92, 178, 255, 0.16)')
      innerAtmo.addColorStop(1, 'rgba(182, 224, 255, 0.42)')
      ctx.fillStyle = innerAtmo
      ctx.fillRect(0, horizonY - 12, width, Math.min(height - horizonY + 24, 480))

      // Subtle atmospheric night-side terminator dissolving Earth cleanly at the very bottom of Who We Are
      const bottomShadow = ctx.createLinearGradient(0, height - 220, 0, height)
      bottomShadow.addColorStop(0, 'rgba(6, 7, 10, 0)')
      bottomShadow.addColorStop(0.68, 'rgba(9, 8, 9, 0.56)')
      bottomShadow.addColorStop(1, 'rgba(17, 13, 12, 0.98)')
      ctx.fillStyle = bottomShadow
      ctx.fillRect(0, height - 220, width, 220)

      ctx.restore()

      // 5. EARTH ATMOSPHERIC HORIZON LIMB (Rayleigh blue fading smoothly into ARES sunrise crimson-orange-gold)
      ctx.save()
      const startAngle = Math.PI * 1.18
      const endAngle = Math.PI * 1.82

      const blueRimHalo = ctx.createLinearGradient(
        width * 0.04,
        horizonY,
        width * 0.96,
        horizonY
      )
      blueRimHalo.addColorStop(0, 'rgba(56, 138, 238, 0)')
      blueRimHalo.addColorStop(0.16, 'rgba(72, 162, 255, 0.36)')
      blueRimHalo.addColorStop(0.36, 'rgba(116, 194, 255, 0.46)')
      blueRimHalo.addColorStop(0.5, 'rgba(255, 164, 72, 0.56)')
      blueRimHalo.addColorStop(0.64, 'rgba(116, 194, 255, 0.46)')
      blueRimHalo.addColorStop(0.84, 'rgba(72, 162, 255, 0.36)')
      blueRimHalo.addColorStop(1, 'rgba(56, 138, 238, 0)')

      ctx.strokeStyle = blueRimHalo
      ctx.lineWidth = 7
      ctx.beginPath()
      ctx.arc(arcCenterX, arcCenterY, arcRadius + 1, startAngle, endAngle)
      ctx.stroke()

      const horizonCore = ctx.createLinearGradient(
        width * 0.04,
        horizonY,
        width * 0.96,
        horizonY
      )
      horizonCore.addColorStop(0, 'rgba(74, 162, 255, 0)')
      horizonCore.addColorStop(0.14, 'rgba(98, 186, 255, 0.65)')
      horizonCore.addColorStop(0.32, 'rgba(255, 108, 44, 0.82)')
      horizonCore.addColorStop(0.5, 'rgba(255, 224, 128, 0.98)')
      horizonCore.addColorStop(0.68, 'rgba(255, 108, 44, 0.82)')
      horizonCore.addColorStop(0.86, 'rgba(98, 186, 255, 0.65)')
      horizonCore.addColorStop(1, 'rgba(74, 162, 255, 0)')

      ctx.strokeStyle = horizonCore
      ctx.lineWidth = 1.8
      ctx.beginPath()
      ctx.arc(arcCenterX, arcCenterY, arcRadius, startAngle, endAngle)
      ctx.stroke()

      const flareRadius =
        Math.min(width * 0.22, 230) * (0.88 + smoothIntensity * 0.28)
      const flareGrad = ctx.createRadialGradient(
        sunX,
        sunY,
        0,
        sunX,
        sunY,
        flareRadius
      )
      flareGrad.addColorStop(
        0,
        `rgba(255, 248, 222, ${0.62 + smoothIntensity * 0.24})`
      )
      flareGrad.addColorStop(
        0.16,
        `rgba(255, 208, 72, ${0.36 + smoothIntensity * 0.16})`
      )
      flareGrad.addColorStop(0.42, 'rgba(255, 92, 28, 0.14)')
      flareGrad.addColorStop(0.72, 'rgba(84, 168, 255, 0.04)')
      flareGrad.addColorStop(1, 'rgba(7, 6, 6, 0)')

      ctx.fillStyle = flareGrad
      ctx.beginPath()
      ctx.arc(sunX, sunY, flareRadius, 0, Math.PI * 2)
      ctx.fill()

      const segSpan = 0.085
      const segGrad = ctx.createRadialGradient(sunX, sunY, 0, sunX, sunY, 175)
      segGrad.addColorStop(0, 'rgba(255, 252, 236, 0.96)')
      segGrad.addColorStop(0.45, 'rgba(255, 198, 68, 0.62)')
      segGrad.addColorStop(1, 'rgba(255, 107, 26, 0)')
      ctx.strokeStyle = segGrad
      ctx.lineWidth = 2.6
      ctx.beginPath()
      ctx.arc(
        arcCenterX,
        arcCenterY,
        arcRadius,
        sunTheta - segSpan,
        sunTheta + segSpan
      )
      ctx.stroke()

      ctx.restore()
    }

    const tick = (timestamp: number) => {
      if (lastTimestamp === 0) lastTimestamp = timestamp
      const dt = Math.min(0.05, Math.max(0, (timestamp - lastTimestamp) / 1000))
      lastTimestamp = timestamp

      if (
        !pausedRef.current &&
        !reducedRef.current &&
        isInViewport &&
        !document.hidden
      ) {
        simTime += dt

        const target = pointerNormRef.current
        const targetX = target.active ? target.x : 0.5
        const targetY = target.active ? target.y : 0.45
        const targetIntensity = target.active ? 1 : 0

        const lerpFactor = 1 - Math.exp(-dt * 5.2)
        smoothX += (targetX - smoothX) * lerpFactor
        smoothY += (targetY - smoothY) * lerpFactor
        smoothIntensity += (targetIntensity - smoothIntensity) * lerpFactor

        drawFrame(simTime)
      }

      if (!reducedRef.current) {
        rafId = window.requestAnimationFrame(tick)
      }
    }

    resize()
    drawFrame(simTime)

    const resizeObserver = new ResizeObserver(() => {
      resize()
      drawFrame(simTime)
    })
    if (canvas.parentElement) {
      resizeObserver.observe(canvas.parentElement)
      const heroEl = canvas.parentElement.querySelector<HTMLElement>('#hero')
      if (heroEl) resizeObserver.observe(heroEl)
    }

    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        isInViewport = entries[0]?.isIntersecting ?? true
        if (isInViewport) {
          lastTimestamp = 0
          drawFrame(simTime)
        }
      },
      { threshold: 0.01 }
    )
    visibilityObserver.observe(canvas)

    const onVisibilityChange = () => {
      if (!document.hidden) {
        lastTimestamp = 0
      }
    }
    document.addEventListener('visibilitychange', onVisibilityChange)

    if (!reducedMotion) {
      rafId = window.requestAnimationFrame(tick)
    }

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId)
      resizeObserver.disconnect()
      visibilityObserver.disconnect()
      document.removeEventListener('visibilitychange', onVisibilityChange)
    }
  }, [reducedMotion, pointerNormRef])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="hero-enter-stage pointer-events-none absolute inset-0 z-0 h-full w-full"
    />
  )
}
