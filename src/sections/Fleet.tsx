import { ArrowUpRight, Fuel, Gauge, Users } from 'lucide-react'
import type { CSSProperties } from 'react'
import SpotlightCard from '../components/SpotlightCard'
import { cars, carTypes } from '../data/cars'
import { formatCurrency } from '../data/site'
import type { CarFilter } from '../data/site'

type FleetProps = {
  activeFilter: CarFilter
  onFilterChange: (filter: CarFilter) => void
  onBook: (carId: string) => void
}

const spotlightStyle = {
  '--spotlight-card-surface': 'var(--color-surface)',
  '--spotlight-card-border': 'var(--color-line)',
  '--spotlight-card-shadow': 'var(--shadow-card)',
} as CSSProperties

function Fleet({ activeFilter, onFilterChange, onBook }: FleetProps) {
  const filteredCars = cars.filter((car) => activeFilter === 'All' || car.type === activeFilter)

  return (
    <section className="section fleet-section" id="cars">
      <div className="page-shell">
        <div className="section-heading fleet-heading">
          <div>
            <span className="eyebrow"><span className="eyebrow-line" /> The Noir fleet</span>
            <h2>Find your <span>kind of drive.</span></h2>
          </div>
          <p>City-ready comfort to after-dark icons.<br />Every key opens a better journey.</p>
        </div>
        <div className="fleet-toolbar">
          <div className="filter-list" role="group" aria-label="Filter cars by type">
            {(['All', ...carTypes] as CarFilter[]).map((filter) => (
              <button
                aria-pressed={activeFilter === filter}
                className={`filter-button${activeFilter === filter ? ' is-active' : ''}`}
                key={filter}
                onClick={() => onFilterChange(filter)}
                type="button"
              >
                {filter}
              </button>
            ))}
          </div>
          <span className="fleet-count">{filteredCars.length} vehicles to discover</span>
        </div>
        <div className="cars-grid">
          {filteredCars.map((car, index) => (
            <SpotlightCard
              className="car-card"
              key={car.id}
              spotlightColor="var(--color-accent)"
              intensity={0.19}
              spotlightSize={300}
              softness={0.84}
              borderGlow={0.35}
              theme="dark"
              style={spotlightStyle}
            >
              <div className="car-image-wrap">
                <img src={car.image} alt={car.imageAlt} loading="lazy" decoding="async" />
                <span className="car-index">0{index + 1} <span>/ {String(filteredCars.length).padStart(2, '0')}</span></span>
                <span className={`availability-badge${car.available ? '' : ' is-unavailable'}`}>
                  <span aria-hidden="true" />{car.available ? 'Available' : 'Currently booked'}
                </span>
              </div>
              <div className="car-card-body">
                <div className="car-card-head">
                  <div>
                    <span className="car-type">{car.type}</span>
                    <h3>{car.name}</h3>
                  </div>
                  <div className="car-price">
                    <strong>{formatCurrency(car.pricePerDay)}</strong>
                    <span>/ day</span>
                  </div>
                </div>
                <div className="car-specs" aria-label={`${car.name} rental details`}>
                  <span><Users size={15} /> {car.seats} seats</span>
                  <span><Gauge size={15} /> {car.transmission}</span>
                  <span><Fuel size={15} /> {car.fuel}</span>
                </div>
                <button
                  className="button button-card"
                  disabled={!car.available}
                  onClick={() => onBook(car.id)}
                  type="button"
                >
                  {car.available ? 'Book this car' : 'Unavailable'}
                  {car.available && <ArrowUpRight size={16} />}
                </button>
              </div>
            </SpotlightCard>
          ))}
        </div>
        <p className="fleet-note">Rates shown in USD. Final availability and local taxes are confirmed with your booking.</p>
      </div>
    </section>
  )
}

export default Fleet
