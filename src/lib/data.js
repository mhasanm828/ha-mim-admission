import studentsData from '../../students.json';

// Base path for GitHub Pages (/ha-mim-admission) — empty on Vercel.
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
export const asset = (p) => `${basePath}${p}`;

export const SCHOOL_NAME = 'লালমোহন হা-মীম রেসিডেনসিয়াল স্কুল এন্ড কলেজ';
export const MOTTO = '“শিক্ষা নিয়ে গড়ব দেশ, এগিয়ে যাবে বাংলাদেশ”';
export const PHONE_MAIN = '01736-274180';
export const PHONE_MAIN_TEL = '+8801736274180';
export const PHONE_2 = '01757-614106';
export const PHONE_3 = '01741-626047';
export const WA_URL = 'https://wa.me/8801736274180';
export const ADDRESS = '৮নং ওয়ার্ড, লালমোহন পৌরসভা, লালমোহন, ভোলা';
export const SITE_URL = 'https://www.lhmrschoolandcollege.edu.bd';
export const MAP_URL =
  'https://www.google.com/maps/search/?api=1&query=Lalmohan+Ha-Mim+Residential+School+and+College+Lalmohan+Bhola';
export const FB_URL = 'https://www.facebook.com/Lalmohan.Hamim.school';
export const LAST_DATE = '২০ ডিসেম্বর ২০২৬';

export const students = studentsData;

export const SLIDES = [
  { file: 'slide-01.jpg', alt: 'হা-মীম ক্যাম্পাস — দিনের দৃশ্য' },
  { file: 'slide-02.jpg', alt: 'হা-মীম ক্যাম্পাস — সূর্যাস্তের আকাশ' },
  { file: 'slide-03.jpg', alt: 'হা-মীম ক্যাম্পাস — শিক্ষার্থীদের সমাবেশ' },
  { file: 'slide-04.jpg', alt: 'হা-মীম ক্যাম্পাস — স্কুল বাস ও ভবন' },
  { file: 'slide-05.jpg', alt: 'হা-মীম ক্যাম্পাস' },
];

// Results table — from the school prospectus (page 10), zoom-verified.
// 2025 HSC row is blank in the prospectus (results not out at print time).
export const RESULTS_ROWS = [
  { year: '২০২৫', exam: 'এসএসসি', candidates: '১০৫', aplus: '৪৫', rate: '১০০%' },
  { year: '২০২৪', exam: 'এসএসসি', candidates: '১১৪', aplus: '৮৯', rate: '১০০%' },
  { year: '২০২৪', exam: 'এইচএসসি', candidates: '৪০', aplus: '৩৬', rate: '১০০%' },
  { year: '২০২৩', exam: 'এসএসসি', candidates: '৯৪', aplus: '২৯', rate: '১০০%' },
  { year: '২০২৩', exam: 'এইচএসসি', candidates: '১৮', aplus: '১৪', rate: '১০০%' },
  { year: '২০২২', exam: 'এসএসসি', candidates: '১০৭', aplus: '৯০', rate: '১০০%' },
  { year: '২০২২', exam: 'এইচএসসি', candidates: '২৮', aplus: '২০', rate: '১০০%' },
  { year: '২০২১', exam: 'এসএসসি', candidates: '১১৭', aplus: '১০১', rate: '১০০%' },
  { year: '২০২১', exam: 'এইচএসসি', candidates: '২৩', aplus: '২০', rate: '১০০%' },
];

export const FAQS = [
  {
    q: '২০২৭ শিক্ষাবর্ষে ভর্তি কি চলছে?',
    a: 'হ্যাঁ, ভর্তি চলছে। বিস্তারিত জানতে কল করুন: ০১৭৩৬-২৭৪১৮০।',
  },
  { q: 'ভর্তি ফি কত?', a: 'ফি ও বিস্তারিত জানতে কল করুন — ফোনেই জানানো হয়।' },
  { q: 'কোন কোন শ্রেণিতে ভর্তি নেওয়া হচ্ছে?', a: 'প্লে থেকে দ্বাদশ শ্রেণী পর্যন্ত ভর্তি চলছে।' },
  { q: 'ভর্তির শেষ তারিখ কবে?', a: 'ভর্তির শেষ তারিখ ২০ ডিসেম্বর ২০২৬।' },
  {
    q: 'ভর্তি প্রক্রিয়া কেমন?',
    a: 'সরাসরি প্রতিষ্ঠানে গিয়ে ভর্তি হতে হবে। প্রথমে অনলাইনে ফরম পূরণ করুন অথবা কল করুন, তারপর প্রয়োজনীয় কাগজপত্র নিয়ে প্রতিষ্ঠানে আসুন।',
  },
  { q: 'আবাসিক সুবিধা কি আছে?', a: 'হ্যাঁ, আবাসিক সুবিধা আছে।' },
  { q: 'স্কুলটি কোথায়?', a: '৮নং ওয়ার্ড, লালমোহন পৌরসভা, লালমোহন, ভোলা।' },
];

export const DOCUMENTS = [
  'জন্ম নিবন্ধন',
  'পাসপোর্ট সাইজ ছবি',
  'বাবা-মায়ের আইডি কার্ড',
  'আগের শ্রেণির মার্কশিট',
  'ভর্তি ফি',
];

export const STEPS = [
  'অনলাইনে ফরম পূরণ করুন অথবা কল করুন',
  'প্রয়োজনীয় কাগজপত্র নিয়ে সরাসরি প্রতিষ্ঠানে আসুন',
  'ভর্তি সম্পন্ন করুন',
];
