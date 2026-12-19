'use client'

import { useEffect, useRef } from 'react'
import {
  PerspectiveCamera,
  Scene,
  WebGLRenderer,
  AdditiveBlending,
  BufferGeometry,
  Color,
  Float32BufferAttribute,
  Group,
  Line,
  LineBasicMaterial,
  LineSegments,
  Mesh,
  MeshBasicMaterial,
  Points,
  PointsMaterial,
  QuadraticBezierCurve3,
  SphereGeometry,
  Vector3,
} from 'three'
import { fibonacciLatLon, ORIGINS, PUNE, seeded, toVec3 } from './globe-math'

const SHIELD_R = 0.14
const PERIOD = 4.2
const TRAIL = 18
const SEGMENTS = 72

type Arc = { line: Line; geo: BufferGeometry; hit: Mesh; offset: number }

function buildScene() {
  const root = new Group()
  const rand = seeded(11)

  // Occluding core so back-facing dots fade out
  root.add(new Mesh(new SphereGeometry(0.985, 48, 48), new MeshBasicMaterial({ color: '#070708' })))

  // Dot cloud
  const pts = fibonacciLatLon(2200)
  const pos: number[] = []
  const col: number[] = []
  const grey = new Color('#9a9aa3')
  const red = new Color('#ff2e2e')
  for (const p of pts) {
    pos.push(...toVec3(p.lat, p.lon, 1.0))
    const c = rand() > 0.94 ? red : grey
    col.push(c.r, c.g, c.b)
  }
  const dotGeo = new BufferGeometry()
  dotGeo.setAttribute('position', new Float32BufferAttribute(pos, 3))
  dotGeo.setAttribute('color', new Float32BufferAttribute(col, 3))
  root.add(
    new Points(
      dotGeo,
      new PointsMaterial({
        size: 0.011,
        vertexColors: true,
        transparent: true,
        opacity: 0.85,
        sizeAttenuation: true,
      }),
    ),
  )

  // Graticule
  const g: number[] = []
  for (let lat = -60; lat <= 60; lat += 30)
    for (let lon = -180; lon < 180; lon += 4)
      g.push(...toVec3(lat, lon, 1.002), ...toVec3(lat, lon + 4, 1.002))
  for (let lon = -180; lon < 180; lon += 30)
    for (let lat = -88; lat < 88; lat += 4) g.push(...toVec3(lat, lon, 1.002), ...toVec3(lat + 4, lon, 1.002))
  const gGeo = new BufferGeometry()
  gGeo.setAttribute('position', new Float32BufferAttribute(g, 3))
  root.add(
    new LineSegments(gGeo, new LineBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.05 })),
  )

  // Pune node + shield
  const puneV = new Vector3(...toVec3(PUNE.lat, PUNE.lon, 1.0))
  const node = new Mesh(new SphereGeometry(0.022, 16, 16), new MeshBasicMaterial({ color: '#ffffff' }))
  node.position.copy(puneV)
  root.add(node)
  const shieldMat = new MeshBasicMaterial({
    color: '#ff2e2e',
    transparent: true,
    opacity: 0.18,
    blending: AdditiveBlending,
    depthWrite: false,
  })
  const shield = new Mesh(new SphereGeometry(SHIELD_R, 32, 32), shieldMat)
  shield.position.copy(puneV)
  root.add(shield)
  const pulseMat = shieldMat.clone()
  const pulse = new Mesh(new SphereGeometry(SHIELD_R, 32, 32), pulseMat)
  pulse.position.copy(puneV)
  root.add(pulse)

  // Attack arcs: end on the shield surface (blocked)
  const arcs: Arc[] = ORIGINS.map((o, i) => {
    const start = new Vector3(...toVec3(o.lat, o.lon, 1.0))
    const dir = start.clone().sub(puneV).normalize()
    const end = puneV
      .clone()
      .add(dir.multiplyScalar(SHIELD_R))
      .normalize()
      .multiplyScalar(1.0 + SHIELD_R * 0.4)
    const dist = start.distanceTo(end)
    const mid = start
      .clone()
      .add(end)
      .normalize()
      .multiplyScalar(1 + 0.18 + dist * 0.28)
    const curve = new QuadraticBezierCurve3(start, mid, end)
    const geo = new BufferGeometry().setFromPoints(curve.getPoints(SEGMENTS))
    geo.setDrawRange(0, 0)
    const line = new Line(
      geo,
      new LineBasicMaterial({
        color: '#ff2e2e',
        transparent: true,
        opacity: 0.95,
        blending: AdditiveBlending,
      }),
    )
    root.add(line)
    const ghost = new Line(
      geo.clone(),
      new LineBasicMaterial({ color: '#ff2e2e', transparent: true, opacity: 0.08 }),
    )
    root.add(ghost)
    const hit = new Mesh(
      new SphereGeometry(0.018, 12, 12),
      new MeshBasicMaterial({
        color: '#ff6b6b',
        transparent: true,
        opacity: 0,
        blending: AdditiveBlending,
        depthWrite: false,
      }),
    )
    hit.position.copy(end)
    root.add(hit)
    return { line, geo, hit, offset: (i * 0.73 + rand() * 0.6) % PERIOD }
  })

  return { root, arcs, shieldMat, pulse, pulseMat }
}

