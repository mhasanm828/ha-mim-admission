import Link from 'next/link';
import Slider from '../components/Slider';
import Facilities from '../components/Facilities';
import {
  SCHOOL_NAME,
  MOTTO,
  LAST_DATE,
  FAQS,
  PHONE_MAIN,
  PHONE_MAIN_TEL,
  PHONE_2,
  PHONE_3,
  ADDRESS,
  SITE_URL,
  MAP_URL,
  WA_URL,
  asset,
} from '../lib/data';

export const metadata = {
  title: 'লালমোহন হা-মীম রেসিডেনসিয়াল স্কুল এন্ড কলেজ — ২০২৭ শিক্ষাবর্ষে ভর্তি চলছে',
  description:
    'লালমোহন হা-মীম রেসিডেনসিয়াল স্কুল এন্ড কলেজ, লালমোহন, ভোলা। ২০২৭ শিক্ষাবর্ষে ভর্তি চলছে — প্লে থেকে দ্বাদশ শ্রেণী পর্যন্ত। ভর্তির শেষ তারিখ ২০ ডিসেম্বর ২০২৬। SSC ২০২৬: ১০০% পাস, ২৫ জন A+। HSC ২০২৬: ভোলা জেলায় ১ম।',
};

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <img className="logo-lg" src={asset('/assets/logo.jpg')} alt={`${SCHOOL_NAME}ের লোগো`} />
        <h1>{SCHOOL_NAME}</h1>
        <p className="motto">{MOTTO}</p>
        <div>
          <span className="badge">২০২৭ শিক্ষাবর্ষে ভর্তি চলছে</span>
        </div>
        <p className="hero-date">
          ভর্তির শেষ তারিখ: <b>{LAST_DATE}</b>
        </p>
        <div className="hero-btns">
          <a className="btn btn-red" href={`tel:${PHONE_MAIN_TEL}`}>
            📞 কল করুন: {PHONE_MAIN}
          </a>
          <a className="btn btn-wa" href={WA_URL} target="_blank" rel="noopener">
            WhatsApp করুন
          </a>
        </div>
      </section>

      <section className="slider-sec">
        <div className="wrap">
          <Slider />
        </div>
      </section>

      <section className="stats fade-in">
        <div className="stats-in">
          <div className="stat">
            <b>২০০৫</b>
            <span>প্রতিষ্ঠিত</span>
          </div>
          <div className="stat">
            <b>EIIN: 130678</b>
            <span>লালমোহন, ভোলা</span>
          </div>
          <div className="stat">
            <b>SSC ২০২৬: ১০০% পাস</b>
            <span>২৫ জন A+</span>
          </div>
          <div className="stat">
            <b>HSC ২০২৬: ভোলা জেলায় ১ম</b>
            <span>৯৫.৫৯% পাস</span>
          </div>
        </div>
      </section>

      <section className="admit-teaser fade-in">
        <div className="wrap">
          <h2 className="sec-title">ভর্তির তথ্য — ২০২৭ শিক্ষাবর্ষ</h2>
          <p className="sec-sub">প্লে থেকে দ্বাদশ শ্রেণী পর্যন্ত ভর্তি চলছে।</p>
          <p>
            <span className="last-date">
              ভর্তির শেষ তারিখ: <b>{LAST_DATE}</b>
            </span>
          </p>
          <div className="teaser-btns">
            <Link className="btn btn-red" href="/admission">
              ভর্তির তথ্য দেখুন →
            </Link>
            <Link className="btn btn-wa" href="/apply">
              ✎ আবেদন করুন
            </Link>
          </div>
        </div>
      </section>

      <section className="block fade-in">
        <div className="wrap">
          <h2 className="sec-title">আমাদের সুবিধা</h2>
          <p className="sec-sub">শিক্ষার্থীদের জন্য যা যা রয়েছে</p>
          <Facilities />
        </div>
      </section>

      <section className="block fade-in" id="faq">
        <div className="wrap">
          <h2 className="sec-title">সচরাচর জিজ্ঞাসা</h2>
          <p className="sec-sub">ভর্তি সম্পর্কে সাধারণ প্রশ্নের উত্তর</p>
          <div className="faq">
            {FAQS.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="contact fade-in" id="contact">
        <div className="wrap">
          <h2>যোগাযোগ</h2>
          <p>
            {ADDRESS}
            <br />
            <a className="tel" href={`tel:${PHONE_MAIN_TEL}`}>
              {PHONE_MAIN}
            </a>
            &nbsp;•&nbsp; <a className="tel" href="tel:+8801757614106">{PHONE_2}</a>
            &nbsp;•&nbsp; <a className="tel" href="tel:+8801741626047">{PHONE_3}</a>
            <br />
            <a className="site-link" href={SITE_URL} target="_blank" rel="noopener">
              www.lhmrschoolandcollege.edu.bd
            </a>
          </p>
          <div className="btns">
            <a className="btn btn-red" href={`tel:${PHONE_MAIN_TEL}`}>
              📞 কল করুন
            </a>
            <a className="btn btn-wa" href={WA_URL} target="_blank" rel="noopener">
              WhatsApp করুন
            </a>
            <a className="btn btn-white" href={MAP_URL} target="_blank" rel="noopener">
              🗺️ ম্যাপে দেখুন
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
