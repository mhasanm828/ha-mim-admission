'use client';

import { useEffect, useRef, useState } from 'react';
import { SLIDES, asset } from '../lib/data';

export default function Slider() {
  const [cur, setCur] = useState(0);
  const timerRef = useRef(null);
  const touchX = useRef(0);
  const total = SLIDES.length;

  const show = (i) => setCur(((i % total) + total) % total);

  const restart = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => setCur((c) => (c + 1) % total), 5000);
  };

  useEffect(() => {
    restart();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const go = (d) => {
    show(cur + d);
    restart();
  };

  const onTouchStart = (e) => {
    touchX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e) => {
    const dx = e.changedTouches[0].clientX - touchX.current;
    if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
  };

  return (
    <div className="slider" id="slider" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
      <div className="slides">
        {SLIDES.map((s, i) => (
          <div key={s.file} className={`slide${i === cur ? ' active' : ''}`}>
            <div
              className="slide-bg"
              style={{ backgroundImage: `url('${asset(`/assets/slider/${s.file}`)}')` }}
            />
            <img src={asset(`/assets/slider/${s.file}`)} alt={s.alt} />
          </div>
        ))}
      </div>
      <button className="nav-arrow prev" aria-label="আগের ছবি" onClick={() => go(-1)}>
        ‹
      </button>
      <button className="nav-arrow next" aria-label="পরের ছবি" onClick={() => go(1)}>
        ›
      </button>
      <div className="dots">
        {SLIDES.map((s, i) => (
          <button
            key={s.file}
            className={`dot${i === cur ? ' active' : ''}`}
            aria-label={`ছবি ${i + 1}`}
            onClick={() => {
              show(i);
              restart();
            }}
          />
        ))}
      </div>
    </div>
  );
}
