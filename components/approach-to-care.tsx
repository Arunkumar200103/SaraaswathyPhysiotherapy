import { HeartHandshake, PersonStanding, Route, UserRound, type LucideIcon } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { sectionContainer } from '@/components/ui-styles'

interface ApproachBlock {
  title: string
  description: string
  icon: LucideIcon
}

const blocks: ApproachBlock[] = [
  {
    title: 'Individual Attention',
    description: 'Each plan starts with your own goals, body and daily routine.',
    icon: UserRound,
  },
  {
    title: 'Patient-focused Care',
    description: 'Your comfort and understanding guide every session.',
    icon: HeartHandshake,
  },
  {
    title: 'Movement and Mobility',
    description: 'Exercises chosen to help you move more freely.',
    icon: PersonStanding,
  },
  {
    title: 'Rehabilitation Guidance',
    description: 'Clear advice to support your progress at home and beyond the clinic.',
    icon: Route,
  },
]

export function ApproachToCare() {
  return (
    <section id="approach" aria-labelledby="approach-heading" className={`${sectionContainer} py-12 md:py-[60px]`}>
      <SectionHeading id="approach-heading" title="Care That Focuses on You" />

      <ul className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
        {blocks.map((block, index) => {
          const Icon = block.icon
          return (
            <li key={block.title}>
              <Reveal delay={index * 0.08} className="h-full">
                <article className="group flex h-full flex-col items-start gap-4 rounded-[24px] bg-mint/80 p-5 ring-1 ring-primary/10 transition duration-300 hover:-translate-y-1 hover:bg-mint md:p-7">
                  <span className="flex size-14 items-center justify-center rounded-2xl bg-card text-primary shadow-[0_8px_20px_-10px_rgba(7,92,67,0.3)] transition-transform duration-300 group-hover:scale-105">
                    <Icon aria-hidden="true" className="size-7" />
                  </span>
                  <h3 className="text-[16px] font-bold leading-snug text-foreground md:text-[18px]">{block.title}</h3>
                  <p className="text-[14px] leading-relaxed text-muted-foreground md:text-[15px]">{block.description}</p>
                </article>
              </Reveal>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
