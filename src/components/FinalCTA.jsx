import { useEffect, useRef } from 'react';
import { useReveal } from '../hooks';
import { CALENDLY_URL } from '../data/content';

const CALENDLY_EMBED_URL = `${CALENDLY_URL}?hide_landing_page_details=1&hide_gdpr_banner=1&background_color=0a0e18&text_color=eef2f8&primary_color=4a8eff`;

const CALL_HIGHLIGHTS = [
  {
    title: 'Channel & Funnel Audit',
    desc: 'We diagnose hooks, pacing, thumbnails, and positioning holding back your current views.',
  },
  {
    title: 'End-to-End Content Roadmap',
    desc: 'Leave with a repeatable weekly system for long-form, Reels, and conversion assets.',
  },
  {
    title: 'Tailored Pod & Timeline',
    desc: 'Clear scope, editing turnaround expectations, and exact next steps with zero fluff.',
  },
];

export default function FinalCTA() {
  const [tagRef, tagIn] = useReveal();
  const [h2Ref, h2In] = useReveal();
  const [pRef, pIn] = useReveal();
  const [calRef, calIn] = useReveal();
  const [emailRef, emailIn] = useReveal();

  const widgetRef = useRef(null);

  useEffect(() => {
    const el = widgetRef.current;
    if (!el) return;

    el.className = 'cal-embed calendly-inline-widget';
    el.setAttribute('data-url', CALENDLY_EMBED_URL);
    el.setAttribute('data-resize', 'true');

    if (!document.querySelector('script[src="https://assets.calendly.com/assets/external/widget.js"]')) {
      const script = document.createElement('script');
      script.src = 'https://assets.calendly.com/assets/external/widget.js';
      script.async = true;
      document.body.appendChild(script);
    } else if (window.Calendly) {
      el.innerHTML = '';
      el.removeAttribute('data-processed');
      window.Calendly.initInlineWidget({
        url: CALENDLY_EMBED_URL,
        parentElement: el,
        resize: true,
      });
    }
  }, []);

  return (
    <section id="book-a-call" className="ctasec2">
      {/* Soft top spotlight */}
      <div aria-hidden className="ctasec2-spotlight" />
      {/* Faint masked grid texture */}
      <div aria-hidden className="ctasec2-grid" />
      {/* Cinematic fade to black at the bottom */}
      <div aria-hidden className="ctasec2-fade" />

      <div className="sw" style={{ position: 'relative', zIndex: 2, textAlign: 'center' }}>
        <span ref={tagRef} className={`stag center rv${tagIn ? ' in' : ''}`}>WORK WITH US</span>

        <h2 ref={h2Ref} className={`ctasec2-title rv${h2In ? ' in' : ''}`}>
          <span className="ctasec2-title-dim">Let&apos;s Level Up</span><br />
          Your Business
        </h2>

        <p ref={pRef} className={`ctasec2-sub rv${pIn ? ' in' : ''}`}>
          Book a free strategy call. Pick a time that works — we&apos;ll handle the rest.
        </p>

        <div ref={calRef} className={`cal-card rv${calIn ? ' in' : ''}`}>
          <div aria-hidden className="cal-aura" />
          <div className="cal-shell">
            <aside className="cal-brief">
              <div>
                <div className="cal-host-row">
                  <div className="cal-host-avatar">AM</div>
                  <div>
                    <div className="cal-host-org">Bytee Media</div>
                    <h3 className="cal-host-title">Video Strategy Call with Ayan</h3>
                  </div>
                </div>

                <div className="cal-meta-pills">
                  <span className="cal-meta-chip">
                    <span className="cal-meta-dot" aria-hidden="true" />
                    30–45 Min Session
                  </span>
                  <span className="cal-meta-chip">Google Meet / Zoom</span>
                </div>

                <p className="cal-brief-copy">
                  Schedule your free video production consultation. We&apos;ll map out how to turn your raw footage into a predictable lead engine.
                </p>

                <ul className="cal-checklist">
                  {CALL_HIGHLIGHTS.map((item) => (
                    <li key={item.title} className="cal-check-item">
                      <span className="cal-check-icon" aria-hidden="true">&#10003;</span>
                      <div>
                        <div className="cal-check-title">{item.title}</div>
                        <div className="cal-check-desc">{item.desc}</div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="cal-brief-foot">
                <div className="cal-trust-note">Trusted by 250+ brands worldwide · No long-term lock-in</div>
                <a href={CALENDLY_URL} target="_blank" rel="noreferrer" className="cal-direct-link">
                  Open scheduler in new tab <span>&#8599;</span>
                </a>
              </div>
            </aside>

            <div className="cal-widget-panel">
              <div
                ref={widgetRef}
                className="cal-embed"
                style={{ minWidth: 300, minHeight: 620, width: '100%', display: 'block' }}
              />
            </div>
          </div>
        </div>

        <p ref={emailRef} className={`ctasec2-email rv${emailIn ? ' in' : ''}`}>
          Prefer email? <a href="mailto:hello@byteemedia.com">hello@byteemedia.com</a>
        </p>
      </div>
    </section>
  );
}
