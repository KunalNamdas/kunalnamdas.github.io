import type { ServiceCard } from '@/data/home'
import { cn } from '@/lib/utils'

/**
 * Animated line icons for the services grid (1.5px strokes, red accents).
 * Motion is CSS-only and plays on card hover (group-hover), so it stays idle otherwise.
 */
export function ServiceIcon({ name, className }: { name: ServiceCard['icon']; className?: string }) {
  const common = {
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.5,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  }
  return (
    <svg viewBox="0 0 48 48" className={cn('text-text-0 h-12 w-12', className)} aria-hidden>
      {name === 'radar' && (
        <g {...common}>
          <circle cx="24" cy="24" r="18" className="text-line-strong" stroke="currentColor" />
          <circle cx="24" cy="24" r="11" />
          <circle cx="24" cy="24" r="4" />
          <g className="origin-center transition-transform duration-[1.6s] ease-linear [transform-box:view-box] group-hover:rotate-[360deg]">
            <path d="M24 24 L37 11" stroke="var(--red-400)" />
          </g>
          <circle
            cx="32"
            cy="17"
            r="1.6"
            fill="var(--red-400)"
            stroke="none"
            className="opacity-40 group-hover:animate-pulse"
          />
        </g>
      )}
      {name === 'api' && (
        <g {...common}>
          <path d="M15 12 7 24l8 12M33 12l8 12-8 12" />
          <path
            d="M18 24h12"
            stroke="var(--red-400)"
            strokeDasharray="3 3"
            className="group-hover:animate-[dash-flow_0.8s_linear_infinite]"
          />
          <circle cx="24" cy="24" r="2" fill="var(--red-400)" stroke="none" />
        </g>
      )}
      {name === 'cloud' && (
        <g {...common}>
          <path d="M14 34a8 8 0 0 1-1-15.9A11 11 0 0 1 34 17a8.5 8.5 0 0 1-1 17H14Z" />
          <g className="transition-transform duration-500 group-hover:-translate-y-1">
            <circle cx="22" cy="26" r="3" stroke="var(--red-400)" />
            <path d="M25 26h7M29 26v3" stroke="var(--red-400)" />
          </g>
        </g>
      )}
      {name === 'network' && (
        <g {...common}>
          <path
            d="M24 10v10M12 36l9-10M36 36l-9-10M12 38h24"
            className="text-line-strong"
            stroke="currentColor"
          />
          <circle cx="24" cy="9" r="3.5" />
          <circle cx="11" cy="38" r="3.5" />
          <circle cx="37" cy="38" r="3.5" />
          <circle
            cx="24"
            cy="24"
            r="4"
            stroke="var(--red-400)"
            className="origin-center [transform-box:fill-box] group-hover:animate-[ping-soft_1.2s_ease-out_infinite]"
          />
        </g>
      )}
      {name === 'mobile' && (
        <g {...common}>
          <rect x="14" y="6" width="20" height="36" rx="4" />
          <path d="M21 37h6" />
          <path d="M19 16h10M19 21h6" className="text-line-strong" stroke="currentColor" />
          <path
            d="m19 28 3 3 7-7"
            stroke="var(--red-400)"
            pathLength={1}
            strokeDasharray="1"
            className="transition-[stroke-dashoffset] duration-500 [stroke-dashoffset:1] group-hover:[stroke-dashoffset:0]"
          />
        </g>
      )}
      {name === 'web' && (
        <g {...common}>
          <rect x="6" y="9" width="36" height="30" rx="3" />
          <path d="M6 16h36" />
          <circle cx="10.5" cy="12.5" r=".8" fill="currentColor" />
          <path
            d="m17 25-4 4 4 4M31 25l4 4-4 4"
            stroke="var(--red-400)"
            className="origin-center transition-transform duration-300 [transform-box:fill-box] group-hover:scale-110"
          />
          <path d="M26 23l-4 12" />
        </g>
      )}
      {name === 'code' && (
        <g {...common}>
          <path
            d="M8 12h20M8 18h28M8 24h14M8 30h24M8 36h18"
            className="text-line-strong"
            stroke="currentColor"
          />
          <rect
            x="6"
            y="21"
            width="36"
            height="6"
            rx="1"
            stroke="var(--red-400)"
            className="opacity-0 transition-opacity group-hover:opacity-100"
          />
          <circle cx="38" cy="36" r="5" />
          <path d="m41.5 39.5 3 3" />
        </g>
      )}
      {name === 'brain' && (
        <g {...common}>
          <path d="M8 12a4 4 0 0 1 4-4h24a4 4 0 0 1 4 4v16a4 4 0 0 1-4 4H22l-8 7v-7h-2a4 4 0 0 1-4-4V12Z" />
          <path d="M14 16h12" className="text-line-strong" stroke="currentColor" />
          <path
            d="M14 22h20"
            stroke="var(--red-400)"
            strokeDasharray="2 2"
            className="group-hover:animate-[dash-flow_0.8s_linear_infinite]"
          />
          <circle cx="36" cy="10" r="5" fill="var(--bg-2)" stroke="var(--red-400)" />
          <path d="M36 7.5v3M36 12.5v.01" stroke="var(--red-400)" />
        </g>
      )}
      {name === 'target' && (
        <g {...common}>
          <circle cx="24" cy="24" r="16" className="text-line-strong" stroke="currentColor" />
          <circle cx="24" cy="24" r="9" />
          <path d="M24 4v8M24 36v8M4 24h8M36 24h8" />
          <circle
            cx="24"
            cy="24"
            r="2.5"
            fill="var(--red-400)"
            stroke="none"
            className="origin-center [transform-box:fill-box] group-hover:animate-[ping-soft_1.2s_ease-out_infinite]"
          />
          <circle cx="24" cy="24" r="2.5" fill="var(--red-400)" stroke="none" />
        </g>
      )}
      {name === 'agent' && (
        <g {...common}>
          <rect x="15" y="14" width="18" height="15" rx="4" />
          <path d="M24 9v5M20 21h.01M28 21h.01" />
          <circle cx="24" cy="8" r="1.6" fill="var(--red-400)" stroke="none" />
          <path d="M15 22H9v14M33 22h6v14" className="text-line-strong" stroke="currentColor" />
          <rect x="5" y="36" width="8" height="6" rx="1.5" />
          <rect
            x="35"
            y="36"
            width="8"
            height="6"
            rx="1.5"
            stroke="var(--red-400)"
            className="origin-center transition-transform duration-500 [transform-box:fill-box] group-hover:scale-125"
          />
          <path
            d="M20 34h8"
            stroke="var(--red-400)"
            strokeDasharray="2 2"
            className="group-hover:animate-[dash-flow_0.8s_linear_infinite]"
          />
        </g>
      )}
      {name === 'database' && (
        <g {...common}>
          <ellipse cx="22" cy="11" rx="12" ry="4.5" />
          <path d="M10 11v22c0 2.5 5.4 4.5 12 4.5M34 11v11" />
          <path d="M10 22c0 2.5 5.4 4.5 12 4.5" className="text-line-strong" stroke="currentColor" />
          <g className="transition-transform duration-500 group-hover:-translate-y-1">
            <rect x="27" y="28" width="14" height="14" rx="2" stroke="var(--red-400)" />
            <path d="M31 33h6M31 37h4" stroke="var(--red-400)" />
          </g>
        </g>
      )}
    </svg>
  )
}
