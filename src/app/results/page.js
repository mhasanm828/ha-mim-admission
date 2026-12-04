import ResultsTable from '../../components/ResultsTable';

export const metadata = {
  title: 'বিগত বছরের সাফল্য — রেজাল্ট | লালমোহন হা-মীম রেসিডেন্সিয়াল স্কুল এন্ড কলেজ',
  description:
    '২০২১–২০২৫: প্রতি বছর ১০০% পাস। এসএসসি ও এইচএসসি পরীক্ষায় পরীক্ষার্থী, A+ ও পাসের হারের টেবিল — বিদ্যালয়ের প্রসপেক্টাস থেকে।',
};

export default function ResultsPage() {
  return (
    <section className="block fade-in" id="results">
      <div className="wrap">
        <h2 className="sec-title">বিগত বছরের সাফল্য</h2>
        <p className="sec-sub">২০২১–২০২৫: প্রতি বছর ১০০% পাস</p>
        <ResultsTable />
      </div>
    </section>
  );
}
