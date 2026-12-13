import { Armchair, Headset, ShieldCheck, WalletCards } from 'lucide-react'

const benefits = [
  {
    icon: ShieldCheck,
    title: 'Protection included',
    copy: 'Every rental includes a standard protection package, with cover details shared before you confirm.',
  },
  {
    icon: Headset,
    title: 'Real help, around the clock',
    copy: 'Our support team is available 24/7 for questions before, during, and after your trip.',
  },
  {
    icon: WalletCards,
    title: 'Flexible cancellation',
    copy: 'Plans change. Cancel up to 24 hours before pickup for a full refund on your rental.',
  },
  {
    icon: Armchair,
    title: 'A driver, if you prefer',
    copy: 'Add a professional driver at checkout and leave the navigation to someone else.',
  },
]

function WhyChooseUs() {
  return (
    <section className="section benefits-section" id="why">
      <div className="page-shell">
        <div className="section-heading">
          <div>
            <span className="eyebrow"><span className="eyebrow-line" /> The Noir difference</span>
            <h2>More ease.<br /><span>Less ordinary.</span></h2>
          </div>
          <p>A considered experience from the first search<br />to the last mile.</p>
        </div>
        <div className="benefits-grid">
          {benefits.map(({ icon: Icon, title, copy }, index) => (
            <article className="benefit-card" key={title}>
              <div className="benefit-top">
                <span className="benefit-icon"><Icon size={20} strokeWidth={1.6} /></span>
                <span className="benefit-number">0{index + 1}</span>
              </div>
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default WhyChooseUs
