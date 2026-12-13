import { useState } from 'react';
import { useReveal } from '../hooks';

// ---------------- Landscape (16:9) content — YouTube / SaaS / Ads ----------------
const YT_PROJECTS = [
  { id: 'yt1', accent: '#ffd23f', overlay: ['grow', 'your brand'], accentLine: 0, duration: '10:48', title: 'How We Helped This Brand Grow 10X in 6 Months', tag: 'Marketing Strategy', views: '128K views', time: '2 weeks ago' },
  { id: 'yt2', accent: '#a78bfa', overlay: ['BUILDING A', '7-FIGURE', 'BRAND'], accentLine: 1, duration: '18:35', title: 'Building a 7-Figure Brand from Scratch', tag: 'Entrepreneurship', views: '96K views', time: '1 month ago' },
  { id: 'yt3', accent: '#f472b6', overlay: ['CONTENT', 'THAT SELLS.'], accentLine: 1, duration: '12:16', title: 'Content That Sells: Full Strategy Breakdown', tag: 'Content Creation', views: '78K views', time: '3 weeks ago' },
  { id: 'yt4', accent: '#a78bfa', overlay: ['THE', 'MINDSET', 'DIFFERENCE'], accentLine: 1, duration: '14:22', title: 'The Mindset Difference Between 1% and 99%', tag: 'Personal Development', views: '64K views', time: '1 month ago' },
];

const SAAS_PROJECTS = [
  { id: 'sv1', accent: 'var(--sky)', overlay: ['THE SYSTEM', 'BEHIND OUR', 'SUCCESS'], accentLine: 2, duration: '16:45', title: 'The System Behind Our Success', tag: 'Business Strategy', views: '92K views', time: '2 months ago' },
  { id: 'sv2', accent: '#a78bfa', overlay: ['LESSONS FROM', '10 YEARS', 'IN BUSINESS'], accentLine: 1, duration: '20:11', title: 'Lessons From 10 Years in Business', tag: 'Entrepreneurship', views: '110K views', time: '3 months ago' },
  { id: 'sv3', accent: '#ffd23f', overlay: ['SAAS DEMO', 'THAT', 'CONVERTS'], accentLine: 2, duration: '06:32', title: 'The SaaS Demo Formula That Actually Converts', tag: 'Product Demo', views: '54K views', time: '3 weeks ago' },
  { id: 'sv4', accent: '#f472b6', overlay: ['FEATURE', 'WALKTHROUGH'], accentLine: 1, duration: '08:14', title: 'B2B Software — Full Feature Walkthrough', tag: 'B2B Tech', views: '41K views', time: '1 month ago' },
];

const AD_PROJECTS = [
  { id: 'ad1', accent: '#a78bfa', overlay: ['THE VSL', 'THAT SOLD', '$180K'], accentLine: 2, duration: '07:33', title: 'High-Converting VSL — Coaching Program', tag: 'Coaching', views: '88K views', time: '1 month ago' },
  { id: 'ad2', accent: '#ffd23f', overlay: ['STOP', 'WASTING', 'AD SPEND'], accentLine: 2, duration: '01:30', title: 'Facebook Ad Creative — E-Commerce', tag: 'E-Commerce', views: '132K views', time: '2 weeks ago' },
  { id: 'ad3', accent: 'var(--sky)', overlay: ['REAL ESTATE', 'CRASH?'], accentLine: 0, duration: '02:05', title: 'YouTube Pre-Roll Ad — Finance Offer', tag: 'Finance', views: '76K views', time: '3 weeks ago' },
  { id: 'ad4', accent: '#f472b6', overlay: ['DTC LAUNCH', 'THAT', 'CONVERTED'], accentLine: 2, duration: '00:45', title: 'TikTok Ad — DTC Product Launch', tag: 'DTC', views: '61K views', time: '1 month ago' },
];

// ---------------- Vertical (9:16) content — Shorts ----------------
const SHORTS = [
  { id: 'sh1', accent: '#ffd23f', emoji: '\uD83D\uDCC8', lines: ['Finance', 'Tips That', 'Actually Work'], duration: '00:58', title: 'Instagram Reel — Finance Tips', tag: 'Instagram', views: '212K views', time: '1 week ago' },
  { id: 'sh2', accent: '#a78bfa', emoji: '\uD83D\uDE80', lines: ['Business', 'Growth', 'Secrets'], duration: '01:02', title: 'TikTok — Business Growth Tips', tag: 'TikTok', views: '184K views', time: '2 weeks ago' },
  { id: 'sh3', accent: 'var(--sky)', emoji: '\uD83D\uDCBC', lines: ['CEO', 'Personal', 'Brand'], duration: '00:45', title: 'LinkedIn Short — CEO Personal Brand', tag: 'LinkedIn', views: '97K views', time: '3 weeks ago' },
  { id: 'sh4', accent: '#f472b6', emoji: '\uD83D\uDD25', lines: ['Motivational', 'Coach', 'Content'], duration: '00:52', title: 'Motivational Reel — Coach Content', tag: 'Coaching', views: '256K views', time: '1 month ago' },
];

