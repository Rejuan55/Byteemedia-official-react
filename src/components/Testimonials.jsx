import { useEffect, useRef, useState } from 'react';
import { useReveal } from '../hooks';
import { testimonials } from '../data/content';

const T_DELAY = 6000;

function isDirectVideo(url) {
  return /\.(mp4|webm|mov|m4v|ogg)(\?.*)?$/i.test(url) || url.startsWith('blob:') || url.startsWith('data:video/');
}

function toEmbedUrl(raw) {
  if (!raw) return '';
  const url = raw.trim();
  const ytShorts = url.match(/youtube\.com\/shorts\/([a-zA-Z0-9_-]+)/);
  if (ytShorts) return `https://www.youtube.com/embed/${ytShorts[1]}?rel=0&modestbranding=1`;

  const ytWatch = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([a-zA-Z0-9_-]+)/);
  if (ytWatch) return `https://www.youtube.com/embed/${ytWatch[1]}?rel=0&modestbranding=1`;

  const vimeo = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vimeo) return `https://player.vimeo.com/video/${vimeo[1]}`;

  const ig = url.match(/instagram\.com\/(?:reel|p)\/([a-zA-Z0-9_-]+)/);
  if (ig) return `https://www.instagram.com/reel/${ig[1]}/embed/`;

  return url;
}

