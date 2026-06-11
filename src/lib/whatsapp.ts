import { business } from '@/data/business'

export function getWhatsAppLink(message: string, phone: string = business.whatsapp) {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`
}
