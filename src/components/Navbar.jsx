import { useEffect, useState } from 'react';
import logo from '../assets/logo.png';
import { CALENDLY_URL } from '../data/content';

const LINKS = [
  { label: 'Process', href: '#process' },
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#portfolio' },
  { label: 'Results', href: '#cases' },
  { label: 'Thumbnails', href: '#thumbnails' },
  { label: 'FAQ', href: '#faq' },
];

function IconArrow({ size = 12 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 12 12" fill="none">
      <path d="M2.5 9.5L9.5 2.5M9.5 2.5H4M9.5 2.5V8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// ============================================================
// Breakpoint hook — matches the 767px breakpoint the rest of
// the site's CSS already uses for mobile layout.
// ============================================================
function useIsMobile(breakpoint = 767) {
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== 'undefined' && window.innerWidth <= breakpoint
  );

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia(`(max-width: ${breakpoint}px)`);
    const onChange = () => setIsMobile(mq.matches);
    onChange();
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [breakpoint]);

  return isMobile;
}

// Glass-pill treatment matched to the #070a14 canvas
const glassPill = (scrolled) => ({
  background: scrolled ? 'rgba(7,10,20,0.82)' : 'rgba(7,10,20,0.46)',
  backdropFilter: 'blur(14px) saturate(150%)',
  WebkitBackdropFilter: 'blur(14px) saturate(150%)',
  border: '1px solid rgba(255,255,255,0.08)',
  boxShadow: scrolled
    ? '0 14px 44px -10px rgba(0,0,0,0.65), inset 0 1px 0 rgba(255,255,255,0.06)'
    : '0 10px 40px -10px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.05)',
  transition: 'padding .35s ease, background .35s ease, box-shadow .35s ease, gap .35s ease',
});

function NavLink({ label, href, fontSize, onClick }) {
  return (
    <a
      href={href}
      onClick={onClick}
      style={{
        fontSize,
        color: 'var(--muted)',
        transition: 'color .2s',
        whiteSpace: 'nowrap',
      }}
      onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--white)')}
      onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--muted)')}
    >
      {label}
    </a>
  );
}

