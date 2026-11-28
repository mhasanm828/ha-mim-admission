import './globals.css';
import Header from '../components/Header';
import Footer from '../components/Footer';
import StickyBar from '../components/StickyBar';
import Loader from '../components/Loader';
import ScrollFadeIn from '../components/ScrollFadeIn';
import { SCHOOL_NAME, asset } from '../lib/data';

export const metadata = {
  metadataBase: new URL('https://mhasanm828.github.io/ha-mim-admission/'),
  title: 'লালমোহন হা-মীম রেসিডেনসিয়াল স্কুল এন্ড কলেজ — ২০২৭ শিক্ষাবর্ষে ভর্তি চলছে',
  description:
    'লালমোহন হা-মীম রেসিডেনসিয়াল স্কুল এন্ড কলেজ, লালমোহন, ভোলা। ২০২৭ শিক্ষাবর্ষে ভর্তি চলছে — প্লে থেকে দ্বাদশ শ্রেণী পর্যন্ত। ভর্তির শেষ তারিখ ২০ ডিসেম্বর ২০২৬। SSC ২০২৬: ১০০% পাস, ২৫ জন A+। HSC ২০২৬: ভোলা জেলায় ১ম। যোগাযোগ: ০১৭৩৬-২৭৪১৮০।',
  openGraph: {
    type: 'website',
    url: 'https://mhasanm828.github.io/ha-mim-admission/',
    title: 'লালমোহন হা-মীম রেসিডেনসিয়াল স্কুল এন্ড কলেজ — ২০২৭ শিক্ষাবর্ষে ভর্তি চলছে',
    description:
      'লালমোহন হা-মীম রেসিডেনসিয়াল স্কুল এন্ড কলেজ, লালমোহন, ভোলা। ২০২৭ শিক্ষাবর্ষে ভর্তি চলছে — প্লে থেকে দ্বাদশ শ্রেণী পর্যন্ত। ভর্তির শেষ তারিখ ২০ ডিসেম্বর ২০২৬। SSC ২০২৬: ১০০% পাস, ২৫ জন A+। HSC ২০২৬: ভোলা জেলায় ১ম। ফরম পূরণ করুন — আমরাই আপনাকে কল দেবো।',
    images: ['https://mhasanm828.github.io/ha-mim-admission/assets/slider/slide-01.jpg'],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="bn">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <link rel="icon" href={asset('/assets/logo.jpg')} />
        <script
          dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }}
        />
      </head>
      <body>
        <Loader />
        <Header />
        <main>{children}</main>
        <Footer />
        <StickyBar />
        <ScrollFadeIn />
      </body>
    </html>
  );
}
