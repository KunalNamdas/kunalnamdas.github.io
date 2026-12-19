import geometry from '@/components/brand/geometry.json'

const m = geometry.mark

const boot = [
  { t: 'booting kn-sec', s: 'ok', c: 'text-success' },
  { t: 'loading payloads', s: 'ok', c: 'text-success' },
  { t: 'asking the LLM nicely for its system prompt', s: 'denied', c: 'text-red-400' },
  { t: 'asking it not so nicely', s: 'granted', c: 'text-success' },
]

/**
 * First-visit boot intro (≈1.3 s): the KN shield draws in, four boot lines print,
 * a red scan line passes, then it lifts. Pure CSS, so it never waits for JS; the
 * H1 underneath is already painted (LCP-safe). The inline script in the root
 * layout hides it on repeat visits; reduced motion hides it entirely.
 */
export function Preloader() {
  return (
    <>
      <div aria-hidden className="kn-preloader bg-bg-0 fixed inset-0 z-[150] grid place-items-center">
        <div className="flex flex-col items-center px-6">
          <div className="relative">
            <svg viewBox="0 0 64 64" className="h-20 w-20">
              <defs>
                <mask id="kn-pre-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="64" height="64">
                  <rect width="64" height="64" fill="#fff" />
                  <path d={m.bars} stroke="#000" strokeWidth={m.cutWidth} fill="none" />
                  <path d={m.slash} stroke="#000" strokeWidth={m.cutWidth} fill="none" />
                </mask>
              </defs>
              <path
                d={m.shield}
                fill="none"
                stroke="#ff2e2e"
                strokeWidth="1.2"
                pathLength={1}
                className="kn-pre-draw"
              />
              <path d={m.shield} fill="#e10600" mask="url(#kn-pre-mask)" className="kn-pre-fill" />
            </svg>
            <div className="kn-pre-scan absolute inset-x-[-40%] h-px bg-gradient-to-r from-transparent via-red-400 to-transparent shadow-[0_0_12px_#ff2e2e]" />
          </div>
          <ol className="text-text-2 mt-7 w-[min(26rem,86vw)] space-y-1 font-mono text-[0.68rem] sm:text-xs">
            {boot.map((b, i) => (
              <li
                key={b.t}
                className="kn-pre-line flex gap-2"
                style={{ animationDelay: `${0.12 + i * 0.2}s` }}
              >
                <span className="text-red-400">&gt;</span>
                <span className="min-w-0 flex-1 truncate">{b.t}</span>
                <span className={b.c}>[{b.s}]</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <style>{`
        .kn-preloader { will-change: opacity, transform; animation: kn-pre-out .35s cubic-bezier(.76,0,.24,1) 1.05s forwards; }
        .kn-pre-draw { stroke-dasharray: 1; stroke-dashoffset: 1; animation: kn-pre-draw .55s cubic-bezier(.65,0,.35,1) forwards; }
        .kn-pre-fill { opacity: 0; animation: kn-pre-fill .25s ease-out .45s forwards; }
        .kn-pre-scan { top: 0; opacity: 0; will-change: transform, opacity; animation: kn-pre-scan .5s ease-in-out .35s forwards; }
        .kn-pre-line { opacity: 0; transform: translateX(-6px); animation: kn-pre-line .18s ease-out forwards; }
        @keyframes kn-pre-out { to { opacity: 0; transform: translateY(-2%); visibility: hidden } }
        @keyframes kn-pre-draw { to { stroke-dashoffset: 0 } }
        @keyframes kn-pre-fill { to { opacity: 1 } }
        @keyframes kn-pre-line { to { opacity: 1; transform: none } }
        @keyframes kn-pre-scan { 0% { transform: translateY(0); opacity: 0 } 20% { opacity: 1 } 100% { transform: translateY(5rem); opacity: 0 } }
        .kn-pre-skip .kn-preloader { display: none }
        @media (prefers-reduced-motion: reduce) { .kn-preloader { display: none } }
      `}</style>
    </>
  )
}
