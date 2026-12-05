import { ExternalLink, MapPin, Phone } from 'lucide-react'
import { InstagramIcon } from '@/components/instagram-icon'
import { Reveal } from '@/components/reveal'
import { outlineButton, sectionContainer } from '@/components/ui-styles'
import { clinic } from '@/lib/clinic'

const contactItemClass =
  'flex items-center gap-3 text-[14px] font-medium text-foreground transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring'

export function LocationSection() {
  return (
    <section id="contact" aria-labelledby="location-heading" className={`${sectionContainer} scroll-mt-24 pb-12 md:pb-[50px]`}>
      <Reveal className="rounded-[28px] border border-border bg-card p-6 shadow-[0_12px_32px_-16px_rgba(7,92,67,0.2)] md:p-8">
        <div className="flex flex-col gap-6">
          <div>
            <h2 id="location-heading" className="text-[22px] font-bold leading-tight text-foreground md:text-[24px]">
              Our Location
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-[1fr_1fr] md:items-start">
            <ul className="flex flex-col gap-4">
              <li className="flex gap-3 text-[14px] leading-relaxed text-foreground">
                <MapPin aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-primary" />
                <span>
                  {clinic.address.line1}
                  <br />
                  {clinic.address.line2}
                </span>
              </li>
              <li>
                <a href={`tel:${clinic.phoneE164}`} className={contactItemClass}>
                  <Phone aria-hidden="true" className="size-5 shrink-0 text-primary" />
                  {clinic.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={clinic.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={contactItemClass}
                >
                  <InstagramIcon className="size-5 shrink-0 text-primary" />
                  Follow us on Instagram
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            </ul>

            <div className="flex flex-col gap-3">
              <iframe
                title={`Map showing ${clinic.name}`}
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15550.71441700724!2d80.19772481841872!3d12.99239665074342!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a52675a18b71551%3A0xff6c7fe8cdd79623!2sSaraaswathy%20Physiotherapy%20Clinic!5e0!3m2!1sen!2sin!4v1796465631302!5m2!1sen!2sin"
                loading="lazy"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
                className="h-[220px] w-full rounded-[20px] border border-border"
              />
              <a
                href={clinic.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`${outlineButton} h-10 w-full px-4 text-[13px]`}
              >
                Get Directions
                <ExternalLink aria-hidden="true" className="size-3.5" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
