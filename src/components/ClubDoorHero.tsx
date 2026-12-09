import React, { useCallback, useEffect, useRef, useState } from 'react';
import './club-door.css';
import { useApp } from '../context/AppContext';
import { translations } from '../data/translations';
import { goToFreeAuditForm } from '../utils/contactHelper';

const COLORS = ['#FF8FB1', '#FF8A3D', '#FFD166', '#A78BFA', '#7ED6B7'];
const CONFETTI = Array.from({ length: 18 }, (_, i) => ({
  ang: i * 20 + (i % 2) * 7,
  col: COLORS[i % 5],
  len: 16 + (i % 3) * 6,
  dur: 1.1 + (i % 4) * 0.15,
}));

function Sparks({ className, sw = 10.6 }: { className?: string; sw?: number }) {
  return (
    <svg className={className} viewBox="556 -150 72 78" aria-hidden="true">
      <path d="M568.2,-99.1 L565.3,-140.8" stroke="#FF8FB1" strokeWidth={sw} strokeLinecap="round" fill="none" />
      <path d="M586.2,-94 L606.9,-122.4" stroke="#FF8A3D" strokeWidth={sw} strokeLinecap="round" fill="none" />
      <path d="M598.1,-79.9 L620.1,-86.2" stroke="#FFD166" strokeWidth={sw} strokeLinecap="round" fill="none" />
    </svg>
  );
}

type DoorPhase = 'closed' | 'knocking' | 'open';

function shouldOpenInstantly(): boolean {
  if (typeof window === 'undefined') return false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return true;
  try {
    return sessionStorage.getItem('tsc-door-open') === '1';
  } catch {
    return false;
  }
}

