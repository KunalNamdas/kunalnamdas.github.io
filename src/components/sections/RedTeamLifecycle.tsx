import { Reveal } from '@/components/motion/Reveal'
import { cn } from '@/lib/utils'

type Phase = 'Prepare' | 'Attack' | 'Learn'

/** 10-step red team lifecycle. Tactic IDs are MITRE ATT&CK Enterprise tactics. */
export const redTeamSteps: { title: string; body: string; phase: Phase; tactic?: string }[] = [
  {
    phase: 'Prepare',
    title: 'Scoping & rules of engagement',
    body: 'Objectives, white team, allowed techniques, stop conditions and written authorisation, agreed before anything is touched.',
  },
  {
    phase: 'Prepare',
    title: 'Threat intelligence',
    body: 'An adversary profile relevant to your sector, and the techniques worth emulating, including attacks on your AI systems.',
  },
  {
    phase: 'Attack',
    title: 'Reconnaissance & OSINT',
    body: 'People, technology, suppliers, leaked credentials and the external attack surface, mapped from the outside.',
    tactic: 'TA0043',
  },
  {
    phase: 'Attack',
    title: 'Infrastructure & payloads',
    body: 'Phishing domains, command-and-control and payloads, built for the scenario and tested against EDR in a lab first.',
    tactic: 'TA0042',
  },
  {
    phase: 'Attack',
    title: 'Initial access',
    body: 'Phishing, exposed services, password spraying or an AI assistant fed hostile content, whichever the scenario allows.',
    tactic: 'TA0001',
  },
  {
    phase: 'Attack',
    title: 'Execution & persistence',
    body: 'A quiet foothold that blends in with normal activity and survives a reboot or a password reset.',
    tactic: 'TA0002 · TA0003',
  },
  {
    phase: 'Attack',
    title: 'Privilege escalation & credentials',
    body: 'Kerberoasting, AD CS abuse, cloud IAM escalation and credential access towards admin rights.',
    tactic: 'TA0004 · TA0006',
  },
  {
    phase: 'Attack',
    title: 'Lateral movement',
    body: 'From host to host, and from on-prem identity to cloud and back, towards the systems that matter.',
    tactic: 'TA0008',
  },
  {
    phase: 'Attack',
    title: 'Objective & simulated exfiltration',
    body: 'The agreed crown jewel is reached and proven with minimal evidence. Exfiltration uses dummy data only.',
    tactic: 'TA0010',
  },
  {
    phase: 'Learn',
    title: 'Report & purple-team replay',
    body: 'My timeline beside what your defenders saw, then a replay with them to build and verify detections.',
  },
]

const phaseTone: Record<Phase, string> = {
  Prepare: 'border-line-strong text-text-1',
  Attack: 'border-red-500/60 text-red-400',
  Learn: 'border-success/60 text-success',
}

export function RedTeamLifecycle() {
  return (
    <ol className="relative mt-12 grid gap-4 md:grid-cols-2 md:gap-x-16">
      {/* centre spine on desktop, left spine on mobile */}
      <span
        aria-hidden
        className="from-line-strong to-success/70 absolute top-2 bottom-2 left-[1.15rem] w-px bg-gradient-to-b via-red-500/70 md:left-1/2"
      />
      {redTeamSteps.map((s, i) => {
        const right = i % 2 === 1
        return (
          <Reveal
            as="li"
            key={s.title}
            delay={(i % 2) * 0.08}
            className={cn(
              'relative pl-12 md:pl-0',
              right ? 'md:col-start-2 md:mt-16 md:pl-10' : 'md:col-start-1 md:pr-10',
            )}
          >
            <span
              aria-hidden
              className={cn(
                'bg-bg-0 absolute top-5 left-[0.4rem] grid h-6 w-6 place-items-center rounded-full border font-mono text-[0.6rem]',
                phaseTone[s.phase],
                // gap-x-16 puts the spine 2rem outside each column; 2rem + half the 1.5rem dot centres it on the spine
                right ? 'md:left-[-2.75rem]' : 'md:right-[-2.75rem] md:left-auto',
              )}
            >
              {i + 1}
            </span>
            <div className="border-line bg-bg-1 hover:border-line-strong rounded-2xl border p-5 transition-colors">
              <div className="flex flex-wrap items-center gap-2 font-mono text-[0.62rem] tracking-[0.15em] uppercase">
                <span className={cn('rounded border px-1.5 py-0.5', phaseTone[s.phase])}>{s.phase}</span>
                {s.tactic && (
                  <span className="text-text-2 tracking-normal normal-case">ATT&amp;CK {s.tactic}</span>
                )}
              </div>
              <h3 className="text-text-0 mt-3 text-lg font-semibold">
                <span className="mr-2 font-mono text-xs text-red-400">{String(i + 1).padStart(2, '0')}</span>
                {s.title}
              </h3>
              <p className="text-text-1 mt-2 text-sm leading-relaxed">{s.body}</p>
            </div>
          </Reveal>
        )
      })}
    </ol>
  )
}
