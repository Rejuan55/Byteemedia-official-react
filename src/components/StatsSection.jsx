import { useReveal, useCounter } from '../hooks';
import { statsGrid, textTestimonials } from '../data/content';

function StatItem({ target, suffix, label }) {
  const [ref, value] = useCounter(target);
  return (
    <div className="sitem">
      <div className="sv"><span className="c" ref={ref}>{value}</span>{suffix}</div>
      <div className="sl">{label}</div>
    </div>
  );
}

export default function StatsSection() {
  const [headerRef, headerIn] = useReveal();
  const [gridRef, gridIn] = useReveal();
  const [ttRef, ttIn] = useReveal();

  return (
    <section className="stats-section" id="results">
      <div className="sw">
        <span ref={headerRef} className={`stag center rv${headerIn ? ' in' : ''}`}>BY THE NUMBERS</span>
        <h2 className={`stitle center rv${headerIn ? ' in' : ''}`}>
          <span className="d">Results That</span>
          <span className="b">Speak For Themselves</span>
        </h2>
        <div ref={gridRef} className={`stats-grid rv${gridIn ? ' in' : ''}`}>
          {statsGrid.map((s, i) => <StatItem key={i} {...s} />)}
        </div>
        <div ref={ttRef} className={`tt3 rv${ttIn ? ' in' : ''}`}>
          {textTestimonials.map((t, i) => (
            <div className="ttc" key={i}>
              <div className="ttstars">★★★★★</div>
              <blockquote>{t.quote}</blockquote>
              <div className="ttmeta">
                <div className="ttav">{t.initials}</div>
                <div>
                  <div className="ttn">{t.name}</div>
                  <div className="ttr">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
