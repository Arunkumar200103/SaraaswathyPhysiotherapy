import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { sectionContainer } from '@/components/ui-styles'
import { WaveDivider } from '@/components/wave-divider'

const steps = [
  {
    number: '01',
    title: 'Initial Consultation',
    description: 'Understand the patient’s concerns and mobility needs.',
  },
  {
    number: '02',
    title: 'Assessment',
    description: 'Evaluate relevant movement and functional limitations.',
  },
  {
    number: '03',
    title: 'Personalized Care',
    description: 'Follow an appropriate physiotherapy care plan.',
  },
  {
    number: '04',
    title: 'Progress & Guidance',
    description: 'Review progress and provide guidance for continued mobility.',
  },
] as const

export function RecoveryJourney() {
  return (
    <section id="recovery-journey" aria-labelledby="journey-heading" className="relative bg-mint/45">
      <WaveDivider variant="crest" flip className="text-background" />
      <div className={`${sectionContainer} py-10 md:py-14`}>
        <SectionHeading id="journey-heading" title="Your Journey Towards Better Movement" />

        <ol className="relative mt-12 grid gap-8 md:grid-cols-4 md:gap-6">
          <span aria-hidden="true" className="absolute top-7 bottom-10 left-7 w-0.5 rounded-full bg-primary/25 md:hidden" />
          <svg
            aria-hidden="true"
            viewBox="0 0 900 32"
            fill="none"
            preserveAspectRatio="none"
            className="pointer-events-none absolute top-5 right-[12.5%] left-[12.5%] hidden h-8 w-[75%] text-primary/35 md:block"
          >
            <path
              d="M0 16C75 2 150 2 225 16C300 30 375 30 450 16C525 2 600 2 675 16C750 30 825 30 900 16"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeDasharray="6 6"
              strokeLinecap="round"
            />
          </svg>

          {steps.map((step, index) => (
            <li key={step.number} className="relative">
              <Reveal
                delay={index * 0.12}
                className="flex gap-5 rounded-[24px] bg-card/85 p-5 shadow-[0_8px_24px_-14px_rgba(7,92,67,0.2)] ring-1 ring-border/80 backdrop-blur-xs md:flex-col md:items-center md:p-6 md:text-center"
              >
                <span className="relative z-10 flex size-14 shrink-0 items-center justify-center rounded-2xl bg-primary text-[18px] font-bold text-primary-foreground tabular-nums shadow-sm ring-4 ring-mint">
                  {step.number}
                </span>
                <div className="pt-1 md:mt-3 md:pt-0">
                  <h3 className="text-[17px] font-bold leading-snug text-foreground md:text-[18px]">{step.title}</h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground md:text-[15px]">{step.description}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
      <WaveDivider variant="gentle" className="text-background" />
    </section>
  )
}
