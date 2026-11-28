'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { asset } from '../lib/data';

const NAV = [
  { href: '/', label: 'হোম' },
  { href: '/admission', label: 'ভর্তির তথ্য' },
  { href: '/success', label: 'সাফল্য' },
  { href: '/results', label: 'রেজাল্ট' },
  { href: '/apply', label: 'আবেদন করুন' },
];

export default function Header() {
  const pathname = usePathname();
  return (
    <header>
      <div className="header-in">
        <Link href="/" aria-label="হোম">
          <img className="logo-sm" src={asset('/assets/logo.jpg')} alt="হা-মীম স্কুল লোগো" />
        </Link>
        <div className="school-name">লালমোহন হা-মীম রেসিডেনসিয়াল স্কুল এন্ড কলেজ</div>
        <a className="btn-call" href="tel:+8801736274180">
          📞 কল করুন
        </a>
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
    </header>
  );
}
