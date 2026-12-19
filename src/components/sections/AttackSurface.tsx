import { cn } from '@/lib/utils'

/**
 * Hero visual: an AI "attack surface" map. An LLM core sits in the middle,
 * surrounded by the parts attackers go after (prompts, RAG, agents, MCP,
 * APIs, cloud). Red attack packets travel inward, a radar sweep scans and
 * findings flash up. Pure SVG (server-rendered, no JS, no 3D); motion is
 * hidden for visitors who prefer reduced motion.
 */

const C = 260
const RED = '#e10600'
const RED_LIGHT = '#ff4d4d'

const nodes = [
  { label: 'Prompts', angle: 295 },
  { label: 'RAG', angle: 330 },
  { label: 'Agents', angle: 20 },
  { label: 'MCP tools', angle: 70 },
  { label: 'APIs', angle: 120 },
  { label: 'Cloud', angle: 165 },
]

const findings = [
  { text: 'PROMPT INJECTION', x: 12, y: 122, w: 138, begin: 0 },
  { text: 'RAG DATA LEAK', x: 106, y: 38, w: 118, begin: 3 },
  { text: 'TOOL ABUSE · MCP', x: 378, y: 138, w: 136, begin: 6 },
]

const at = (angle: number, r: number) => {
  const rad = (angle * Math.PI) / 180
  return { x: +(C + r * Math.sin(rad)).toFixed(1), y: +(C - r * Math.cos(rad)).toFixed(1) }
}

