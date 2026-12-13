import { useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'

const links = [
  { label: 'Cars', href: '#cars' },
  { label: 'Car Creator', href: '#car-creator' },
  { label: 'How it works', href: '#how' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
]

type NavbarProps = {
  onBookNow: () => void
}

function Navbar({ onBookNow }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="site-header">
      <nav className="navbar page-shell" aria-label="Main navigation">
        <a className="brand" href="#top" onClick={closeMenu} aria-label="Noir Rentals home">
          <span className="brand-symbol" aria-hidden="true">N</span>
          <span className="brand-wordmark">car<span>booking</span></span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="primary-links"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
        <div className={`nav-panel${menuOpen ? ' is-open' : ''}`} id="primary-links">
          <div className="nav-links">
            {links.map((link) => (
              <a href={link.href} key={link.href} onClick={closeMenu}>{link.label}</a>
            ))}
          </div>
          <button
            className="nav-cta"
            type="button"
            onClick={() => {
              closeMenu()
              onBookNow()
            }}
          >
            Book Now <ArrowUpRight size={15} strokeWidth={1.8} />
          </button>
        </div>
      </nav>
    </header>
  )
}

export default Navbar
