import { useEffect, useRef, useState } from 'react';
import { useReveal } from '../hooks';
import { caseStudies, CALENDLY_URL } from '../data/content';

const AUTO_DELAY = 6000;

const MOBILE_CSS = `
@media (max-width: 767px) {
  .cs-section { padding: 60px 0; overflow: hidden; }
  .cs-viewport { padding: 0 16px; }
  .cs-arrow { display: none; }
  .cs-curves { display: none; }
  .cs-slides-wrap { overflow: hidden; }
  .cs-slide { flex: 0 0 100%; width: 100%; box-sizing: border-box; padding: 22px 18px; border-radius: 16px; }
  .cs-corner-tl, .cs-corner-tr { font-size: 9px; top: 14px; }
  .cs-corner-tl { left: 16px; }
  .cs-corner-tr { right: 16px; }
  .cs-body { margin-top: 20px; }
  .cs-tag { margin-bottom: 14px; }
  .cs-headline { font-size: clamp(17px, 5vw, 22px); line-height: 1.35; margin-bottom: 20px; }
  .cs-meta { flex-direction: column; align-items: flex-start; gap: 12px; margin-bottom: 24px; }
  .cbtn { width: 100%; justify-content: center; }
  .cs-data { grid-template-columns: 1fr; gap: 20px; }
  .cs-metrics { flex-direction: column; gap: 14px; }
  .cs-mval { font-size: 32px; }
  .cs-mlbl { font-size: 12px; }
  .cs-bars { height: 50px; }
  .cs-mbox { padding: 14px 16px; }
  .cs-mval2 { font-size: 24px; }
  .cs-right, .cs-vidw { width: 100%; }
  .cs-vscreen { aspect-ratio: 16/9; width: 100%; }
  .cs-dots { margin-top: 20px; }
  .cs-dot { width: 8px; height: 8px; padding: 8px; background-clip: content-box; border-radius: 50%; }
  .cs-dot.on { width: 20px; border-radius: 5px; }
}
@media (max-width: 390px) {
  .cs-slide { padding: 18px 14px; }
  .cs-headline { font-size: 17px; }
  .cs-mval { font-size: 28px; }
}
`;

function AnimatedNumber({ target, active }) {
  const [value, setValue] = useState(0);
  const countedRef = useRef(false);

  useEffect(() => {
    if (!active || countedRef.current) return;
    countedRef.current = true;
    let start = null;
    const dur = 2000;
    let raf;
    const step = (ts) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / dur, 1);
      const e = 1 - Math.pow(1 - p, 4);
      setValue(Math.floor(e * target));
      if (p < 1) raf = requestAnimationFrame(step);
      else setValue(target);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [active, target]);

  return <>{value}</>;
}