export default function Testimonials() {
  const [headerRef, headerIn] = useReveal();
  const [stageRef, stageIn] = useReveal();
  const [cur, setCur] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [playingVideo, setPlayingVideo] = useState(false);
  const [reelPreviewActive, setReelPreviewActive] = useState(false);
  const [progress, setProgress] = useState(0);

  const total = testimonials.length;
  const timerRef = useRef(null);
  const paused = hovered || playingVideo || reelPreviewActive;

  useEffect(() => {
    if (paused) return;
    setProgress(0);
    const start = performance.now();

    const tick = (now) => {
      const pct = Math.min(100, ((now - start) / T_DELAY) * 100);
      setProgress(pct);
      if (pct < 100) {
        timerRef.current = requestAnimationFrame(tick);
      } else {
        setCur((c) => (c + 1) % total);
      }
    };

    timerRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(timerRef.current);
  }, [cur, paused, total]);

  const selectClient = (idx) => {
    setCur(idx);
    setProgress(0);
    setPlayingVideo(false);
    setReelPreviewActive(false);
  };

  const step = (dir) => {
    setCur((c) => (c + dir + total) % total);
    setProgress(0);
    setPlayingVideo(false);
    setReelPreviewActive(false);
  };

  const active = testimonials[cur];
  const activeOutcome = active.outcome || 'Verified Partner';
  const hasVideo = Boolean(active.videoUrl && active.videoUrl.trim());
  const directVideo = hasVideo && isDirectVideo(active.videoUrl.trim());
  const embedSrc = hasVideo && !directVideo ? toEmbedUrl(active.videoUrl) : '';

  return (
    <section className="testis" id="testimonials">
      <div className="sw">
        <div ref={headerRef} className={`rv${headerIn ? ' in' : ''}`} style={{ textAlign: 'center', marginBottom: 48 }}>
          <span className="stag center">CLIENT TESTIMONIALS</span>
          <h2 className="stitle center" style={{ marginBottom: 0 }}>
            <span className="d">Hear What They&apos;re</span>{' '}
            <span className="b">Saying About Us</span>
          </h2>
        </div>

        <div
          ref={stageRef}
          className={`testi-stage rv${stageIn ? ' in' : ''}`}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          {/* Left: Featured Editorial Spotlight + 9:16 Video Reel Slot */}
          <div className="testi-spotlight">
            {/* 9:16 Vertical Reel Stage */}
            <div className="testi-reel-col">
              <div className={`testi-reel-frame${reelPreviewActive ? ' previewing' : ''}`}>
                {hasVideo ? (
                  directVideo ? (
                    <video
                      key={active.videoUrl}
                      className="testi-reel-media"
                      src={active.videoUrl}
                      poster={active.posterUrl || undefined}
                      controls
                      playsInline
                      preload="metadata"
                      onPlay={() => setPlayingVideo(true)}
                      onPause={() => setPlayingVideo(false)}
                      onEnded={() => setPlayingVideo(false)}
                    />
                  ) : (
                    <iframe
                      key={embedSrc}
                      className="testi-reel-media"
                      src={embedSrc}
                      title={`${active.name} client review video`}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  )
                ) : (
                  <div className="testi-reel-placeholder">
                    <div className="testi-reel-glow" aria-hidden="true" />
                    <div className="testi-reel-top">
                      <span className="testi-reel-chip">
                        <span className="testi-reel-dot" aria-hidden="true" />
                        9:16 REEL
                      </span>
                      <span className="testi-reel-dur">{active.time}</span>
                    </div>

                    <div className="testi-reel-center">
                      <button
                        type="button"
                        className="testi-reel-play"
                        onClick={() => setReelPreviewActive((v) => !v)}
                        aria-label={`${reelPreviewActive ? 'Pause' : 'Preview'} ${active.name} client reel slot`}
                      >
                        {reelPreviewActive ? (
                          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                            <rect x="3" y="2.5" width="3.5" height="11" rx="1" fill="currentColor" />
                            <rect x="9.5" y="2.5" width="3.5" height="11" rx="1" fill="currentColor" />
                          </svg>
                        ) : (
                          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" style={{ marginLeft: 2 }}>
                            <path d="M5 3.5L14.5 9L5 14.5V3.5Z" fill="currentColor" />
                          </svg>
                        )}
                      </button>
                      <span className="testi-reel-slot-label">
                        {reelPreviewActive ? 'Reel Slot Ready' : 'Client Video Review'}
                      </span>
                    </div>

                    <div className="testi-reel-bottom">
                      <div className="testi-reel-author">
                        <span className="testi-reel-mini-av" style={{ background: active.gradient }}>
                          {active.initials}
                        </span>
                        <div>
                          <div className="testi-reel-name">{active.name}</div>
                          <div className="testi-reel-role">{active.role}</div>
                        </div>
                      </div>
                      <div className="testi-reel-eq" aria-hidden="true">
                        <span />
                        <span />
                        <span />
                        <span />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Right: Editorial Quote Details & Navigation */}
            <div className="testi-quote-col">
              <div>
                <div className="testi-spot-head">
                  <div className="testi-spot-client">
                    <div className="testi-avatar" style={{ background: active.gradient }}>
                      {active.initials}
                    </div>
                    <div>
                      <div className="testi-spot-name">{active.name}</div>
                      <div className="testi-spot-meta">
                        <span>{active.role}</span>
                        <span aria-hidden="true">·</span>
                        <span className="testi-spot-outcome">{activeOutcome}</span>
                      </div>
                    </div>
                  </div>
                  <div className="testi-spot-index">
                    0{cur + 1} / 0{total}
                  </div>
                </div>

                <div className="testi-quote-body" key={cur}>
                  <span className="testi-quote-mark" aria-hidden="true">&ldquo;</span>
                  <p className="testi-quote-text">{active.quote}</p>
                </div>
              </div>

              <div className="testi-spot-foot">
                <div className="testi-stars-row">
                  <div className="testi-stars" aria-label="5 out of 5 stars">
                    <span>&#9733;</span>
                    <span>&#9733;</span>
                    <span>&#9733;</span>
                    <span>&#9733;</span>
                    <span>&#9733;</span>
                  </div>
                  <span className="testi-verified">Verified Client</span>
                </div>

                <div className="testi-nav-controls">
                  <button
                    type="button"
                    className="testi-nav-btn"
                    onClick={() => step(-1)}
                    aria-label="Previous testimonial"
                  >
                    &#8249;
                  </button>
                  <button
                    type="button"
                    className="testi-nav-btn"
                    onClick={() => step(1)}
                    aria-label="Next testimonial"
                  >
                    &#8250;
                  </button>
                </div>
              </div>
            </div>

            <div className="testi-progress-track" aria-hidden="true">
              <div className="testi-progress-fill" style={{ width: `${progress}%` }} />
            </div>
          </div>

          {/* Right: Interactive Client Roster Selector */}
          <div className="testi-roster" role="tablist" aria-label="Select client testimonial">
            {testimonials.map((t, i) => {
              const isSelected = i === cur;
              return (
                <button
                  key={t.name}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`testi-sel-card${isSelected ? ' active' : ''}`}
                  onClick={() => selectClient(i)}
                >
                  <div className="testi-sel-avatar" style={{ background: t.gradient }}>
                    {t.initials}
                  </div>
                  <div className="testi-sel-body">
                    <div className="testi-sel-top">
                      <span className="testi-sel-name">{t.name}</span>
                      <span className="testi-sel-metric">{t.outcome || 'Verified'}</span>
                    </div>
                    <div className="testi-sel-role">
                      <span>{t.role}</span>
                      <span className="testi-sel-reel-pill">9:16 Reel · {t.time}</span>
                    </div>
                    <p className="testi-sel-preview">{t.quote}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
