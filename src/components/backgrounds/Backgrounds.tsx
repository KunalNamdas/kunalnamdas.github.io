import { cn } from '@/lib/utils'

/** Faint grid with an optional red scan line sweeping downward. */
export function GridBackground({ className, scan = true }: { className?: string; scan?: boolean }) {
  return (
    <div aria-hidden className={cn('pointer-events-none absolute inset-0 overflow-hidden', className)}>
      <div className="bg-grid mask-radial absolute inset-0" />
      {scan && (
        <div className="animate-scan absolute inset-x-0 top-0 h-[10%] bg-gradient-to-b from-transparent via-red-500/10 to-transparent">
          <div className="absolute inset-x-0 bottom-1/2 h-px bg-gradient-to-r from-transparent via-red-400/60 to-transparent" />
        </div>
      )}
    </div>
  )
}

/** Film-grain overlay (fixed, full viewport, ~3% opacity). */
export function NoiseOverlay({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn('bg-noise pointer-events-none fixed inset-0 z-[70] opacity-[0.035]', className)}
    />
  )
}

/** Soft radial red glow placed behind key elements. */
export function RedGlow({ className, intensity = 0.35 }: { className?: string; intensity?: number }) {
  return (
    <div
      aria-hidden
      className={cn('pointer-events-none absolute rounded-full lg:blur-3xl', className)}
      style={{ background: `radial-gradient(closest-side, rgb(225 6 0 / ${intensity}), transparent)` }}
    />
  )
}

/** Radar sweep: concentric rings + rotating conic beam + blips. CSS only. */
export function RadarSweep({ className, blips = true }: { className?: string; blips?: boolean }) {
  return (
    <div aria-hidden className={cn('pointer-events-none relative aspect-square', className)}>
      <div className="absolute inset-0 rounded-full border border-red-500/20" />
      <div className="absolute inset-[16%] rounded-full border border-red-500/15" />
      <div className="absolute inset-[33%] rounded-full border border-red-500/15" />
      <div className="absolute top-1/2 left-0 h-px w-full bg-red-500/10" />
      <div className="absolute top-0 left-1/2 h-full w-px bg-red-500/10" />
      <div
        className="animate-radar absolute inset-0 rounded-full"
        style={{
          background:
            'conic-gradient(from 0deg, rgb(255 46 46 / 0.45), rgb(255 46 46 / 0.08) 50deg, transparent 90deg)',
        }}
      />
      {blips &&
        [
          ['22%', '30%', '0s'],
          ['64%', '22%', '1.3s'],
          ['70%', '68%', '2.4s'],
          ['34%', '72%', '3.1s'],
        ].map(([l, t, d]) => (
          <span
            key={`${l}${t}`}
            className="absolute h-1.5 w-1.5 rounded-full bg-red-400"
            style={{ left: l, top: t }}
          >
            <span
              className="animate-pulse-dot absolute inset-0 rounded-full bg-red-400"
              style={{ animationDelay: d }}
            />
          </span>
        ))}
    </div>
  )
}
