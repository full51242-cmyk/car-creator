import CountUp from '../components/CountUp'

const stats: { value: number; suffix: string; label: string; decimals?: number }[] = [
  { value: 7, suffix: '', label: 'Cars in the fleet' },
  { value: 1200, suffix: '+', label: 'Guest journeys' },
  { value: 40, suffix: '+', label: 'Pickup markets' },
  { value: 4.9, suffix: '/5', label: 'Guest rating', decimals: 1 },
]

function Stats() {
  return (
    <section className="stats-section" aria-label="Noir Rentals by the numbers">
      <div className="page-shell stats-inner">
        <div className="stats-heading">
          <span className="eyebrow"><span className="eyebrow-line" /> Miles, made memorable</span>
          <h2>A little more<br /><span>everywhere.</span></h2>
        </div>
        <div className="stats-grid">
          {stats.map((stat) => (
            <div className="stat-item" key={stat.label}>
              <strong className="stat-value">
                <CountUp
                  from={0}
                  to={stat.value}
                  suffix={stat.suffix}
                  duration={2.2}
                  trigger="view"
                  decimals={stat.decimals}
                  className="stat-counter"
                />
              </strong>
              <span className="stat-label">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Stats
