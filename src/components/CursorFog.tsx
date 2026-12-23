import { useEffect, useRef } from 'react';

/**
 * Soft, diffused cursor-following lavender mist.
 * Disabled on touch/coarse pointers and when prefers-reduced-motion is enabled.
 */
export function CursorFog() {
  const fogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    if (prefersReduced || isTouch) return;

    const el = fogRef.current;
    if (!el) return;

    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.35;
    let currentX = targetX;
    let currentY = targetY;
    let rafId = 0;
    let active = false;

    const handleMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      targetX = e.clientX;
      targetY = e.clientY;
      if (!active) {
        active = true;
        el.style.opacity = '1';
      }
    };

    const handleLeave = () => {
      active = false;
      el.style.opacity = '0';
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;
      el.style.transform = `translate3d(${currentX - 240}px, ${currentY - 240}px, 0)`;
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('pointerleave', handleLeave);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('pointerleave', handleLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={fogRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-0 h-[480px] w-[480px] rounded-full opacity-0 transition-opacity duration-700 will-change-transform"
      style={{
        background:
          'radial-gradient(circle, rgba(167,139,250,0.16) 0%, rgba(196,181,253,0.08) 42%, rgba(250,249,255,0) 72%)',
      }}
    />
  );
}
