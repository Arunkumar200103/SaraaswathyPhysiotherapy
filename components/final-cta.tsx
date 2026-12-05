import { CalendarDays, Phone } from 'lucide-react'
import Image from 'next/image'
import { buttonBase, sectionContainer } from '@/components/ui-styles'
import { clinic } from '@/lib/clinic'

export function FinalCta() {
  return (
    <section aria-labelledby="cta-heading" className={`${sectionContainer} py-12 md:py-[60px]`}>
      <div className="relative isolate overflow-hidden rounded-[32px] bg-deep px-6 py-14 text-primary-foreground shadow-[0_24px_54px_-22px_rgba(7,92,67,0.5)] md:px-16 md:py-20">
        <Image
          src="/images/cta-background.png"
          alt=""
          fill
          sizes="(min-width: 1440px) 1440px, 100vw"
          className="-z-20 object-cover opacity-30 mix-blend-luminosity"
        />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-br from-deep via-primary/85 to-deep" />
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 160"
          fill="none"
          preserveAspectRatio="none"
          className="pointer-events-none absolute right-0 bottom-0 left-0 -z-10 h-24 w-full text-primary-foreground/8"
        >
          <path d="M0 90C260 15 540 140 840 60C1020 12 1130 35 1200 72V160H0V90Z" fill="currentColor" />
        </svg>

        <div className="mx-auto flex max-w-2xl flex-col items-center gap-5 text-center">
          <h2 id="cta-heading" className="text-[28px] font-bold leading-tight text-balance md:text-[44px]">
            Take the First Step Towards Better Movement.
          </h2>
          <p className="text-[16px] leading-relaxed text-primary-foreground/85 md:text-[18px]">
            Connect with {clinic.name} and take a positive step towards your mobility and rehabilitation goals.
          </p>

          <div className="mt-4 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
            <a
              href="#appointment"
              className={`${buttonBase} w-full bg-card text-primary hover:bg-mint sm:w-auto`}
            >
              <CalendarDays aria-hidden="true" className="size-4" />
              Book an Appointment
            </a>
            <a
              href={`tel:${clinic.phoneE164}`}
              className={`${buttonBase} w-full border border-primary-foreground/60 text-primary-foreground hover:bg-primary-foreground/10 sm:w-auto`}
            >
              <Phone aria-hidden="true" className="size-4" />
              Call Now
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
