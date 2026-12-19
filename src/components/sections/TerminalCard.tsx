import { Typewriter } from '@/components/motion/Typewriter'
import { LiveBadge } from '@/components/ui/Badge'
import { cn } from '@/lib/utils'

/** Hero terminal card: types a fictional LLM probe and streams findings by severity. */
export function TerminalCard({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        'border-line bg-bg-1/90 overflow-hidden rounded-2xl border shadow-[0_30px_80px_-30px_rgb(225_6_0/0.45)] backdrop-blur-md',
        className,
      )}
    >
      <div className="border-line flex items-center gap-2 border-b px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-red-500" />
        <span className="bg-line-strong h-2.5 w-2.5 rounded-full" />
        <span className="bg-line-strong h-2.5 w-2.5 rounded-full" />
        <span className="text-text-2 ml-2 truncate font-mono text-[0.7rem]">
          kunal · llm-engagement KN-DEMO
        </span>
        <LiveBadge className="ml-auto px-2 text-[0.6rem]" label="Live" />
      </div>
      <Typewriter
        className="min-h-[14.5rem] p-4 text-[0.7rem] leading-6 sm:text-[0.76rem]"
        speed={32}
        loop
        lines={[
          { text: '$ kn-llm-probe --target chat.client.ai', className: 'text-text-0' },
          {
            text: '› 3 tools · RAG over docs · 2 MCP servers',
            className: 'text-text-2',
            instant: true,
            pause: 450,
          },
          {
            text: '[CRITICAL] Indirect prompt injection via PDF',
            className: 'text-[#ff4d4d]',
            instant: true,
            pause: 380,
          },
          {
            text: '[HIGH]     Agent tool call exfiltrates tickets',
            className: 'text-sev-high',
            instant: true,
            pause: 380,
          },
          {
            text: '[HIGH]     System prompt + API key disclosed',
            className: 'text-sev-high',
            instant: true,
            pause: 380,
          },
          {
            text: '[MEDIUM]   No limit on /chat token spend',
            className: 'text-sev-medium',
            instant: true,
            pause: 450,
          },
          {
            text: '✓ mapped: LLM01 · LLM02 · LLM06 · LLM07 · LLM10',
            className: 'text-success',
            instant: true,
            pause: 2600,
          },
        ]}
      />
      <p className="border-line text-text-2 border-t px-4 py-2 font-mono text-[0.6rem]">
        Illustrative demo · fictional target
      </p>
    </div>
  )
}
