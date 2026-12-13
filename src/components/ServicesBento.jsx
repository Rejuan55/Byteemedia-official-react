import { useReveal } from '../hooks';
import { bentoCards, CALENDLY_URL } from '../data/content';

function BentoCard({ card }) {
  const onMove = (e) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', ((e.clientX - r.left) / r.width) * 100 + '%');
    el.style.setProperty('--my', ((e.clientY - r.top) / r.height) * 100 + '%');
  };

  return (
    <div
      className={`bcard ${card.span}${card.featured ? ' featured' : ''}`}
      id={card.id}
      onMouseMove={onMove}
    >
      <div className="bcard-icon">{card.icon}</div>
      <div className="bcard-cat">{card.cat}</div>
      <h3>{card.title}</h3>
      <p>{card.desc}</p>
      <div className="big-num">{card.num}</div>
    </div>
  );
}

export default function ServicesBento() {
  const [headerRef, headerIn] = useReveal();
  const [bentoRef, bentoIn] = useReveal();

  return (
    <section className="services" id="services">
      <div className="sw">
        <div ref={headerRef} className={`svc-header rv${headerIn ? ' in' : ''}`}>
          <div>
            <span className="stag">WHAT WE DELIVER</span>
            <h2 style={{ fontSize: 'clamp(32px,3.5vw,48px)', fontWeight: 700, letterSpacing: '-.03em', lineHeight: 1.1, marginBottom: 0 }}>
              Full-stack video, built for <span className="acc">business results</span>
            </h2>
          </div>
          <a
            href={CALENDLY_URL}
            style={{ fontFamily: "'Nohemi',sans-serif", fontSize: 13, color: 'var(--ink-dim)', border: '1px solid var(--line-2)', padding: '10px 20px', borderRadius: 7, transition: 'all .2s', whiteSpace: 'nowrap', display: 'inline-block', textDecoration: 'none' }}
            onMouseOver={(e) => { e.currentTarget.style.color = 'var(--ink)'; e.currentTarget.style.borderColor = 'rgba(110,167,255,.45)'; }}
            onMouseOut={(e) => { e.currentTarget.style.color = 'var(--ink-dim)'; e.currentTarget.style.borderColor = 'var(--line-2)'; }}
          >
            Book a call →
          </a>
        </div>
        <div ref={bentoRef} className={`svc-bento rv${bentoIn ? ' in' : ''}`}>
          {bentoCards.map((card) => <BentoCard card={card} key={card.id} />)}
        </div>
      </div>
    </section>
  );
}
