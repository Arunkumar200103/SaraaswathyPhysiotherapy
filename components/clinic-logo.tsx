import Image from 'next/image'
import { clinic } from '@/lib/clinic'

interface ClinicLogoProps {
  tone?: 'light' | 'dark'
}

export function ClinicLogo({ tone = 'light' }: ClinicLogoProps) {
  const isDark = tone === 'dark'

  return (
    <a href="#home" aria-label={`${clinic.name} home`} className="flex shrink-0 items-center gap-3">
      <span
        className={
          isDark
            ? 'flex size-11 items-center justify-center rounded-full bg-card p-1 md:size-[52px]'
            : 'flex size-11 items-center justify-center md:size-[52px]'
        }
      >
        <Image src="/images/logo-mark.png" alt="" width={70} height={60} className="h-auto w-[46px]" />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={
            isDark
              ? 'text-[17px] font-extrabold uppercase tracking-tight text-primary-foreground md:text-[20px]'
              : 'text-[17px] font-extrabold uppercase tracking-tight text-deep md:text-[20px]'
          }
        >
          Saraaswathy
        </span>
        <span
          className={
            isDark
              ? 'mt-1 text-[9px] font-bold uppercase tracking-[0.12em] text-primary-foreground/85 md:text-[11px] md:tracking-[0.14em]'
              : 'mt-1 text-[9px] font-bold uppercase tracking-[0.12em] text-primary md:text-[11px] md:tracking-[0.14em]'
          }
        >
          {clinic.tagline}
        </span>
      </span>
    </a>
  )
}
