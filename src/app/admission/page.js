import Link from 'next/link';
import Facilities from '../../components/Facilities';
import { DOCUMENTS, STEPS, PHONE_MAIN, PHONE_MAIN_TEL } from '../../lib/data';

export const metadata = {
  title: 'ভর্তির তথ্য — ২০২৭ শিক্ষাবর্ষ | লালমোহন হা-মীম রেসিডেন্সিয়াল স্কুল এন্ড কলেজ',
  description:
    '২০২৭ শিক্ষাবর্ষে ভর্তি চলছে — প্লে থেকে দ্বাদশ শ্রেণী পর্যন্ত। ইংলিশ ভার্সন: প্লে থেকে তৃতীয় শ্রেণি পর্যন্ত। সরাসরি প্রতিষ্ঠানে গিয়ে ভর্তি হতে হবে। কাগজপত্র ও প্রক্রিয়া দেখুন।',
};

export default function AdmissionPage() {
  return (
    <section className="block fade-in">
      <div className="wrap">
        <h2 className="sec-title">ভর্তির তথ্য — ২০২৭ শিক্ষাবর্ষ</h2>
        <p className="sec-sub">প্লে থেকে দ্বাদশ শ্রেণী পর্যন্ত ভর্তি চলছে।</p>
        <p className="sec-sub">ইংলিশ ভার্সন: প্লে থেকে তৃতীয় শ্রেণি পর্যন্ত।</p>
        <div className="admit-box">
          <h3 className="box-sub">ভর্তি প্রক্রিয়া</h3>
          <ol className="steps">
            {STEPS.map((s, i) => (
              <li key={s}>
                <b>{i + 1}.</b> {s}
              </li>
            ))}
          </ol>
          <h3 className="box-sub">ভর্তির জন্য যা যা লাগবে</h3>
          <ul className="docs">
            {DOCUMENTS.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
          <p className="docs-note">আরো কিছু প্রয়োজন হলে অফিস থেকে জানানো হবে।</p>
          <p>ফি ও বিস্তারিত জানতে কল করুন</p>
          <div className="hero-btns">
            <a className="btn btn-red" href={`tel:${PHONE_MAIN_TEL}`}>
              📞 কল করুন: {PHONE_MAIN}
            </a>
            <Link className="btn btn-wa" href="/apply">
              ✎ অনলাইনে আবেদন করুন
            </Link>
          </div>
          <Facilities />
        </div>
      </div>
    </section>
  );
}
