import { Typewriter } from '@/components/motion/Typewriter'
import { LiveBadge } from '@/components/ui/Badge'
import { cn } from '@/lib/utils'

/** Hero terminal card: types a fictional scan and streams findings by severity. */
export function TerminalCard({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        'overflow-hidden rounded-2xl border border-line bg-bg-1/90 shadow-[0_30px_80px_-30px_rgb(225_6_0/0.45)] backdrop-blur-md',
        className,
      )}
    >
      <div className="flex items-center gap-2 border-b border-line px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-red-500" />
        <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
        <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
        <span className="ml-2 truncate font-mono text-[0.7rem] text-text-2">zenforce · engagement ZF-DEMO</span>
        <LiveBadge className="ml-auto px-2 text-[0.6rem]" label="Live" />
      </div>
      <Typewriter
        className="min-h-[13.5rem] p-4 text-[0.72rem] leading-6 sm:text-[0.78rem]"
        speed={34}
        loop
        lines={[
          { text: '$ zenforce scan --target api.client.com', className: 'text-text-0' },
          { text: '› mapping 52 endpoints · 4 user roles', className: 'text-text-2', instant: true, pause: 450 },
          { text: '[CRITICAL] BOLA  GET /v2/loans/{id}', className: 'text-[#ff4d4d]', instant: true, pause: 380 },
          { text: '[HIGH]     JWT signature not verified', className: 'text-sev-high', instant: true, pause: 380 },
          { text: '[MEDIUM]   No rate limit on /otp/verify', className: 'text-sev-medium', instant: true, pause: 380 },
          { text: '[LOW]      Verbose stack traces', className: 'text-[#6ea8ff]', instant: true, pause: 450 },
          { text: '✓ 4 findings manually verified · report ready', className: 'text-success', instant: true, pause: 2600 },
        ]}
      />
      <p className="border-t border-line px-4 py-2 font-mono text-[0.6rem] text-text-2">Illustrative demo · fictional target</p>
    </div>
  )
}
