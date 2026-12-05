import {
  Accessibility,
  Activity,
  Bone,
  Footprints,
  HeartHandshake,
  PersonStanding,
  Zap,
  type LucideIcon,
} from 'lucide-react'
import Image from 'next/image'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { sectionContainer } from '@/components/ui-styles'
import { WaveDivider } from '@/components/wave-divider'
import { services, type ServiceId } from '@/lib/clinic'

const serviceIcons: Record<(typeof services)[number]['icon'], LucideIcon> = {
  Bone,
  HeartHandshake,
  Footprints,
  Accessibility,
  Activity,
  PersonStanding,
  Zap,
}

const serviceIconById: Record<ServiceId, LucideIcon> = Object.fromEntries(
  services.map((service) => [service.id, serviceIcons[service.icon]]),
) as Record<ServiceId, LucideIcon>

export function ServicesSection() {
  return (
    <section id="services" aria-labelledby="services-heading" className="relative bg-mint/50">
      <WaveDivider variant="gentle" flip className="text-background" />
      <div className={`${sectionContainer} py-10 md:py-14`}>
        <SectionHeading id="services-heading" title="Our Services" />

        <ul className="mt-10 flex flex-wrap justify-center gap-4 md:gap-5">
          {services.map((service, index) => {
            const Icon = serviceIconById[service.id]
            return (
              <Reveal
                key={service.id}
                delay={index * 0.05}
                className="w-[calc(50%-8px)] md:w-[calc(33.333%-14px)] lg:w-[calc(25%-15px)]"
              >
                <li className="group flex h-full flex-col overflow-hidden rounded-[22px] bg-card shadow-[0_8px_24px_-12px_rgba(7,92,67,0.22)] ring-1 ring-border/80 transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_18px_36px_-14px_rgba(7,92,67,0.32)]">
                  <div className="relative h-[124px] w-full overflow-hidden rounded-b-[20px]">
                    <Image
                      src={service.image}
                      alt={service.alt}
                      fill
                      sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-linear-to-t from-deep/20 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    />
                    {service.id === 'laser-therapy' && (
                      <span className="absolute top-2.5 right-2.5 rounded-full bg-primary px-2.5 py-0.5 text-[11px] font-bold tracking-wide text-primary-foreground shadow-sm">
                        New
                      </span>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col items-start gap-2.5 p-4">
                    <span className="flex size-9 items-center justify-center rounded-xl bg-mint text-primary">
                      <Icon aria-hidden="true" className="size-4.5 shrink-0" />
                    </span>
                    <h3 className="text-[15px] font-bold leading-snug text-foreground md:text-[16px]">{service.title}</h3>
                  </div>
                </li>
              </Reveal>
            )
          })}
        </ul>
      </div>
      <WaveDivider variant="crest" className="text-background" />
    </section>
  )
}
