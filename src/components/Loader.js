'use client';

import { useEffect, useState } from 'react';
import { asset, SCHOOL_NAME } from '../lib/data';

export default function Loader() {
  const [hide, setHide] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    let done = false;
    const hideIt = () => {
      if (done) return;
      done = true;
      setHide(true);
      setTimeout(() => setGone(true), 600);
    };
    window.addEventListener('load', hideIt);
    const t = setTimeout(hideIt, 2500);
    return () => {
      window.removeEventListener('load', hideIt);
      clearTimeout(t);
    };
  }, []);

  if (gone) return null;
  return (
    <div id="loader" className={hide ? 'hide' : ''} role="status" aria-label="লোড হচ্ছে">
      <img src={asset('/assets/logo.jpg')} alt="হা-মীম স্কুল লোগো" />
      <div className="loader-name">{SCHOOL_NAME}</div>
      <div className="loader-sub">২০২৭ শিক্ষাবর্ষে ভর্তি চলছে</div>
    </div>
  );
}
