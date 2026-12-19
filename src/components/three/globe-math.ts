/** Shared geometry for the hero globe (SVG fallback + R3F scene). */

export const PUNE = { lat: 18.5204, lon: 73.8567 }

/** Generic attack-origin points spread around the globe (unlabelled on purpose). */
export const ORIGINS: { lat: number; lon: number }[] = [
  { lat: 52, lon: 5 },
  { lat: 40, lon: -74 },
  { lat: 55, lon: 37 },
  { lat: 35, lon: 139 },
  { lat: -23, lon: -46 },
  { lat: 1, lon: 104 },
  { lat: -34, lon: 18 },
  { lat: 37, lon: -122 },
  { lat: 48, lon: 2 },
  { lat: -33, lon: 151 },
  { lat: 30, lon: 31 },
  { lat: 39, lon: 116 },
]

const rad = (d: number) => (d * Math.PI) / 180

/** Orthographic projection centred on (lat0, lon0). Returns null when on the far side. */
export function project(lat: number, lon: number, lat0: number, lon0: number, r: number) {
  const φ = rad(lat),
    λ = rad(lon),
    φ0 = rad(lat0),
    λ0 = rad(lon0)
  const cosc = Math.sin(φ0) * Math.sin(φ) + Math.cos(φ0) * Math.cos(φ) * Math.cos(λ - λ0)
  const x = r * Math.cos(φ) * Math.sin(λ - λ0)
  const y = r * (Math.cos(φ0) * Math.sin(φ) - Math.sin(φ0) * Math.cos(φ) * Math.cos(λ - λ0))
  return { x, y: -y, visible: cosc > 0, depth: cosc }
}

/** Unit-sphere vector (three.js convention: y up). */
export function toVec3(lat: number, lon: number, r = 1): [number, number, number] {
  const φ = rad(lat),
    λ = rad(lon)
  return [r * Math.cos(φ) * Math.sin(λ), r * Math.sin(φ), r * Math.cos(φ) * Math.cos(λ)]
}

/** Evenly distributed points on a sphere (Fibonacci lattice) as lat/lon. */
export function fibonacciLatLon(n: number) {
  const pts: { lat: number; lon: number }[] = []
  const golden = Math.PI * (3 - Math.sqrt(5))
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2
    const theta = golden * i
    pts.push({
      lat: (Math.asin(y) * 180) / Math.PI,
      lon: (((((theta * 180) / Math.PI) % 360) + 360) % 360) - 180,
    })
  }
  return pts
}

/** Deterministic pseudo-random (so SSR and client agree). */
export function seeded(seed: number) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}
