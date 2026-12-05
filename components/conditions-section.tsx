import {
  Activity,
  Bone,
  Dumbbell,
  Footprints,
  Hand,
  HeartPulse,
  PersonStanding,
  Stethoscope,
  type LucideIcon,
} from 'lucide-react'
import Image from 'next/image'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { sectionContainer } from '@/components/ui-styles'

interface Condition {
  title: string
  description: string
  image: string
  alt: string
  icon: LucideIcon
}

const conditions: Condition[] = [
  {
    title: 'Back Pain',
    description: 'Guided exercises and posture advice aimed at easing lower back strain.',
    image: '/images/conditions/back-pain.png',
    alt: 'Physiotherapist guiding a patient through a seated back stretch',
    icon: Bone,
  },
  {
    title: 'Knee Pain',
    description: 'Supported strengthening and movement retraining for everyday comfort.',
    image: '/images/conditions/knee-pain.png',
    alt: 'Patient doing a supported knee bend with a physiotherapist nearby',
    icon: Footprints,
  },
  {
    title: 'Neck Pain',
    description: 'Gentle mobility work and hands-on care for a stiff or tense neck.',
    image: '/images/conditions/neck-pain.png',
    alt: 'Physiotherapist supporting a patient’s neck during a session',
    icon: Activity,
  },
  {
    title: 'Shoulder Pain',
    description: 'Progressive range-of-motion and strength exercises for the shoulder.',
    image: '/images/conditions/shoulder-pain.png',
    alt: 'Patient lifting an arm during a shoulder mobility exercise',
    icon: Hand,
  },
  {
    title: 'Joint Stiffness',
    description: 'Movement routines designed to help stiff joints feel more free to use.',
    image: '/images/conditions/joint-stiffness.png',
    alt: 'Hands performing a gentle finger mobility exercise with a therapist',
    icon: HeartPulse,
  },
  {
    title: 'Muscle Injuries',
    description: 'Staged rehabilitation that rebuilds strength at a pace that suits you.',
    image: '/images/conditions/muscle-injury.png',
    alt: 'Patient using a resistance band with a physiotherapist guiding the exercise',
    icon: Dumbbell,
  },
  {
    title: 'Mobility Difficulties',
    description: 'Balance and walking support to help you move with more confidence.',
    image: '/images/conditions/mobility.png',
    alt: 'Older adult walking with a physiotherapist along a corridor',
    icon: PersonStanding,
  },
  {
    title: 'Post-Surgery Recovery',
    description: 'Supervised exercises that follow your surgeon’s guidance and your stage of recovery.',
    image: '/images/conditions/post-surgery.png',
    alt: 'Patient performing a seated leg extension exercise in a clinic',
    icon: Stethoscope,
  },
]

export function ConditionsSection() {
  return (
    <section id="conditions" aria-labelledby="conditions-heading" className={`${sectionContainer} py-12 md:py-[60px]`}>
      <SectionHeading id="conditions-heading" title="Find Relief. Restore Movement." />
      <p className="mx-auto mt-4 max-w-xl text-center text-[16px] leading-relaxed text-muted-foreground">
        Personalized physiotherapy support for different mobility and rehabilitation needs.
      </p>

      <ul className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
        {conditions.map((condition, index) => {
          const Icon = condition.icon
          return (
            <li key={condition.title}>
              <Reveal delay={index * 0.05} className="h-full">
                <article className="group flex h-full flex-col overflow-hidden rounded-[22px] bg-card shadow-[0_8px_24px_-12px_rgba(7,92,67,0.24)] ring-1 ring-border/90 transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_18px_36px_-14px_rgba(7,92,67,0.34)]">
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-b-[20px]">
                    <Image
                      src={condition.image}
                      alt={condition.alt}
                      fill
                      sizes="(min-width: 768px) 25vw, 50vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-linear-to-t from-deep/20 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    />
                  </div>
                  <div className="flex flex-1 flex-col gap-2.5 p-4 md:p-5">
                    <span className="flex size-9 items-center justify-center rounded-xl bg-mint text-primary">
                      <Icon aria-hidden="true" className="size-4.5" />
                    </span>
                    <h3 className="text-[15px] font-bold leading-snug text-foreground md:text-[17px]">{condition.title}</h3>
                    <p className="text-[13px] leading-relaxed text-muted-foreground md:text-[14px]">{condition.description}</p>
                  </div>
                </article>
              </Reveal>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
