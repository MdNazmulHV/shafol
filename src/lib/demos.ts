// Demo sites live on Netlify (verified public, HTTP 200, 9 Dec 2026).
// Source files: ~/workspace/shafol-brand/demo-sites/<slug>/index.html
// Screenshots taken 9 Dec 2026, when the Work page thumbnails were made.
export const SADAIKHANA_URL = 'https://sadaikhana-demo.vercel.app';
export const MAMUN_MOTORS_URL = 'https://mamun-motors-demo.vercel.app';
export const KACCHI_DINE_URL = 'https://kacchi-dine-demo.netlify.app';
export const SUGANDHA_URL = 'https://sugandha-demo.vercel.app';
export const RED_QUEEN_URL = 'https://red-queen-demo-eight.vercel.app';
export const FIZZHOUSE_URL = 'https://fizzhouse-demo.netlify.app';
export const SHUFFLE_LABS_URL = 'https://shuffle-labs-demo.vercel.app/';
export const KINETIQ_URL = 'https://kinetiq-three-delta.vercel.app/';
export const ORBIT_URL = 'https://orbit-inky-sigma.vercel.app/';
export const PAYLANE_URL = 'https://paylane-demo.vercel.app/';
export const NOVAMIND_URL = 'https://novamind-theta-one.vercel.app/';
export const SAGE_URL = 'https://sage-demo-dusky.vercel.app/';
export const QUEST_URL = 'https://quest-demo-three.vercel.app/';
export const CANVASLY_URL = 'https://canvasly-sigma.vercel.app/';
export const FLOWPAD_URL = 'https://flowpad-lac.vercel.app/';
export const VECTORLY_URL = 'https://vectorly-theta.vercel.app/';
export const LAUNCHLY_URL = 'https://launchly-ivory.vercel.app/';
export const DREAMFIELD_URL = 'https://dreamfield-steel.vercel.app/';
export const REELCRAFT_URL = 'https://reelcraft-blue.vercel.app/';
export const KEYFLOW_URL = 'https://keyflow-black.vercel.app/';
export const LOOPWORK_URL = 'https://loopwork-eight.vercel.app/';
export const TABLEWISE_URL = 'https://tablewise-amber.vercel.app/';
export const WEAVE_URL = 'https://weave-plum-one.vercel.app/';
export const SHOPBASE_URL = 'https://shopbase-mu.vercel.app/';
export const CODEBASE_URL = 'https://codebase-gray-iota.vercel.app/';
export const ARTBOARD_URL = 'https://artboard-bay.vercel.app/';
export const STAYNEST_URL = 'https://staynest-blond.vercel.app/';

/**
 * Community projects, kept separate from DEMOS so every count stays
 * honest: DEMOS is exactly the 27 labelled demo projects, and the
 * Work page ItemList total is COMMUNITY_PROJECTS.length + DEMOS.length
 * (2 + 27 = 29). ELS MBSTU is a real live site. Come For Road Child
 * MBSTU is a community project whose linked site is demo-labelled,
 * never presented as that organisation's official live website.
 */
export const ELS_URL = 'https://elsmbstu.qzz.io';
export const COME_FOR_ROAD_CHILD_URL =
  'https://come-for-road-child-mbstu-de-md-nazmul-hasan-bhuiyan-s-projects.vercel.app/';

export type CommunityProject = {
  name: string;
  url: string;
  status: 'real-live' | 'demo-labelled';
};

export const COMMUNITY_PROJECTS: CommunityProject[] = [
  { name: 'English Language Society of MBSTU', url: ELS_URL, status: 'real-live' },
  { name: 'Come For Road Child MBSTU', url: COME_FOR_ROAD_CHILD_URL, status: 'demo-labelled' },
];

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
};

