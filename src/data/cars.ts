export type CarCategory = 'Sedan' | 'SUV' | 'Sports' | 'Luxury'

export type Car = {
  id: string
  name: string
  type: CarCategory
  pricePerDay: number
  seats: number
  transmission: 'Automatic' | 'Manual'
  fuel: 'Petrol' | 'Diesel' | 'Hybrid' | 'Electric'
  image: string
  imageAlt: string
  available: boolean
}

export const carTypes: CarCategory[] = ['Sedan', 'SUV', 'Sports', 'Luxury']

export const cars: Car[] = [
  {
    id: 'bmw-5-series',
    name: 'BMW 5 Series',
    type: 'Sedan',
    pricePerDay: 125,
    seats: 5,
    transmission: 'Automatic',
    fuel: 'Hybrid',
    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1400&q=88',
    imageAlt: 'White BMW 5 Series sedan driving through the city',
    available: true,
  },
  {
    id: 'audi-a6',
    name: 'Audi A6',
    type: 'Sedan',
    pricePerDay: 105,
    seats: 5,
    transmission: 'Automatic',
    fuel: 'Diesel',
    image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1400&q=88',
    imageAlt: 'Black Audi sedan on a quiet road',
    available: true,
  },
  {
    id: 'range-rover-sport',
    name: 'Range Rover Sport',
    type: 'SUV',
    pricePerDay: 210,
    seats: 5,
    transmission: 'Automatic',
    fuel: 'Diesel',
    image: 'https://images.unsplash.com/photo-1637859460045-ac3ae9ced99d?auto=format&fit=crop&w=1400&q=88',
    imageAlt: 'Black Range Rover parked on a dirt road among trees',
    available: true,
  },
  {
    id: 'bmw-x5',
    name: 'BMW X5',
    type: 'SUV',
    pricePerDay: 175,
    seats: 5,
    transmission: 'Automatic',
    fuel: 'Hybrid',
    image: 'https://images.unsplash.com/photo-1731988666894-482242ceae2f?auto=format&fit=crop&w=1400&q=88',
    imageAlt: 'Black BMW SUV parked outside a modern building',
    available: false,
  },
  {
    id: 'porsche-panamera-turbo',
    name: 'Porsche Panamera Turbo',
    type: 'Sports',
    pricePerDay: 325,
    seats: 4,
    transmission: 'Automatic',
    fuel: 'Petrol',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1400&q=88',
    imageAlt: 'Black Porsche Panamera driving along a city highway at dusk',
    available: true,
  },
  {
    id: 'mercedes-amg-gt',
    name: 'Mercedes-AMG GT',
    type: 'Sports',
    pricePerDay: 290,
    seats: 2,
    transmission: 'Automatic',
    fuel: 'Petrol',
    image: 'https://images.unsplash.com/photo-1617814065893-00757125efab?auto=format&fit=crop&w=1400&q=88',
    imageAlt: 'Matte black Mercedes-AMG GT parked beside the harbor in Monaco',
    available: true,
  },
  {
    id: 'mercedes-s-class',
    name: 'Mercedes-Benz CLA',
    type: 'Luxury',
    pricePerDay: 260,
    seats: 5,
    transmission: 'Automatic',
    fuel: 'Hybrid',
    image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1400&q=88',
    imageAlt: 'Dark Mercedes-Benz CLA parked beneath a modern structure',
    available: true,
  },
]

export const heroImage = {
  src: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=2400&h=1500&q=90',
  alt: 'Black Porsche Panamera driving along a city highway at dusk',
}
