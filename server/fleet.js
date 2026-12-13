export const fleet = new Map([
  ['bmw-5-series', { name: 'BMW 5 Series', type: 'Sedan', basePricePerDay: 125 }],
  ['audi-a6', { name: 'Audi A6', type: 'Sedan', basePricePerDay: 105 }],
  ['range-rover-sport', { name: 'Range Rover Sport', type: 'SUV', basePricePerDay: 210 }],
  ['bmw-x5', { name: 'BMW X5', type: 'SUV', basePricePerDay: 175 }],
  ['porsche-panamera-turbo', { name: 'Porsche Panamera Turbo', type: 'Sports', basePricePerDay: 325 }],
  ['mercedes-amg-gt', { name: 'Mercedes-AMG GT', type: 'Sports', basePricePerDay: 290 }],
  ['mercedes-s-class', { name: 'Mercedes-Benz CLA', type: 'Luxury', basePricePerDay: 260 }],
])

export const addOnPricesPerDay = {
  driver: 60,
  childSeat: 8,
  gps: 10,
}
