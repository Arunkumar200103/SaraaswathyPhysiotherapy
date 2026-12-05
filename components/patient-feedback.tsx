import { ExternalLink, MessageSquareText } from 'lucide-react'
import { outlineButton, sectionContainer } from '@/components/ui-styles'
import { clinic } from '@/lib/clinic'

export function PatientFeedback() {
  return (
    <section aria-labelledby="feedback-heading" className={`${sectionContainer} py-10 md:py-12`}>
      <div className="mx-auto flex max-w-3xl flex-col gap-6 rounded-[28px] bg-card p-6 shadow-[0_12px_32px_-16px_rgba(7,92,67,0.22)] ring-1 ring-border md:p-8">
        <div>
          <h2 id="feedback-heading" className="text-[22px] font-bold leading-tight text-foreground md:text-[26px]">
            Patient Feedback
          </h2>
          <span aria-hidden="true" className="mt-2 block h-1 w-12 rounded-full bg-primary" />
          <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
            See what our patients have to say about our care on Google.
          </p>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 rounded-[22px] bg-mint/80 p-5 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-card text-primary shadow-sm">
              <MessageSquareText aria-hidden="true" className="size-6" />
            </span>
            <div className="flex flex-col gap-0.5">
              <p className="text-[16px] font-bold text-foreground">Google Reviews</p>
              <p className="text-[13px] text-muted-foreground">Read verified reviews from our patients.</p>
            </div>
          </div>

          <a
            href={clinic.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`${outlineButton} w-full bg-card sm:w-fit`}
          >
            View Reviews on Google
            <ExternalLink aria-hidden="true" className="size-4" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>
      </div>
    </section>
  )
}
