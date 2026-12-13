export type ExtraKey = 'driver' | 'childSeat' | 'gps'

export const EXTRAS: Record<ExtraKey, { label: string; pricePerDay: number }> = {
  driver: { label: 'Professional driver', pricePerDay: 60 },
  childSeat: { label: 'Child seat', pricePerDay: 8 },
  gps: { label: 'GPS navigation', pricePerDay: 10 },
}

export function formatLocalDate(date: Date) {
  const localDate = new Date(date.getTime() - date.getTimezoneOffset() * 60_000)
  return localDate.toISOString().slice(0, 10)
}

export function formatLocalDateTime(date: Date) {
  const localDate = new Date(date.getTime() - date.getTimezoneOffset() * 60_000)
  return localDate.toISOString().slice(0, 16)
}

export function addDaysToDate(date: string, days: number) {
  const result = new Date(`${date}T12:00:00`)
  result.setDate(result.getDate() + days)
  return formatLocalDate(result)
}

export function getRentalDays(pickup: string, returned: string) {
  const pickupTime = new Date(pickup).getTime()
  const returnTime = new Date(returned).getTime()
  if (!Number.isFinite(pickupTime) || !Number.isFinite(returnTime) || returnTime <= pickupTime) return 0
  return Math.ceil((returnTime - pickupTime) / (24 * 60 * 60 * 1000))
}
