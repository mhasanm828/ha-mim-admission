import { StudentGrid } from '../../components/StudentGrid';
import { students } from '../../lib/data';

export const metadata = {
  title: 'সাফল্য | লালমোহন হা-মীম রেসিডেন্সিয়াল স্কুল এন্ড কলেজ',
  description:
    '২০২৫ সালের এসএসসিতে ১৭ জন শিক্ষার্থী বৃত্তি অর্জন করেছে। ২০২৫ শিক্ষাবর্ষে ৭ জন শিক্ষার্থী নটরডেম কলেজের লিখিত পরীক্ষায় উত্তীর্ণ, ৫ জন চূড়ান্ত ভর্তি। ২০২৬-২৭ শিক্ষাবর্ষে ৮ জন নটরডেম ও সেন্ট জোসেফ কলেজে চান্স পেয়েছে।',
};

export default function SuccessPage() {
  const ssc = students.ssc_scholarship_2025;
  const ndc25 = students.notre_dame_2025;
  const ndc26 = students.notre_dame_st_joseph_2026;
  const admitted = ndc25.students.filter((s) => s.status === 'admitted');
  const writtenOnly = ndc25.students.filter((s) => s.status === 'written_only');

  return (
    <div className="wrap">
      <section className="success fade-in" id="ssc">
        <h2>{ssc.section_title}</h2>
        <p className="sec-note">এসএসসি ২০২৫</p>
        <div className="badge-wrap">
          <span className="count-badge">১৭ জন শিক্ষার্থী</span>
        </div>
        <StudentGrid students={ssc.students} />
      </section>

      <section className="success fade-in" id="ndc25">
        <h2>{ndc25.section_title}</h2>
        <p className="sec-note">
          ২০২৫ শিক্ষাবর্ষে নটরডেম কলেজের লিখিত পরীক্ষায় ৭ জন উত্তীর্ণ হয়, এর মধ্যে ৫ জন
          চূড়ান্ত ভর্তির সুযোগ পায়।
        </p>
        <h3 className="subhead">চূড়ান্ত ভর্তি — ৫ জন</h3>
        <StudentGrid students={admitted} />
        <h3 className="subhead">লিখিত পরীক্ষায় উত্তীর্ণ — ২ জন</h3>
        <StudentGrid students={writtenOnly} />
      </section>

      <section className="success fade-in" id="ndc26">
        <h2>{ndc26.section_title}</h2>
        <div className="badge-wrap">
          <span className="count-badge">০৮ জন শিক্ষার্থী</span>
        </div>
        {ndc26.groups.map((g) => (
          <div key={g.group}>
            <h3 className="subhead">{g.group}</h3>
            <StudentGrid students={g.students} />
          </div>
        ))}
      </section>
    </div>
  );
}
