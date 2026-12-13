import type { CarCategory } from './cars'

export const BRAND_NAME = 'Noir Rentals'
export const BRAND_TAGLINE = 'Drive the Night'
export const CURRENCY = 'USD'
export const WHATSAPP_NUMBER = '923000000000'
export const MARKET_LABEL = 'Worldwide pickup'

export type CarFilter = CarCategory | 'All'

export type QuickBookingRequest = {
  pickupLocation: string
  pickupDate: string
  returnDate: string
  carType: CarFilter
}

export const formatCurrency = (amount: number) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: CURRENCY,
    maximumFractionDigits: 0,
  }).format(amount)
