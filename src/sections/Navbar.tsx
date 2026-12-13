import { useCallback, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import type { CarUploadKind } from '../data/carCreator'
import UploadCarModal from './UploadCarModal'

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
  onUseCarInHero: (file: File, kind: CarUploadKind) => void
}

function Navbar({ onBookNow, onUseCarInHero }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [uploadOpen, setUploadOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)
  const closeUpload = useCallback(() => setUploadOpen(false), [])
  const openUpload = () => {
    closeMenu()
    setUploadOpen(true)
  }

  return (
    <>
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
            <button className="nav-upload" onClick={openUpload} type="button">
              <svg aria-hidden="true" fill="none" height="15" viewBox="0 0 24 24" width="15">
                <path d="M12 16V4m0 0L7 9m5-5 5 5M5 15v4a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-4" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" />
              </svg>
              Upload Car
            </button>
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
      {uploadOpen && <UploadCarModal onClose={closeUpload} onUseInHero={onUseCarInHero} />}
    </>
  )
}

export default Navbar
