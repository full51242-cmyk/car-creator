import { ArrowUpRight, Check } from 'lucide-react'
import { cars, carTypes } from '../data/cars'
import { formatCurrency } from '../data/site'

const plans = [
  { name: 'Daily', multiplier: 1, duration: 'per day', note: 'For a quick escape' },
  { name: 'Weekly', multiplier: 7 * 0.9, duration: 'per 7 days', note: 'Save 10% on your week' },
  { name: 'Monthly', multiplier: 30 * 0.75, duration: 'per 30 days', note: 'Save 25% on a month' },
]

function Pricing() {
  const rates = carTypes.map((type) => {
    const startingRate = Math.min(
      ...cars.filter((car) => car.type === type && car.available).map((car) => car.pricePerDay),
    )
    return { type, startingRate }
  })

  return (
    <section className="section pricing-section" id="pricing">
      <div className="page-shell">
        <div className="section-heading">
          <div>
            <span className="eyebrow"><span className="eyebrow-line" /> Straightforward rates</span>
            <h2>More days.<br /><span>Better value.</span></h2>
          </div>
          <p>Choose your class and timeframe.<br />Your exact trip total is calculated at booking.</p>
        </div>
        <div className="pricing-grid">
          {plans.map((plan, index) => (
            <article className={`pricing-card${index === 1 ? ' pricing-card-featured' : ''}`} key={plan.name}>
              <div className="pricing-card-heading">
                <span className="pricing-kicker">{plan.duration}</span>
                <h3>{plan.name}</h3>
                <p>{plan.note}</p>
              </div>
              <div className="pricing-rates">
                {rates.map(({ type, startingRate }) => (
                  <div className="pricing-rate-row" key={type}>
                    <span>{type}</span>
                    <strong>{formatCurrency(Math.round(startingRate * plan.multiplier))}</strong>
                  </div>
                ))}
              </div>
              <a className="pricing-link" href="#cars">
                Browse the fleet <ArrowUpRight size={15} />
              </a>
            </article>
          ))}
        </div>
        <p className="pricing-note"><Check size={15} /> Prices are starting rates before optional extras, local taxes, and fees.</p>
      </div>
    </section>
  )
}

export default Pricing
