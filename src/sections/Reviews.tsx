import { Star } from 'lucide-react'

const reviews = [
  {
    quote: 'The car was immaculate and exactly where we needed it. Booking took minutes, and the whole weekend felt effortless.',
    name: 'Amelia R.',
    detail: 'Weekend getaway',
  },
  {
    quote: 'A brilliant way to see the coast. Clear pricing, friendly support, and a car that made the long drive a pleasure.',
    name: 'Daniel K.',
    detail: 'Coastal road trip',
  },
  {
    quote: 'I added a driver for an airport transfer and was met right on time. Thoughtful service from start to finish.',
    name: 'Sofia M.',
    detail: 'Business travel',
  },
]

function Reviews() {
  return (
    <section className="section reviews-section" id="reviews">
      <div className="page-shell">
        <div className="section-heading">
          <div>
            <span className="eyebrow"><span className="eyebrow-line" /> Notes from the road</span>
            <h2>Good drives.<br /><span>Better stories.</span></h2>
          </div>
          <p>Experiences worth sharing.<br />Your next one is waiting.</p>
        </div>
        <div className="reviews-grid">
          {reviews.map((review) => (
            <figure className="review-card" key={review.name}>
              <div className="review-stars" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }, (_, index) => <Star key={index} size={14} fill="currentColor" />)}
              </div>
              <blockquote>“{review.quote}”</blockquote>
              <figcaption>
                <span className="review-avatar" aria-hidden="true">{review.name.charAt(0)}</span>
                <span><strong>{review.name}</strong><small>{review.detail}</small></span>
                <span className="review-mark" aria-hidden="true">“</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Reviews
