import { useEffect, useRef } from 'react';
import { CALENDLY_URL } from '../data/content';

export default function Hero() {
  const btnRef = useRef(null);

  useEffect(() => {
    const btn = btnRef.current;
    if (!btn) return;
    const onMove = (e) => {
      const r = btn.getBoundingClientRect();
      btn.style.setProperty('--mx', ((e.clientX - r.left) / r.width) * 100 + '%');
      btn.style.setProperty('--my', ((e.clientY - r.top) / r.height) * 100 + '%');
    };
    btn.addEventListener('mousemove', onMove);
    return () => btn.removeEventListener('mousemove', onMove);
  }, []);

  const avatars = ['JB', 'TH', 'BN', 'AW', 'DW'];

  return (
    <section className="hero">
      <div className="hero-bg"></div>
      <div className="orb orb1"></div>
      <div className="orb orb2"></div>
      <div className="orb orb3"></div>
      <div className="hero-grid"></div>
      <div className="vbars">
        {Array.from({ length: 10 }).map((_, i) => (
          <div className="hero-vbar" key={i}></div>
        ))}
      </div>

      <div className="hero-inner">
        <div className="hero-badge"><span className="bdot"></span>Full-Service Video Partner</div>
        <h1>
          <span className="line1">We Build</span>
          <span className="line2">
            Content Systems That Generate<br />
            <span className="highlight">Leads On Autopilot.</span>
          </span>
        </h1>
        <p className="hero-sub">
          Bytee Media is a done-for-you video production agency trusted by 250+ brands.
          Scripting, editing, SEO, and distribution — all handled, end to end.
        </p>

        <div className="sp">
          <div className="avatars">
            {avatars.map((a) => (
              <div className="av" key={a}>{a}</div>
            ))}
          </div>
          <div className="sp-info">
            <strong>Loved by 250+ Businesses worldwide.</strong>
            <small>Our Clients Speak for Us</small>
          </div>
        </div>

        <div className="btn-wrap">
          <a href={CALENDLY_URL} className="btn-hero" id="heroBtn" ref={btnRef}>
            Book A Call <span className="barrow">↗</span>
          </a>
        </div>
      </div>

      <div className="scroll-hint">
        
      </div>
    </section>
  );
}
