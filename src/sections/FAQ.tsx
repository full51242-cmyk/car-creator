import { ArrowUpRight } from 'lucide-react'

const questions = [
  {
    question: 'What documents do I need to rent?',
    answer: 'Bring a valid driving licence, a government-issued photo ID or passport, and a payment card in the lead driver’s name. International licence requirements vary by country, so confirm local rules before travel.',
  },
  {
    question: 'Is a deposit required?',
    answer: 'A refundable security deposit may be held at pickup. The amount depends on the vehicle and pickup location and will be confirmed with your booking details.',
  },
  {
    question: 'Is there a mileage limit?',
    answer: 'Mileage allowances vary by car and rental length. Your allowance and any additional-mile charge will be shared before you confirm the reservation.',
  },
  {
    question: 'What is the fuel policy?',
    answer: 'The standard policy is full-to-full: collect the car with a full tank and return it full. Any location-specific exceptions will be shown in your rental agreement.',
  },
  {
    question: 'Can I cancel or change my reservation?',
    answer: 'Eligible bookings can be cancelled up to 24 hours before pickup for a full refund. Contact our team to request a change; availability and local terms may apply.',
  },
]

function FAQ() {
  return (
    <section className="section faq-section" id="faq">
      <div className="page-shell faq-layout">
        <div className="faq-intro">
          <span className="eyebrow"><span className="eyebrow-line" /> Before you set off</span>
          <h2>A few things<br /><span>to know.</span></h2>
          <p>Need something else? Our team is one message away.</p>
          <a className="faq-contact-link" href="#contact">Talk to our team <ArrowUpRight size={15} /></a>
        </div>
        <div className="faq-list">
          {questions.map(({ question, answer }, index) => (
            <details className="faq-item" key={question} open={index === 0}>
              <summary><span className="faq-number">0{index + 1}</span>{question}<span className="faq-plus" aria-hidden="true" /></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
      <div className="page-shell"><p className="policy-note">Rental policies, protection, and fees can vary by location. Confirm the final terms with Noir Rentals before travel.</p></div>
    </section>
  )
}

export default FAQ
