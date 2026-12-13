import type { CarCategory } from './cars'
import type { ExtraKey } from '../lib/booking'

export type CarUploadKind = 'model' | 'image'

export type CarWheels = 'stock' | 'sport' | 'forged'
export type CarInterior = 'black' | 'red' | 'tan'

export type CarCreatorConfig = {
  carId: string
  carName: string
  carType: CarCategory
  color: string
  wheels: CarWheels
  interior: CarInterior
  addOns: ExtraKey[]
  days: number
  vibe: string
  basePricePerDay: number
  totalPrice: number
}

export type CarCreatorBookingDates = {
  pickupDate: string
  returnDate: string
}
