import { clinic, services, type ServiceId } from '@/lib/clinic'

export const appointmentTimeSlots = [
  '09:00 AM',
  '09:30 AM',
  '10:00 AM',
  '10:30 AM',
  '11:00 AM',
  '11:30 AM',
  '12:00 PM',
  '12:30 PM',
  '01:00 PM',
  '04:00 PM',
  '04:30 PM',
  '05:00 PM',
  '05:30 PM',
  '06:00 PM',
  '06:30 PM',
  '07:00 PM',
  '07:30 PM',
  '08:00 PM',
  '08:30 PM',
  '09:00 PM',
] as const

export type AppointmentTimeSlot = (typeof appointmentTimeSlots)[number]

export interface AppointmentInput {
  name: string
  phone: string
  date: string
  time: string
  service: ServiceId | ''
}

export type AppointmentErrors = Partial<Record<keyof AppointmentInput, string>>

const INDIAN_MOBILE_PATTERN = /^[6-9]\d{9}$/
const ISO_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/

export function normalizePhone(value: string): string {
  const digits = value.replace(/[\s\-()]/g, '')
  return digits.startsWith('+91') ? digits.slice(3) : digits.replace(/^0/, '')
}

export function todayIsoDate(now: Date = new Date()): string {
  const offsetMs = now.getTimezoneOffset() * 60_000
  return new Date(now.getTime() - offsetMs).toISOString().slice(0, 10)
}

export function validateAppointment(
  input: AppointmentInput,
  today: string = todayIsoDate(),
): AppointmentErrors {
  const errors: AppointmentErrors = {}
  const name = input.name.trim()

  if (name.length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).'
  }

  if (!INDIAN_MOBILE_PATTERN.test(normalizePhone(input.phone))) {
    errors.phone = 'Enter a valid 10-digit Indian mobile number, for example 94434 56778.'
  }

  if (!ISO_DATE_PATTERN.test(input.date)) {
    errors.date = 'Please choose a preferred date.'
  } else if (input.date < today) {
    errors.date = 'The preferred date cannot be in the past.'
  }

  if (!appointmentTimeSlots.includes(input.time as AppointmentTimeSlot)) {
    errors.time = 'Please choose a preferred time.'
  }

  if (!services.some((service) => service.id === input.service)) {
    errors.service = 'Please select a service.'
  }

  return errors
}

export function buildWhatsAppUrl(input: AppointmentInput): string {
  const serviceTitle =
    services.find((service) => service.id === input.service)?.title ?? input.service

  const message = [
    `Hello ${clinic.name}, I would like to request an appointment.`,
    '',
    `Name: ${input.name.trim()}`,
    `Phone: +91 ${normalizePhone(input.phone)}`,
    `Preferred date: ${input.date}`,
    `Preferred time: ${input.time}`,
    `Service: ${serviceTitle}`,
    '',
    'Please confirm the availability. Thank you.',
  ].join('\n')

  return `https://wa.me/${clinic.whatsappNumber}?text=${encodeURIComponent(message)}`
}
