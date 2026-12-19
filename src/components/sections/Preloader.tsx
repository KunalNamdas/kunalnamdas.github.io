import geometry from '@/components/brand/geometry.json'

const m = geometry.mark

/**
 * First-visit preloader (≤ 1.1 s): logo stroke draws in, a red scan line
 * passes, then it lifts. It is pure CSS, so it never waits for JS. The H1 underneath is
 * already painted (LCP-safe). The inline script in the root layout hides it on
 * repeat visits and after the first page load; reduced motion hides it entirely.
 */
export function Preloader() {
  return (
    <>
      <div aria-hidden className="zf-preloader fixed inset-0 z-[150] grid place-items-center bg-bg-0">
        <div className="relative">
          <svg viewBox="0 0 64 64" className="h-20 w-20">
            <path d={m.shield} fill="none" stroke="#ff2e2e" strokeWidth="1.2" pathLength={1} className="zf-pre-draw" />
            <path d={m.shield} fill="#e10600" className="zf-pre-fill" />
          </svg>
          <div className="zf-pre-scan absolute inset-x-[-40%] h-px bg-gradient-to-r from-transparent via-red-400 to-transparent shadow-[0_0_12px_#ff2e2e]" />
        </div>
      </div>
      <style>{`
        .zf-preloader { will-change: opacity, transform; animation: zf-pre-out .35s cubic-bezier(.76,0,.24,1) .8s forwards; }
        .zf-pre-draw { stroke-dasharray: 1; stroke-dashoffset: 1; animation: zf-pre-draw .55s cubic-bezier(.65,0,.35,1) forwards; }
        .zf-pre-fill { opacity: 0; animation: zf-pre-fill .25s ease-out .45s forwards; }
        .zf-pre-scan { top: 0; opacity: 0; will-change: transform, opacity; animation: zf-pre-scan .5s ease-in-out .35s forwards; }
        @keyframes zf-pre-out { to { opacity: 0; transform: translateY(-2%); visibility: hidden } }
        @keyframes zf-pre-draw { to { stroke-dashoffset: 0 } }
        @keyframes zf-pre-fill { to { opacity: 1 } }
        @keyframes zf-pre-scan { 0% { transform: translateY(0); opacity: 0 } 20% { opacity: 1 } 100% { transform: translateY(5rem); opacity: 0 } }
        .zf-pre-skip .zf-preloader { display: none }
        @media (prefers-reduced-motion: reduce) { .zf-preloader { display: none } }
      `}</style>
    </>
  )
}
