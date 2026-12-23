// WhatsApp links. The pre-filled message asks for the booking basics up front,
// so we don't have to ask for them across the time difference.
export const WHATSAPP_NUMBER = '14034044643'

export function whatsappUrl(text: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`
}

// Used by the header, hero and floating buttons only.
export const BOOKING_WHATSAPP_URL = whatsappUrl(
  [
    "Hi Ceylon Nannies! We'd like to book a nanny.",
    '• Town or hotel:',
    '• Dates:',
    "• Children's ages:",
    '• Hours needed:',
  ].join('\n'),
)
