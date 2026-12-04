import ApplyForm from '../../components/ApplyForm';

export const metadata = {
  title: 'ভর্তির জন্য আবেদন করুন | লালমোহন হা-মীম রেসিডেন্সিয়াল স্কুল এন্ড কলেজ',
  description:
    'ফরমটি পূরণ করুন — আমরাই আপনাকে কল দিয়ে ভর্তির বিস্তারিত জানিয়ে দেবো। ভর্তি ফি, থাকা-খাওয়া ও ট্রান্সপোর্টের খরচ ফোনেই জানানো হয়।',
};

export default function ApplyPage() {
  return (
    <section className="block apply fade-in" id="apply">
      <div className="wrap">
        <h2 className="sec-title">ভর্তির জন্য আবেদন করুন</h2>
        <p className="sec-sub">
          ফরমটি পূরণ করুন — আমরাই আপনাকে কল দিয়ে ভর্তির বিস্তারিত জানিয়ে দেবো। ভর্তি ফি,
          থাকা-খাওয়া ও ট্রান্সপোর্টের খরচ ফোনেই জানানো হয়।
        </p>
        <ApplyForm />
      </div>
    </section>
  );
}