const TABS = [
  { id: 'yt', label: 'YouTube Videos', data: YT_PROJECTS, vertical: false, icon: 'play' },
  { id: 'sh', label: 'Shorts', data: SHORTS, vertical: true, icon: 'play' },
  { id: 'sv', label: 'SaaS Videos', data: SAAS_PROJECTS, vertical: false, icon: 'play' },
  { id: 'ad', label: 'Ad Creatives & VSL', data: AD_PROJECTS, vertical: false, icon: 'target' },
];

const PlayIcon = () => (
  <svg width="8" height="8" viewBox="0 0 8 8" fill="currentColor"><path d="M1.5 0.8L7 4L1.5 7.2V0.8Z" /></svg>
);

const TargetIcon = () => (
  <svg width="9" height="9" viewBox="0 0 9 9" fill="none">
    <circle cx="4.5" cy="4.5" r="3.6" stroke="currentColor" strokeWidth="1.1" />
    <circle cx="4.5" cy="4.5" r="1.1" fill="currentColor" />
  </svg>
);

const DotsIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
    <circle cx="7" cy="2.5" r="1.3" /><circle cx="7" cy="7" r="1.3" /><circle cx="7" cy="11.5" r="1.3" />
  </svg>
);

const GridIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
    <circle cx="2" cy="2" r="1.3" /><circle cx="7" cy="2" r="1.3" /><circle cx="12" cy="2" r="1.3" />
    <circle cx="2" cy="7" r="1.3" /><circle cx="7" cy="7" r="1.3" /><circle cx="12" cy="7" r="1.3" />
    <circle cx="2" cy="12" r="1.3" /><circle cx="7" cy="12" r="1.3" /><circle cx="12" cy="12" r="1.3" />
  </svg>
);

const ArrowIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

function MetaRow({ p }) {
  return (
    <div className="fp-meta-row">
      <span className="fp-tag">{p.tag}</span>
      <span className="fp-dot">&bull;</span>
      <span className="fp-views">{p.views}</span>
      <span className="fp-dot">&bull;</span>
      <span className="fp-time">{p.time}</span>
      <span className="fp-more"><DotsIcon /></span>
    </div>
  );
}

function LandscapeCard({ p }) {
  return (
    <div className="fp-card">
      <div className="fp-thumb">
        <div className="fp-thumb-vignette"></div>
        <div className="fp-thumb-overlay">
          {p.overlay.map((line, i) => (
            <span key={i} className="fp-overlay-line" style={i === p.accentLine ? { color: p.accent } : undefined}>
              {line}
            </span>
          ))}
        </div>
        <div className="fp-dur">{p.duration}</div>
      </div>
      <div className="fp-body">
        <div className="fp-title">{p.title}</div>
        <MetaRow p={p} />
      </div>
    </div>
  );
}

function VerticalCard({ p }) {
  return (
    <div className="fp-card">
      <div className="fp-thumb fp-thumb-vertical">
        <div className="fp-thumb-vignette"></div>
        <div className="fp-thumb-vertical-content">
          <div className="fp-thumb-emoji">{p.emoji}</div>
          <div className="fp-thumb-overlay fp-thumb-overlay-center">
            {p.lines.map((line, i) => (
              <span key={i} className="fp-overlay-line" style={i === 0 ? { color: p.accent } : undefined}>
                {line}
              </span>
            ))}
          </div>
        </div>
        <div className="fp-dur">{p.duration}</div>
      </div>
      <div className="fp-body">
        <div className="fp-title">{p.title}</div>
        <MetaRow p={p} />
      </div>
    </div>
  );
}

export default function Portfolio() {
  const [headerRef, headerIn] = useReveal();
  const [gridRef, gridIn] = useReveal();
  const [active, setActive] = useState('yt');

  const tab = TABS.find((t) => t.id === active);

  return (
    <section className="fp-section" id="portfolio">
      <div className="fp-pattern" aria-hidden="true" />
      <div className="sw">
        <div ref={headerRef} className={`rv${headerIn ? ' in' : ''}`} style={{ textAlign: 'center' }}>
          <span className="stag center">OUR WORK</span>
          <h2 className="fp-title-main">
            <span className="fp-title-italic">Some Of Our</span>
            <span className="fp-title-bold">
              Featured <span className="fp-title-accent">Projects</span>
            </span>
          </h2>
          <p className="diff-sub" style={{ marginBottom: 0 }}>
            Long-form videos that inform, inspire and drive results. Crafted for different industries, formats and audiences.
          </p>
        </div>

        <div className="fp-tabs">
          {TABS.map((t) => (
            <button
              key={t.id}
              className={`fp-tab${active === t.id ? ' on' : ''}`}
              onClick={() => setActive(t.id)}
            >
              <span className="fp-tab-icon">{t.icon === 'target' ? <TargetIcon /> : <PlayIcon />}</span>
              {t.label}
            </button>
          ))}
        </div>

        <div ref={gridRef} className={`fp-grid${tab.vertical ? ' fp-grid-vertical' : ''} rv${gridIn ? ' in' : ''}`} key={active}>
          {tab.data.map((p) => (
            tab.vertical ? <VerticalCard p={p} key={p.id} /> : <LandscapeCard p={p} key={p.id} />
          ))}
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 44 }}>
          <a href="#thumbnails" className="fp-more-btn">
            <span className="fp-more-icon"><GridIcon /></span>
            View More Projects
            <span className="fp-more-arrow"><ArrowIcon /></span>
          </a>
        </div>
      </div>
    </section>
  );
}
