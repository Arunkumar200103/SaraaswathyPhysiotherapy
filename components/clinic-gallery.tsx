import Image from 'next/image'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { sectionContainer } from '@/components/ui-styles'

interface GalleryItem {
  caption: string
  alt: string
  src: string
  className: string
}

const items: GalleryItem[] = [
  {
    caption: 'Treatment area',
    alt: 'Patient receiving treatment on a stability ball at Saraaswathy Physiotherapy Clinic',
    src: '/images/appointment-treatment.png',
    className: 'col-span-2 aspect-[4/3] md:col-span-2 md:row-span-2 md:aspect-auto',
  },
  {
    caption: 'Rehabilitation exercises',
    alt: 'Patient performing a leg rehabilitation exercise at Saraaswathy Physiotherapy Clinic',
    src: '/images/svc-post-surgery.png',
    className: 'aspect-square md:aspect-auto',
  },
  {
    caption: 'Physiotherapy equipment',
    alt: 'Balance training disc used in physiotherapy at Saraaswathy Physiotherapy Clinic',
    src: '/images/svc-balance.png',
    className: 'aspect-square md:aspect-auto',
  },
  {
    caption: 'Consultation room',
    alt: 'Dr. P. Sakthivel in a consultation room at Saraaswathy Physiotherapy Clinic',
    src: '/images/doctor-sakthivel.png',
    className: 'col-span-2 aspect-[16/9] md:col-span-1 md:aspect-[4/3]',
  },
  {
    caption: 'Patient exercise guidance',
    alt: 'Therapist guiding a patient through an arm mobility exercise at Saraaswathy Physiotherapy Clinic',
    src: '/images/hero-physio.png',
    className: 'col-span-2 aspect-[16/9] md:col-span-2 md:aspect-auto',
  },
]

function GalleryTile({ item }: { item: GalleryItem }) {
  return (
    <Image
      src={item.src}
      alt={item.alt}
      fill
      sizes="(min-width: 768px) 33vw, 50vw"
      className="object-cover transition-transform duration-500 group-hover:scale-105"
    />
  )
}

export function ClinicGallery() {
  return (
    <section id="gallery" aria-labelledby="gallery-heading" className={`${sectionContainer} py-12 md:py-[60px]`}>
      <SectionHeading id="gallery-heading" title="A Closer Look at Our Clinic" />

      <ul className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">
        {items.map((item, index) => (
          <li key={item.caption} className={item.className}>
            <Reveal delay={index * 0.06} className="group relative h-full min-h-[160px] overflow-hidden rounded-[24px] bg-mint shadow-[0_8px_24px_-14px_rgba(7,92,67,0.25)] ring-1 ring-border/80">
              <GalleryTile item={item} />
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  )
}
