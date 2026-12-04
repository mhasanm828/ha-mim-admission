import Link from 'next/link';
import { FB_URL, PHONE_2, PHONE_3, PHONE_MAIN, PHONE_MAIN_TEL } from '../lib/data';

export default function Footer() {
  return (
    <footer>
      <div className="foot-links">
        <Link href="/apply">ভর্তির জন্য আবেদন</Link>
        <Link href="/success">সাফল্য</Link>
        <Link href="/results">রেজাল্ট</Link>
        <Link href="/admission">ভর্তির তথ্য</Link>
        <Link href="/contact">যোগাযোগ</Link>
      </div>
      <div className="foot-phones">
        <a href={`tel:${PHONE_MAIN_TEL}`}>{PHONE_MAIN}</a>
        &nbsp;•&nbsp; <a href="tel:+8801757614106">{PHONE_2}</a>
        &nbsp;•&nbsp; <a href="tel:+8801741626047">{PHONE_3}</a>
      </div>
      <a className="foot-fb" href={FB_URL} target="_blank" rel="noopener">
        Facebook পেজ
      </a>
      <div className="foot-line">
        লালমোহন হা-মীম রেসিডেন্সিয়াল স্কুল এন্ড কলেজ &nbsp;•&nbsp; EIIN: 130678 &nbsp;•&nbsp;
        প্রতিষ্ঠিত ২০০৫
      </div>
    </footer>
  );
}