export default function CaseStudies() {
  const [headerRef, headerIn] = useReveal();
  const [viewportRef, viewportIn] = useReveal();
  const [idx, setIdx] = useState(0);
  const total = caseStudies.length;
  const timerRef = useRef(null);
  const sectionRef = useRef(null);

  const startAuto = () => {
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setIdx((i) => (i + 1) % total);
    }, AUTO_DELAY);
  };

  useEffect(() => {
    startAuto();
    return () => clearInterval(timerRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const nav = (dir) => setIdx((i) => Math.max(0, Math.min(total - 1, i + dir)));
  const go = (i) => setIdx(i);
  const pause = () => clearInterval(timerRef.current);
  const resume = () => startAuto();

  return (
    <section className="cs-section" id="cases" ref={sectionRef} onMouseEnter={pause} onMouseLeave={resume}>
      <style>{MOBILE_CSS}</style>
      <div className="sw">
        <span ref={headerRef} className={`stag center rv${headerIn ? ' in' : ''}`}>CASE STUDIES</span>
        <h2 className={`stitle center rv${headerIn ? ' in' : ''}`} style={{ marginBottom: 60 }}>
          <span className="d">Some Solid</span>
          <span className="b">Case Studies</span>
        </h2>
      </div>

      <div ref={viewportRef} className={`cs-viewport rv${viewportIn ? ' in' : ''}`}>
        <svg className="cs-curves" viewBox="0 0 1100 700" preserveAspectRatio="none" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 0 }}>
          <path className="cs-curve-path" d="M550,350 C700,200 900,150 1100,100" />
          <path className="cs-curve-path" d="M550,350 C720,300 950,280 1100,250" />
          <path className="cs-curve-path" d="M550,350 C720,380 950,400 1100,420" />
          <path className="cs-curve-path" d="M550,350 C700,480 900,520 1100,560" />
          <path className="cs-curve-path" d="M550,350 C400,200 200,150 0,100" />
          <path className="cs-curve-path" d="M550,350 C380,300 150,280 0,250" />
          <path className="cs-curve-path" d="M550,350 C380,420 150,440 0,460" />
        </svg>

        <button className={`cs-arrow cs-prev${idx === 0 ? ' disabled' : ''}`} onClick={() => nav(-1)}>&#8249;</button>
        <button className={`cs-arrow cs-next${idx === total - 1 ? ' disabled' : ''}`} onClick={() => nav(1)}>&#8250;</button>

        <div className="cs-slides-wrap">
          <div className="cs-slides" id="csSlides" style={{ transform: `translateX(-${idx * 100}%)` }}>
            {caseStudies.map((cs, i) => (
              <div className="cs-slide" key={i}>
                <div className="cs-corner-tl">Bytee Media<br /><strong>Case Study</strong></div>
                <div className="cs-corner-tr">Slide<span>{cs.slideNum}</span></div>
                <div className="cs-body">
                  <div className="cs-tag">
                    <span className="cs-num">{cs.slideNum}</span>
                    <span className="cs-lbl">{cs.label}</span>
                  </div>
                  <h3 className="cs-headline">
                    <span className="cd">{cs.headlineDim}</span>{cs.headlineRest}
                  </h3>
                  <div className="cs-meta">
                    <div className="cs-founder">
                      <div className="cs-av">{cs.initials}</div>
                      <div>
                        <div className="cs-fname">{cs.name}</div>
                        <div className="cs-ftitle">{cs.role}</div>
                      </div>
                    </div>
                    <a href={CALENDLY_URL} className="cbtn">Book A Call <span className="cbtn-arr">↗</span></a>
                  </div>
                  <div className="cs-data">
                    <div className="cs-metrics">
                      <div>
                        <div className="cs-mval"><AnimatedNumber target={cs.metric1.target} active={idx === i} /></div>
                        <div className="cs-mlbl">{cs.metric1.label}</div>
                      </div>
                      <div className="cs-bars">
                        <div className="cs-bar b1" style={cs.bar1Height ? { height: cs.bar1Height + '%' } : undefined}></div>
                        <div className="cs-bar b2" style={cs.bar2Height ? { height: cs.bar2Height + '%' } : undefined}></div>
                      </div>
                      <div className="cs-mbox">
                        <div className="cs-mval2"><AnimatedNumber target={cs.metric2.target} active={idx === i} /></div>
                        <div className="cs-mlbl">{cs.metric2.label}</div>
                      </div>
                    </div>
                    <div className="cs-right">
                      <div className="cs-vidw">
                        <div className="cs-vscreen">
                          <div className="cs-vplay">
                            <svg width="22" height="22" viewBox="0 0 22 22" fill="none"><path d="M7 4.5L18 11L7 17.5V4.5Z" fill="white" /></svg>
                          </div>
                        </div>
                        <div className="cs-vbar">
                          <span className="cs-vts">{cs.vidTime}</span>
                          <div className="cs-vpw"><div className="cs-vprog" style={{ width: cs.vidProg + '%' }}></div></div>
                          <span className="cs-vts">▸</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="cs-dots">
          {caseStudies.map((_, i) => (
            <div key={i} className={`cs-dot${i === idx ? ' on' : ''}`} onClick={() => go(i)}></div>
          ))}
        </div>
      </div>
    </section>
  );
}
