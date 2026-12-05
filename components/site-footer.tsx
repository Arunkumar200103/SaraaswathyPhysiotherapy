import { Phone } from 'lucide-react'
import { ClinicLogo } from '@/components/clinic-logo'
import { InstagramIcon } from '@/components/instagram-icon'
import { sectionContainer } from '@/components/ui-styles'
import { WaveDivider } from '@/components/wave-divider'
import { clinic, navigationLinks } from '@/lib/clinic'

export function SiteFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative bg-background">
      <WaveDivider variant="layered" className="text-deep" />
      <div className="bg-deep text-primary-foreground">
      <div className={`${sectionContainer} flex flex-col gap-8 py-10 lg:flex-row lg:items-center lg:justify-between`}>
        <ClinicLogo tone="dark" />

        <nav aria-label="Footer" className="flex flex-wrap gap-x-8 gap-y-3 text-[14px] font-medium">
          {navigationLinks.map((link) => (
            <a key={link.href} href={link.href} className="transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-foreground">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-5 text-[14px] font-medium">
          <a href={`tel:${clinic.phoneE164}`} className="inline-flex items-center gap-2 transition-opacity hover:opacity-80">
            <Phone aria-hidden="true" className="size-4" />
            {clinic.phoneDisplay}
          </a>
          <a
            href={clinic.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Saraaswathy Physiotherapy Clinic on Instagram"
            className="inline-flex size-9 items-center justify-center rounded-full border border-primary-foreground/30 transition-colors hover:bg-primary-foreground/10"
          >
            <InstagramIcon className="size-4" />
          </a>
        </div>
      </div>

      <div className="border-t border-primary-foreground/20">
        <p className={`${sectionContainer} py-5 text-center text-[13px] text-primary-foreground/85`}>
          &copy; {year} {clinic.name}. All rights reserved.
        </p>
      </div>
      </div>
    </footer>
  )
}
