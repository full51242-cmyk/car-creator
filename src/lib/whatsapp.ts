const PHONE = '923000000000' // TODO: real number yahan daalna

export function buildWhatsAppLink(message: string) {
  return `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`
}
