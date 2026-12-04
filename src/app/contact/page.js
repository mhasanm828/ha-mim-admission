import Link from 'next/link';
import { ADDRESS, PHONE_MAIN, PHONE_MAIN_TEL, PHONE_2, PHONE_3, SITE_URL, MAP_URL, WA_URL, FB_URL, EIIN_CODE, SCHOOL_CODE, COLLEGE_CODE } from '../../lib/data';

export const metadata = {
  title: 'যোগাযোগ | লালমোহন হা-মীম রেসিডেন্সিয়াল স্কুল এন্ড কলেজ',
  description:
    'লালমোহন হা-মীম রেসিডেন্সিয়াল স্কুল এন্ড কলেজ, লালমোহন, ভোলা। ঠিকানা: ৮নং ওয়ার্ড, লালমোহন পৌরসভা, লালমোহন, ভোলা। ফোন: ০১৭৩৬-২৭৪১৮০।',
};

// Map embed via a search query for the school name — no coordinates invented.
const MAP_EMBED =
  'https://maps.google.com/maps?q=Lalmohan%20Ha-Mim%20Residential%20School%20and%20College%2C%20Lalmohan%2C%20Bhola&z=15&output=embed';

export default function ContactPage() {
  return (
    <section className="block fade-in">
      <div className="wrap">
        <h2 className="sec-title">যোগাযোগ</h2>
        <p className="sec-sub">ভর্তি ও যেকোনো তথ্যের জন্য সরাসরি যোগাযোগ করুন</p>

        <div className="contact-cards">
          <div className="contact-card">
            <h3>ঠিকানা</h3>
            <p>{ADDRESS}</p>
          </div>
          <div className="contact-card">
            <h3>ফোন নম্বর</h3>
            <p>
              <a href={`tel:${PHONE_MAIN_TEL}`}>{PHONE_MAIN}</a> (প্রধান)
              <br />
              <a href="tel:+8801757614106">{PHONE_2}</a>
              <br />
              <a href="tel:+8801741626047">{PHONE_3}</a>
            </p>
          </div>
          <div className="contact-card">
            <h3>প্রতিষ্ঠান কোড</h3>
            <p>
              EIIN: {EIIN_CODE}
              <br />
              স্কুল কোড: {SCHOOL_CODE}
              <br />
              কলেজ কোড: {COLLEGE_CODE}
            </p>
          </div>
          <div className="contact-card">
            <h3>অনলাইনে</h3>
            <p>
              <a href={SITE_URL} target="_blank" rel="noopener">
                www.lhmrschoolandcollege.edu.bd
              </a>
            </p>
            <div className="contact-btns">
              <a className="btn btn-red" href={`tel:${PHONE_MAIN_TEL}`}>
                📞 কল করুন
              </a>
              <a className="btn btn-wa" href={WA_URL} target="_blank" rel="noopener">
                WhatsApp করুন
              </a>
              <a className="btn btn-fb" href={FB_URL} target="_blank" rel="noopener">
                Facebook পেজ
              </a>
            </div>
          </div>
        </div>

        <h3 className="subhead">ম্যাপে স্কুলের অবস্থান</h3>
        <div className="map-wrap">
          <iframe
            title="লালমোহন হা-মীম রেসিডেন্সিয়াল স্কুল এন্ড কলেজ — গুগল ম্যাপ"
            src={MAP_EMBED}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
        <p className="map-link">
          <a className="btn btn-white" href={MAP_URL} target="_blank" rel="noopener">
            🗺️ ম্যাপে দেখুন
          </a>
        </p>
        <p className="apply-alt">
          <Link href="/apply">ভর্তির জন্য আবেদন করুন →</Link>
        </p>
      </div>
    </section>
  );
}
