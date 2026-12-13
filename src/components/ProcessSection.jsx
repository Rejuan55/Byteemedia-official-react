import { useEffect, useRef, useState } from 'react';
import { useReveal } from '../hooks';

const PHRASES = [
  'How do you do it?',
  'What services do you offer?',
  'Can you handle my brand?',
  'How fast is turnaround?',
];

function useTypewriter() {
  const [text, setText] = useState('How do you do it?');

  useEffect(() => {
    let pi = 0, ci = 0, deleting = false, paused = false;
    let timeoutId;

    const type = () => {
      if (paused) {
        paused = false;
        timeoutId = setTimeout(type, 1800);
        return;
      }
      const phrase = PHRASES[pi];
      if (!deleting) {
        ci++;
        setText(phrase.slice(0, ci));
        if (ci === phrase.length) {
          deleting = true;
          paused = true;
        }
      } else {
        ci--;
        setText(phrase.slice(0, ci));
        if (ci === 0) {
          deleting = false;
          pi = (pi + 1) % PHRASES.length;
        }
      }
      timeoutId = setTimeout(type, deleting ? 45 : 90);
    };

    const startId = setTimeout(type, 1200);
    return () => {
      clearTimeout(startId);
      clearTimeout(timeoutId);
    };
  }, []);

  return text;
}

// ---------------- Step data (6-step rail + detail card) ----------------
const STEPS = [
  {
    n: '01', tag: 'Ideation', title: 'Idea analysis',
    body: "We research your niche, audience and goals — analyzing trends, competitors and what's working in your industry — to build a full 30-day content calendar.",
    meta: ['Niche audit', 'Competitor map', '30-day calendar'],
    visual: 'tags', duration: 'Day 1\u20132',
  },
  {
    n: '02', tag: 'Scripting', title: 'Writing content',
    body: 'We write engaging, hook-driven scripts for every video — optimized for retention and conversions. Every script follows hook \u2192 value \u2192 CTA.',
    meta: ['Hook \u00b7 Value \u00b7 CTA', 'Retention-optimized', '30 scripts'],
    visual: 'script', duration: 'Day 2\u20134',
  },
  {
    n: '03', tag: 'Shooting', title: 'Video shooting (your part)',
    body: "The only step you handle. Spend just 2 hours a month shooting all 30 videos using our scripts and shot guidelines, then send us the raw footage. That's it.",
    meta: ['2 hours / month', '30 videos batched', 'Shot-by-shot guide'],
    visual: 'shoot', duration: 'Day 4 \u00b7 2 hrs', client: true,
  },
  {
    n: '04', tag: 'Editing', title: 'Video production',
    body: 'Our editors handle every cut, transition, effect, caption, color grade and sound design — polished to a professional standard.',
    meta: ['Dedicated editors', 'Captions \u00b7 Color \u00b7 SFX', 'Motion graphics'],
    visual: 'editor', duration: 'Day 4\u20136',
  },
  {
    n: '05', tag: 'Thumbnail', title: 'Thumbnail design',
    body: 'Scroll-stopping, click-worthy thumbnails for every video — custom-made to match your brand and optimized for CTR.',
    meta: ['3 variants', 'CTR-optimized', 'Brand-safe'],
    visual: 'thumb', duration: 'Day 6',
  },
  {
    n: '06', tag: 'Post', title: 'Captions, description & SEO',
    body: 'Captions, descriptions, hashtags and SEO metadata for every video. You receive the final cut + thumbnail + ready-to-post copy. Just hit publish.',
    meta: ['SEO metadata', 'Hashtag set', 'Copy & post'],
    visual: 'post', duration: 'Day 7',
  },
];

const AUTOPLAY_MS = 4200;

function StepVisual({ kind }) {
  if (kind === 'tags') {
    return (
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center' }}>
        {['#growth', '#hook', '#authority', '#virality', '#shortform', '#audience', '#niche'].map((t) => (
          <div key={t} className="proc-vtag">{t}</div>
        ))}
      </div>
    );
  }
  if (kind === 'script') {
    return (
      <div className="proc-vscript">
        <div style={{ display: 'flex', gap: 6, marginBottom: 10 }}>
          {['Hook', 'Value', 'CTA'].map((s) => (
            <div key={s} className="proc-vscript-chip">{s}</div>
          ))}
        </div>
        <div className="proc-vscript-body">
          <span className="proc-vscript-prompt">&gt;</span> If you've ever struggled to post consistently...<br />
          <span className="proc-vscript-prompt">&gt;</span> here's what nobody tells you about content...
        </div>
      </div>
    );
  }
  if (kind === 'shoot') {
    return (
      <div style={{ width: '100%' }}>
        <div className="proc-vshoot">
          <div className="proc-vshoot-bg">
            <span className="proc-vshoot-icon">🎥</span>
          </div>
          {[
            { t: 10, l: 10 }, { t: 10, r: 10 }, { b: 10, l: 10 }, { b: 10, r: 10 },
          ].map((c, i) => (
            <div
              key={i}
              className="proc-vshoot-corner"
              style={{
                top: c.t, left: c.l, right: c.r, bottom: c.b,
                transform: `rotate(${i === 1 ? 90 : i === 2 ? 270 : i === 3 ? 180 : 0}deg)`,
              }}
            />
          ))}
          <div className="proc-vshoot-rec"><span className="proc-vshoot-dot" />REC</div>
          <div className="proc-vshoot-time">00:02:17 / 02:00:00</div>
        </div>
        <div className="proc-vshoot-caption">
          <span>30 VIDEOS</span><span>&middot;</span><span>2 HRS</span><span>&middot;</span><span>1 DAY</span>
        </div>
      </div>
    );
  }
  if (kind === 'editor') {
    return (
      <div style={{ width: '100%' }}>
        <div className="proc-veditor">
          <div className="proc-veditor-icon">✂️</div>
        </div>
        <div style={{ display: 'flex', gap: 4, marginTop: 10 }}>
          {[40, 25, 60, 35, 50].map((w, i) => (
            <div key={i} className="proc-veditor-bar" style={{ flex: w, background: i % 2 === 0 ? 'rgba(75,122,254,.45)' : 'rgba(255,255,255,.1)' }} />
          ))}
        </div>
      </div>
    );
  }
  if (kind === 'thumb') {
    return (
      <div className="proc-vthumb">
        <div className="proc-vthumb-glow"></div>
        <div className="proc-vthumb-text">ACTION<br />CREATES<br /><span>RESULTS</span></div>
      </div>
    );
  }
  if (kind === 'post') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, width: '100%' }}>
        {['#growthmindset', '#contentstrategy', '#shortformvideo', '#creator'].map((t) => (
          <div key={t} className="proc-vpost-tag">{t}</div>
        ))}
      </div>
    );
  }
  return null;
}

