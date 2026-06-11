import { motion } from 'framer-motion'
import { Phone } from 'lucide-react'
import { getWhatsAppLink } from '@/lib/whatsapp'

export default function FloatingWhatsApp() {
  return (
    <motion.a
      href={getWhatsAppLink("Hi Sharp Cuts! I'd like to book an appointment.")}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with us on WhatsApp"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 0.6, type: 'spring', stiffness: 200, damping: 15 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/40"
    >
      <motion.span
        className="absolute inset-0 rounded-full bg-[#25D366]"
        animate={{ scale: [1, 1.6], opacity: [0.6, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' }}
        aria-hidden="true"
      />
      <Phone className="relative h-7 w-7" />
    </motion.a>
  )
}
