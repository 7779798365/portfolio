import emailjs from '@emailjs/browser'

/**
 * Send the contact form via EmailJS.
 * Requires VITE_EMAILJS_* env vars. If missing, throws a clear error.
 */
export async function sendContactForm({ name, email, message }) {
  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

  if (!serviceId || !templateId || !publicKey) {
    throw new Error(
      'EmailJS is not configured. Set VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, and VITE_EMAILJS_PUBLIC_KEY in your .env file.'
    )
  }

  return emailjs.send(
    serviceId,
    templateId,
    {
      from_name: name,
      from_email: email,
      message,
    },
    { publicKey }
  )
}
