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
      <div aria-hidden className="kn-preloader fixed inset-0 z-[150] grid place-items-center bg-bg-0">
        <div className="relative">
          <svg viewBox="0 0 64 64" className="h-20 w-20">
            <path d={m.shield} fill="none" stroke="#ff2e2e" strokeWidth="1.2" pathLength={1} className="kn-pre-draw" />
            <path d={m.shield} fill="#e10600" className="kn-pre-fill" />
          </svg>
          <div className="kn-pre-scan absolute inset-x-[-40%] h-px bg-gradient-to-r from-transparent via-red-400 to-transparent shadow-[0_0_12px_#ff2e2e]" />
        </div>
      </div>
      <style>{`
        .kn-preloader { will-change: opacity, transform; animation: kn-pre-out .35s cubic-bezier(.76,0,.24,1) .8s forwards; }
        .kn-pre-draw { stroke-dasharray: 1; stroke-dashoffset: 1; animation: kn-pre-draw .55s cubic-bezier(.65,0,.35,1) forwards; }
        .kn-pre-fill { opacity: 0; animation: kn-pre-fill .25s ease-out .45s forwards; }
        .kn-pre-scan { top: 0; opacity: 0; will-change: transform, opacity; animation: kn-pre-scan .5s ease-in-out .35s forwards; }
        @keyframes kn-pre-out { to { opacity: 0; transform: translateY(-2%); visibility: hidden } }
        @keyframes kn-pre-draw { to { stroke-dashoffset: 0 } }
        @keyframes kn-pre-fill { to { opacity: 1 } }
        @keyframes kn-pre-scan { 0% { transform: translateY(0); opacity: 0 } 20% { opacity: 1 } 100% { transform: translateY(5rem); opacity: 0 } }
        .kn-pre-skip .kn-preloader { display: none }
        @media (prefers-reduced-motion: reduce) { .kn-preloader { display: none } }
      `}</style>
    </>
  )
}
