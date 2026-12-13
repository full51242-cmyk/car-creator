import { lazy, Suspense } from 'react'
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react'
import ShinyText from '../components/ShinyText'
import type { CarCreatorBookingDates, CarCreatorConfig, CarUploadKind } from '../data/carCreator'
import { BRAND_NAME, MARKET_LABEL, type QuickBookingRequest } from '../data/site'
import QuickBookingBar from './QuickBookingBar'

const Silk = lazy(() => import('../components/Silk'))
const CarViewer = lazy(() => import('./CarViewer'))

type HeroProps = {
  creatorConfig: CarCreatorConfig | null
  customCarSrc: string | null
  customCarKind: CarUploadKind | null
  onBookCreated: (config: CarCreatorConfig, dates: CarCreatorBookingDates) => void
  onSearch: (request: QuickBookingRequest) => void
}

function Hero({ creatorConfig, customCarSrc, customCarKind, onBookCreated, onSearch }: HeroProps) {
  return (
    <section className="hero-section" id="top">
      <div className="hero-silk" aria-hidden="true">
        <Suspense fallback={<div className="hero-silk-fallback" />}>
          <Silk
            color="var(--color-night)"
            sheenColor="var(--color-accent)"
            speed={0.2}
            scale={1.4}
            noiseIntensity={0}
            sheen={0.28}
            depth={0.65}
            glow={0.18}
            mouseInteraction={false}
            clickRipple={false}
            intro={false}
          />
        </Suspense>
      </div>
      <div className="hero-shade" aria-hidden="true" />
      <div className="hero-layout page-shell">
        <div className="hero-content">
          <span className="eyebrow"><span className="eyebrow-line" /> {BRAND_NAME} / {MARKET_LABEL}</span>
          <h1>
            The night<br />
            <ShinyText
              text="is yours."
              color="var(--color-chrome)"
              shineColor="var(--color-accent-bright)"
              speed={4}
              shineWidth={28}
              trigger="view"
              className="hero-shine"
            />
          </h1>
          <p className="hero-tagline">Noir Rentals. <span>Arrive like you mean it.</span></p>
          <div className="hero-actions">
            <a className="button button-primary" href="#cars">Explore the fleet <ArrowRight size={16} /></a>
            <a className="button button-ghost" href="#how">How it works <ArrowUpRight size={16} /></a>
          </div>
        </div>
        {customCarKind === 'image' && customCarSrc ? (
          <div className="hero-car-viewer">
            <img className="hero-car-upload-preview" src={customCarSrc} alt="Uploaded car preview" />
          </div>
        ) : (
          <Suspense fallback={<div className="hero-car-viewer hero-car-loading" role="status">Loading 3D viewer...</div>}>
            <CarViewer src={customCarKind === 'model' ? customCarSrc ?? undefined : undefined} />
          </Suspense>
        )}
        <div className="hero-booking">
          <QuickBookingBar creatorConfig={creatorConfig} onBookCreated={onBookCreated} onSearch={onSearch} />
        </div>
      </div>
      <a className="hero-scroll" href="#cars" aria-label="Scroll to featured cars">
        <span>Scroll to discover</span><ArrowDown size={15} />
      </a>
      <div className="hero-index" aria-hidden="true">NR / 001</div>
    </section>
  )
}

export default Hero
