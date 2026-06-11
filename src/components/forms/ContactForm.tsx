import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { AnimatePresence, motion } from 'framer-motion'
import { toast } from 'react-hot-toast'
import { CheckCircle, Loader2 } from 'lucide-react'
import Button from '@/components/ui/Button'
import { cn } from '@/lib/utils'
import { contactSchema, type ContactFormData } from '@/lib/schemas'

const inputStyles =
  'w-full rounded-lg border border-charcoal-700 bg-charcoal-800 px-4 py-3 text-white placeholder:text-gray-500 transition-colors focus:border-gold-400 focus:outline-none'

export default function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      email: '',
      message: '',
    },
  })

  const onSubmit = async () => {
    setIsSubmitting(true)
    await new Promise((r) => setTimeout(r, 1000))
    setIsSubmitting(false)
    setIsSubmitted(true)
    toast.success("Message sent! We'll get back to you soon.")
    reset()
  }

  const handleSendAnother = () => {
    setIsSubmitted(false)
  }

  return (
    <div className="rounded-2xl border border-charcoal-700 bg-charcoal-900 p-6 sm:p-10">
      <AnimatePresence mode="wait">
        {isSubmitted ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="flex flex-col items-center py-8 text-center"
          >
            <CheckCircle className="h-16 w-16 text-gold-400" aria-hidden="true" />
            <h2 className="mt-6 text-3xl text-white sm:text-4xl">Message Sent!</h2>
            <p className="mt-3 max-w-md text-gray-400">
              Thanks — we&apos;ll be in touch shortly!
            </p>
            <Button
              type="button"
              variant="primary"
              size="lg"
              className="mt-8"
              onClick={handleSendAnother}
            >
              Send Another Message
            </Button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="flex flex-col gap-6"
          >
            {/* Name */}
            <div>
              <label htmlFor="name" className="mb-2 block text-sm font-medium text-white">
                Full Name
              </label>
              <input
                id="name"
                type="text"
                placeholder="Your full name"
                className={inputStyles}
                aria-invalid={errors.name ? 'true' : 'false'}
                aria-describedby={errors.name ? 'name-error' : undefined}
                {...register('name')}
              />
              {errors.name && (
                <p id="name-error" className="mt-2 text-sm text-rust-400">
                  {errors.name.message}
                </p>
              )}
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-medium text-white">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                placeholder="you@example.com"
                className={inputStyles}
                aria-invalid={errors.email ? 'true' : 'false'}
                aria-describedby={errors.email ? 'email-error' : undefined}
                {...register('email')}
              />
              {errors.email && (
                <p id="email-error" className="mt-2 text-sm text-rust-400">
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* Message */}
            <div>
              <label htmlFor="message" className="mb-2 block text-sm font-medium text-white">
                Message
              </label>
              <textarea
                id="message"
                rows={6}
                placeholder="Tell us how we can help..."
                className={cn(inputStyles, 'resize-none')}
                aria-invalid={errors.message ? 'true' : 'false'}
                aria-describedby={errors.message ? 'message-error' : undefined}
                {...register('message')}
              />
              {errors.message && (
                <p id="message-error" className="mt-2 text-sm text-rust-400">
                  {errors.message.message}
                </p>
              )}
            </div>

            {/* Submit */}
            <div>
              <Button
                type="submit"
                variant="primary"
                size="lg"
                className="w-full sm:w-auto"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    Sending...
                  </>
                ) : (
                  'Send Message'
                )}
              </Button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  )
}
