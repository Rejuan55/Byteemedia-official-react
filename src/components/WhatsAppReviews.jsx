import { useReveal } from '../hooks';
import { CALENDLY_URL } from '../data/content';

import r1 from '../assets/reviews/review-1.webp';
import r2 from '../assets/reviews/review-2.webp';
import r3 from '../assets/reviews/review-3.webp';
import r4 from '../assets/reviews/review-4.webp';
import r5 from '../assets/reviews/review-5.webp';
import r6 from '../assets/reviews/review-6.webp';
import r7 from '../assets/reviews/review-7.webp';
import r8 from '../assets/reviews/review-8.webp';

// Real client conversation screenshots. Swap/crop any of these as needed —
// review-3 currently shows another project's branding baked into the image.
const REVIEW_IMAGES = [
  { id: 'r1', src: r1, alt: 'Client WhatsApp conversation \u2014 review 1' },
  { id: 'r2', src: r2, alt: 'Client WhatsApp conversation \u2014 review 2' },
  { id: 'r3', src: r3, alt: 'Client conversation \u2014 review 3' },
  { id: 'r4', src: r4, alt: 'Client WhatsApp conversation \u2014 review 4' },
  { id: 'r5', src: r5, alt: 'Client conversation \u2014 review 5' },
  { id: 'r6', src: r6, alt: 'Client WhatsApp conversation \u2014 review 6' },
  { id: 'r7', src: r7, alt: 'Client WhatsApp conversation \u2014 review 7' },
  { id: 'r8', src: r8, alt: 'Client WhatsApp conversation \u2014 review 8' },
];

function CTAChatIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
      <path d="M3 19l1.4-4.2A8 8 0 1112 19.5a8 8 0 01-5.6-2.3L3 19z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  );
}

export default function WhatsAppReviews() {
  const [headerRef, headerIn] = useReveal();
  const [gridRef, gridIn] = useReveal();

  return (
    <section className="wa-section" id="reviews">
      <div className="sw">
        <div ref={headerRef} className={`rv${headerIn ? ' in' : ''}`} style={{ textAlign: 'center' }}>
          <span className="stag center">REAL CONVERSATIONS — UNFILTERED</span>
          <h2 className="wa-title">What clients say when the work speaks for itself.</h2>
          <p className="diff-sub">These are real messages from real clients. No scripts. No staging. Just the results doing the talking.</p>
        </div>

        <div ref={gridRef} className={`wa-grid rv${gridIn ? ' in' : ''}`}>
          {REVIEW_IMAGES.map((img) => (
            <div className="wa-card wa-card-img" key={img.id}>
              <img src={img.src} alt={img.alt} loading="lazy" />
            </div>
          ))}

          <div className="wa-card wa-cta-card">
            <div className="wa-cta-icon"><CTAChatIcon /></div>
            <h3>Your clients could be saying this.</h3>
            <p>One call is all it takes to install a backend that delivers results like these — every time.</p>
            <a href={CALENDLY_URL} className="wa-cta-btn">Book a call <span>&#8599;</span></a>
          </div>
        </div>
      </div>
    </section>
  );
}