export function AttackSurface({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 520 520" className={cn('overflow-visible', className)} aria-hidden focusable="false">
      <style>{`
        .kn-spin{transform-box:view-box;transform-origin:${C}px ${C}px;animation:kn-spin 9s linear infinite}
        .kn-spin-slow{transform-box:view-box;transform-origin:${C}px ${C}px;animation:kn-spin 80s linear infinite reverse}
        @keyframes kn-spin{to{transform:rotate(360deg)}}
        .kn-blink{animation:kn-blink 1.6s ease-in-out infinite}
        @keyframes kn-blink{50%{opacity:.25}}
        @media (prefers-reduced-motion: reduce){.kn-anim{display:none}.kn-spin,.kn-spin-slow,.kn-blink{animation:none}}
      `}</style>
      <defs>
        <radialGradient id="kn-as-glow">
          <stop offset="0" stopColor={RED} stopOpacity="0.55" />
          <stop offset="1" stopColor={RED} stopOpacity="0" />
        </radialGradient>
        <linearGradient id="kn-as-sweep" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={RED} stopOpacity="0" />
          <stop offset="1" stopColor={RED} stopOpacity="0.28" />
        </linearGradient>
        <filter id="kn-as-blur" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3" />
        </filter>
      </defs>

      {/* Range rings */}
      <circle cx={C} cy={C} r={250} fill="none" stroke="#ffffff" strokeOpacity="0.07" />
      <g className="kn-spin-slow">
        <circle cx={C} cy={C} r={236} fill="none" stroke={RED} strokeOpacity="0.45" strokeDasharray="2 12" />
      </g>
      <circle cx={C} cy={C} r={190} fill="none" stroke="#ffffff" strokeOpacity="0.06" strokeDasharray="4 6" />
      <circle cx={C} cy={C} r={125} fill="none" stroke="#ffffff" strokeOpacity="0.07" />
      <line x1={C - 250} y1={C} x2={C + 250} y2={C} stroke="#ffffff" strokeOpacity="0.04" />
      <line x1={C} y1={C - 250} x2={C} y2={C + 250} stroke="#ffffff" strokeOpacity="0.04" />

      {/* Radar sweep */}
      <g className="kn-spin">
        <path d={`M${C} ${C} L${C} 10 A250 250 0 0 1 420.7 68.5 Z`} fill="url(#kn-as-sweep)" />
        <line x1={C} y1={C} x2="420.7" y2="68.5" stroke={RED_LIGHT} strokeOpacity="0.55" />
      </g>

      {/* Spokes and attack packets */}
      {nodes.map((n, i) => {
        const outer = at(n.angle, 250)
        const inner = at(n.angle, 58)
        const path = `M${outer.x} ${outer.y} L${inner.x} ${inner.y}`
        return (
          <g key={n.label}>
            <path d={path} stroke={RED} strokeOpacity="0.22" strokeDasharray="3 5" />
            <g className="kn-anim">
              <circle r="7" fill={RED} opacity="0.5" filter="url(#kn-as-blur)">
                <animateMotion dur="3.2s" begin={`${i * 0.55}s`} repeatCount="indefinite" path={path} />
              </circle>
              <circle r="3" fill={RED_LIGHT}>
                <animateMotion dur="3.2s" begin={`${i * 0.55}s`} repeatCount="indefinite" path={path} />
              </circle>
            </g>
          </g>
        )
      })}

      {/* Core */}
      <circle cx={C} cy={C} r={110} fill="url(#kn-as-glow)" />
      <g className="kn-anim">
        <circle cx={C} cy={C} r={50} fill="none" stroke={RED_LIGHT} strokeWidth="1.5">
          <animate attributeName="r" values="50;118" dur="2.4s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.7;0" dur="2.4s" repeatCount="indefinite" />
        </circle>
      </g>
      {[-24, -8, 8, 24].map((d) => (
        <g key={d} stroke={RED} strokeOpacity="0.8" strokeWidth="2">
          <line x1={C + d} y1={C - 56} x2={C + d} y2={C - 44} />
          <line x1={C + d} y1={C + 44} x2={C + d} y2={C + 56} />
          <line x1={C - 56} y1={C + d} x2={C - 44} y2={C + d} />
          <line x1={C + 44} y1={C + d} x2={C + 56} y2={C + d} />
        </g>
      ))}
      <rect
        x={C - 44}
        y={C - 44}
        width="88"
        height="88"
        rx="14"
        fill="#0b0b0d"
        stroke={RED}
        strokeWidth="1.5"
      />
      <rect
        x={C - 34}
        y={C - 34}
        width="68"
        height="68"
        rx="9"
        fill="none"
        stroke={RED}
        strokeOpacity="0.35"
      />
      <text
        x={C}
        y={C + 4}
        textAnchor="middle"
        fill="#ffffff"
        fontFamily="var(--font-mono, monospace)"
        fontSize="22"
        fontWeight="700"
      >
        LLM
      </text>
      <text
        x={C}
        y={C + 22}
        textAnchor="middle"
        fill={RED_LIGHT}
        fontFamily="var(--font-mono, monospace)"
        fontSize="9"
        letterSpacing="2"
      >
        TARGET
      </text>

      {/* Attack surface nodes */}
      {nodes.map((n, i) => {
        const p = at(n.angle, 190)
        const w = n.label.length * 9 + 34
        return (
          <g key={n.label}>
            <rect
              x={p.x - w / 2}
              y={p.y - 17}
              width={w}
              height="34"
              rx="9"
              fill="#0d0d10"
              stroke={RED}
              strokeOpacity="0.45"
            />
            <circle
              cx={p.x - w / 2 + 14}
              cy={p.y}
              r="3.5"
              fill={RED_LIGHT}
              className="kn-blink"
              style={{ animationDelay: `${i * 0.3}s` }}
            />
            <text
              x={p.x - w / 2 + 25}
              y={p.y + 5}
              fill="#e4e4e7"
              fontFamily="var(--font-mono, monospace)"
              fontSize="14"
            >
              {n.label}
            </text>
          </g>
        )
      })}

      {/* Findings flashing up */}
      <g className="kn-anim">
        {findings.map((f) => (
          <g key={f.text} opacity="0">
            <animate
              attributeName="opacity"
              values="0;1;1;0;0"
              keyTimes="0;0.06;0.28;0.34;1"
              dur="9s"
              begin={`${f.begin}s`}
              repeatCount="indefinite"
            />
            <rect
              x={f.x}
              y={f.y}
              width={f.w}
              height="22"
              rx="5"
              fill={RED}
              fillOpacity="0.16"
              stroke={RED_LIGHT}
              strokeOpacity="0.7"
            />
            <text
              x={f.x + f.w / 2}
              y={f.y + 15}
              textAnchor="middle"
              fill={RED_LIGHT}
              fontFamily="var(--font-mono, monospace)"
              fontSize="10.5"
              fontWeight="700"
              letterSpacing="1"
            >
              {f.text}
            </text>
          </g>
        ))}
      </g>
    </svg>
  )
}
