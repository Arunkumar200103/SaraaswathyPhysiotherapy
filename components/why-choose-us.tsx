import { Activity, MapPin, ShieldCheck, UserRound, type LucideIcon } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { sectionContainer } from '@/components/ui-styles'

interface Benefit {
  icon: LucideIcon
  title: string
}

const benefits: Benefit[] = [
  { icon: ShieldCheck, title: 'Experienced Physiotherapy Care' },
  { icon: UserRound, title: 'Personalized Treatment Approach' },
  { icon: Activity, title: 'Focus on Mobility and Recovery' },
  { icon: MapPin, title: 'Convenient Adambakkam Location' },
]

export function WhyChooseUs() {
  return (
    <section
      id="why-choose-us"
      aria-labelledby="why-choose-us-heading"
      className={`${sectionContainer} py-12 md:py-[50px]`}
    >
      <div className="relative overflow-hidden rounded-[32px] bg-linear-to-br from-mint via-mint to-sage/35 px-6 py-12 ring-1 ring-primary/10 md:px-10 md:py-14">
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 120"
          fill="none"
          preserveAspectRatio="none"
          className="pointer-events-none absolute right-0 bottom-0 left-0 h-16 w-full text-card/45"
        >
          <path d="M0 70C280 10 580 110 900 40C1040 10 1130 20 1200 50V120H0V70Z" fill="currentColor" />
        </svg>

        <div className="relative z-10">
          <SectionHeading id="why-choose-us-heading" title="Why Choose Us" />

          <ul className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4">
            {benefits.map(({ icon: Icon, title }, index) => (
              <Reveal key={title} delay={index * 0.08} className="h-full">
                <li className="flex h-full flex-col items-center gap-4 text-center">
                  <span className="flex size-16 items-center justify-center rounded-2xl bg-card text-primary shadow-[0_10px_24px_-12px_rgba(7,92,67,0.3)] ring-1 ring-primary/10">
                    <Icon aria-hidden="true" strokeWidth={1.75} className="size-7" />
                  </span>
                  <p className="text-[15px] font-semibold leading-snug text-foreground">{title}</p>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
