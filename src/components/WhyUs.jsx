import { useReveal } from '../hooks';

const CONS = [
  'Inconsistent quality — every video feels like it came from a different editor, because it did.',
  'You become the project manager — chasing revisions through DMs, emails, and missed deadlines.',
  'Ghosting mid-project, leaving your launch (and your reputation) hanging.',
  'No system, no SOPs — briefs, files, and feedback scattered across ten different tools.',
  'Every time you scale, you restart the hiring lottery from zero.',
];

const PROS = [
  'A dedicated editor team that learns your brand\u2019s style — and keeps it consistent, video after video.',
  'One point of contact to brief, review, and approve — zero chasing, zero chaos.',
  'Reliable 3\u20135 day turnarounds you can plan launches and campaigns around.',
  'A documented process and a QC pass on every single video before it reaches you.',
  'Scale from a handful to 100+ videos a month without hiring a single in-house editor.',
];

const XIcon = () => (
  <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
    <path d="M1.5 1.5L8.5 8.5M8.5 1.5L1.5 8.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

const CheckIcon = () => (
  <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
    <path d="M1.5 5.2L3.8 7.5L8.5 2.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function WhyUs() {
  const [headerRef, headerIn] = useReveal();
  const [gridRef, gridIn] = useReveal();

  const handleCardMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <section className="diff-section" id="difference">
      <div className="sw">
        <div ref={headerRef} className={`rv${headerIn ? ' in' : ''}`} style={{ textAlign: 'center' }}>
          <span className="stag center">THE DIFFERENCE</span>
          <h2 className="diff-title">
            Why brands choose <span className="acc">Bytee Media</span>
          </h2>
          <p className="diff-sub">
            You can keep rolling the dice on freelancers — or plug into a system built to run your entire video production pipeline.
          </p>
        </div>

        <div ref={gridRef} className={`diff-grid rv${gridIn ? ' in' : ''}`}>
          <div className="diff-card diff-con" onMouseMove={handleCardMove}>
            <h3>Freelancers</h3>
            <div className="diff-underline diff-underline-con"></div>
            <div className="diff-list">
              {CONS.map((text, i) => (
                <div className="diff-item" key={i}>
                  <span className="diff-icon diff-icon-con"><XIcon /></span>
                  <p>{text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="diff-card diff-pro" onMouseMove={handleCardMove}>
            <h3>Bytee Media</h3>
            <div className="diff-underline diff-underline-pro"></div>
            <div className="diff-list">
              {PROS.map((text, i) => (
                <div className="diff-item" key={i}>
                  <span className="diff-icon diff-icon-pro"><CheckIcon /></span>
                  <p>{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
