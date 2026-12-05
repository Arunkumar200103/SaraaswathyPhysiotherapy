import { ArrowRight } from 'lucide-react'
import Image from 'next/image'
import { Reveal } from '@/components/reveal'
import { primaryButton, sectionContainer } from '@/components/ui-styles'
import { clinic } from '@/lib/clinic'

export function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-heading" className={`${sectionContainer} py-12 md:py-[50px]`}>
      <div className="grid items-center gap-8 md:grid-cols-[32%_1fr] md:gap-12">
        <Reveal className="relative">
          <div aria-hidden="true" className="absolute -inset-2 -z-10 translate-x-2 translate-y-2 rounded-[28px] bg-mint" />
          <div className="relative h-[210px] overflow-hidden rounded-[26px] shadow-[0_14px_34px_-18px_rgba(7,92,67,0.35)] ring-1 ring-border">
            <Image
              src="/images/doctor-sakthivel.png"
              alt={`${clinic.doctor.name}, physiotherapist at ${clinic.name}`}
              fill
              sizes="(min-width: 768px) 32vw, 100vw"
              className="object-cover object-[center_20%]"
            />
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.18em] text-primary">
            About the Clinic
            <span aria-hidden="true" className="h-px w-10 bg-primary" />
          </p>
          <h2 id="about-heading" className="mt-3 text-[25px] font-bold leading-tight text-foreground md:text-[30px]">
            {clinic.name}
          </h2>
          <p className="mt-4 max-w-[640px] text-[15px] leading-[1.7] text-muted-foreground">
            Under the guidance of {clinic.doctor.name}, with {clinic.experienceYears} years of experience, we are committed
            to providing professional and compassionate physiotherapy care. Our focus is on helping you recover, move
            better and live an active life.
          </p>

          <dl className="mt-5 flex flex-wrap gap-x-8 gap-y-3">
            <div>
              <dt className="text-[12px] font-semibold uppercase tracking-wide text-muted-foreground">Led by</dt>
              <dd className="text-[15px] font-bold text-deep">{clinic.doctor.name}</dd>
            </div>
            <div>
              <dt className="text-[12px] font-semibold uppercase tracking-wide text-muted-foreground">Experience</dt>
              <dd className="text-[15px] font-bold text-deep">{clinic.experienceYears} Years</dd>
            </div>
          </dl>

          <a href="#why-choose-us" className={`${primaryButton} mt-7`}>
            Know More About Us
            <ArrowRight aria-hidden="true" className="size-4" />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
