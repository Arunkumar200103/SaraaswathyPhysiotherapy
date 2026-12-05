'use client'

import { motion, type Variants } from 'framer-motion'
import { ArrowRight, Award, CalendarDays, MapPin } from 'lucide-react'
import Image from 'next/image'
import { outlineButton, primaryButton } from '@/components/ui-styles'
import { WaveDivider } from '@/components/wave-divider'
import { clinic } from '@/lib/clinic'

const contentVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

export function HeroSection() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-linear-to-br from-background via-mint/45 to-mint pb-20 lg:pb-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 size-[360px] rounded-full bg-sage/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-1/4 -bottom-16 size-[320px] rounded-full bg-primary/10 blur-3xl"
      />

      <div className="mx-auto grid w-full max-w-[1440px] items-center gap-10 px-5 pt-10 md:px-10 lg:grid-cols-[43%_57%] lg:gap-0 lg:pt-6">
        <motion.div
          variants={contentVariants}
          initial="hidden"
          animate="visible"
          className="relative z-10 flex flex-col items-start lg:justify-center lg:py-20 lg:pr-14"
        >
          <motion.p
            variants={itemVariants}
            className="inline-flex items-center gap-2 rounded-full bg-card px-4 py-2 text-[14px] font-semibold text-deep shadow-sm ring-1 ring-border"
          >
            <Award aria-hidden="true" className="size-4 text-primary" />
            {clinic.experienceYears} Years of Experience
          </motion.p>

          <motion.h1
            variants={itemVariants}
            id="hero-heading"
            className="mt-6 text-[34px] font-extrabold leading-[1.08] tracking-tight text-foreground md:text-[52px]"
          >
            <span className="block text-deep">Move Better.</span>
            <span className="block text-primary">Live Healthier.</span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="mt-5 max-w-[480px] text-[15px] leading-[1.7] text-foreground/80 md:text-[17px]"
          >
            Personalized physiotherapy care to help you recover, regain strength and improve your quality of life.
          </motion.p>

          <motion.div variants={itemVariants} className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <a href="#appointment" className={`${primaryButton} w-full sm:w-auto`}>
              <CalendarDays aria-hidden="true" className="size-4" />
              Book an Appointment
              <ArrowRight aria-hidden="true" className="size-4" />
            </a>
            <a href="#services" className={`${outlineButton} w-full sm:w-auto`}>
              Explore Our Services
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: 'easeOut' }}
          className="relative"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-3 -z-10 hidden rounded-l-[240px] rounded-br-[60px] border border-primary/15 bg-card/40 lg:block"
          />
          <div className="relative h-[280px] overflow-hidden rounded-[32px] shadow-[0_24px_60px_-24px_rgba(7,92,67,0.35)] ring-1 ring-primary/10 md:h-[360px] lg:h-[470px] lg:rounded-none lg:rounded-l-[220px] lg:rounded-br-[48px]">
            <Image
              src="/images/hero-physio.png"
              alt="Physiotherapist guiding an older man through an arm stretch during a treatment session"
              fill
              priority
              sizes="(min-width: 1024px) 57vw, 100vw"
              className="object-cover object-[center_35%]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-linear-to-t from-deep/25 via-transparent to-transparent"
            />
            <div className="pointer-events-none absolute bottom-5 left-5 hidden items-center gap-2.5 rounded-2xl bg-card/90 px-4 py-2.5 text-[13px] font-semibold text-deep shadow-lg ring-1 ring-white/40 backdrop-blur-md sm:inline-flex lg:bottom-8 lg:left-12">
              <span className="flex size-7 items-center justify-center rounded-xl bg-mint text-primary">
                <MapPin aria-hidden="true" className="size-4" />
              </span>
              <span>Adambakkam, Chennai</span>
            </div>
          </div>
        </motion.div>
      </div>

      <WaveDivider
        variant="layered"
        className="absolute right-0 bottom-0 left-0 text-background"
      />
    </section>
  )
}
