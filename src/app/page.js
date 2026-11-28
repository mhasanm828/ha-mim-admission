import Link from 'next/link';
import Slider from '../components/Slider';
import Facilities from '../components/Facilities';
import ResultsTable from '../components/ResultsTable';
import { StudentGrid } from '../components/StudentGrid';
import {
  SCHOOL_NAME,
  MOTTO,
  LAST_DATE,
  FAQS,
  PHONE_MAIN,
  PHONE_MAIN_TEL,
  ADDRESS,
  WA_URL,
  PRINCIPAL_NAME,
  PRINCIPAL_TEASER,
  asset,
  students,
} from '../lib/data';

export const metadata = {
  title: 'লালমোহন হা-মীম রেসিডেনসিয়াল স্কুল এন্ড কলেজ — ২০২৭ শিক্ষাবর্ষে ভর্তি চলছে',
  description:
    'লালমোহন হা-মীম রেসিডেনসিয়াল স্কুল এন্ড কলেজ, লালমোহন, ভোলা। ২০২৭ শিক্ষাবর্ষে ভর্তি চলছে — প্লে থেকে দ্বাদশ শ্রেণী পর্যন্ত। ভর্তির শেষ তারিখ ২০ ডিসেম্বর ২০২৬। SSC ২০২৬: ১০০% পাস, ২৫ জন A+। HSC ২০২৬: ভোলা জেলায় ১ম।',
};

export default function HomePage() {
  const latest = students.notre_dame_st_joseph_2026;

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
        <p className="hero-info">প্লে থেকে দ্বাদশ শ্রেণী পর্যন্ত ভর্তি চলছে — সরাসরি প্রতিষ্ঠানে গিয়ে ভর্তি হতে হবে।</p>
        <div className="hero-btns">
          <Link className="btn btn-blue" href="/success">
            সাফল্য দেখুন →
          </Link>
          <Link className="btn btn-red" href="/admission">
            ভর্তি চলছে
          </Link>
        </div>
        <p className="hero-call">
          অথবা কল করুন:{' '}
          <a href={`tel:${PHONE_MAIN_TEL}`}>{PHONE_MAIN}</a>
        </p>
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

      <section className="block fade-in" id="results-teaser">
        <div className="wrap">
          <h2 className="sec-title">বিগত বছরের সাফল্য</h2>
          <p className="sec-sub">২০২১–২০২৫: প্রতি বছর ১০০% পাস</p>
          <ResultsTable limit={3} hideSource />
          <p className="teaser-more">
            <Link className="btn btn-blue" href="/results">
              বিস্তারিত দেখুন →
            </Link>
          </p>
        </div>
      </section>

      <section className="success fade-in" id="success-teaser">
        <div className="wrap">
          <h2>{latest.section_title}</h2>
          <p className="sec-note">সর্বশেষ সাফল্য — ২০২৬-২৭ শিক্ষাবর্ষ</p>
          <div className="badge-wrap">
            <span className="count-badge">০৮ জন শিক্ষার্থী</span>
          </div>
          {latest.groups.map((g) => (
            <div key={g.group}>
              <h3 className="subhead">{g.group}</h3>
              <StudentGrid students={g.students.slice(0, 3)} />
            </div>
          ))}
          <p className="teaser-more">
            <Link className="btn btn-blue" href="/success">
              সব সাফল্য দেখুন →
            </Link>
          </p>
        </div>
      </section>

      <section className="block fade-in principal-teaser" id="principal-teaser">
        <div className="wrap">
          <h2 className="sec-title">অধ্যক্ষের বাণী</h2>
          <img
            className="principal-photo"
            src={asset('/assets/principal.jpg')}
            alt={`অধ্যক্ষ ${PRINCIPAL_NAME}`}
          />
          <p className="principal-teaser-name">
            {PRINCIPAL_NAME} — অধ্যক্ষ
          </p>
          <p className="principal-teaser-text">{PRINCIPAL_TEASER}</p>
          <p className="teaser-more">
            <Link className="btn btn-blue" href="/principal">
              পুরোটা পড়ুন →
            </Link>
          </p>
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
              বিস্তারিত দেখুন →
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

      <section className="contact-strip fade-in">
        <div className="wrap">
          <div>
            <h2>যোগাযোগ</h2>
            <p>
              {ADDRESS}
              <br />
              <a href={`tel:${PHONE_MAIN_TEL}`}>{PHONE_MAIN}</a>
            </p>
          </div>
          <Link className="btn btn-white" href="/contact">
            যোগাযোগ →
          </Link>
        </div>
      </section>
    </>
  );
}
