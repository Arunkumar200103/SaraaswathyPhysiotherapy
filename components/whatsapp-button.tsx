import { MessageCircle } from 'lucide-react'
import { clinic } from '@/lib/clinic'

export function WhatsAppButton() {
  return (
    <a
      href={`https://wa.me/${clinic.whatsappNumber}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="group fixed right-4 bottom-4 z-50 size-14 rounded-full md:right-6 md:bottom-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full bg-primary/35 animate-ping [animation-duration:2.5s] motion-reduce:hidden"
      />
      <span className="relative flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform duration-200 group-hover:scale-105">
        <MessageCircle aria-hidden="true" className="size-6" />
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-16 -translate-y-1/2 rounded-lg bg-foreground px-3 py-1.5 text-[13px] font-semibold whitespace-nowrap text-background opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
      >
        Chat with us
      </span>
    </a>
  )
}
