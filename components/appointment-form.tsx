'use client'

import { CalendarDays, ChevronDown, Clock } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { primaryButton } from '@/components/ui-styles'
import {
  appointmentTimeSlots,
  buildWhatsAppUrl,
  todayIsoDate,
  validateAppointment,
  type AppointmentErrors,
  type AppointmentInput,
} from '@/lib/appointment'
import { services } from '@/lib/clinic'

type FieldName = keyof AppointmentInput

const fieldOrder: FieldName[] = ['name', 'phone', 'date', 'time', 'service']

const inputClass =
  'h-11 w-full rounded-xl border border-input bg-background/80 px-3 text-[14px] text-foreground placeholder:text-muted-foreground transition-all hover:border-primary/45 focus:border-primary focus:bg-card focus:outline-none focus-visible:ring-2 focus-visible:ring-ring aria-[invalid=true]:border-destructive'

const initialValues: AppointmentInput = { name: '', phone: '', date: '', time: '', service: '' }

export function AppointmentForm() {
  const [values, setValues] = useState<AppointmentInput>(initialValues)
  const [errors, setErrors] = useState<AppointmentErrors>({})
  const [today] = useState(() => todayIsoDate())
  const [statusMessage, setStatusMessage] = useState<string | null>(null)

  function updateField(field: FieldName, value: string) {
    setValues((current) => ({ ...current, [field]: value }))
    setErrors((current) => ({ ...current, [field]: undefined }))
    setStatusMessage(null)
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextErrors = validateAppointment(values, today)
    setErrors(nextErrors)

    const firstInvalidField = fieldOrder.find((field) => nextErrors[field])
    if (firstInvalidField) {
      setStatusMessage(null)
      const element = event.currentTarget.elements.namedItem(firstInvalidField)
      if (element instanceof HTMLElement) element.focus()
      return
    }

    window.open(buildWhatsAppUrl(values), '_blank', 'noopener,noreferrer')
    setStatusMessage(
      'WhatsApp has opened with your request. Your appointment is not confirmed until the clinic replies on WhatsApp.',
    )
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      aria-describedby="appointment-form-note"
      className="flex flex-col gap-4 rounded-[24px] bg-card p-5 text-foreground shadow-[0_20px_44px_-16px_rgba(7,92,67,0.35)] ring-1 ring-primary/10 md:p-6"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="appointment-name" className="text-[13px] font-semibold text-foreground">
            Your Name <span className="text-destructive">*</span>
          </label>
          <input
            id="appointment-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Enter your name"
            required
            value={values.name}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'appointment-name-error' : undefined}
            onChange={(event) => updateField('name', event.target.value)}
            className={inputClass}
          />
          {errors.name && (
            <p id="appointment-name-error" className="text-[12px] font-medium text-destructive">
              {errors.name}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="appointment-phone" className="text-[13px] font-semibold text-foreground">
            Phone Number <span className="text-destructive">*</span>
          </label>
          <input
            id="appointment-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel-national"
            placeholder="Enter your phone number"
            required
            value={values.phone}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'appointment-phone-error' : undefined}
            onChange={(event) => updateField('phone', event.target.value)}
            className={inputClass}
          />
          {errors.phone && (
            <p id="appointment-phone-error" className="text-[12px] font-medium text-destructive">
              {errors.phone}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="appointment-date" className="text-[13px] font-semibold text-foreground">
            Preferred Date <span className="text-destructive">*</span>
          </label>
          <div className="relative">
            <CalendarDays
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
            />
            <input
              id="appointment-date"
              name="date"
              type="date"
              min={today}
              required
              value={values.date}
              aria-invalid={Boolean(errors.date)}
              aria-describedby={errors.date ? 'appointment-date-error' : undefined}
              onChange={(event) => updateField('date', event.target.value)}
              className={`${inputClass} pl-9`}
            />
          </div>
          {errors.date && (
            <p id="appointment-date-error" className="text-[12px] font-medium text-destructive">
              {errors.date}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="appointment-time" className="text-[13px] font-semibold text-foreground">
            Preferred Time <span className="text-destructive">*</span>
          </label>
          <div className="relative">
            <Clock
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
            />
            <select
              id="appointment-time"
              name="time"
              required
              value={values.time}
              aria-invalid={Boolean(errors.time)}
              aria-describedby={errors.time ? 'appointment-time-error' : undefined}
              onChange={(event) => updateField('time', event.target.value)}
              className={`${inputClass} appearance-none pr-9 pl-9 ${values.time ? '' : 'text-muted-foreground'}`}
            >
              <option value="" disabled>
                Select time (AM / PM)
              </option>
              {appointmentTimeSlots.map((slot) => (
                <option key={slot} value={slot} className="text-foreground">
                  {slot}
                </option>
              ))}
            </select>
            <ChevronDown
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted-foreground"
            />
          </div>
          {errors.time && (
            <p id="appointment-time-error" className="text-[12px] font-medium text-destructive">
              {errors.time}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-1.5 sm:col-span-2">
          <label htmlFor="appointment-service" className="text-[13px] font-semibold text-foreground">
            Select Service <span className="text-destructive">*</span>
          </label>
          <div className="relative">
            <select
              id="appointment-service"
              name="service"
              required
              value={values.service}
              aria-invalid={Boolean(errors.service)}
              aria-describedby={errors.service ? 'appointment-service-error' : undefined}
              onChange={(event) => updateField('service', event.target.value)}
              className={`${inputClass} appearance-none pr-9 ${values.service ? '' : 'text-muted-foreground'}`}
            >
              <option value="" disabled>
                Select a service
              </option>
              {services.map((service) => (
                <option key={service.id} value={service.id} className="text-foreground">
                  {service.title}
                </option>
              ))}
            </select>
            <ChevronDown
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted-foreground"
            />
          </div>
          {errors.service && (
            <p id="appointment-service-error" className="text-[12px] font-medium text-destructive">
              {errors.service}
            </p>
          )}
        </div>
      </div>

      <button type="submit" className={`${primaryButton} w-full`}>
        <CalendarDays aria-hidden="true" className="size-4" />
        Book Appointment
      </button>

      <p id="appointment-form-note" className="text-[12px] leading-relaxed text-muted-foreground">
        Submitting opens WhatsApp with your details. Your appointment is not confirmed until the clinic replies.
      </p>

      <p role="status" aria-live="polite" className="min-h-0 text-[13px] font-medium text-deep empty:hidden">
        {statusMessage}
      </p>
    </form>
  )
}
