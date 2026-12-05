import { Activity, Award, Heart, Users, type LucideIcon } from 'lucide-react'
import { sectionContainer } from '@/components/ui-styles'
import { clinic } from '@/lib/clinic'

interface Highlight {
  icon: LucideIcon
  title: string
  detail: string
}

const highlights: Highlight[] = [
  { icon: Award, title: `${clinic.experienceYears} Years`, detail: 'of Experience.' },
  { icon: Heart, title: 'Personalized', detail: 'Care.' },
  { icon: Activity, title: 'Rehabilitation', detail: 'Support.' },
  { icon: Users, title: 'Patient-focused', detail: 'Approach.' },
]

export function TrustHighlights() {
  return (
    <div className={`relative z-10 -mt-12 lg:-mt-16 ${sectionContainer}`}>
      <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-[28px] border border-border/80 bg-border/60 shadow-[0_20px_50px_-18px_rgba(7,92,67,0.22)] backdrop-blur-md md:grid-cols-4">
        {highlights.map(({ icon: Icon, title, detail }) => (
          <li
            key={title}
            className="flex min-h-[78px] flex-col items-start gap-2.5 bg-card/95 px-4 py-4 transition-colors duration-200 hover:bg-mint/30 md:flex-row md:items-center md:gap-3.5 md:px-6 md:py-5"
          >
            <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-mint text-primary">
              <Icon aria-hidden="true" strokeWidth={1.75} className="size-5 md:size-6" />
            </span>
            <p className="text-[15px] font-bold leading-snug text-foreground">
              {title}
              <span className="block text-[13px] font-medium text-muted-foreground">{detail}</span>
            </p>
          </li>
        ))}
      </ul>
    </div>
  )
}
