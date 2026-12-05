import { MessageCircle } from 'lucide-react'
import Image from 'next/image'
import { AppointmentForm } from '@/components/appointment-form'
import { Reveal } from '@/components/reveal'
import { sectionContainer } from '@/components/ui-styles'
import { clinic } from '@/lib/clinic'

export function AppointmentSection() {
  return (
    <section
      id="appointment"
      aria-labelledby="appointment-heading"
      className={`${sectionContainer} scroll-mt-24 py-12 md:py-[50px]`}
    >
      <Reveal className="relative overflow-hidden rounded-[32px] bg-linear-to-br from-primary to-deep text-primary-foreground shadow-[0_24px_54px_-22px_rgba(7,92,67,0.5)]">
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 180"
          fill="none"
          preserveAspectRatio="none"
          className="pointer-events-none absolute right-0 bottom-0 left-0 h-28 w-full text-primary-foreground/7"
        >
          <path d="M0 100C240 20 520 150 820 70C1000 22 1120 40 1200 80V180H0V100Z" fill="currentColor" />
        </svg>
        <div className="relative z-10 grid gap-8 p-6 md:p-10 lg:grid-cols-[35%_40%_25%] lg:items-center lg:gap-10">
          <div className="flex flex-col items-start gap-5">
            <h2 id="appointment-heading" className="text-[25px] font-bold leading-tight md:text-[30px]">
              Book Your Appointment
            </h2>
            <p className="max-w-[340px] text-[15px] leading-[1.7] text-primary-foreground/90">
              Take the first step towards a healthier, more active life.
            </p>
            <a
              href={`https://wa.me/${clinic.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2 rounded-[28px] bg-card px-5 text-[14px] font-semibold text-deep shadow-sm transition-colors hover:bg-mint focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-card"
            >
              <MessageCircle aria-hidden="true" className="size-5 text-primary" />
              Chat on WhatsApp
            </a>
          </div>

          <AppointmentForm />

          <div className="relative h-[220px] overflow-hidden rounded-[24px] ring-1 ring-primary-foreground/20 lg:h-auto lg:min-h-[280px]">
            <Image
              src="/images/appointment-treatment.png"
              alt="Patient receiving knee treatment while seated on a therapy ball"
              fill
              sizes="25vw"
              className="object-cover"
            />
          </div>
        </div>
      </Reveal>
    </section>
  )
}
