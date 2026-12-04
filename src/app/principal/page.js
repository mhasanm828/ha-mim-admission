import Link from 'next/link';
import {
  PRINCIPAL_NAME,
  PRINCIPAL_TITLE,
  PRINCIPAL_MESSAGE,
  PRINCIPAL_SIGNATURE,
  asset,
} from '../../lib/data';

export const metadata = {
  title: 'অধ্যক্ষের বাণী | লালমোহন হা-মীম রেসিডেন্সিয়াল স্কুল এন্ড কলেজ',
  description:
    'অধ্যক্ষ মোঃ রুহুল আমিনের বাণী — লালমোহন হা-মীম রেসিডেন্সিয়াল স্কুল এন্ড কলেজ, লালমোহন, ভোলা।',
};

export default function PrincipalPage() {
  return (
    <section className="block fade-in">
      <div className="wrap">
        <h2 className="sec-title">অধ্যক্ষের বাণী</h2>
        <div className="principal-head">
          <img
            className="principal-photo"
            src={asset('/assets/principal.jpg')}
            alt={`অধ্যক্ষ ${PRINCIPAL_NAME}`}
          />
          <p className="principal-name">{PRINCIPAL_NAME}</p>
          <p className="principal-title">{PRINCIPAL_TITLE}</p>
        </div>
        <div className="principal-msg">
          {PRINCIPAL_MESSAGE.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>
        <p className="principal-sign">
          {PRINCIPAL_SIGNATURE}
          <br />
          {PRINCIPAL_TITLE}
        </p>
        <p className="teaser-more">
          <Link className="btn btn-blue" href="/admission">
            ভর্তির তথ্য দেখুন →
          </Link>
        </p>
      </div>
    </section>
  );
}
