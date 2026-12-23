import { PHOTOS } from "./photos";

const img = (i: number): string => PHOTOS[i % PHOTOS.length].url;

export interface Article {
  id: string;
  slug: string;
  title: string;
  lang: "en" | "bn";
  category: string;
  excerpt: string;
  body: string[];
  image: string;
  date: string;
  readMins: number;
}

export const ARTICLES: Article[] = [
  {
    id: "first-week-japan", slug: "first-week-japan", title: "Your First Week in Japan: A Calm Route That Works", lang: "en", category: "Planning",
    excerpt: "Tokyo, Hakone, Kyoto and Osaka without rushing: a seven-day route built around trains, neighbourhoods and one restful morning.",
    body: [
      "Most first trips fail in the same way: too many cities, too little sleep. A calmer first week stays in two bases. Give Tokyo three nights, ride the shinkansen west with one night in Hakone or a long day there, then settle in Kyoto for three nights with an evening trip to Osaka for street food. You will see shrines, neon, mountains and old lanes without packing a suitcase every morning.",
      "In Tokyo, choose neighbourhoods rather than sights. Start early at Senso-ji in Asakusa before the crowds, walk the kitchenware street of Kappabashi, then cross the city to Meiji Jingu's forest and Harajuku's side streets. Another day belongs to Ueno's museums and Yanaka's temple lanes, where small shops and cats outnumber tour groups. Keep evenings loose: a department-store food hall, a neighbourhood ramen counter, a river walk.",
      "Hakone works best as a pause, not a checklist. Ride the mountain railway and ropeway if the weather is clear, look for Fuji from Lake Ashi, and soak in an onsen before dinner. If clouds hide the mountain, the open-air museum and a long bath still make the day worthwhile. Check the forecast the night before and swap Hakone with a Tokyo day if rain is certain.",
      "Kyoto rewards early starts. Fushimi Inari at dawn is a different place from Fushimi Inari at noon: cool air, empty torii tunnels, shopkeepers sweeping their steps. Give Arashiyama a morning, Higashiyama an evening, and leave one afternoon unplanned for Nishiki Market or a tea house you find by accident. Osaka is thirty minutes away when you want Dotonbori's neon and takoyaki straight off the griddle.",
      "Practicalities decide how the week feels. Carry a charged IC card for local trains, keep small cash for shrines and market stalls, and send big luggage between hotels with a delivery service so station stairs stay easy. Book popular trains and timed entries ahead, but leave gaps. Japan is at its best in the gaps: a vending-machine coffee by a canal, a shrine festival you did not know about, a bakery queue worth joining.",
    ],
    image: img(3), date: "2026-12-10", readMins: 6,
  },
  {
    id: "onsen-etiquette", slug: "onsen-etiquette", title: "Onsen Without Anxiety: A First-Timer's Guide", lang: "en", category: "Culture",
    excerpt: "Wash first, keep towels out of the water, and relax. Everything a nervous first-timer needs before a Japanese hot spring.",
    body: [
      "An onsen is a hot spring bath, and the rules are simpler than they look. You undress completely in the changing room, leave clothes and phone in a locker, and carry only a small towel. Swimwear is not worn in traditional baths. If that feels like a big step, many towns also have private family baths you can reserve, which follow the same washing rules with more privacy.",
      "Washing comes before soaking, always. Sit at a shower station, wash your whole body with soap, rinse every trace of it away, and only then enter the bath. The bath water is for soaking, not cleaning, and keeping it clean is the heart of onsen manners. Tie up long hair so it stays out of the water, and keep your small towel on your head or on the bath edge, never in the water.",
      "Enter slowly. Onsen water is often 40 to 42 degrees, hotter than most people expect, and a few minutes at a time is plenty. Sit, breathe, look at the garden or the steam, then step out to cool down and drink some water. Repeat as you like. Nobody is timing you, and leaving the bath to rest is part of the ritual, not a failure of it.",
      "Tattoos deserve a quick check before you go. Attitudes are changing, especially in cities and tourist towns, but some baths still restrict visible tattoos. Look for tattoo-friendly signs, ask at the front desk, or choose a private bath. A small cover sticker is accepted in some places. Asking politely in advance avoids an awkward moment at the door.",
      "Afterwards, dress slowly, drink something cold, and notice how quiet your shoulders feel. Milk or coffee milk from the vending machine is a beloved post-bath ritual. An onsen is not a test to pass; it is a warm room full of people doing the same simple thing. Wash well, soak gently, and you will fit right in.",
    ],
    image: img(10), date: "2026-12-12", readMins: 5,
  },
  {
    id: "shinkansen-guide", slug: "shinkansen-guide", title: "Shinkansen, Explained Simply", lang: "en", category: "Transport",
    excerpt: "Reserved or non-reserved, window or aisle, and why your bento matters: a plain guide to Japan's bullet trains.",
    body: [
      "The shinkansen network links most of Japan's big cities, and using it is easier than the station signs suggest. Buy a ticket at a machine or counter, or reserve through an app, then find your platform and car number on the departure board. Painted marks on the platform show exactly where each car stops. Trains are famously punctual, so arriving ten minutes early is comfortable, not excessive.",
      "Reserved seats cost a little more and guarantee your place, which matters on weekends, holidays and long rides to places like Kanazawa or Kagoshima. Non-reserved cars are first-come and fine for short hops between Kyoto and Osaka or Tokyo and Yokohama. On the Tokaido line, seats E and D face Mount Fuji between Tokyo and Nagoya; on a clear day, the view lasts only a few minutes, so keep your camera ready after Shin-Fuji station.",
      "Large luggage needs a reservation on Tokaido, Sanyo and Kyushu shinkansen: the oversized-baggage seats at the back of each car. If your suitcase is bigger than a cabin bag, reserve those seats or use a luggage delivery service between hotels. It costs about the price of a modest lunch and saves dragging bags through crowded stations.",
      "Food is part of the journey. Station shops sell ekiben, boxed meals that celebrate local specialities: beef tongue from Sendai, eel from Nagoya, crab from Toyama. Eating on the shinkansen is normal and welcomed, unlike local trains. Buy drinks before boarding, keep rubbish in the bag provided, and use the bins near the doors when you leave.",
      "When something goes wrong, staff fix it kindly. Missed your reserved train? Go to a ticket counter; reserved tickets can usually be changed once, and if the train has left, you can often ride a later non-reserved car the same day. Keep your ticket until you exit, follow the signs for transfers, and trust the system. It has been moving people smoothly since 1964.",
    ],
    image: img(17), date: "2026-12-14", readMins: 5,
  },
  {
    id: "japan-budget-bn", slug: "japan-budget-bn", title: "কম বাজেটে জাপান ভ্রমণ: বাস্তবসম্মত পরিকল্পনা", lang: "bn", category: "Planning",
    excerpt: "হোটেল, খাবার আর ট্রেনে কোথায় সাশ্রয় করবেন আর কোথায় নয় — বাংলাদেশি ভ্রমণকারীদের জন্য বাস্তব বাজেট গাইড।",
    body: [
      "জাপান মানেই অসম্ভব খরচ নয়। খরচ বাড়ে মূলত তিন জায়গায়: থাকা, দূরপাল্লার ট্রেন আর প্রতিদিনের খাবার। এই তিনটি আগে থেকে পরিকল্পনা করলে মাঝারি বাজেটেও আরামে ঘোরা যায়। টোকিও ও কিয়োটোতে স্টেশনের কাছাকাছি ব্যবসায়িক হোটেল বা ভালো মানের হোস্টেল বেছে নিন; শহরের কেন্দ্র থেকে দুই-তিন স্টেশন দূরে থাকলে ভাড়া অনেক কমে, কিন্তু যাতায়াতের সময় প্রায় একই থাকে।",
      "খাবারে সাশ্রয়ের সবচেয়ে ভালো উপায় হলো দুপুরের সেট মেনু। অনেক ভালো রেস্তোরাঁ দুপুরে একই খাবার রাতের চেয়ে অনেক কম দামে দেয়। কনভিনিয়েন্স স্টোরের ওনিগিরি, স্যান্ডউইচ আর বেন্টো সত্যিই ভালো মানের এবং সস্তা; সকালের নাস্তায় এগুলো ব্যবহার করলে প্রতিদিন ভালো টাকা বাঁচে। তবে প্রতিদিন শুধু সস্তা খাবার খাবেন না — এক-দুটি স্মরণীয় খাবারের জন্য বাজেট রাখুন, যেমন ওসাকায় তাকোয়াকি বা কিয়োটোতে মাচা মিষ্টি।",
      "ট্রেনের ক্ষেত্রে হিসাবটা সহজ: লম্বা দূরত্বে শিনকানসেন, শহরের ভেতরে আইসি কার্ড। সব জায়গায় রেল পাস লাভজনক নয়; আপনার রুটে মোট ভাড়া যোগ করে দেখুন পাসের দামের চেয়ে বেশি হয় কি না। টোকিও থেকে কিয়োটো একবার গেলে সাধারণত আলাদা টিকিটই সস্তা পড়ে। রাতের বাস আরও সস্তা, কিন্তু ঘুম নষ্ট হলে পরের দিনটা হারাবেন — সেটাও এক ধরনের খরচ।",
      "দর্শনীয় জায়গার অনেকগুলোই বিনামূল্যে: মন্দির প্রাঙ্গণ, পার্ক, পুরনো রাস্তা, বাজার। টিকিট লাগে এমন জায়গা প্রতিদিন এক-দুটির বেশি রাখবেন না। পানির বোতল সঙ্গে রাখুন, স্টেশনে পানি ভরার জায়গা খুঁজুন, আর ছোট নগদ টাকা রাখুন মন্দির ও ছোট দোকানের জন্য। কেনাকাটায় তাড়াহুড়া করবেন না; একই জিনিস বিমানবন্দর ছাড়া শহরের দোকানেও পাওয়া যায়।",
      "সবচেয়ে বড় সাশ্রয় হলো ধীরে ঘোরা। কম শহর, বেশি সময় — এতে ট্রেন ভাড়া কমে, ক্লান্তি কমে, আর জায়গাগুলো সত্যিই মনে থাকে। বাজেট মানে সবকিছুতে কাটছাঁট নয়; বাজেট মানে টাকাটা সেখানে খরচ করা যেখানে স্মৃতি তৈরি হয়।",
    ],
    image: img(24), date: "2026-12-16", readMins: 6,
  },
  {
    id: "winter-japan", slug: "winter-japan", title: "Japan in Winter: Snow Monkeys, Steam and Clear Skies", lang: "en", category: "Seasons",
    excerpt: "Winter is Japan's secret season: the clearest Fuji views, steaming onsen towns and festivals built from snow.",
    body: [
      "Ask frequent visitors their favourite season and many will say winter. The air turns dry and clear, Mount Fuji appears sharp against blue sky, and famous places empty out between the New Year holidays and spring. Tokyo and Kyoto are cold but manageable with a good coat, while the north and the mountains become true snow country.",
      "Nagano is winter's headline. At Jigokudani, wild snow monkeys soak in an outdoor hot spring while snow settles on their fur, a twenty-minute forest walk from the bus stop. Nearby onsen towns like Shibu and Yudanaka offer ryokan with private baths and kaiseki dinners. In Sapporo, the February Snow Festival fills Odori Park with sculptures the size of buildings, and the city's miso ramen tastes best with snow falling outside.",
      "Onsen towns glow in winter. Kusatsu's steaming yubatake, Ginzan's gas lamps in falling snow, Beppu's columns of vapour rising over the city: cold air makes the steam visible and the soak unforgettable. Book ryokan early for weekends, and remember that mountain roads can close in heavy snow, so build slack into travel days.",
      "Dress in layers you can remove indoors, because Japanese buildings and trains are heated generously. Uniqlo-style heat-tech basics, a windproof coat, gloves and shoes with grip will carry you through most days. Convenience stores sell hand warmers, hot drinks and everything else you forgot. Check train status on snowy mornings; delays happen, but information is clear and staff are helpful.",
      "Winter also brings seasonal food: crab in Hokkaido and the Sea of Japan coast, oysters in Hiroshima, hot pots everywhere, and strawberries at their sweetest. End a cold day with a steaming bowl of ramen or a convenience-store nikuman eaten on a quiet street. Japan in winter does not ask you to endure it. It invites you to warm up, slowly, in good company.",
    ],
    image: img(31), date: "2026-12-18", readMins: 5,
  },
  {
    id: "kyoto-neighbourhoods-bn", slug: "kyoto-neighbourhoods-bn", title: "কিয়োটোর পাড়া ধরে হাঁটা: ভিড় এড়িয়ে আসল শহর", lang: "bn", category: "Cities",
    excerpt: "আরাশিয়ামা আর গিওনের বাইরেও কিয়োটো আছে — ওহারা, ফুশিমি আর কামিগিওর শান্ত রাস্তায় হাঁটার গাইড।",
    body: [
      "কিয়োটোতে ভিড় এড়ানোর সবচেয়ে সহজ উপায় হলো সময় বদলানো, জায়গা নয়। ফুশিমি ইনারি ভোর ছয়টায় প্রায় ফাঁকা থাকে; লাল তোরি গেটের সুড়ঙ্গ দিয়ে হাঁটতে হাঁটতে শুনবেন পাখির ডাক আর দোকানদারদের ঝাড়ু দেওয়ার শব্দ। আরাশিয়ামার বাঁশবনেও একই কথা — সকাল আটটার আগে পৌঁছালে বাঁশের ফাঁকে আলো আর নীরবতা দুটোই পাবেন।",
      "শহরের উত্তরে ওহারা গ্রাম একদম অন্যরকম কিয়োটো। পাহাড়ের কোলে সানজেন-ইন মন্দির, শ্যাওলা ঢাকা বাগান, আর ছোট ছোট খামারঘর। বাসে প্রায় এক ঘণ্টা লাগে, কিন্তু সেই যাত্রাটাই শহর থেকে গ্রামে যাওয়ার গল্প। দুপুরে স্থানীয় সবজি দিয়ে তৈরি সাধারণ খাবার খেয়ে ধীরে ফিরুন; তাড়াহুড়ার কিছু নেই।",
      "ফুশিমি শুধু মন্দিরের জন্য নয়, সাকে তৈরির জন্যও বিখ্যাত। পুরনো গুদামঘরের রাস্তা ধরে হাঁটলে দেখবেন সাকে কারখানা, খালের ধারে নৌকা, আর ছোট ছোট টেস্টিং রুম। যারা মদ পান করেন না, তাদের জন্যও রাস্তাটা সুন্দর — শান্ত, পুরনো, আর পর্যটকের ভিড় থেকে দূরে। কাছেই আছে তেরাদায়া সরাইখানা, সামুরাই যুগের ইতিহাসের সাক্ষী।",
      "কামিগিও এলাকায় কিতানো তেনমানগু মন্দিরের আশেপাশে পুরনো কাঠের বাড়ি, ছোট ক্যাফে আর প্রতি মাসের ২৫ তারিখে বড় বাজার বসে। নিশিজিন এলাকায় তাঁতিদের পুরনো পাড়া, যেখানে কিমোনোর কাপড় বোনার ইতিহাস এখনো জীবন্ত। এসব জায়গায় টিকিটের লাইন নেই, আছে শুধু হাঁটার আনন্দ।",
      "কিয়োটোকে ভালোবাসতে হলে ধীর হতে হয়। প্রতিদিন একটি বড় জায়গা, একটি পাড়া, আর অনেকটা হাঁটা — এই ছন্দে শহরটা নিজে থেকে খুলে যায়। সন্ধ্যায় কামো নদীর ধারে বসুন, স্থানীয়দের মতো। সূর্য ডুবলে পাহাড়ের রঙ বদলায়, আর বুঝবেন কেন মানুষ হাজার বছর ধরে এই শহর ছেড়ে যায়নি।",
    ],
    image: img(38), date: "2026-12-20", readMins: 6,
  },
];
