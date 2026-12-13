import { useEffect, useState } from 'react'
import { buildWhatsAppLink } from '../lib/whatsapp'

const defaultMessage = 'Hi Noir Rentals, I want to book a car.'

function WhatsAppButton() {
  const [isObscured, setIsObscured] = useState(false)

  useEffect(() => {
    const mobileQuery = window.matchMedia('(max-width: 760px)')
    const targets = [
      document.getElementById('quick-booking'),
      document.querySelector('.site-footer'),
    ].filter((target): target is Element => target !== null)

    const updateVisibility = () => {
      if (!mobileQuery.matches) {
        setIsObscured(false)
        return
      }

      const buttonBounds = {
        left: document.documentElement.clientWidth - 80,
        right: document.documentElement.clientWidth - 24,
        top: window.innerHeight - 80,
        bottom: window.innerHeight - 24,
      }
      const overlapsTarget = targets.some((target) => {
        const bounds = target.getBoundingClientRect()
        return bounds.left < buttonBounds.right
          && bounds.right > buttonBounds.left
          && bounds.top < buttonBounds.bottom
          && bounds.bottom > buttonBounds.top
      })
      setIsObscured(overlapsTarget)
    }

    updateVisibility()
    window.addEventListener('scroll', updateVisibility, { passive: true })
    window.addEventListener('resize', updateVisibility)
    mobileQuery.addEventListener('change', updateVisibility)
    return () => {
      window.removeEventListener('scroll', updateVisibility)
      window.removeEventListener('resize', updateVisibility)
      mobileQuery.removeEventListener('change', updateVisibility)
    }
  }, [])

  if (isObscured) return null

  return (
    <a
      className="fixed bottom-6 right-6 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_10px_28px_rgba(0,0,0,0.55)] transition-transform duration-200 hover:scale-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#25D366]"
      href={buildWhatsAppLink(defaultMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
    >
      <svg aria-hidden="true" className="h-7 w-7" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.14 1.59 5.95L0 24l6.34-1.66a11.87 11.87 0 0 0 5.71 1.45h.01c6.56 0 11.89-5.33 11.9-11.89a11.82 11.82 0 0 0-3.44-8.42ZM12.06 21.77h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.89 9.89-9.89a9.83 9.83 0 0 1 6.99 2.9 9.83 9.83 0 0 1 2.89 6.99c0 5.45-4.44 9.89-9.88 9.89Zm5.42-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.47-2.39-1.48-.89-.79-1.48-1.76-1.65-2.06-.18-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.91-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.06 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35Z" />
      </svg>
    </a>
  )
}

export default WhatsAppButton
