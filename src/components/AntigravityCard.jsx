import React, { useRef, useEffect } from 'react';

/**
 * AntigravityCard
 * Warm editorial sand surface combining staggered entrance, idle levitation,
 * pointer-driven 3D perspective tilt, and soft elevated hover shadows.
 */
export default function AntigravityCard({
  id,
  floatClass = 'animate-float-a',
  enterDelay = '0ms',
  className = '',
  maxTilt = 4.2,
  children,
}) {
  const cardRef = useRef(null);
  const rafRef = useRef(null);
  const enabledRef = useRef(true);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const coarsePointer = window.matchMedia('(pointer: coarse)').matches;
    enabledRef.current = !reducedMotion && !coarsePointer;

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handlePointerMove = (e) => {
    if (!enabledRef.current || !cardRef.current) return;
    const el = cardRef.current;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    const rotateY = (px - 0.5) * (maxTilt * 2);
    const rotateX = (0.5 - py) * (maxTilt * 2);

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      el.style.transform = `perspective(1100px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`;
      el.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`);
      el.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`);
      el.style.setProperty('--glare-opacity', '1');
    });
  };

  const handlePointerLeave = () => {
    if (!cardRef.current) return;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    const el = cardRef.current;
    el.style.transform = 'perspective(1100px) rotateX(0deg) rotateY(0deg) translateY(0px)';
    el.style.setProperty('--glare-opacity', '0');
  };

  return (
    <div
      id={id}
      style={{ animationDelay: enterDelay }}
      className={`animate-editorial-enter h-full scroll-mt-24 ${className}`}
    >
      <div className={`antigravity-wrapper h-full ${floatClass}`}>
        <article
          ref={cardRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          style={{
            '--gx': '50%',
            '--gy': '50%',
            '--glare-opacity': 0,
          }}
          className="group relative flex h-full flex-col overflow-hidden rounded-[20px] border-[1.5px] border-[#2B2B2B] bg-[#EDE8DF] p-[28px] shadow-[5px_5px_0px_#2B2B2B,0_8px_24px_rgba(17,17,17,0.04)] transition-[transform,box-shadow,border-color] duration-300 ease-out will-change-transform hover:border-[#111111] hover:shadow-[7px_7px_0px_#111111,0_20px_40px_rgba(17,17,17,0.08)]"
        >
          {/* Subtle retro corner print registration marks */}
          <span
            aria-hidden="true"
            style={{ fontFamily: '"Space Mono", monospace' }}
            className="pointer-events-none absolute left-3 top-2.5 text-[10px] leading-none text-[#2B2B2B]/40 transition-colors group-hover:text-[#D35433]/80"
          >
            +
          </span>
          <span
            aria-hidden="true"
            style={{ fontFamily: '"Space Mono", monospace' }}
            className="pointer-events-none absolute right-3 top-2.5 text-[10px] leading-none text-[#2B2B2B]/40 transition-colors group-hover:text-[#D35433]/80"
          >
            +
          </span>

          {/* Subtle top warm paper highlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/70 to-transparent"
          />

          {/* Soft warm specular light sheen tracking cursor */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[20px] transition-opacity duration-300"
            style={{
              opacity: 'var(--glare-opacity)',
              background:
                'radial-gradient(460px circle at var(--gx) var(--gy), rgba(255, 255, 255, 0.34), transparent 65%)',
            }}
          />
          <div className="relative z-10 flex h-full flex-col">{children}</div>
        </article>
      </div>
    </div>
  );
}
