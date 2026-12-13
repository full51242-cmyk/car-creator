import { useEffect, useState, type FormEvent } from 'react'
import { ArrowLeft, ArrowUpRight, Check, Clock3, MapPin, X } from 'lucide-react'
import { cars } from '../data/cars'
import type { CarCreatorConfig } from '../data/carCreator'
import { formatCurrency, WHATSAPP_NUMBER, type QuickBookingRequest } from '../data/site'
import { EXTRAS, formatLocalDateTime, getRentalDays, type ExtraKey } from '../lib/booking'

type BookingProps = {
  initialCarId?: string
  creatorConfig: CarCreatorConfig | null
  request: QuickBookingRequest | null
  onClose: () => void
}

type BookingFields = {
  name: string
  phone: string
  email: string
  pickupLocation: string
  pickupDateTime: string
  returnDateTime: string
  extras: Record<ExtraKey, boolean>
}

type BookingSummary = {
  name: string
  carName: string
  pickupLocation: string
  pickupDateTime: string
  returnDateTime: string
  days: number
  extras: string[]
  total: number
  whatsappUrl: string
}

const emptyExtras: Record<ExtraKey, boolean> = { driver: false, childSeat: false, gps: false }
const dateTimeFromDate = (date: string) => date ? `${date}T10:00` : ''
const minimumDateTime = formatLocalDateTime(new Date())

