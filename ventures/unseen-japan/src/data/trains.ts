export interface Train {
  id: string;
  name: string;
  line: string;
  from: string;
  to: string;
  duration: string;
  fareYen: number;
  frequency: string;
  notes: string;
}

// Typical journey times and reserved-seat fares; check current timetables before travel.
export const TRAINS: Train[] = [
  { id: "tokyo-kyoto-nozomi", name: "Nozomi", line: "Tokaido Shinkansen", from: "Tokyo", to: "Kyoto", duration: "about 2h 15m", fareYen: 14170, frequency: "every 10-20 minutes", notes: "Fastest Tokaido service; fare is a typical reserved-seat estimate." },
  { id: "tokyo-osaka-nozomi", name: "Nozomi", line: "Tokaido Shinkansen", from: "Tokyo", to: "Shin-Osaka", duration: "about 2h 30m", fareYen: 14720, frequency: "every 10-20 minutes", notes: "Typical reserved-seat fare estimate; Hikari and Kodama are slower." },
  { id: "tokyo-nagoya-nozomi", name: "Nozomi", line: "Tokaido Shinkansen", from: "Tokyo", to: "Nagoya", duration: "about 1h 40m", fareYen: 11300, frequency: "every 10-20 minutes", notes: "Typical reserved-seat fare estimate." },
  { id: "tokyo-hiroshima-nozomi", name: "Nozomi", line: "Tokaido / Sanyo Shinkansen", from: "Tokyo", to: "Hiroshima", duration: "about 4h", fareYen: 19440, frequency: "hourly or better", notes: "Through service via Shin-Osaka; typical fare estimate." },
  { id: "tokyo-hakata-nozomi", name: "Nozomi", line: "Tokaido / Sanyo Shinkansen", from: "Tokyo", to: "Hakata (Fukuoka)", duration: "about 5h", fareYen: 23190, frequency: "hourly or better", notes: "Longest classic Nozomi run; typical fare estimate, flying can be faster." },
  { id: "shin-osaka-hiroshima", name: "Sakura / Hikari", line: "Sanyo Shinkansen", from: "Shin-Osaka", to: "Hiroshima", duration: "about 1h 30m", fareYen: 10720, frequency: "several per hour", notes: "Typical reserved-seat fare estimate." },
  { id: "hiroshima-hakata", name: "Sakura / Kodama", line: "Sanyo Shinkansen", from: "Hiroshima", to: "Hakata (Fukuoka)", duration: "about 1h 5m", fareYen: 8870, frequency: "several per hour", notes: "Typical reserved-seat fare estimate." },
  { id: "hakata-kagoshima-sakura", name: "Sakura / Mizuho", line: "Kyushu Shinkansen", from: "Hakata (Fukuoka)", to: "Kagoshima-Chuo", duration: "about 1h 20m", fareYen: 10760, frequency: "about hourly", notes: "Mizuho is fastest; typical fare estimate." },
  { id: "hakata-kumamoto", name: "Sakura / Tsubame", line: "Kyushu Shinkansen", from: "Hakata (Fukuoka)", to: "Kumamoto", duration: "about 40m", fareYen: 5300, frequency: "several per hour", notes: "Typical reserved-seat fare estimate." },
  { id: "tokyo-sendai-hayabusa", name: "Hayabusa", line: "Tohoku Shinkansen", from: "Tokyo", to: "Sendai", duration: "about 1h 30m", fareYen: 11410, frequency: "several per hour", notes: "All-reserved service; typical fare estimate." },
  { id: "tokyo-shin-aomori-hayabusa", name: "Hayabusa", line: "Tohoku Shinkansen", from: "Tokyo", to: "Shin-Aomori", duration: "about 3h 5m", fareYen: 17670, frequency: "about hourly", notes: "All-reserved; typical fare estimate. Connect for Hokkaido." },
  { id: "tokyo-shin-hakodate-hayabusa", name: "Hayabusa", line: "Tohoku / Hokkaido Shinkansen", from: "Tokyo", to: "Shin-Hakodate-Hokuto", duration: "about 4h", fareYen: 23600, frequency: "several per day", notes: "Through the Seikan Tunnel; typical fare estimate, then limited express to Sapporo." },
  { id: "tokyo-morioka-hayabusa", name: "Hayabusa", line: "Tohoku Shinkansen", from: "Tokyo", to: "Morioka", duration: "about 2h 10m", fareYen: 14480, frequency: "several per hour", notes: "Typical reserved-seat fare estimate." },
  { id: "tokyo-akita-komachi", name: "Komachi", line: "Akita Shinkansen", from: "Tokyo", to: "Akita", duration: "about 3h 50m", fareYen: 17910, frequency: "about hourly", notes: "Coupled with Hayabusa to Morioka; typical fare estimate." },
  { id: "tokyo-yamagata-tsubasa", name: "Tsubasa", line: "Yamagata Shinkansen", from: "Tokyo", to: "Yamagata", duration: "about 2h 45m", fareYen: 12530, frequency: "about hourly", notes: "Mini-shinkansen beyond Fukushima; typical fare estimate." },
  { id: "tokyo-kanazawa-kagayaki", name: "Kagayaki", line: "Hokuriku Shinkansen", from: "Tokyo", to: "Kanazawa", duration: "about 2h 30m", fareYen: 14380, frequency: "about hourly", notes: "Fastest Hokuriku service; typical fare estimate." },
  { id: "tokyo-nagano-asama", name: "Asama", line: "Hokuriku Shinkansen", from: "Tokyo", to: "Nagano", duration: "about 1h 20m", fareYen: 8340, frequency: "several per hour", notes: "Typical reserved-seat fare estimate; Hakutaka continues to Kanazawa." },
  { id: "tokyo-niigata-toki", name: "Toki", line: "Joetsu Shinkansen", from: "Tokyo", to: "Niigata", duration: "about 2h", fareYen: 10760, frequency: "about hourly", notes: "Typical reserved-seat fare estimate." },
  { id: "tokyo-echigo-yuzawa-tanigawa", name: "Tanigawa", line: "Joetsu Shinkansen", from: "Tokyo", to: "Echigo-Yuzawa", duration: "about 1h 15m", fareYen: 7130, frequency: "several per hour in season", notes: "Ski-season favourite; typical fare estimate." },
  { id: "nagoya-takayama-hida", name: "Limited Express Hida", line: "Takayama Main Line", from: "Nagoya", to: "Takayama", duration: "about 2h 20m", fareYen: 6140, frequency: "about hourly", notes: "Scenic river valleys; typical reserved-seat fare estimate." },
  { id: "kyoto-osaka-special-rapid", name: "Special Rapid", line: "JR Kyoto Line (Tokaido Main Line)", from: "Kyoto", to: "Osaka", duration: "about 29m", fareYen: 580, frequency: "every 15 minutes", notes: "Ordinary fare estimate; no reservation needed." },
  { id: "osaka-nara-yamatoji", name: "Yamatoji Rapid", line: "Yamatoji Line", from: "Osaka", to: "Nara", duration: "about 50m", fareYen: 820, frequency: "several per hour", notes: "Ordinary fare estimate; Kintetsu is an alternative." },
  { id: "tokyo-kamakura-yokosuka", name: "Yokosuka Line", line: "JR Yokosuka Line", from: "Tokyo", to: "Kamakura", duration: "about 55m", fareYen: 950, frequency: "several per hour", notes: "Ordinary fare estimate; change at Ofuna for some services." },
  { id: "tokyo-nikko-spacia", name: "Spacia / Spacia X", line: "Tobu Nikko Line", from: "Asakusa (Tokyo)", to: "Tobu-Nikko", duration: "about 1h 50m", fareYen: 3350, frequency: "several per day", notes: "All-reserved limited express; typical fare estimate." },
  { id: "sapporo-hakodate-hokuto", name: "Limited Express Hokuto", line: "JR Hokkaido (Chitose / Muroran / Hakodate lines)", from: "Sapporo", to: "Hakodate", duration: "about 3h 40m", fareYen: 8910, frequency: "several per day", notes: "Typical reserved-seat fare estimate; coastal scenery." },
  { id: "hakata-beppu-sonic", name: "Limited Express Sonic", line: "Nippo Main Line", from: "Hakata (Fukuoka)", to: "Beppu", duration: "about 2h", fareYen: 6050, frequency: "about hourly", notes: "Typical reserved-seat fare estimate." },
  { id: "hakata-nagasaki-relay-kamome", name: "Relay Kamome + Kamome", line: "Nagasaki Main Line / Nishi Kyushu Shinkansen", from: "Hakata (Fukuoka)", to: "Nagasaki", duration: "about 1h 30m", fareYen: 6050, frequency: "about hourly", notes: "Change at Takeo-Onsen; typical fare estimate." },
  { id: "okayama-matsuyama-shiokaze", name: "Limited Express Shiokaze", line: "Yosan Line", from: "Okayama", to: "Matsuyama", duration: "about 2h 40m", fareYen: 6830, frequency: "about hourly", notes: "Crosses the Seto Ohashi Bridge; typical fare estimate." },
];
