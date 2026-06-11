import { z } from 'zod'

const todayISO = () => {
  const d = new Date()
  d.setHours(0, 0, 0, 0)
  return d
}

export const bookingSchema = z.object({
  name: z
    .string()
    .min(2, 'Please enter your full name')
    .max(60, 'Name is too long'),
  phone: z
    .string()
    .regex(
      /^(\+27|0)[0-9]{9}$/,
      'Enter a valid South African number, e.g. 082 555 0142',
    ),
  email: z.string().email('Enter a valid email address'),
  service: z.string().min(1, 'Please select a service'),
  barber: z.string().min(1, 'Please select a barber'),
  date: z
    .string()
    .min(1, 'Please select a date')
    .refine((val) => new Date(val) >= todayISO(), {
      message: 'Date must be today or in the future',
    }),
  time: z.string().min(1, 'Please select a time slot'),
  notes: z.string().max(300, 'Notes are too long').optional(),
})

export type BookingFormData = z.infer<typeof bookingSchema>

export const contactSchema = z.object({
  name: z
    .string()
    .min(2, 'Please enter your full name')
    .max(60, 'Name is too long'),
  email: z.string().email('Enter a valid email address'),
  message: z
    .string()
    .min(10, 'Message should be at least 10 characters')
    .max(500, 'Message is too long'),
})

export type ContactFormData = z.infer<typeof contactSchema>
