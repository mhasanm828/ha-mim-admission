import Link from 'next/link';
import { PHONE_MAIN_TEL } from '../lib/data';

export default function StickyBar() {
  return (
    <nav className="sticky-bar" aria-label="দ্রুত যোগাযোগ">
      <a className="bar-call" href={`tel:${PHONE_MAIN_TEL}`}>
        📞 কল করুন
      </a>
      <Link className="bar-apply" href="/apply">
        ✎ আবেদন করুন
      </Link>
    </nav>
  );
}
