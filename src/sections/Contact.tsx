import { ArrowUpRight, MessageCircle } from 'lucide-react'
import { buildWhatsAppLink } from '../lib/whatsapp'

type ContactProps = {
  onBookNow: () => void
}

function Contact({ onBookNow }: ContactProps) {
  const whatsappUrl = buildWhatsAppLink('Hi Noir Rentals, I want to book a car.')

  return (
    <section className="contact-section" id="contact">
      <div className="page-shell contact-panel">
        <div>
          <span className="eyebrow"><span className="eyebrow-line" /> Wherever you are</span>
          <h2>Have a destination<br /><span>in mind?</span></h2>
          <p>Tell us where you’re headed. Our concierge can help with availability, pickup details, and the right car for your plans.</p>
        </div>
        <div className="contact-actions">
          <button className="button button-primary" onClick={onBookNow} type="button">
            Start a booking <ArrowUpRight size={16} />
          </button>
          <a className="button button-ghost" href={whatsappUrl} target="_blank" rel="noopener noreferrer">
            <MessageCircle size={16} /> Chat on WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}

export default Contact
