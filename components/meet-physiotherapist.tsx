import Image from 'next/image'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { sectionContainer } from '@/components/ui-styles'
import { clinic } from '@/lib/clinic'

export function MeetPhysiotherapist() {
  return (
    <section
      id="physiotherapist"
      aria-labelledby="physiotherapist-heading"
      className={`${sectionContainer} py-12 md:py-[60px]`}
    >
      <SectionHeading id="physiotherapist-heading" title="Meet Your Physiotherapist" />

      <div className="mt-10 grid items-center gap-10 md:grid-cols-2 md:gap-16">
        <Reveal className="relative">
          <div
            aria-hidden="true"
            className="absolute inset-x-4 top-4 -bottom-4 rounded-[32px] rounded-tr-[110px] bg-mint md:inset-x-6"
          />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] rounded-tr-[100px] shadow-[0_20px_48px_-20px_rgba(7,92,67,0.42)] ring-1 ring-primary/10">
            <Image
              src="/images/doctor-sakthivel.png"
              alt="Dr. P. Sakthivel, physiotherapist at Saraaswathy Physiotherapy Clinic"
              fill
              sizes="(min-width: 768px) 45vw, 100vw"
              className="object-cover object-top"
            />
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="flex flex-col gap-5">
            <p className="inline-flex w-fit items-center gap-2 rounded-full bg-mint px-4 py-1.5 text-[12px] font-semibold uppercase tracking-[0.18em] text-deep">
              {clinic.doctor.name}
            </p>
            <h3 className="text-[26px] font-bold leading-tight text-foreground md:text-[34px]">Care Guided by Experience</h3>
            <p className="text-[16px] leading-relaxed text-muted-foreground">
              At {clinic.name}, our approach focuses on understanding individual needs and supporting patients
              throughout their rehabilitation journey.
            </p>
            <div className="mt-2 flex items-center gap-5 rounded-[24px] bg-mint/80 p-5 ring-1 ring-primary/10 md:p-6">
              <p className="text-[48px] font-extrabold leading-none text-primary tabular-nums">{clinic.doctor.experienceYears}</p>
              <p className="text-[15px] font-semibold leading-snug text-foreground">Years of experience in physiotherapy care</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
