// Demo sites live on Netlify (verified public, HTTP 200, 9 Dec 2026).
// Source files: ~/workspace/shafol-brand/demo-sites/<slug>/index.html
// Screenshots taken 9 Dec 2026, when the Work page thumbnails were made.
export const SADAIKHANA_URL = 'https://sadaikhana-demo.netlify.app';
export const MAMUN_MOTORS_URL = 'https://mamun-motors-demo.netlify.app';
export const KACCHI_DINE_URL = 'https://kacchi-dine-demo.netlify.app';
export const SUGANDHA_URL = 'https://sugandha-demo.netlify.app';
export const RED_QUEEN_URL = 'https://red-queen-demo.netlify.app';
export const FIZZHOUSE_URL = 'https://fizzhouse-demo.netlify.app';

export type Demo = {
  name: string;
  typeBn: string;
  typeEn: string;
  phone?: string;
  tel?: string;
  url: string;
  shot: string;
  shotAltBn: string;
  shotAltEn: string;
  noteBn?: string;
  noteEn?: string;
  shotDateBn?: string;
  shotDateEn?: string;
};

export const DEMOS: Demo[] = [
  {
    name: 'Sadaikhana',
    typeBn: 'মাছ, মাংস ও বাজার, হোম ডেলিভারি',
    typeEn: 'Fish, meat & groceries, home delivery',
    phone: '01795-351753',
    tel: '+8801795351753',
    url: SADAIKHANA_URL,
    shot: '/demo-sadaikhana.jpg',
    shotAltBn: 'সদাইখানার ডেমো ওয়েবসাইটের হোমপেজ',
    shotAltEn: 'Homepage of the Sadaikhana demo website',
  },
  {
    name: 'M/S. Mamun Motors',
    typeBn: 'অনুমোদিত ইয়ামাহা ডিলার',
    typeEn: 'Authorised Yamaha dealer',
    phone: '01616302539',
    tel: '+8801616302539',
    url: MAMUN_MOTORS_URL,
    shot: '/demo-mamun-motors.jpg',
    shotAltBn: 'মামুন মোটরসের ডেমো ওয়েবসাইটের হোমপেজ',
    shotAltEn: 'Homepage of the Mamun Motors demo website',
  },
  {
    name: 'Kacchi Dine',
    typeBn: 'বিরিয়ানি হাউস',
    typeEn: 'Biryani house',
    phone: '01810-190839',
    tel: '+8801810190839',
    url: KACCHI_DINE_URL,
    shot: '/demo-kacchi-dine.jpg',
    shotAltBn: 'কাচ্চি ডাইনের ডেমো ওয়েবসাইটের হোমপেজ',
    shotAltEn: 'Homepage of the Kacchi Dine demo website',
  },
  {
    name: 'Sugandha Restaurant',
    typeBn: 'রেস্তোরাঁ',
    typeEn: 'Restaurant',
    phone: '01780-452710',
    tel: '+8801780452710',
    url: SUGANDHA_URL,
    shot: '/demo-sugandha.jpg',
    shotAltBn: 'সুগন্ধা রেস্তোরাঁর ডেমো ওয়েবসাইটের হোমপেজ',
    shotAltEn: 'Homepage of the Sugandha demo website',
  },
  {
    name: 'Red Queen Beauty Parlour 2',
    typeBn: 'বিউটি পার্লার',
    typeEn: 'Beauty parlour',
    phone: '01319-601100',
    tel: '+8801319601100',
    url: RED_QUEEN_URL,
    shot: '/demo-red-queen.jpg',
    shotAltBn: 'রেড কুইন বিউটি পার্লার ২-এর ডেমো ওয়েবসাইটের হোমপেজ',
    shotAltEn: 'Homepage of the Red Queen demo website',
  },
  {
    name: 'FizzHouse',
    typeBn: 'কনসেপ্ট ডেমো, কাল্পনিক ক্রাফট সোডা ব্র্যান্ড',
    typeEn: 'Concept demo, fictional craft soda brand',
    url: FIZZHOUSE_URL,
    shot: '/demo-fizzhouse.jpg',
    shotAltBn: 'ফিজহাউসের কনসেপ্ট ডেমো ওয়েবসাইটের হোমপেজ',
    shotAltEn: 'Homepage of the FizzHouse concept demo website',
    noteBn: 'কাল্পনিক ব্র্যান্ডের কনসেপ্ট ডেমো, আমাদের ডিজাইন আর কাজের নমুনা।',
    noteEn: 'Concept demo of a fictional brand, a sample of our design and build.',
    shotDateBn: 'স্ক্রিনশট: ১০ ডিসেম্বর ২০২৬',
    shotDateEn: 'Screenshot: 10 December 2026',
  },
];
