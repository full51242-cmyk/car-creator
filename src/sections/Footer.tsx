import { ArrowUpRight } from 'lucide-react'
import { BRAND_NAME, BRAND_TAGLINE, WHATSAPP_NUMBER } from '../data/site'

const links = [
  { label: 'Cars', href: '#cars' },
  { label: 'How it works', href: '#how' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'FAQs', href: '#faq' },
]

function Footer() {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hello Noir Rentals, I would like to ask about a rental.')}`

  return (
    <footer className="site-footer">
      <div className="page-shell footer-main">
        <a className="brand footer-brand" href="#top" aria-label={`${BRAND_NAME}, back to top`}>
          <span className="brand-symbol" aria-hidden="true">N</span>
          <span className="brand-wordmark">NOIR<span>RENTALS</span></span>
        </a>
        <p className="footer-tagline">A better way to move.<br />{BRAND_TAGLINE}.</p>
        <nav className="footer-links" aria-label="Footer navigation">
          {links.map((link) => <a href={link.href} key={link.href}>{link.label}</a>)}
          <a href="#contact">Contact <ArrowUpRight size={13} /></a>
        </nav>
        <a className="footer-whatsapp" href={whatsappUrl} target="_blank" rel="noreferrer">
          WhatsApp concierge <ArrowUpRight size={15} />
        </a>
      </div>
      <div className="page-shell footer-bottom">
        <span>© {BRAND_NAME}. {BRAND_TAGLINE}.</span>
        <a href="#top">Back to the top ↑</a>
      </div>
    </footer>
  )
}

export default Footer
