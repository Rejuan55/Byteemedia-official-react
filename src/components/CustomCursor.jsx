import { useEffect, useRef } from 'react';

export default function CustomCursor() {
  const curRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    const cur = curRef.current;
    const ring = ringRef.current;
    if (!cur || !ring) return;

    let mx = -100, my = -100, rx = -100, ry = -100;
    let initialized = false;
    let raf;

    const onMove = (e) => {
      mx = e.clientX;
      my = e.clientY;
      if (!initialized) {
        rx = mx;
        ry = my;
        initialized = true;
      }
      cur.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`;
    };
    document.addEventListener('mousemove', onMove, { passive: true });

    const animRing = () => {
      rx += (mx - rx) * 0.45;
      ry += (my - ry) * 0.45;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
      raf = requestAnimationFrame(animRing);
    };
    animRing();

    const grow = () => {
      cur.style.width = '18px';
      cur.style.height = '18px';
      ring.style.width = '54px';
      ring.style.height = '54px';
      ring.style.borderColor = 'rgba(110,167,255,.85)';
    };
    const shrink = () => {
      cur.style.width = '12px';
      cur.style.height = '12px';
      ring.style.width = '38px';
      ring.style.height = '38px';
      ring.style.borderColor = 'rgba(110,167,255,.55)';
    };

    const attachHoverListeners = () => {
      const els = document.querySelectorAll('a,button,.vcard,.bcard,.step-item,.ttc,.fi,.testi-sel-card,.testi-nav-btn,.testi-reel-play,.cal-direct-link');
      els.forEach((el) => {
        el.addEventListener('mouseenter', grow);
        el.addEventListener('mouseleave', shrink);
      });
      return els;
    };

    // Elements render asynchronously across components, so (re)attach
    // shortly after mount to make sure everything is in the DOM.
    let els = attachHoverListeners();
    const t = setTimeout(() => {
      els.forEach((el) => {
        el.removeEventListener('mouseenter', grow);
        el.removeEventListener('mouseleave', shrink);
      });
      els = attachHoverListeners();
    }, 300);

    return () => {
      document.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(raf);
      clearTimeout(t);
      els.forEach((el) => {
        el.removeEventListener('mouseenter', grow);
        el.removeEventListener('mouseleave', shrink);
      });
    };
  }, []);

  return (
    <>
      <div id="cursor" ref={curRef}></div>
      <div id="cursor-ring" ref={ringRef}></div>
    </>
  );
}