function Booking({ initialCarId, creatorConfig, request, onClose }: BookingProps) {
  const suggestedCar = initialCarId
    ? cars.find((car) => car.id === initialCarId && car.available)
    : request
      ? cars.find((car) => car.available && (request.carType === 'All' || car.type === request.carType))
      : undefined
  const [selectedCarId, setSelectedCarId] = useState(suggestedCar?.id ?? cars.find((car) => car.available)?.id ?? cars[0].id)
  const [fields, setFields] = useState<BookingFields>({
    name: '',
    phone: '',
    email: '',
    pickupLocation: request?.pickupLocation ?? '',
    pickupDateTime: dateTimeFromDate(request?.pickupDate ?? ''),
    returnDateTime: dateTimeFromDate(request?.returnDate ?? ''),
    extras: creatorConfig
      ? {
          driver: creatorConfig.addOns.includes('driver'),
          childSeat: creatorConfig.addOns.includes('childSeat'),
          gps: creatorConfig.addOns.includes('gps'),
        }
      : { ...emptyExtras },
  })
  const [error, setError] = useState('')
  const [confirmation, setConfirmation] = useState<BookingSummary | null>(null)
  const selectedCar = cars.find((car) => car.id === selectedCarId) ?? cars[0]
  const activeCreatorConfig = selectedCarId === creatorConfig?.carId ? creatorConfig : null
  const days = getRentalDays(fields.pickupDateTime, fields.returnDateTime)
  const extrasPerDay = (Object.keys(EXTRAS) as ExtraKey[])
    .filter((key) => fields.extras[key])
    .reduce((total, key) => total + EXTRAS[key].pricePerDay, 0)
  const total = days * (selectedCar.pricePerDay + extrasPerDay)

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [onClose])

  const updateField = <K extends keyof Omit<BookingFields, 'extras'>>(key: K, value: BookingFields[K]) => {
    setFields((current) => ({ ...current, [key]: value }))
    setError('')
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    if (!form.reportValidity()) return

    const pickupTime = new Date(fields.pickupDateTime).getTime()
    const returnTime = new Date(fields.returnDateTime).getTime()
    if (pickupTime < Date.now()) {
      setError('Pickup must be now or a future date and time.')
      return
    }
    if (returnTime <= pickupTime) {
      setError('Return must be after your pickup date and time.')
      return
    }
    if (!selectedCar.available) {
      setError('This car is no longer available. Please choose another vehicle.')
      return
    }

    const includedExtras = (Object.keys(EXTRAS) as ExtraKey[])
      .filter((key) => fields.extras[key])
      .map((key) => `${EXTRAS[key].label} (${formatCurrency(EXTRAS[key].pricePerDay * days)})`)
    const pickupLabel = new Date(fields.pickupDateTime).toLocaleString()
    const returnLabel = new Date(fields.returnDateTime).toLocaleString()
    const message = [
      'Noir Rentals booking request',
      `Name: ${fields.name}`,
      `Phone: ${fields.phone}`,
      `Email: ${fields.email}`,
      `Car: ${selectedCar.name}`,
      ...(activeCreatorConfig
        ? [
            `Custom design: ${activeCreatorConfig.vibe}`,
            `Color: ${activeCreatorConfig.color}`,
            `Wheels: ${activeCreatorConfig.wheels}`,
            `Interior: ${activeCreatorConfig.interior}`,
          ]
        : []),
      `Pickup: ${pickupLabel} — ${fields.pickupLocation}`,
      `Return: ${returnLabel}`,
      `Duration: ${days} day${days === 1 ? '' : 's'}`,
      `Extras: ${includedExtras.length ? includedExtras.join(', ') : 'None'}`,
      `Estimated total: ${formatCurrency(total)}`,
    ].join('\n')
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`

    setConfirmation({
      name: fields.name,
      carName: selectedCar.name,
      pickupLocation: fields.pickupLocation,
      pickupDateTime: pickupLabel,
      returnDateTime: returnLabel,
      days,
      extras: includedExtras,
      total,
      whatsappUrl,
    })
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
  }

  return (
    <div
      className="booking-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <section
        aria-labelledby="booking-title"
        aria-modal="true"
        className="booking-dialog"
        role="dialog"
      >
        <button className="booking-close" onClick={onClose} type="button" aria-label="Close booking">
          <X size={20} />
        </button>
        {confirmation ? (
          <div className="booking-success">
            <span className="success-icon"><Check size={23} /></span>
            <span className="eyebrow"><span className="eyebrow-line" /> Request prepared</span>
            <h2 id="booking-title">You’re one message<br /><span>from the road.</span></h2>
            <p className="success-intro">Thanks, {confirmation.name}. Your trip summary is ready to send to our team in WhatsApp.</p>
            <div className="success-summary">
              <div><span>Vehicle</span><strong>{confirmation.carName}</strong></div>
              <div><span>Pickup</span><strong>{confirmation.pickupDateTime}</strong></div>
              <div><span>Location</span><strong>{confirmation.pickupLocation}</strong></div>
              <div><span>Return</span><strong>{confirmation.returnDateTime}</strong></div>
              <div><span>Duration</span><strong>{confirmation.days} day{confirmation.days === 1 ? '' : 's'}</strong></div>
              {confirmation.extras.length > 0 && (
                <div><span>Extras</span><strong>{confirmation.extras.join(', ')}</strong></div>
              )}
              <div className="success-total"><span>Estimated total</span><strong>{formatCurrency(confirmation.total)}</strong></div>
            </div>
            <a className="button button-primary success-whatsapp" href={confirmation.whatsappUrl} target="_blank" rel="noreferrer">
              Continue in WhatsApp <ArrowUpRight size={16} />
            </a>
            <p className="booking-disclaimer">Your request is not a confirmed reservation. Our team will verify availability, local terms, and final pricing with you.</p>
          </div>
        ) : (
          <>
            <div className="booking-dialog-heading">
              <span className="eyebrow"><span className="eyebrow-line" /> Make it a date</span>
              <h2 id="booking-title">Book your <span>drive.</span></h2>
              <p>Share a few details. We’ll confirm availability and final terms with you.</p>
            </div>
            <div className="booking-car-summary">
              <img src={selectedCar.image} alt={selectedCar.imageAlt} />
              <div>
                <span>{selectedCar.type} · {selectedCar.seats} seats</span>
                <strong>{selectedCar.name}</strong>
                <small>{formatCurrency(selectedCar.pricePerDay)} / day</small>
              </div>
              <label className="booking-car-select">
                <span className="sr-only">Choose a car</span>
                <select
                  aria-label="Choose a car"
                  value={selectedCarId}
                  onChange={(event) => {
                    setSelectedCarId(event.target.value)
                    setError('')
                  }}
                >
                  {cars.map((car) => (
                    <option disabled={!car.available} key={car.id} value={car.id}>
                      {car.name}{car.available ? '' : ' — unavailable'}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            {activeCreatorConfig && (
              <p className="mt-3 rounded-lg border border-[#293038] bg-[#101317] px-4 py-3 text-xs leading-5 text-[#c0c6ce]">
                Custom design: <strong className="text-[#e7ebef]">{activeCreatorConfig.vibe}</strong>
                <span className="mx-2 text-[#69727d]">·</span>
                <span className="inline-block h-2.5 w-2.5 rounded-full align-middle" style={{ backgroundColor: activeCreatorConfig.color }} />
                <span className="ml-1">{activeCreatorConfig.color}</span>
                <span className="mx-2 text-[#69727d]">·</span>
                {activeCreatorConfig.wheels} wheels · {activeCreatorConfig.interior} interior
              </p>
            )}
            <form className="booking-form" onSubmit={handleSubmit} noValidate>
              <div className="booking-form-grid">
                <label className="booking-field">
                  <span>Your name</span>
                  <input autoComplete="name" name="name" value={fields.name} onChange={(event) => updateField('name', event.target.value)} required />
                </label>
                <label className="booking-field">
                  <span>Phone number</span>
                  <input autoComplete="tel" name="phone" type="tel" value={fields.phone} onChange={(event) => updateField('phone', event.target.value)} required />
                </label>
                <label className="booking-field booking-field-full">
                  <span>Email address</span>
                  <input autoComplete="email" name="email" type="email" value={fields.email} onChange={(event) => updateField('email', event.target.value)} required />
                </label>
                <label className="booking-field booking-field-full">
                  <span>Pickup location</span>
                  <span className="input-with-icon">
                    <MapPin size={15} aria-hidden="true" />
                    <input
                      autoComplete="address-level2"
                      name="pickupLocation"
                      placeholder="City, country or airport"
                      value={fields.pickupLocation}
                      onChange={(event) => updateField('pickupLocation', event.target.value)}
                      required
                    />
                  </span>
                </label>
                <label className="booking-field">
                  <span>Pickup date & time</span>
                  <span className="input-with-icon">
                    <Clock3 size={15} aria-hidden="true" />
                    <input
                      aria-label="Pickup date and time"
                      min={minimumDateTime}
                      name="pickupDateTime"
                      type="datetime-local"
                      value={fields.pickupDateTime}
                      onChange={(event) => updateField('pickupDateTime', event.target.value)}
                      required
                    />
                  </span>
                </label>
                <label className="booking-field">
                  <span>Return date & time</span>
                  <span className="input-with-icon">
                    <Clock3 size={15} aria-hidden="true" />
                    <input
                      aria-label="Return date and time"
                      min={fields.pickupDateTime || minimumDateTime}
                      name="returnDateTime"
                      type="datetime-local"
                      value={fields.returnDateTime}
                      onChange={(event) => updateField('returnDateTime', event.target.value)}
                      required
                    />
                  </span>
                </label>
              </div>
              <fieldset className="extras-fieldset">
                <legend>Make it yours <span>Optional extras</span></legend>
                <div className="extras-list">
                  {(Object.keys(EXTRAS) as ExtraKey[]).map((key) => (
                    <label className="extra-option" key={key}>
                      <input
                        checked={fields.extras[key]}
                        onChange={(event) => {
                          setFields((current) => ({
                            ...current,
                            extras: { ...current.extras, [key]: event.target.checked },
                          }))
                        }}
                        type="checkbox"
                      />
                      <span className="custom-checkbox" aria-hidden="true"><Check size={12} /></span>
                      <span className="extra-name">{EXTRAS[key].label}</span>
                      <span className="extra-price">+{formatCurrency(EXTRAS[key].pricePerDay)}/day</span>
                    </label>
                  ))}
                </div>
              </fieldset>
              <div className="booking-total">
                <div>
                  <span>{days ? `${days} day${days === 1 ? '' : 's'} · ${formatCurrency(selectedCar.pricePerDay + extrasPerDay)} / day` : 'Choose valid pickup and return times'}</span>
                  <strong>Estimated total</strong>
                </div>
                <strong className="booking-total-amount">{formatCurrency(total)}</strong>
              </div>
              <p className="booking-error" role="alert">{error}</p>
              <button className="button button-primary booking-submit" type="submit">
                Prepare booking request <ArrowUpRight size={16} />
              </button>
              <p className="booking-disclaimer">Submitting opens a prefilled WhatsApp message. It is not sent until you choose to send it, and no reservation is confirmed yet.</p>
            </form>
          </>
        )}
        {confirmation && (
          <button className="booking-back" onClick={onClose} type="button">
            <ArrowLeft size={15} /> Back to Noir Rentals
          </button>
        )}
      </section>
    </div>
  )
}

export default Booking
