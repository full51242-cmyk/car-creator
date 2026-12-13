import { ArrowDownRight, CalendarCheck, CarFront, KeyRound, MousePointer2 } from 'lucide-react'

const steps = [
  {
    icon: MousePointer2,
    number: '01',
    title: 'Choose your car',
    copy: 'Explore the fleet and pick the drive that suits your plans.',
  },
  {
    icon: CalendarCheck,
    number: '02',
    title: 'Set your dates',
    copy: 'Choose pickup and return times, then add any useful extras.',
  },
  {
    icon: KeyRound,
    number: '03',
    title: 'Confirm the details',
    copy: 'Review your trip total and send your request securely to our team.',
  },
  {
    icon: CarFront,
    number: '04',
    title: 'Take the wheel',
    copy: 'Meet your car at the agreed pickup point and enjoy the drive.',
  },
]

function HowItWorks() {
  return (
    <section className="section process-section" id="how">
      <div className="page-shell">
        <div className="section-heading">
          <div>
            <span className="eyebrow"><span className="eyebrow-line" /> Four easy moves</span>
            <h2>From browse to <span>behind the wheel.</span></h2>
          </div>
          <p>Less paperwork. More anticipation.<br />Your next trip, made simple.</p>
        </div>
        <div className="steps-grid">
          {steps.map(({ icon: Icon, number, title, copy }, index) => (
            <article className="step-card" key={number}>
              <div className="step-top">
                <span className="step-icon"><Icon size={20} strokeWidth={1.6} /></span>
                <span className="step-number">{number}</span>
              </div>
              <h3>{title}</h3>
              <p>{copy}</p>
              {index < steps.length - 1 && <ArrowDownRight className="step-arrow" size={18} aria-hidden="true" />}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default HowItWorks