export const DEMOS: Demo[] = [
  {
    name: 'TazaHaat',
    typeBn: 'মাছ, মাংস ও বাজার, হোম ডেলিভারি',
    typeEn: 'Fish, meat & groceries, home delivery',
    url: SADAIKHANA_URL,
    shot: '/demo-sadaikhana.jpg',
    shotAltBn: 'তাজাহাটের ডেমো ওয়েবসাইটের হোমপেজ',
    shotAltEn: 'Homepage of the TazaHaat demo website',
  },
  {
    name: 'M/S. Goti Motors',
    typeBn: 'মোটরসাইকেল ডিলার',
    typeEn: 'Motorcycle dealer',
    url: MAMUN_MOTORS_URL,
    shot: '/demo-mamun-motors.jpg',
    shotAltBn: 'গতি মোটরসের ডেমো ওয়েবসাইটের হোমপেজ',
    shotAltEn: 'Homepage of the Goti Motors demo website',
  },
  {
    name: 'Kacchi Adda',
    typeBn: 'বিরিয়ানি হাউস',
    typeEn: 'Biryani house',
    url: KACCHI_DINE_URL,
    shot: '/demo-kacchi-dine.jpg',
    shotAltBn: 'কাচ্চি আড্ডার ডেমো ওয়েবসাইটের হোমপেজ',
    shotAltEn: 'Homepage of the Kacchi Adda demo website',
  },
  {
    name: 'SwadGhar Restaurant',
    typeBn: 'রেস্তোরাঁ',
    typeEn: 'Restaurant',
    url: SUGANDHA_URL,
    shot: '/demo-sugandha.jpg',
    shotAltBn: 'স্বাদঘর রেস্টুরেন্টের ডেমো ওয়েবসাইটের হোমপেজ',
    shotAltEn: 'Homepage of the SwadGhar demo website',
  },
  {
    name: 'Alpona Beauty Parlour',
    typeBn: 'বিউটি পার্লার',
    typeEn: 'Beauty parlour',
    url: RED_QUEEN_URL,
    shot: '/demo-red-queen.jpg',
    shotAltBn: 'আলপনা বিউটি পার্লারের ডেমো ওয়েবসাইটের হোমপেজ',
    shotAltEn: 'Homepage of the Alpona demo website',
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
  },
  {
    name: 'Shuffle Labs',
    typeBn: 'এআই ল্যাব, চারটি অ্যাপ',
    typeEn: 'AI lab, four apps',
    url: SHUFFLE_LABS_URL,
    shot: '/demo-shuffle-labs.jpg',
    shotAltBn: 'শাফল ল্যাবসের কনসেপ্ট ডেমো ওয়েবসাইটের হোমপেজ',
    shotAltEn: 'Homepage of the Shuffle Labs concept demo website',
    noteBn: 'কাল্পনিক ব্র্যান্ডের কনসেপ্ট ডেমো, আমাদের ডিজাইন আর কাজের নমুনা।',
    noteEn: 'Concept demo of a fictional brand, a sample of our design and build.',
  },
  {
    name: 'Kinetiq',
    typeBn: 'মোশন লাইব্রেরি',
    typeEn: 'Motion library',
    url: KINETIQ_URL,
    shot: '/demo-kinetiq.jpg',
    shotAltBn: 'কিনেটিকের ডেমো ওয়েবসাইটের হোমপেজ',
    shotAltEn: 'Homepage of the Kinetiq demo website',
    noteBn: 'কাল্পনিক ব্র্যান্ডের কনসেপ্ট ডেমো, আমাদের ডিজাইন আর কাজের নমুনা।',
    noteEn: 'Concept demo of a fictional brand, a sample of our design and build.',
  },
  {
    name: 'Orbit',
    typeBn: 'প্রোডাক্ট প্ল্যানিং সফটওয়্যার',
    typeEn: 'Product planning SaaS',
    url: ORBIT_URL,
    shot: '/demo-orbit.jpg',
    shotAltBn: 'অরবিটের ডেমো ওয়েবসাইটের হোমপেজ',
    shotAltEn: 'Homepage of the Orbit demo website',
    noteBn: 'কাল্পনিক ব্র্যান্ডের কনসেপ্ট ডেমো, আমাদের ডিজাইন আর কাজের নমুনা।',
    noteEn: 'Concept demo of a fictional brand, a sample of our design and build.',
  },
  {
    name: 'Paylane',
    typeBn: 'পেমেন্ট প্ল্যাটফর্ম',
    typeEn: 'Payments platform',
    url: PAYLANE_URL,
    shot: '/demo-paylane.jpg',
    shotAltBn: 'পেলেনের ডেমো ওয়েবসাইটের হোমপেজ',
    shotAltEn: 'Homepage of the Paylane demo website',
    noteBn: 'কাল্পনিক ব্র্যান্ডের কনসেপ্ট ডেমো, আমাদের ডিজাইন আর কাজের নমুনা।',
    noteEn: 'Concept demo of a fictional brand, a sample of our design and build.',
  },
  {
    name: 'Novamind',
    typeBn: 'এআই গবেষণা ল্যাব',
    typeEn: 'AI research lab',
    url: NOVAMIND_URL,
    shot: '/demo-novamind.jpg',
    shotAltBn: 'নোভামাইন্ডের ডেমো ওয়েবসাইটের হোমপেজ',
    shotAltEn: 'Homepage of the Novamind demo website',
    noteBn: 'কাল্পনিক ব্র্যান্ডের কনসেপ্ট ডেমো, আমাদের ডিজাইন আর কাজের নমুনা।',
    noteEn: 'Concept demo of a fictional brand, a sample of our design and build.',
  },
  {
    name: 'Sage',
    typeBn: 'এআই সহকারী',
    typeEn: 'AI assistant',
    url: SAGE_URL,
    shot: '/demo-sage.jpg',
    shotAltBn: 'সেজের ডেমো ওয়েবসাইটের হোমপেজ',
    shotAltEn: 'Homepage of the Sage demo website',
    noteBn: 'কাল্পনিক ব্র্যান্ডের কনসেপ্ট ডেমো, আমাদের ডিজাইন আর কাজের নমুনা।',
    noteEn: 'Concept demo of a fictional brand, a sample of our design and build.',
  },
  {
    name: 'Quest',
    typeBn: 'এআই সার্চ',
    typeEn: 'AI search',
    url: QUEST_URL,
    shot: '/demo-quest.jpg',
    shotAltBn: 'কোয়েস্টের ডেমো ওয়েবসাইটের হোমপেজ',
    shotAltEn: 'Homepage of the Quest demo website',
    noteBn: 'কাল্পনিক ব্র্যান্ডের কনসেপ্ট ডেমো, আমাদের ডিজাইন আর কাজের নমুনা।',
    noteEn: 'Concept demo of a fictional brand, a sample of our design and build.',
  },
  {
    name: 'Canvasly',
    typeBn: 'ওয়েবসাইট বিল্ডার',
    typeEn: 'Website builder',
    url: CANVASLY_URL,
    shot: '/demo-canvasly.jpg',
    shotAltBn: 'ক্যানভাসলির ডেমো ওয়েবসাইটের হোমপেজ',
    shotAltEn: 'Homepage of the Canvasly demo website',
    noteBn: 'কাল্পনিক ব্র্যান্ডের কনসেপ্ট ডেমো, আমাদের ডিজাইন আর কাজের নমুনা।',
    noteEn: 'Concept demo of a fictional brand, a sample of our design and build.',
  },
  {
    name: 'Flowpad',
    typeBn: 'ওয়ার্কস্পেস ও নোট',
    typeEn: 'Workspace and notes',
    url: FLOWPAD_URL,
    shot: '/demo-flowpad.jpg',
    shotAltBn: 'ফ্লোপ্যাডের ডেমো ওয়েবসাইটের হোমপেজ',
    shotAltEn: 'Homepage of the Flowpad demo website',
    noteBn: 'কাল্পনিক ব্র্যান্ডের কনসেপ্ট ডেমো, আমাদের ডিজাইন আর কাজের নমুনা।',
    noteEn: 'Concept demo of a fictional brand, a sample of our design and build.',
  },
  {
    name: 'Vectorly',
    typeBn: 'ডিজাইন টুল',
    typeEn: 'Design tool',
    url: VECTORLY_URL,
    shot: '/demo-vectorly.jpg',
    shotAltBn: 'ভেক্টরলির ডেমো ওয়েবসাইটের হোমপেজ',
    shotAltEn: 'Homepage of the Vectorly demo website',
    noteBn: 'কাল্পনিক ব্র্যান্ডের কনসেপ্ট ডেমো, আমাদের ডিজাইন আর কাজের নমুনা।',
    noteEn: 'Concept demo of a fictional brand, a sample of our design and build.',
  },
  {
    name: 'Launchly',
    typeBn: 'ডেপ্লয় প্ল্যাটফর্ম',
    typeEn: 'Deploy platform',
    url: LAUNCHLY_URL,
    shot: '/demo-launchly.jpg',
    shotAltBn: 'লঞ্চলির ডেমো ওয়েবসাইটের হোমপেজ',
    shotAltEn: 'Homepage of the Launchly demo website',
    noteBn: 'কাল্পনিক ব্র্যান্ডের কনসেপ্ট ডেমো, আমাদের ডিজাইন আর কাজের নমুনা।',
    noteEn: 'Concept demo of a fictional brand, a sample of our design and build.',
  },
  {
    name: 'Dreamfield',
    typeBn: 'এআই ছবি স্টুডিও',
    typeEn: 'AI image studio',
    url: DREAMFIELD_URL,
    shot: '/demo-dreamfield.jpg',
    shotAltBn: 'ড্রিমফিল্ডের ডেমো ওয়েবসাইটের হোমপেজ',
    shotAltEn: 'Homepage of the Dreamfield demo website',
    noteBn: 'কাল্পনিক ব্র্যান্ডের কনসেপ্ট ডেমো, আমাদের ডিজাইন আর কাজের নমুনা।',
    noteEn: 'Concept demo of a fictional brand, a sample of our design and build.',
  },
  {
    name: 'Reelcraft',
    typeBn: 'এআই ভিডিও স্টুডিও',
    typeEn: 'AI video studio',
    url: REELCRAFT_URL,
    shot: '/demo-reelcraft.jpg',
    shotAltBn: 'রিলক্রাফটের ডেমো ওয়েবসাইটের হোমপেজ',
    shotAltEn: 'Homepage of the Reelcraft demo website',
    noteBn: 'কাল্পনিক ব্র্যান্ডের কনসেপ্ট ডেমো, আমাদের ডিজাইন আর কাজের নমুনা।',
    noteEn: 'Concept demo of a fictional brand, a sample of our design and build.',
  },
  {
    name: 'Keyflow',
    typeBn: 'লঞ্চার ও কমান্ড',
    typeEn: 'Launcher and commands',
    url: KEYFLOW_URL,
    shot: '/demo-keyflow.jpg',
    shotAltBn: 'কিফ্লোর ডেমো ওয়েবসাইটের হোমপেজ',
    shotAltEn: 'Homepage of the Keyflow demo website',
    noteBn: 'কাল্পনিক ব্র্যান্ডের কনসেপ্ট ডেমো, আমাদের ডিজাইন আর কাজের নমুনা।',
    noteEn: 'Concept demo of a fictional brand, a sample of our design and build.',
  },
  {
    name: 'Loopwork',
    typeBn: 'টিম চ্যাট',
    typeEn: 'Team chat',
    url: LOOPWORK_URL,
    shot: '/demo-loopwork.jpg',
    shotAltBn: 'লুপওয়ার্কের ডেমো ওয়েবসাইটের হোমপেজ',
    shotAltEn: 'Homepage of the Loopwork demo website',
    noteBn: 'কাল্পনিক ব্র্যান্ডের কনসেপ্ট ডেমো, আমাদের ডিজাইন আর কাজের নমুনা।',
    noteEn: 'Concept demo of a fictional brand, a sample of our design and build.',
  },
  {
    name: 'Tablewise',
    typeBn: 'নো কোড ডেটাবেস',
    typeEn: 'No code database',
    url: TABLEWISE_URL,
    shot: '/demo-tablewise.jpg',
    shotAltBn: 'টেবিলওয়াইজের ডেমো ওয়েবসাইটের হোমপেজ',
    shotAltEn: 'Homepage of the Tablewise demo website',
    noteBn: 'কাল্পনিক ব্র্যান্ডের কনসেপ্ট ডেমো, আমাদের ডিজাইন আর কাজের নমুনা।',
    noteEn: 'Concept demo of a fictional brand, a sample of our design and build.',
  },
  {
    name: 'Weave',
    typeBn: 'ভিজ্যুয়াল ওয়েবসাইট বিল্ডার',
    typeEn: 'Visual website builder',
    url: WEAVE_URL,
    shot: '/demo-weave.jpg',
    shotAltBn: 'উইভের ডেমো ওয়েবসাইটের হোমপেজ',
    shotAltEn: 'Homepage of the Weave demo website',
    noteBn: 'কাল্পনিক ব্র্যান্ডের কনসেপ্ট ডেমো, আমাদের ডিজাইন আর কাজের নমুনা।',
    noteEn: 'Concept demo of a fictional brand, a sample of our design and build.',
  },
  {
    name: 'Shopbase',
    typeBn: 'কমার্স প্ল্যাটফর্ম',
    typeEn: 'Commerce platform',
    url: SHOPBASE_URL,
    shot: '/demo-shopbase.jpg',
    shotAltBn: 'শপবেজের ডেমো ওয়েবসাইটের হোমপেজ',
    shotAltEn: 'Homepage of the Shopbase demo website',
    noteBn: 'কাল্পনিক ব্র্যান্ডের কনসেপ্ট ডেমো, আমাদের ডিজাইন আর কাজের নমুনা।',
    noteEn: 'Concept demo of a fictional brand, a sample of our design and build.',
  },
  {
    name: 'Codebase',
    typeBn: 'ডেভেলপার প্ল্যাটফর্ম',
    typeEn: 'Developer platform',
    url: CODEBASE_URL,
    shot: '/demo-codebase.jpg',
    shotAltBn: 'কোডবেজের ডেমো ওয়েবসাইটের হোমপেজ',
    shotAltEn: 'Homepage of the Codebase demo website',
    noteBn: 'কাল্পনিক ব্র্যান্ডের কনসেপ্ট ডেমো, আমাদের ডিজাইন আর কাজের নমুনা।',
    noteEn: 'Concept demo of a fictional brand, a sample of our design and build.',
  },
  {
    name: 'Artboard',
    typeBn: 'ডিজাইন স্টুডিও',
    typeEn: 'Design studio',
    url: ARTBOARD_URL,
    shot: '/demo-artboard.jpg',
    shotAltBn: 'আর্টবোর্ডের ডেমো ওয়েবসাইটের হোমপেজ',
    shotAltEn: 'Homepage of the Artboard demo website',
    noteBn: 'কাল্পনিক ব্র্যান্ডের কনসেপ্ট ডেমো, আমাদের ডিজাইন আর কাজের নমুনা।',
    noteEn: 'Concept demo of a fictional brand, a sample of our design and build.',
  },
  {
    name: 'Staynest',
    typeBn: 'ভ্রমণে থাকার জায়গা',
    typeEn: 'Travel stays',
    url: STAYNEST_URL,
    shot: '/demo-staynest.jpg',
    shotAltBn: 'স্টেনেস্টের ডেমো ওয়েবসাইটের হোমপেজ',
    shotAltEn: 'Homepage of the Staynest demo website',
    noteBn: 'কাল্পনিক ব্র্যান্ডের কনসেপ্ট ডেমো, আমাদের ডিজাইন আর কাজের নমুনা।',
    noteEn: 'Concept demo of a fictional brand, a sample of our design and build.',
  },
];