function ProcessStepper() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [autoPct, setAutoPct] = useState(0);
  const rafRef = useRef(null);

  useEffect(() => {
    if (paused) return;
    setAutoPct(0);
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min(1, (now - start) / AUTOPLAY_MS);
      setAutoPct(p * 100);
      if (p < 1) rafRef.current = requestAnimationFrame(tick);
      else setActive((a) => (a + 1) % STEPS.length);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [active, paused]);

  const onUserPick = (i) => { setActive(i); setPaused(true); setAutoPct(0); };
  const step = STEPS[active];

  return (
    <div className="proc-wrap">
      {/* Stepper rail */}
      <div className="proc-rail">
        <div className="proc-rail-line" aria-hidden></div>
        <div
          className="proc-rail-progress"
          aria-hidden
          style={{ width: `${(active / (STEPS.length - 1)) * 83.333}%` }}
        ></div>
        {STEPS.map((s, i) => {
          const isActive = i === active;
          const isDone = i < active;
          return (
            <button
              key={s.n}
              onClick={() => onUserPick(i)}
              className="proc-pin"
              data-state={isActive ? 'active' : isDone ? 'done' : 'idle'}
              style={isActive ? { '--auto-progress': `${autoPct}%` } : undefined}
              aria-label={`Step ${s.n} \u2014 ${s.title}`}
            >
              <span className="proc-pin-dot" aria-hidden></span>
              <span className="proc-pin-num">{s.n}</span>
              <span className="proc-pin-tag">{s.tag}</span>
            </button>
          );
        })}
      </div>

      {/* Detail card for the active step */}
      <div className="proc-card" key={active}>
        <div className="proc-card-left">
          <div className="proc-card-meta">
            <span className="proc-card-tag">
              {step.tag}
              {step.client && <span style={{ marginLeft: 8, opacity: .7 }}>&middot; Your part</span>}
            </span>
            <span className="proc-card-dur">{step.duration}</span>
          </div>
          <div className="proc-card-num">{step.n}</div>
          <h3 className="proc-card-title">{step.title}</h3>
          <p className="proc-card-body">{step.body}</p>
          <div className="proc-card-chips">
            {step.meta.map((m) => (
              <span key={m} className="proc-card-chip">
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                  <path d="M2 5.5l2 2 4-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {m}
              </span>
            ))}
          </div>
          <div className="proc-card-nav">
            <button
              onClick={() => onUserPick(Math.max(0, active - 1))}
              disabled={active === 0}
              className="proc-nav-btn"
              aria-label="Previous step"
            >
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M13 8H3M7 4L3 8l4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
            <span className="proc-nav-counter">
              <span style={{ color: 'var(--white)' }}>{step.n}</span> / {String(STEPS.length).padStart(2, '0')}
            </span>
            <button
              onClick={() => onUserPick(Math.min(STEPS.length - 1, active + 1))}
              disabled={active === STEPS.length - 1}
              className="proc-nav-btn"
              aria-label="Next step"
            >
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
          </div>
        </div>
        <div className="proc-card-right">
          <div className="proc-card-stage">
            <div aria-hidden className="proc-stage-glow"></div>
            <div className="proc-stage-frame">
              <StepVisual kind={step.visual} />
            </div>
            <span className="proc-stage-label">Step {step.n} &mdash; {step.tag}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ProcessSection() {
  const [wrapRef, wrapIn] = useReveal();
  const [searchRef, searchIn] = useReveal();
  const [stepsRef, stepsIn] = useReveal();
  const typed = useTypewriter();

  return (
    <section className="ai-process" id="process">
      <div className="sw">
        <span ref={wrapRef} className={`stag center rv${wrapIn ? ' in' : ''}`}>HOW IT WORKS</span>
        <h2 className={`stitle center rv${wrapIn ? ' in' : ''}`} style={{ marginBottom: 48 }}>
          <span className="d">From raw idea to</span>
          <span className="b"><span className="acc">revenue-driving</span> content</span>
        </h2>

        <div ref={searchRef} className={`ai-search-box rv${searchIn ? ' in' : ''}`}>
          <span className="search-icon">🔍</span>
          <input className="ai-input" id="aiInput" value={typed} readOnly />
          <button className="ai-ask-btn"><span className="sparkle">✦</span> Ask</button>
        </div>

        <div ref={stepsRef} className={`rv${stepsIn ? ' in' : ''}`}>
          <ProcessStepper />
        </div>
      </div>
    </section>
  );
}
