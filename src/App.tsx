import './App.css'
import { addDaysToDate, formatLocalDate } from './lib/booking'
import type { CarCreatorBookingDates, CarCreatorConfig, CarUploadKind } from './data/carCreator'
import Booking from './sections/Booking'
import CarCreator from './sections/CarCreator'
import Contact from './sections/Contact'
import FAQ from './sections/FAQ'
import Fleet from './sections/Fleet'
import Footer from './sections/Footer'
import Hero from './sections/Hero'
import HowItWorks from './sections/HowItWorks'
import Navbar from './sections/Navbar'
import Pricing from './sections/Pricing'
import Reviews from './sections/Reviews'
import Stats from './sections/Stats'
import WhyChooseUs from './sections/WhyChooseUs'
import WhatsAppButton from './sections/WhatsAppButton'
import { useCallback, useEffect, useRef, useState } from 'react'
import type { CarFilter, QuickBookingRequest } from './data/site'

function App() {
  const [fleetFilter, setFleetFilter] = useState<CarFilter>('All')
  const [bookingRequest, setBookingRequest] = useState<QuickBookingRequest | null>(null)
  const [bookingCarId, setBookingCarId] = useState<string | undefined>()
  const [creatorConfig, setCreatorConfig] = useState<CarCreatorConfig | null>(null)
  const [bookingCreatorConfig, setBookingCreatorConfig] = useState<CarCreatorConfig | null>(null)
  const [bookingOpen, setBookingOpen] = useState(false)
  const [heroCarAsset, setHeroCarAsset] = useState<{ src: string; kind: CarUploadKind } | null>(null)
  const heroCarObjectUrlRef = useRef<string | null>(null)

  useEffect(() => {
    return () => {
      if (heroCarObjectUrlRef.current) URL.revokeObjectURL(heroCarObjectUrlRef.current)
    }
  }, [])

  const openBooking = useCallback((carId?: string) => {
    setBookingCarId(carId)
    setBookingCreatorConfig(null)
    setBookingOpen(true)
  }, [])
  const closeBooking = useCallback(() => setBookingOpen(false), [])
  const handleUseCarInHero = useCallback((file: File, kind: CarUploadKind) => {
    if (heroCarObjectUrlRef.current) URL.revokeObjectURL(heroCarObjectUrlRef.current)
    const src = URL.createObjectURL(file)
    heroCarObjectUrlRef.current = src
    setHeroCarAsset({ src, kind })
  }, [])

  const handleSearch = (request: QuickBookingRequest) => {
    setBookingRequest(request)
    setFleetFilter(request.carType)
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    document.getElementById('cars')?.scrollIntoView({
      behavior: reducedMotion ? 'auto' : 'smooth',
      block: 'start',
    })
  }

  const handleCreatorDesign = (config: CarCreatorConfig) => {
    setCreatorConfig(config)
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    document.getElementById('quick-booking')?.scrollIntoView({
      behavior: reducedMotion ? 'auto' : 'smooth',
      block: 'center',
    })
  }

  const handleCreatorBooking = (config: CarCreatorConfig, dates: CarCreatorBookingDates) => {
    setCreatorConfig(config)
    setBookingCreatorConfig(config)
    setBookingCarId(config.carId)
    setBookingRequest({
      pickupLocation: '',
      pickupDate: dates.pickupDate || addDaysToDate(formatLocalDate(new Date()), 1),
      returnDate: dates.returnDate,
      carType: config.carType,
    })
    setBookingOpen(true)
  }

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Navbar onBookNow={() => openBooking()} onUseCarInHero={handleUseCarInHero} />
      <main id="main">
        <Hero
          creatorConfig={creatorConfig}
          customCarSrc={heroCarAsset?.src ?? null}
          customCarKind={heroCarAsset?.kind ?? null}
          onBookCreated={handleCreatorBooking}
          onSearch={handleSearch}
        />
        <Fleet activeFilter={fleetFilter} onFilterChange={setFleetFilter} onBook={openBooking} />
        <CarCreator onBook={handleCreatorDesign} />
        <HowItWorks />
        <WhyChooseUs />
        <Pricing />
        <Stats />
        <Reviews />
        <FAQ />
        <Contact onBookNow={() => openBooking()} />
      </main>
      <Footer />
      {bookingOpen && (
        <Booking
          initialCarId={bookingCarId}
          creatorConfig={bookingCreatorConfig}
          request={bookingRequest}
          onClose={closeBooking}
        />
      )}
      <WhatsAppButton />
    </>
  )
}

export default App