/**
 * Hero 3D globe: React component driving a tree-shaken three.js scene
 * (only the classes used are imported, which keeps the lazy chunk small).
 * DPR ≤ 1.5; pauses off-screen / tab hidden; drag to rotate; mouse parallax.
 */
export default function HeroGlobe({ onReady }: { onReady?: () => void }) {
  const wrap = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = wrap.current
    if (!el) return
    const renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5))
    el.appendChild(renderer.domElement)
    renderer.domElement.style.width = '100%'
    renderer.domElement.style.height = '100%'

    const scene3 = new Scene()
    const camera = new PerspectiveCamera(40, 1, 0.1, 100)
    camera.position.set(0, 0, 3.15)
    const built = buildScene()
    scene3.add(built.root)

    const resize = () => {
      const w = el.clientWidth,
        h = el.clientHeight
      renderer.setSize(w, h, false)
      camera.aspect = w / Math.max(1, h)
      camera.updateProjectionMatrix()
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(el)

    // Input: parallax + drag
    const pointer = { x: 0, y: 0 }
    const drag = { x: 0, y: 0 }
    const rot = { x: 0, y: 0 }
    let down: { x: number; y: number; dx: number; dy: number } | null = null
    const onWinMove = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.y = (e.clientY / window.innerHeight) * 2 - 1
    }
    const onDown = (e: PointerEvent) => {
      down = { x: e.clientX, y: e.clientY, dx: drag.x, dy: drag.y }
      el.setPointerCapture(e.pointerId)
    }
    const onMove = (e: PointerEvent) => {
      if (!down) return
      drag.x = down.dx + (e.clientX - down.x) * 0.005
      drag.y = Math.max(-0.6, Math.min(0.6, down.dy + (e.clientY - down.y) * 0.004))
    }
    const onUp = () => {
      down = null
    }
    window.addEventListener('pointermove', onWinMove, { passive: true })
    el.addEventListener('pointerdown', onDown)
    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerup', onUp)
    el.addEventListener('pointercancel', onUp)

    // Loop (paused off-screen / hidden tab)
    const baseX = (PUNE.lat * Math.PI) / 180
    const baseY = (-PUNE.lon * Math.PI) / 180
    const t0 = performance.now()
    let raf = 0
    let visible = true
    let readyFired = false
    const frame = () => {
      const t = (performance.now() - t0) / 1000
      const targetY = baseY + Math.sin(t * 0.12) * 0.55 + pointer.x * 0.12 + drag.x
      const targetX = baseX + pointer.y * 0.08 + drag.y
      rot.y += (targetY - rot.y) * 0.06
      rot.x += (targetX - rot.x) * 0.06
      built.root.rotation.set(rot.x, rot.y, 0)
      for (const a of built.arcs) {
        const ph = ((t + a.offset) % PERIOD) / PERIOD
        const travel = Math.min(1, ph / 0.55)
        const head = Math.floor(travel * SEGMENTS)
        const startIdx = Math.max(0, head - TRAIL)
        a.geo.setDrawRange(startIdx, ph < 0.62 ? Math.max(0, head - startIdx + 1) : 0)
        const hm = a.hit.material as MeshBasicMaterial
        const hp = (ph - 0.53) / 0.2
        hm.opacity = hp > 0 && hp < 1 ? 1 - hp : 0
        a.hit.scale.setScalar(1 + Math.max(0, hp) * 3)
      }
      const p = (t % 2.4) / 2.4
      built.pulse.scale.setScalar(1 + p * 1.1)
      built.pulseMat.opacity = 0.3 * (1 - p)
      built.shieldMat.opacity = 0.16 + Math.sin(t * 3) * 0.04
      renderer.render(scene3, camera)
      if (!readyFired) {
        readyFired = true
        onReady?.()
      }
      raf = requestAnimationFrame(frame)
    }
    const start = () => {
      cancelAnimationFrame(raf)
      if (visible && !document.hidden) raf = requestAnimationFrame(frame)
    }
    const io = new IntersectionObserver(([e]) => {
      visible = !!e?.isIntersecting
      start()
    })
    io.observe(el)
    document.addEventListener('visibilitychange', start)
    start()

    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      ro.disconnect()
      document.removeEventListener('visibilitychange', start)
      window.removeEventListener('pointermove', onWinMove)
      el.removeEventListener('pointerdown', onDown)
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerup', onUp)
      el.removeEventListener('pointercancel', onUp)
      built.root.traverse((o) => {
        const m = o as Mesh
        m.geometry?.dispose()
        ;(m.material as MeshBasicMaterial | undefined)?.dispose?.()
      })
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [onReady])

  return (
    <div
      ref={wrap}
      className="absolute inset-0 cursor-grab touch-pan-y active:cursor-grabbing"
      data-cursor
      aria-hidden
    />
  )
}
