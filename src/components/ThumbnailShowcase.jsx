import { useReveal, useCounter } from '../hooks';
import { CALENDLY_URL } from '../data/content';

function Stat({ target, suffix, label }) {
  const [ref, value] = useCounter(target);
  return (
    <div className="ts-stat">
      <div className="ts-val"><span className="c" ref={ref}>{value}</span>{suffix}</div>
      <div className="ts-lbl">{label}</div>
    </div>
  );
}

export default function ThumbnailShowcase() {
  const [headerRef, headerIn] = useReveal();
  const [gridRef, gridIn] = useReveal();
  const [statsRef, statsIn] = useReveal();

  return (
    <section className="thumbs-section" id="thumbnails">
      <div className="sw">
        <div ref={headerRef} className={`thumbs-header rv${headerIn ? ' in' : ''}`}>
          <div className="thumbs-intro">
            <span className="stag">THUMBNAIL DESIGN</span>
            <h2 style={{ fontSize: 'clamp(32px,3.8vw,52px)', fontWeight: 700, letterSpacing: '-.03em', lineHeight: 1.1, marginBottom: 14 }}>
              Thumbnails engineered<br />to <span className="acc">get clicked</span>
            </h2>
            <p style={{ fontSize: 16, color: 'var(--muted)', lineHeight: 1.7 }}>
              Every thumbnail we design is A/B tested for maximum CTR. We combine face psychology,
              bold typography, and brand-consistent design to stop the scroll.
            </p>
          </div>
          <a href={CALENDLY_URL} className="cbtn" style={{ textDecoration: 'none' }}>
            Get Thumbnails Made <span className="cbtn-arr">↗</span>
          </a>
        </div>

        <div ref={gridRef} className={`thumbs-grid rv${gridIn ? ' in' : ''}`}>
          {/* Card 1 — Featured tall */}
          <div className="th-card tall">
            <div className="th-img">
              <div className="th-bg th-bg-1">
                <div className="th-glow th-glow-blue"></div>
                <div className="th-glow th-glow-sky"></div>
                <div className="th-visual">
                  <div className="th-face">JB</div>
                  <div className="th-fake-title big">How I Made<br />$350K with<br />5K Subs</div>
                  <div className="th-bar-group">
                    <div className="th-mini-bar"></div><div className="th-mini-bar"></div>
                    <div className="th-mini-bar"></div><div className="th-mini-bar"></div>
                    <div className="th-mini-bar"></div>
                  </div>
                </div>
              </div>
              <div className="th-badge">Finance</div>
              <div className="th-ctr">8.4% CTR</div>
              <div className="th-zoom"><div className="th-zoom-icon">↗</div></div>
              <div className="th-title-wrap">
                <div className="th-title">How I Made $350K with 5,000 Subscribers</div>
                <div className="th-sub">Finance / Business</div>
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="th-card">
            <div className="th-img">
              <div className="th-bg th-bg-4">
                <div className="th-visual">
                  <div className="th-fake-title">The HIDDEN<br />Wealth Secret</div>
                  <div style={{ fontSize: 28, marginTop: 4 }}>💰</div>
                </div>
              </div>
              <div className="th-badge">Crypto</div>
              <div className="th-ctr">7.1% CTR</div>
              <div className="th-zoom"><div className="th-zoom-icon">↗</div></div>
              <div className="th-title-wrap">
                <div className="th-title">The Hidden Wealth Secret Nobody Talks About</div>
                <div className="th-sub">Crypto / Investing</div>
              </div>
            </div>
          </div>

          {/* Card 3 */}
          <div className="th-card">
            <div className="th-img">
              <div className="th-bg th-bg-3">
                <div className="th-visual">
                  <div className="th-face" style={{ background: 'linear-gradient(135deg,#1a7a3a,#2aaa5a)' }}>BN</div>
                  <div className="th-fake-title">From 50 Views<br />to 500K</div>
                </div>
              </div>
              <div className="th-badge">Growth</div>
              <div className="th-ctr">9.2% CTR</div>
              <div className="th-zoom"><div className="th-zoom-icon">↗</div></div>
              <div className="th-title-wrap">
                <div className="th-title">From 50 Views to 500,000 — My Journey</div>
                <div className="th-sub">YouTube / Growth</div>
              </div>
            </div>
          </div>

          {/* Card 4 */}
          <div className="th-card">
            <div className="th-img">
              <div className="th-bg th-bg-2">
                <div className="th-visual">
                  <div style={{ fontSize: 'clamp(20px,3vw,36px)', fontWeight: 900, color: '#FF4444', letterSpacing: '-.02em', textAlign: 'center' }}>
                    REAL<br />ESTATE<br />CRASH?
                  </div>
                </div>
              </div>
              <div className="th-badge">Real Estate</div>
              <div className="th-ctr">11.3% CTR</div>
              <div className="th-zoom"><div className="th-zoom-icon">↗</div></div>
              <div className="th-title-wrap">
                <div className="th-title">Is The Real Estate Market About To Crash?</div>
                <div className="th-sub">Real Estate / Finance</div>
              </div>
            </div>
          </div>

          {/* Card 5 — Wide */}
          <div className="th-card wide">
            <div className="th-img">
              <div className="th-bg th-bg-5">
                <div className="th-glow th-glow-blue" style={{ left: '30%', top: '20%' }}></div>
                <div className="th-visual" style={{ flexDirection: 'row', gap: 20 }}>
                  <div>
                    <div className="th-face" style={{ background: 'linear-gradient(135deg,#4B7AFE,#B9D4FF)', width: 'clamp(44px,7vw,80px)', height: 'clamp(44px,7vw,80px)', fontSize: 'clamp(14px,2.5vw,24px)' }}>TH</div>
                  </div>
                  <div style={{ textAlign: 'left' }}>
                    <div className="th-fake-title big" style={{ textAlign: 'left' }}>I Made $180K<br />in 60 Days</div>
                    <div style={{ fontSize: 11, color: 'var(--sky)', marginTop: 6, letterSpacing: '.06em' }}>WITH ONE VIDEO</div>
                  </div>
                </div>
              </div>
              <div className="th-badge">Business</div>
              <div className="th-ctr">6.8% CTR</div>
              <div className="th-zoom"><div className="th-zoom-icon">↗</div></div>
              <div className="th-title-wrap">
                <div className="th-title">How I Made $180K in 60 Days With One Video</div>
                <div className="th-sub">Business / VSL</div>
              </div>
            </div>
          </div>

          {/* Card 6 */}
          <div className="th-card">
            <div className="th-img">
              <div className="th-bg th-bg-6">
                <div className="th-visual">
                  <div style={{ fontSize: 'clamp(18px,2.5vw,30px)', fontWeight: 900, color: '#FF8800', textAlign: 'center', lineHeight: 1.2 }}>
                    STOP<br />WASTING<br />💸 ADS
                  </div>
                </div>
              </div>
              <div className="th-badge">Ads</div>
              <div className="th-ctr">5.9% CTR</div>
              <div className="th-zoom"><div className="th-zoom-icon">↗</div></div>
              <div className="th-title-wrap">
                <div className="th-title">Stop Wasting Money on Ads — Do This Instead</div>
                <div className="th-sub">Marketing / Ads</div>
              </div>
            </div>
          </div>

          {/* Card 7 */}
          <div className="th-card">
            <div className="th-img">
              <div className="th-bg th-bg-7">
                <div className="th-visual">
                  <div style={{ fontSize: 'clamp(12px,1.8vw,22px)', fontWeight: 700, color: 'var(--sky)', textAlign: 'center' }}>
                    SaaS Demo<br />That Converts
                  </div>
                  <div className="th-bar-group" style={{ marginTop: 8 }}>
                    <div className="th-mini-bar" style={{ background: 'linear-gradient(to top,#00d4aa,#00ffcc)' }}></div>
                    <div className="th-mini-bar" style={{ background: 'linear-gradient(to top,#00d4aa,#00ffcc)' }}></div>
                    <div className="th-mini-bar" style={{ background: 'linear-gradient(to top,#00d4aa,#00ffcc)' }}></div>
                    <div className="th-mini-bar" style={{ background: 'linear-gradient(to top,#00d4aa,#00ffcc)' }}></div>
                  </div>
                </div>
              </div>
              <div className="th-badge">SaaS</div>
              <div className="th-ctr">7.6% CTR</div>
              <div className="th-zoom"><div className="th-zoom-icon">↗</div></div>
              <div className="th-title-wrap">
                <div className="th-title">The SaaS Demo Formula That Actually Converts</div>
                <div className="th-sub">SaaS / Tech</div>
              </div>
            </div>
          </div>

          {/* Card 8 */}
          <div className="th-card">
            <div className="th-img">
              <div className="th-bg th-bg-8">
                <div className="th-visual">
                  <div style={{ fontSize: 'clamp(10px,1.6vw,20px)', fontWeight: 700, textAlign: 'center', color: 'var(--white)' }}>
                    Podcast<br />That Builds<br />Authority
                  </div>
                  <div style={{ fontSize: 20, marginTop: 6 }}>🎙</div>
                </div>
              </div>
              <div className="th-badge">Podcast</div>
              <div className="th-ctr">4.8% CTR</div>
              <div className="th-zoom"><div className="th-zoom-icon">↗</div></div>
              <div className="th-title-wrap">
                <div className="th-title">How to Build Authority with Your Podcast in 90 Days</div>
                <div className="th-sub">Podcast / Brand</div>
              </div>
            </div>
          </div>

          {/* Card 9 — Wide */}
          <div className="th-card wide">
            <div className="th-img">
              <div className="th-bg" style={{ background: 'linear-gradient(135deg,#0a0f28,#1a2060)' }}>
                <div className="th-glow" style={{ width: 120, height: 120, background: 'rgba(75,122,254,.3)', top: '10%', left: '20%', filter: 'blur(40px)' }}></div>
                <div className="th-visual" style={{ gap: 16 }}>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: 'clamp(16px,2.5vw,32px)', fontWeight: 900, color: 'var(--white)', letterSpacing: '-.02em', lineHeight: 1.1 }}>
                      SHORT FORM<br /><span style={{ color: 'var(--blue)' }}>THAT GOES</span><br />VIRAL
                    </div>
                  </div>
                </div>
              </div>
              <div className="th-badge">Short Form</div>
              <div className="th-ctr">12.1% CTR</div>
              <div className="th-zoom"><div className="th-zoom-icon">↗</div></div>
              <div className="th-title-wrap">
                <div className="th-title">Short Form Content Strategy That Actually Goes Viral</div>
                <div className="th-sub">Short Form / Reels</div>
              </div>
            </div>
          </div>
        </div>

        <div ref={statsRef} className={`thumbs-stats rv${statsIn ? ' in' : ''}`}>
          <Stat target={8} suffix="%" label="Average CTR achieved" />
          <Stat target={500} suffix="+" label="Thumbnails designed" />
          <Stat target={3} suffix="x" label="Click rate vs industry avg" />
          <Stat target={100} suffix="%" label="Custom per project" />
        </div>
      </div>
    </section>
  );
}
