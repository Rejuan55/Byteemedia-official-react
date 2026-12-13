import { useEffect, useRef, useState } from 'react';
import { useReveal } from '../hooks';

const VSL_DURATION = 438; // seconds (7:18)

export default function VSLSection() {
  const [sectionRef, inView] = useReveal();
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [muted, setMuted] = useState(false);
  const timerRef = useRef(null);
  const playerRef = useRef(null);
  const wrapRef = useRef(null);
  const glowRef = useRef(null);

  useEffect(() => {
    if (playing) {
      timerRef.current = setInterval(() => {
        setProgress((p) => {
          const next = Math.min(100, p + 100 / VSL_DURATION);
          if (next >= 100) {
            clearInterval(timerRef.current);
            setPlaying(false);
          }
          return next;
        });
      }, 1000);
    } else {
      clearInterval(timerRef.current);
    }
    return () => clearInterval(timerRef.current);
  }, [playing]);

  const toggleVSL = () => setPlaying((p) => !p);

  const seekVSL = (e) => {
    const bar = e.currentTarget;
    const rect = bar.getBoundingClientRect();
    const pct = ((e.clientX - rect.left) / rect.width) * 100;
    setProgress(Math.max(0, Math.min(100, pct)));
  };

  // Light spreads from behind the player, following the cursor.
  const handlePlayerMouseMove = (e) => {
    const wrap = wrapRef.current;
    const glow = glowRef.current;
    if (!wrap || !glow) return;
    const rect = wrap.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    glow.style.setProperty('--mx', x + '%');
    glow.style.setProperty('--my', y + '%');
    glow.style.opacity = '1';
  };

  const handlePlayerMouseLeave = () => {
    if (glowRef.current) glowRef.current.style.opacity = '0';
  };

  const toggleFS = () => {
    if (!document.fullscreenElement) {
      playerRef.current?.requestFullscreen?.();
    } else {
      document.exitFullscreen?.();
    }
  };

  const secs = Math.floor((progress / 100) * VSL_DURATION);
  const timeLabel = `${Math.floor(secs / 60)}:${(secs % 60).toString().padStart(2, '0')}`;

  return (
    <section className={`vsl-full-section rv${inView ? ' in' : ''}`} ref={sectionRef}>
      <div className="vsl-full-panel">
        <div className="vsl-top-bar">
          <span className="vsl-top-tag"><span className="vsl-dot-live"></span>Watch Our VSL</span>
          <span className="vsl-top-dur">7:18 min</span>
        </div>

        <div className="vsl-main-headline">
          <span className="vsl-hl-dim">See Exactly How We</span><br />
          Turn Content Into <span className="vsl-hl-acc">Revenue</span>
        </div>

        <div className="vsl-bg-bars">
          {Array.from({ length: 8 }).map((_, i) => <div className="vsl-bg-bar" key={i}></div>)}
        </div>

        <div className="vsl-glow vsl-glow-l"></div>
        <div className="vsl-glow vsl-glow-r"></div>
        <div className="vsl-glow vsl-glow-c"></div>

        <div
          className="vsl-player-wrap"
          ref={wrapRef}
          onMouseMove={handlePlayerMouseMove}
          onMouseLeave={handlePlayerMouseLeave}
        >
          <div className="vsl-hover-glow" ref={glowRef}></div>

          <div className="vsl-big-player" id="vslPlayer" ref={playerRef}>
          <div className={`vsl-big-screen${playing ? ' playing' : ''}`} id="vslScreen" onClick={toggleVSL}>
            <div className="vsl-scanlines"></div>
            <div className="vsl-inner-glow"></div>

            {!playing && (
              <div className="vsl-play-state" id="vslPlayState">
                <span className="vsl-badge-tag">▶ WATCH OUR STORY — 7:18</span>
                <div className="vsl-big-play" id="vslPlayBtn">
                  <div className="vsl-play-ring"></div>
                  <div className="vsl-play-ring vsl-ring2"></div>
                  <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                    <path d="M10 6L26 16L10 26V6Z" fill="white" />
                  </svg>
                </div>
                <p className="vsl-click-hint">Click to play — free strategy breakdown</p>
              </div>
            )}

            {playing && (
              <div className="vsl-playing-state" id="vslPlayingState" style={{ display: 'flex' }}>
                <div className="vsl-playing-bars">
                  <span></span><span></span><span></span><span></span><span></span>
                </div>
              </div>
            )}
          </div>

          <div className="vsl-ctrl-bar">
            <div className="vsl-ctrl-play" onClick={toggleVSL} id="vslCtrlBtn">
              {playing ? (
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <rect x="2" y="1" width="4" height="11" rx="1" fill="white" />
                  <rect x="8" y="1" width="4" height="11" rx="1" fill="white" />
                </svg>
              ) : (
                <svg id="vslIcon" width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M3 2L12 7L3 12V2Z" fill="white" />
                </svg>
              )}
            </div>
            <div className="vsl-time-lbl" id="vslTime">{timeLabel}</div>
            <div className="vsl-prog-track" onClick={seekVSL}>
              <div className="vsl-prog-fill" id="vslProg" style={{ width: progress + '%' }}>
                <div className="vsl-prog-thumb"></div>
              </div>
            </div>
            <div className="vsl-time-lbl">7:18</div>
            <div className="vsl-ctrl-vol" onClick={() => setMuted((m) => !m)}>
              {muted ? (
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <rect x="1" y="5" width="3" height="4" rx="1" fill="white" />
                  <path d="M4 5L8 2v10L4 9V5Z" fill="white" />
                  <line x1="10" y1="2" x2="12" y2="12" stroke="white" strokeWidth="1.5" />
                </svg>
              ) : (
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <rect x="1" y="5" width="3" height="4" rx="1" fill="white" />
                  <path d="M4 5L8 2v10L4 9V5Z" fill="white" />
                  <path d="M10 4 Q13 7 10 10" stroke="white" strokeWidth="1.5" fill="none" />
                </svg>
              )}
            </div>
            <div className="vsl-ctrl-fs" onClick={toggleFS}>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M1 5V1h4M9 1h4v4M13 9v4H9M5 13H1v-4" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </div>
          </div>
          </div>
        </div>
      </div>
    </section>
  );
}
