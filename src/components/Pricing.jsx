import { useReveal } from '../hooks';
import { CALENDLY_URL } from '../data/content';

const PODS = [
  {
    id: 'starter',
    name: 'Starter Pod',
    sub: 'For brands validating video content',
    features: [
      '8 short-form edits / month',
      '1 full YouTube video',
      'Dedicated editor',
      'Shared project backend, set up for you',
      'Thumbnail design included',
    ],
    featured: false,
  },
  {
    id: 'growth',
    name: 'Growth Pod',
    sub: 'For brands scaling content volume',
    features: [
      '20 short-form edits / month',
      'Custom style guide per brand',
      'QC pass on every video',
      'Priority 3\u20135 day turnaround',
      'Weekly delivery schedule',
    ],
    featured: true,
  },
  {
    id: 'scale',
    name: 'Scale Pod',
    sub: 'For brands running a full content engine',
    features: [
      '40+ short-form edits / month',
      '8 long-form videos',
      'Thumbnails included \u2014 free',
      'Senior editor + dedicated QC',
      'White-label ready delivery',
    ],
    featured: false,
  },
];

const CheckIcon = () => (
  <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
    <path d="M1.5 5.2L3.8 7.5L8.5 2.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

function PodCard({ pod }) {
  return (
    <div className={`pod-card${pod.featured ? ' pod-featured' : ''}`}>
      {pod.featured && <span className="pod-badge">MOST POPULAR</span>}
      <h3 className="pod-title">{pod.name}</h3>
      <p className="pod-sub">{pod.sub}</p>
      <div className="pod-list">
        {pod.features.map((f, i) => (
          <div className="pod-item" key={i}>
            <span className="pod-check"><CheckIcon /></span>
            <span>{f}</span>
          </div>
        ))}
      </div>
      <a href={CALENDLY_URL} className={`pod-cta${pod.featured ? ' pod-cta-featured' : ''}`}>
        <span className="pod-cta-shine"></span>
        <span className="pod-cta-label">Book a Strategy Call</span>
      </a>
    </div>
  );
}

export default function Pricing() {
  const [headerRef, headerIn] = useReveal();
  const [gridRef, gridIn] = useReveal();

  return (
    <section className="pricing-section" id="pricing">
      <div className="sw">
        <div ref={headerRef} className={`rv${headerIn ? ' in' : ''}`} style={{ textAlign: 'center', position: 'relative', zIndex: 1 }}>
          <span className="stag center">PACKAGES</span>
          <h2 className="diff-title">Pick your Content Pod</h2>
          <p className="diff-sub">
            Every pod plugs straight into your brand's content pipeline on a comfortable monthly retainer — upgrade to a bigger pod whenever you're ready, no surprise fees.
          </p>
        </div>

        <div ref={gridRef} className={`pricing-grid rv${gridIn ? ' in' : ''}`}>
          {PODS.map((pod) => <PodCard pod={pod} key={pod.id} />)}
        </div>
      </div>
    </section>
  );
}