export default function ClubDoorHero() {
  const { lang } = useApp();
  const t = translations[lang].hero;

  const [instant] = useState<boolean>(shouldOpenInstantly);
  const [phase, setPhase] = useState<DoorPhase>(() => (instant ? 'open' : 'closed'));
  const phaseRef = useRef<DoorPhase>(phase);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const setDoor = useCallback((p: DoorPhase) => {
    phaseRef.current = p;
    setPhase(p);
    if (typeof document !== 'undefined') {
      document.documentElement.dataset.heroDoor = p === 'open' ? 'open' : 'closed';
    }
  }, []);

  const openDoor = useCallback(() => {
    if (phaseRef.current !== 'closed') return;
    setDoor('knocking');
    timers.current.push(setTimeout(() => setDoor('open'), 950));
    try {
      sessionStorage.setItem('tsc-door-open', '1');
    } catch {
      // Ignore storage restrictions
    }
  }, [setDoor]);

  useEffect(() => {
    if (instant) {
      document.documentElement.dataset.heroDoor = 'open';
      return () => {
        delete document.documentElement.dataset.heroDoor;
      };
    }

    document.documentElement.dataset.heroDoor = 'closed';
    timers.current.push(setTimeout(openDoor, 2000));

    const first = () => openDoor();
    const opts: AddEventListenerOptions = { once: true, passive: true };
    window.addEventListener('wheel', first, opts);
    window.addEventListener('touchmove', first, opts);
    window.addEventListener('keydown', first, { once: true });

    return () => {
      timers.current.forEach(clearTimeout);
      timers.current = [];
      window.removeEventListener('wheel', first, opts);
      window.removeEventListener('touchmove', first, opts);
      window.removeEventListener('keydown', first);
      delete document.documentElement.dataset.heroDoor;
    };
  }, [instant, openDoor]);

  const handleSeeWork = (e: React.MouseEvent) => {
    e.preventDefault();
    document.querySelector('#work')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const cls = [
    'cd',
    phase !== 'closed' ? 'is-knocking' : '',
    phase === 'open' ? 'is-open' : '',
    instant ? 'is-instant' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <section id="home" className={cls} aria-label="Hero section">
      {/* OUTSIDE */}
      <div className="cd-street" aria-hidden={phase === 'open'}>
        <div className="cd-wall" />
        <div className="cd-spot" />
        <div className="cd-floor" />
        <div className="cd-reflect" />
        <img className="cd-neon" src="/logo-light.png" alt="The Social Club" />

        <div className="cd-doorbox" dir="ltr">
          <div className="cd-frame" />
          <div className="cd-glow" />
          <div className="cd-door">
            <div className="cd-leaf cd-leaf--l">
              <span className="cd-panel cd-panel--top" />
              <span className="cd-panel cd-panel--bottom" />
              <span className="cd-knob" />
            </div>
            <div className="cd-leaf cd-leaf--r">
              <span className="cd-panel cd-panel--top" />
              <span className="cd-panel cd-panel--bottom" />
              <span className="cd-knob" />
            </div>
          </div>
          <button
            type="button"
            className="cd-hit"
            aria-label={t.knockToEnter}
            onClick={openDoor}
          />
          <div className="cd-bubble" aria-hidden="true">
            {t.comeOnIn}
          </div>
          <div className="cd-plaque" aria-hidden="true">
            {t.plaqueLine1}
            <br />
            {t.plaqueLine2}
          </div>
          <svg className="cd-rope" viewBox="0 0 170 120" aria-hidden="true">
            <path
              d="M20 30 C 60 82, 110 82, 150 30"
              fill="none"
              stroke="#FF8FB1"
              strokeWidth="9"
              strokeLinecap="round"
            />
            <rect x="14" y="26" width="12" height="94" rx="6" fill="#FFD166" />
            <circle cx="20" cy="24" r="10" fill="#FFD166" />
            <rect x="144" y="26" width="12" height="94" rx="6" fill="#FFD166" />
            <circle cx="150" cy="24" r="10" fill="#FFD166" />
          </svg>
        </div>

        <button type="button" className="cd-prompt" onClick={openDoor}>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="#1E1E1E"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V11m0-4.5a1.5 1.5 0 0 1 3 0V11m0-3.5a1.5 1.5 0 0 1 3 0V12m0-2.5a1.5 1.5 0 0 1 3 0V15a6 6 0 0 1-6 6h-1.5a6 6 0 0 1-4.8-2.4L4 14.5a1.5 1.5 0 0 1 2.3-2L8 14" />
          </svg>
          <span>{t.knockToEnter}</span>
        </button>
      </div>

      {/* INSIDE (Always in DOM for SEO) */}
      <div className="cd-inside">
        {CONFETTI.map((c, i) => (
          <span
            key={i}
            className="cd-confetti"
            style={{ transform: `rotate(${c.ang}deg)` }}
            aria-hidden="true"
          >
            <span
              className="cd-fly"
              style={{ height: c.len, background: c.col, animationDuration: `${c.dur}s` }}
            />
          </span>
        ))}

        <p className="cd-eyebrow cd-ip" style={{ animationDelay: '1.35s' }}>
          <span className="cd-dot" />
          <span>{t.doorsOpen}</span>
        </p>

        <h1 className="cd-h1">
          <span className="cd-word cd-ip" style={{ animationDelay: '1.5s' }}>
            {t.headlineWord1}
          </span>{' '}
          <span className="cd-word cd-ip" style={{ animationDelay: '1.62s' }}>
            {t.headlineWord2}
          </span>
          <br />
          <span className="cd-social cd-ip" style={{ animationDelay: '1.78s' }}>
            <span className="cd-script">{t.headlineAccent}</span>
            <Sparks className="cd-sparks" />
          </span>
        </h1>

        <p className="cd-sub cd-ip" style={{ animationDelay: '1.95s' }}>
          {t.subheadline}
        </p>

        <div className="cd-ctas cd-ip" style={{ animationDelay: '2.1s' }}>
          <a href="#contact" className="cd-btn cd-btn--solid" onClick={goToFreeAuditForm}>
            {t.startProject}
          </a>
          <a href="#work" className="cd-btn cd-btn--ghost" onClick={handleSeeWork}>
            {t.seeWork}
          </a>
        </div>
      </div>
    </section>
  );
}
