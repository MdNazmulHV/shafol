export const FACEBOOK_URL = 'https://www.facebook.com/shafolbd';
export const LINKEDIN_URL = 'https://www.linkedin.com/company/shafol';
export const FACEBOOK_PAGE_NAME = 'সফল Shafol';

export const WHATSAPP_NUMBER = '8801521749687';
export const WHATSAPP_DISPLAY = '01521-749687';
export const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}`;

export function waLink(message?: string): string {
  if (!message) return WHATSAPP_LINK;
  return `${WHATSAPP_LINK}?text=${encodeURIComponent(message)}`;
}

export const FOUNDER_NAME = 'মোঃ নাজমুল হাসান ভূঁইয়া';
export const FOUNDER_NAME_EN = 'Md. Nazmul Hasan Bhuiyan';
export const ADDRESS = 'টাঙ্গাইল সদর, টাঙ্গাইল, বাংলাদেশ';
export const ADDRESS_EN = 'Tangail Sadar, Tangail, Bangladesh';
export const HOURS = 'সোমবার থেকে শুক্রবার সকাল ৯টা - বিকাল ৫টা, শনি ও রবিবার বন্ধ';
export const HOURS_EN = 'Monday to Friday 9 AM to 5 PM, Saturday and Sunday closed';

export const STAT_TOTAL = 300;
export const STAT_NO_SITE = 249;

export function toBn(n: number | string): string {
  const map = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
  return String(n).replace(/\d/g, (d) => map[Number(d)]);
}

export function formatBnPrice(n: number): string {
  return `৳${toBn(n.toLocaleString('en-US'))}`;
}