function CTAButton({ fontSize, padding, onClick }) {
  return (
    <a
      href={CALENDLY_URL}
      aria-label="Book a call"
      onClick={onClick}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 8,
        fontFamily: "'Nohemi',sans-serif",
        fontWeight: 600,
        background: 'var(--blue)',
        color: 'var(--white)',
        padding,
        fontSize,
        borderRadius: 999,
        whiteSpace: 'nowrap',
        transition: 'all .25s',
        flexShrink: 0,
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = 'var(--blue2)';
        e.currentTarget.style.boxShadow = '0 6px 24px rgba(75,122,254,.4)';
        e.currentTarget.style.transform = 'translateY(-1px)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = 'var(--blue)';
        e.currentTarget.style.boxShadow = 'none';
        e.currentTarget.style.transform = 'translateY(0)';
      }}
    >
      Book A Call
      <span style={{ display: 'inline-flex', alignItems: 'center' }}><IconArrow size={12} /></span>
    </a>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const isMobile = useIsMobile(767);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      if (mobileOpen) setMobileOpen(false);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
  }, [mobileOpen]);

  const toggleMobileNav = () => setMobileOpen((o) => !o);
  const closeMobileNav = () => setMobileOpen(false);

  // ================= MOBILE LAYOUT (unchanged) =================
  // Single glass pill: logo + burger. Tapping the burger drops
  // down a matching glass panel with all links + CTA.
  if (isMobile) {
    return (
      <header
        style={{
          position: 'fixed',
          top: scrolled ? 10 : 16,
          left: 0,
          right: 0,
          zIndex: 1000,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          pointerEvents: 'none',
          transition: 'top .35s cubic-bezier(.22,.61,.36,1)',
        }}
      >
        <div
          style={{
            pointerEvents: 'auto',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 20,
            width: 'calc(100vw - 32px)',
            maxWidth: 420,
            padding: '8px 8px 8px 20px',
            borderRadius: 999,
            ...glassPill(scrolled),
          }}
        >
          <img src={logo} alt="Bytee Media" style={{ height: 22, width: 'auto', objectFit: 'contain', display: 'block' }} />

          <button
            onClick={toggleMobileNav}
            aria-label="Toggle menu"
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              gap: 5,
              width: 38,
              height: 38,
              borderRadius: '50%',
              background: mobileOpen ? 'rgba(75,122,254,.18)' : 'rgba(255,255,255,.06)',
              border: '1px solid rgba(255,255,255,.1)',
              cursor: 'none',
              alignItems: 'center',
              flexShrink: 0,
              transition: 'background .25s',
            }}
          >
            <span style={{
              display: 'block', width: 16, height: 1.5, background: 'var(--white)', borderRadius: 2,
              transition: 'transform .3s', transform: mobileOpen ? 'rotate(45deg) translate(3px,3px)' : 'none',
            }} />
            <span style={{
              display: 'block', width: 16, height: 1.5, background: 'var(--white)', borderRadius: 2,
              transition: 'opacity .2s', opacity: mobileOpen ? 0 : 1,
            }} />
            <span style={{
              display: 'block', width: 16, height: 1.5, background: 'var(--white)', borderRadius: 2,
              transition: 'transform .3s', transform: mobileOpen ? 'rotate(-45deg) translate(3px,-3px)' : 'none',
            }} />
          </button>
        </div>

        {mobileOpen && (
          <div
            style={{
              pointerEvents: 'auto',
              marginTop: 10,
              width: 'calc(100vw - 32px)',
              maxWidth: 420,
              borderRadius: 24,
              padding: 14,
              display: 'flex',
              flexDirection: 'column',
              gap: 4,
              animation: 'mnavIn .3s ease',
              ...glassPill(true),
            }}
          >
            {LINKS.map((l) => (
              <a
                key={l.label}
                href={l.href}
                onClick={closeMobileNav}
                style={{
                  fontSize: 15.5,
                  fontWeight: 500,
                  color: 'rgba(255,255,255,.75)',
                  padding: '13px 14px',
                  borderRadius: 12,
                  transition: 'all .2s',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(75,122,254,.12)'; e.currentTarget.style.color = 'var(--white)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'rgba(255,255,255,.75)'; }}
              >
                {l.label}
              </a>
            ))}
            <div style={{ marginTop: 6 }}>
              <CTAButton fontSize={14.5} padding="13px 20px" onClick={closeMobileNav} />
            </div>
          </div>
        )}
      </header>
    );
  }

  // ================= DESKTOP LAYOUT =================
  // Sizes match the reference nav.jsx exactly: logo size 22
  // (pill img height = 22*1.5 = 33), outer gap clamp(48px,6vw,120px),
  // nav-shell padding 14px 46px / 12px 42px on scroll, link gap 34,
  // link font 14.5, CTA padding 10px 20px / font 14.5.
  const logoSize = 24;
  return (
    <header
      style={{
        position: 'fixed',
        top: scrolled ? 10 : 16,
        left: 0,
        right: 0,
        zIndex: 1000,
        display: 'flex',
        justifyContent: 'center',
        pointerEvents: 'none',
        transition: 'top .35s cubic-bezier(.22,.61,.36,1)',
      }}
    >
      <div
        style={{
          pointerEvents: 'auto',
          display: 'flex',
          alignItems: 'center',
          gap: 'clamp(48px, 6vw, 120px)',
          width: '100%',
          maxWidth: 1400,
          padding: '0 24px',
          justifyContent: 'center',
        }}
      >
        {/* Logo pill */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '10px 20px',
            borderRadius: 999,
            flexShrink: 0,
            ...glassPill(scrolled),
          }}
        >
          <img
            src={logo}
            alt="Bytee Media"
            style={{
              height: logoSize * 1.5,
              width: 'auto',
              objectFit: 'contain',
              display: 'block',
              background: 'transparent',
              transform: 'scale(1.04)',
            }}
          />
        </div>

        {/* Nav links pill — plain div wrapper, not a nav element, so
            it doesn't get hijacked by the original stylesheet's global
            nav selector (position fixed, justify-content space-between)
            which was designed for the old full-width bar. */}
        <div
          role="navigation"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 34,
            padding: scrolled ? '12px 42px' : '14px 46px',
            borderRadius: 999,
            ...glassPill(scrolled),
          }}
        >
          {LINKS.map((l) => (
            <NavLink key={l.label} label={l.label} href={l.href} fontSize={14.5} />
          ))}
        </div>

        {/* CTA */}
        <CTAButton fontSize={14.5} padding="10px 20px" />
      </div>
    </header>
  );
}
