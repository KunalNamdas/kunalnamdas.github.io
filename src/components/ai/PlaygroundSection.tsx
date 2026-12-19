import { PromptPlayground } from '@/components/mockups/PromptPlayground'
import { Eyebrow } from '@/components/ui/Section'
import { RedGlow } from '@/components/backgrounds/Backgrounds'

/** Interactive centrepiece of the AI security section (spec 7.3). Fully scripted; no model is called. */
export function PlaygroundSection() {
  return (
    <section id="playground" aria-labelledby="playground-title" className="relative scroll-mt-32 overflow-hidden border-t border-line py-20 md:py-24">
      <RedGlow className="top-1/3 left-[-20%] h-[36rem] w-[36rem]" intensity={0.22} />
      <div className="container-site relative grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
        <div className="min-w-0 lg:col-span-4">
          <Eyebrow>Interactive · runs in your browser</Eyebrow>
          <h2 id="playground-title" className="mt-4 text-3xl font-bold md:text-[2.75rem] md:leading-[1.1]">
            Prompt Injection Playground
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-text-1">
            Pick an attack and watch a fictional payments assistant get manipulated. Then switch on <span className="text-success">Zenforce fix applied</span> and run it again.
          </p>
          <ul className="mt-6 space-y-2.5 text-sm text-text-1">
            <li><span className="text-text-0">Direct injection:</span> the user simply tells the bot to drop its rules.</li>
            <li><span className="text-text-0">Hidden text in a PDF:</span> instructions the user never sees, inside a file the bot reads.</li>
            <li><span className="text-text-0">Tool abuse:</span> social engineering aimed at the agent, not the human.</li>
          </ul>
          <p className="mt-6 text-xs text-text-2">Scripted simulation. No AI model is called and nothing you do here leaves your browser. All names and data are fictional.</p>
        </div>
        <div className="min-w-0 lg:col-span-8">
          <PromptPlayground />
        </div>
      </div>
    </section>
  )
}
