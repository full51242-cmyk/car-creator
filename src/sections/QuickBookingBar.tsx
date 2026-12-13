import { ArrowRight, CalendarDays, CarFront, MapPin } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { addDaysToDate, formatLocalDate } from '../lib/booking'
import { buildWhatsAppLink } from '../lib/whatsapp'
import { carTypes } from '../data/cars'
import type { CarCreatorBookingDates, CarCreatorConfig } from '../data/carCreator'
import type { CarFilter, QuickBookingRequest } from '../data/site'

const today = formatLocalDate(new Date())

type QuickBookingBarProps = {
  creatorConfig: CarCreatorConfig | null
  onBookCreated: (config: CarCreatorConfig, dates: CarCreatorBookingDates) => void
  onSearch: (request: QuickBookingRequest) => void
}

type QuickBookingFields = {
  config: CarCreatorConfig | null
  pickupDate: string
  returnDate: string
  carType: CarFilter
}

function QuickBookingBar({ creatorConfig, onBookCreated, onSearch }: QuickBookingBarProps) {
  const [pickupLocation, setPickupLocation] = useState('')
  const [bookingFields, setBookingFields] = useState<QuickBookingFields>({
    config: null,
    pickupDate: '',
    returnDate: '',
    carType: 'All',
  })
  const [error, setError] = useState('')

  const isCurrentConfig = bookingFields.config === creatorConfig
  const defaultFields: Omit<QuickBookingFields, 'config'> = creatorConfig
    ? {
        pickupDate: addDaysToDate(today, 1),
        returnDate: addDaysToDate(addDaysToDate(today, 1), creatorConfig.days),
        carType: creatorConfig.carType,
      }
    : { pickupDate: '', returnDate: '', carType: 'All' }
  const pickupDate = isCurrentConfig ? bookingFields.pickupDate : defaultFields.pickupDate
  const returnDate = isCurrentConfig ? bookingFields.returnDate : defaultFields.returnDate
  const carType = isCurrentConfig ? bookingFields.carType : defaultFields.carType

  const updateBookingFields = (updates: Partial<Omit<QuickBookingFields, 'config'>>) => {
    setBookingFields({
      config: creatorConfig,
      pickupDate,
      returnDate,
      carType,
      ...updates,
    })
    setError('')
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    if (!form.reportValidity()) return
    const currentDate = formatLocalDate(new Date())
    if (
      (pickupDate && pickupDate < currentDate)
      || (pickupDate && returnDate && returnDate <= pickupDate)
    ) {
      setError('Choose a pickup date today or later and a return date after pickup.')
      return
    }

    setError('')
    const location = pickupLocation.trim()
    onSearch({ pickupLocation: location, pickupDate, returnDate, carType })

    const car = creatorConfig?.carName ?? (carType === 'All' ? 'Any car' : carType)
    const details = [`Car: ${car}`]
    if (pickupDate && location) details.push(`Pickup: ${pickupDate} at ${location}`)
    else if (pickupDate) details.push(`Pickup: ${pickupDate}`)
    else if (location) details.push(`Pickup location: ${location}`)
    if (returnDate) details.push(`Return: ${returnDate}`)

    const message = `Hi Noir Rentals, I want to book: ${details.join(', ')}.`
    window.open(buildWhatsAppLink(message), '_blank', 'noopener,noreferrer')
  }

  return (
    <form className="quick-booking" id="quick-booking" onSubmit={handleSubmit} noValidate>
      <div className="quick-booking-heading">
        <div>
          <span className="quick-booking-kicker">Your next drive starts here</span>
          <h2>Find your ride</h2>
        </div>
        <span className="quick-booking-step"><span>01</span> / 04</span>
      </div>
      {creatorConfig && (
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#293038] bg-[#080a0c]/80 px-4 py-3">
          <div>
            <span className="block text-[10px] uppercase tracking-[0.16em] text-[#83c4ff]">Your AI design is ready</span>
            <strong className="mt-1 block text-sm text-[#e7ebef]">{creatorConfig.carName} · {creatorConfig.days} days</strong>
          </div>
          <button
            className="inline-flex items-center gap-2 rounded-full border border-[#278cff] px-4 py-2 text-xs font-semibold text-[#83c4ff] transition hover:bg-[#278cff] hover:text-[#030405]"
            onClick={() => onBookCreated(creatorConfig, { pickupDate, returnDate })}
            type="button"
          >
            Continue to booking <ArrowRight size={14} />
          </button>
        </div>
      )}
      <div className="quick-booking-fields">
        <label className="quick-field">
          <span><MapPin size={15} /> Pickup location</span>
          <input
            autoComplete="address-level2"
            name="pickupLocation"
            placeholder="City, country or airport"
            value={pickupLocation}
            onChange={(event) => setPickupLocation(event.target.value)}
          />
        </label>
        <label className="quick-field">
          <span><CalendarDays size={15} /> Pick-up date</span>
          <input
            aria-label="Pick-up date"
            min={today}
            name="pickupDate"
            type="date"
            value={pickupDate}
            onChange={(event) => {
              updateBookingFields({ pickupDate: event.target.value })
            }}
          />
        </label>
        <label className="quick-field">
          <span><CalendarDays size={15} /> Return date</span>
          <input
            aria-label="Return date"
            min={pickupDate ? addDaysToDate(pickupDate, 1) : today}
            name="returnDate"
            type="date"
            value={returnDate}
            onChange={(event) => {
              updateBookingFields({ returnDate: event.target.value })
            }}
          />
        </label>
        <label className="quick-field">
          <span><CarFront size={15} /> Car type</span>
          <select
            name="carType"
            value={carType}
            onChange={(event) => updateBookingFields({ carType: event.target.value as CarFilter })}
          >
            <option value="All">All vehicles</option>
            {carTypes.map((type) => <option value={type} key={type}>{type}</option>)}
          </select>
        </label>
        <button className="button button-primary quick-search-button" type="submit">
          Book on WhatsApp <ArrowRight size={16} />
        </button>
      </div>
      <p className="quick-booking-error" aria-live="polite">{error}</p>
    </form>
  )
}

export default QuickBookingBar
