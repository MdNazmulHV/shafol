# Shafol website

The current local build uses Node.js 22.23.5. Run `npm run dev` in the checkout and open <http://127.0.0.1:4173>. Use sample enquiries only. See [the local development guide](flagship/README.md) for verification and backend boundaries. No dependency installation is required for this build.

## Previous Vite site

The material below describes the earlier site and its setup. Use the guide above for the current implementation.
![Stars](https://img.shields.io/github/stars/MdNazmulHV/shafol) ![Last commit](https://img.shields.io/github/last-commit/MdNazmulHV/shafol)

![Shafol preview](docs/preview.png)

টাঙ্গাইলের যে দোকানের ওয়েবসাইট নেই, তাকে অনলাইনে আনা: আগে ডেমো দেখে সিদ্ধান্ত, পছন্দ হলে তবেই কাজ।

লাইভ সাইট: https://shafol.dpdns.org

## VS Code থেকে চালানো (নিজের কম্পিউটারে)

### প্রথমবার সেটআপ

```bash
# 1. VS Code খুলে Terminal > New Terminal
git clone https://github.com/MdNazmulHV/shafol.git
cd shafol

# 2. প্যাকেজ ইনস্টল (প্রথমবার একবারই)
npm install

# 3. ফর্মের জন্য Supabase চাবি বসানো
cp .env.example .env
# .env ফাইলটা খুলে VITE_SUPABASE_ANON_KEY-এর জায়গায় আসল চাবিটা বসাও
# চাবিটা পাবা: https://vercel.com/md-nazmul-hasan-bhuiyan-s-projects/shafol/settings/environment-variables
# (VITE_SUPABASE_ANON_KEY লাইনের চোখের আইকনে ক্লিক করলেই দেখা যাবে)
```

### প্রতিদিন এডিট করা

```bash
# লোকাল সার্ভার চালাও: ব্রাউজারে http://localhost:5173 খুলবে
npm run dev
```

VS Code-এ ফাইল বদলালেই ব্রাউজারে সাথে সাথে বদলে যাবে। সেভ করার দরকার নেই, `Ctrl+S` দিলেই আপডেট হবে।

### GitHub-এ পুশ করা (VS Code থেকেই)

1. বাঁদিকের Source Control আইকনে ক্লিক করো (বা `Ctrl+Shift+G`)
2. বদলানো ফাইলগুলো দেখাবে: `+` চাপ দিয়ে Stage করো
3. উপরে মেসেজ লিখো (যেমন: "হোমপেজের লেখা বদলালাম")
4. `Commit` চাপো, তারপর `Sync Changes` / `Push` চাপো
5. পুশ হলেই Vercel নিজে নিজে নতুন সাইট বানিয়ে https://shafol.dpdns.org-এ লাইভ করে দেবে (১-২ মিনিট লাগে)

## ফাইলগুলো কোথায়

- `src/pages/`: ১০টা পেজ: Home, Services, Pricing, Work, About, Faq, Contact, Privacy, Terms
- `src/components/`: Header, Footer, Logo, PhoneMockup, WhatsAppFloat, BigCTA
- `src/constants.ts`: ফোন নম্বর, WhatsApp, Facebook লিংক, ঠিকানা, পরিসংখ্যান
- `src/lib/supabase.ts`: ফর্মের ডাটা Supabase-এ যায়
- `public/logo.jpg`: আসল লোগো (পুরো), `public/logo-mark.png`: লোগোর মার্ক (হেডার/ফেভিকন)
- `index.html`: টাইটেল, ফন্ট, ফেভিকন

## নিয়ম

- বাংলা বানান: **সফল** (স দিয়ে, শ দিয়ে না)
- লোগো সবসময় ছোট, উপরে ডানে
- কোনো AI-slop না: ভারী অ্যানিমেশন, পার্টিকল, ফ্লিপ কার্ড নিষেধ
- দাম বদলাতে হলে `src/pages/Pricing.tsx` আর `src/pages/Home.tsx`-এর দামের অংশ বদলাও
- ফোন/WhatsApp/Facebook বদলাতে হলে শুধু `src/constants.ts` বদলালেই পুরো সাইটে বদলে যাবে
