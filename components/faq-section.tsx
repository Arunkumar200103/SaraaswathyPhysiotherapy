'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, CircleHelp } from 'lucide-react'
import { useId, useState } from 'react'
import { SectionHeading } from '@/components/section-heading'
import { sectionContainer } from '@/components/ui-styles'
import { clinic } from '@/lib/clinic'

const faqs = [
  {
    question: 'What is physiotherapy?',
    answer:
      'Physiotherapy is a healthcare profession that uses movement, exercise, hands-on techniques and education to help people improve how they move, manage pain and recover function.',
  },
  {
    question: 'When should I consider physiotherapy?',
    answer:
      'You may consider physiotherapy if you have pain, stiffness or reduced mobility, or if you are recovering from an injury or surgery. A consultation can help decide whether it is suitable. For sudden or severe symptoms, seek urgent medical care first.',
  },
  {
    question: 'Can physiotherapy help with knee pain?',
    answer:
      'Physiotherapy may help some people with knee pain through exercises, movement retraining and guidance on daily activity. Results vary from person to person, so a personalized assessment is recommended.',
  },
  {
    question: 'Is physiotherapy useful after surgery?',
    answer:
      'Physiotherapy is often part of recovery after surgery, usually following your surgeon’s guidance. A physiotherapist can help plan exercises that suit your current stage of recovery.',
  },
  {
    question: 'How can I book an appointment?',
    answer: `Use the appointment form on this page, send us a message on WhatsApp, or call ${clinic.phoneDisplay}.`,
  },
  {
    question: 'Where is Saraaswathy Physiotherapy Clinic located?',
    answer: `The clinic is at ${clinic.address.line1}, ${clinic.address.line2}.`,
  },
]

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const baseId = useId()

  return (
    <section id="faq" aria-labelledby="faq-heading" className={`${sectionContainer} py-12 md:py-[60px]`}>
      <SectionHeading id="faq-heading" title="Frequently Asked Questions" />

      <div className="mx-auto mt-10 max-w-3xl divide-y divide-border overflow-hidden rounded-[24px] bg-card shadow-[0_12px_32px_-16px_rgba(7,92,67,0.2)] ring-1 ring-border">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index
          const triggerId = `${baseId}-trigger-${index}`
          const panelId = `${baseId}-panel-${index}`

          return (
            <div key={faq.question}>
              <h3>
                <button
                  id={triggerId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center gap-4 px-5 py-5 text-left transition-colors hover:bg-mint/35 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ring md:px-6"
                >
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-mint text-primary">
                    <CircleHelp aria-hidden="true" className="size-4.5" />
                  </span>
                  <span className="flex-1 text-[16px] font-semibold leading-snug text-foreground">{faq.question}</span>
                  <ChevronDown
                    aria-hidden="true"
                    className={`size-5 shrink-0 text-primary transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                  />
                </button>
              </h3>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeOut' }}
                    className="overflow-hidden"
                  >
                    <p className="px-5 pb-5 pl-14 text-[15px] leading-relaxed text-muted-foreground md:px-6 md:pl-14">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )
        })}
      </div>
    </section>
  )
}
