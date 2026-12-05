'use client'

import { ChevronDown } from 'lucide-react'
import Image from 'next/image'
import { useState } from 'react'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { sectionContainer } from '@/components/ui-styles'
import { WaveDivider } from '@/components/wave-divider'

interface Article {
  id: string
  category: string
  title: string
  intro: string
  details: string
  image: string
  alt: string
}

const articles: Article[] = [
  {
    id: 'importance-of-physiotherapy',
    category: 'Physiotherapy',
    title: 'Understanding the Importance of Physiotherapy',
    intro: 'Physiotherapy supports movement, strength and everyday function. A personal assessment helps shape a safe, gradual plan.',
    details:
      'Physiotherapy focuses on how the body moves and functions. Sessions are usually tailored to your concerns, goals and daily activities, and progress is reviewed over time. Speak with a physiotherapist to find out what is suitable for you.',
    image: '/images/insights/physiotherapy-importance.png',
    alt: 'Physiotherapist and patient reviewing an exercise plan together',
  },
  {
    id: 'joint-mobility',
    category: 'Mobility',
    title: 'Simple Ways to Maintain Joint Mobility',
    intro: 'Regular, gentle movement helps many people stay comfortable and mobile in daily life.',
    details:
      'Short movement breaks through the day, gentle range-of-motion exercises and staying active within comfortable limits are commonly suggested. If joint pain or stiffness persists, consult a qualified physiotherapist before starting a new routine.',
    image: '/images/insights/joint-mobility.png',
    alt: 'Older adult doing a gentle seated shoulder stretch by a window',
  },
  {
    id: 'rehabilitation-after-surgery',
    category: 'Rehabilitation',
    title: 'Why Rehabilitation Matters After Surgery',
    intro: 'Structured rehabilitation supports the return of movement and confidence after surgery.',
    details:
      'Recovery plans are usually guided by your surgeon’s advice and your physiotherapist’s assessment. Consistent, supervised exercises can help restore mobility at a pace that is right for you.',
    image: '/images/insights/rehabilitation-after-surgery.png',
    alt: 'Physiotherapist supporting a patient taking steps between parallel bars',
  },
]

function InsightCard({ article }: { article: Article }) {
  const [isExpanded, setIsExpanded] = useState(false)
  const detailsId = `${article.id}-details`

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[24px] bg-card shadow-[0_10px_28px_-14px_rgba(7,92,67,0.25)] ring-1 ring-border/90 transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_38px_-14px_rgba(7,92,67,0.32)]">
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-b-[20px]">
        <Image
          src={article.image}
          alt={article.alt}
          fill
          sizes="(min-width: 768px) 33vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-6">
        <p className="inline-flex w-fit rounded-full bg-mint px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-deep">
          {article.category}
        </p>
        <h3 className="text-[19px] font-bold leading-snug text-foreground">{article.title}</h3>
        <p className="text-[15px] leading-relaxed text-muted-foreground">{article.intro}</p>
        <div id={detailsId} hidden={!isExpanded} className="text-[15px] leading-relaxed text-muted-foreground">
          {article.details}
        </div>
        <button
          type="button"
          aria-expanded={isExpanded}
          aria-controls={detailsId}
          onClick={() => setIsExpanded((current) => !current)}
          className="mt-auto inline-flex items-center gap-1.5 self-start rounded-md text-[14px] font-semibold text-primary transition-colors hover:text-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          {isExpanded ? 'Show less' : 'Read More'}
          <ChevronDown
            aria-hidden="true"
            className={`size-4 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}
          />
        </button>
      </div>
    </article>
  )
}

export function HealthInsights() {
  return (
    <section id="insights" aria-labelledby="insights-heading" className="relative bg-mint/45">
      <WaveDivider variant="gentle" flip className="text-background" />
      <div className={`${sectionContainer} py-10 md:py-14`}>
        <SectionHeading id="insights-heading" title="Move Better, Every Day" />

        <ul className="mt-10 grid gap-6 md:grid-cols-3 md:gap-8">
          {articles.map((article, index) => (
            <li key={article.id}>
              <Reveal delay={index * 0.1} className="h-full">
                <InsightCard article={article} />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
      <WaveDivider variant="layered" className="text-background" />
    </section>
  )
}
