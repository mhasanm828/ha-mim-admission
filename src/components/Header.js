'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { asset, PHONE_MAIN, PHONE_MAIN_TEL, WA_URL, FB_URL } from '../lib/data';

const NAV = [
  { href: '/', label: 'হোম' },
  { href: '/admission', label: 'ভর্তির তথ্য' },
  { href: '/success', label: 'সাফল্য' },
  { href: '/results', label: 'রেজাল্ট' },
  { href: '/apply', label: 'আবেদন করুন' },
  { href: '/contact', label: 'যোগাযোগ' },
  { href: '/principal', label: 'অধ্যক্ষের বাণী' },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Lock body scroll while the drawer is open; close on Escape.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open ]);

  // Close the drawer whenever the route changes.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header>
      <div className="header-in">
        <Link href="/" aria-label="হোম">
          <img className="logo-sm" src={asset('/assets/logo.jpg')} alt="হা-মীম স্কুল লোগো" />
        </Link>
        <div className="school-name">লালমোহন হা-মীম রেসিডেন্সিয়াল স্কুল এন্ড কলেজ</div>
        <a className="btn-call" href="tel:+8801736274180">
          📞 কল করুন
        </a>
        <button
          className="hamburger"
          type="button"
          aria-label="মেনু খুলুন"
          aria-expanded={open}
          onClick={() => setOpen(true)}
        >
          ☰
        </button>
      </div>
      <nav className="main-nav" aria-label="মূল মেনু">
        <div className="nav-in">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`nav-link${pathname === item.href ? ' active' : ''}`}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </nav>

      {/* Mobile side-drawer menu (slides in from the right) */}
      <div
        className={`drawer-overlay${open ? ' open' : ''}`}
        aria-hidden={!open}
        onClick={() => setOpen(false)}
      />
      <aside className={`drawer${open ? ' open' : ''}`} aria-label="মোবাইল মেনু" aria-hidden={!open}>
        <div className="drawer-head">
          <img src={asset('/assets/logo.jpg')} alt="হা-মীম স্কুল লোগো" />
          <span>লালমোহন হা-মীম রেসিডেন্সিয়াল স্কুল এন্ড কলেজ</span>
          <button
            className="drawer-close"
            type="button"
            aria-label="মেনু বন্ধ করুন"
            onClick={() => setOpen(false)}
          >
            ✕
          </button>
        </div>
        <nav className="drawer-nav">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`drawer-link${pathname === item.href ? ' active' : ''}`}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="drawer-cta">
          <a className="btn btn-red" href={`tel:${PHONE_MAIN_TEL}`}>
            📞 কল করুন: {PHONE_MAIN}
          </a>
          <a className="btn btn-wa" href={WA_URL} target="_blank" rel="noopener">
            WhatsApp করুন
          </a>
          <a className="btn btn-fb" href={FB_URL} target="_blank" rel="noopener">
            Facebook পেজ
          </a>
        </div>
      </aside>
    </header>
  );
}
