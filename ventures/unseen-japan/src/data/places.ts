import { PHOTOS } from "./photos";

const img = (i: number): string => PHOTOS[i % PHOTOS.length].url;

export interface Place {
  id: string;
  name: string;
  prefecture: string;
  category: string;
  lat: number;
  lng: number;
  description: string;
  image: string;
  bestSeason: string;
}

export const PLACE_CATEGORIES: string[] = ["Beach & Islands", "Mountains & Falls", "Heritage", "City", "Nature", "Onsen"];

export const PLACES: Place[] = [
  { id: "shiretoko-peninsula", name: "Shiretoko Peninsula", prefecture: "Hokkaido", category: "Nature", lat: 44.1, lng: 145.2, description: "Drift-ice coast, bears and waterfalls at Hokkaido's wild north-eastern tip.", image: img(2), bestSeason: "Winter drift ice, summer hiking" },
  { id: "otaru-canal", name: "Otaru Canal", prefecture: "Hokkaido", category: "City", lat: 43.2, lng: 141.0, description: "Gas lamps and stone warehouses along a quiet canal, best at dusk.", image: img(7), bestSeason: "Year-round; February snow festival season" },
  { id: "oirase-gorge", name: "Oirase Gorge", prefecture: "Aomori", category: "Mountains & Falls", lat: 40.52, lng: 140.97, description: "A mossy stream walk of small waterfalls under beech and maple.", image: img(12), bestSeason: "Late spring green, October colour" },
  { id: "hirosaki-castle", name: "Hirosaki Castle", prefecture: "Aomori", category: "Heritage", lat: 40.61, lng: 140.46, description: "Castle keep inside one of Japan's great cherry-blossom parks.", image: img(17), bestSeason: "Late April blossom" },
  { id: "matsushima-bay", name: "Matsushima Bay", prefecture: "Miyagi", category: "Nature", lat: 38.37, lng: 141.07, description: "Pine-covered islets scattered across a calm bay near Sendai.", image: img(22), bestSeason: "Spring and autumn" },
  { id: "ginzan-onsen", name: "Ginzan Onsen", prefecture: "Yamagata", category: "Onsen", lat: 38.57, lng: 140.53, description: "Taisho-era ryokan along a river, gas lamps lit at dusk.", image: img(27), bestSeason: "Winter snow" },
  { id: "kakunodate", name: "Kakunodate", prefecture: "Akita", category: "Heritage", lat: 39.6, lng: 140.56, description: "Samurai district of black fences and weeping cherry trees.", image: img(32), bestSeason: "Late April blossom" },
  { id: "hiraizumi-chuson-ji", name: "Hiraizumi (Chuson-ji)", prefecture: "Iwate", category: "Heritage", lat: 38.99, lng: 141.1, description: "Golden Hall and temple gardens of a former northern capital.", image: img(37), bestSeason: "Spring and autumn" },
  { id: "ouchi-juku", name: "Ouchi-juku", prefecture: "Fukushima", category: "Heritage", lat: 37.33, lng: 139.86, description: "Thatched post-town street preserved from the Edo period.", image: img(42), bestSeason: "Winter snow, autumn" },
  { id: "hitachi-seaside-park", name: "Hitachi Seaside Park", prefecture: "Ibaraki", category: "Nature", lat: 36.4, lng: 140.59, description: "Rolling hills of nemophila in spring and kochia in autumn.", image: img(47), bestSeason: "Late April, mid-October" },
  { id: "nikko-toshogu", name: "Nikko Toshogu", prefecture: "Tochigi", category: "Heritage", lat: 36.76, lng: 139.6, description: "Ornate mausoleum shrine in towering cedar forest.", image: img(52), bestSeason: "Autumn colour, spring green" },
  { id: "kegon-falls", name: "Kegon Falls", prefecture: "Tochigi", category: "Mountains & Falls", lat: 36.74, lng: 139.5, description: "97-metre waterfall pouring from Lake Chuzenji.", image: img(57), bestSeason: "Autumn colour, winter ice" },
  { id: "kusatsu-onsen", name: "Kusatsu Onsen", prefecture: "Gunma", category: "Onsen", lat: 36.62, lng: 138.6, description: "Steaming yubatake field at the heart of a famous hot-spring town.", image: img(62), bestSeason: "Winter snow and steam" },
  { id: "kawagoe-kurazukuri-street", name: "Kawagoe Kurazukuri Street", prefecture: "Saitama", category: "Heritage", lat: 35.92, lng: 139.48, description: "Clay-walled warehouse street from Little Edo, full of sweet shops.", image: img(67), bestSeason: "Spring and autumn" },
  { id: "naritasan-shinshoji", name: "Naritasan Shinshoji", prefecture: "Chiba", category: "Heritage", lat: 35.79, lng: 140.32, description: "Vast temple complex and old pilgrim street near Narita Airport.", image: img(72), bestSeason: "New Year, autumn colour" },
  { id: "mount-nokogiri", name: "Mount Nokogiri", prefecture: "Chiba", category: "Mountains & Falls", lat: 35.16, lng: 139.84, description: "Saw-toothed ridge, giant stone Buddha and quarry cliffs over Tokyo Bay.", image: img(77), bestSeason: "Clear winter days" },
  { id: "senso-ji-asakusa", name: "Senso-ji, Asakusa", prefecture: "Tokyo", category: "Heritage", lat: 35.71, lng: 139.8, description: "Tokyo's oldest temple, through the great Kaminarimon gate.", image: img(82), bestSeason: "Year-round; early morning quietest" },
  { id: "shibuya-crossing", name: "Shibuya Crossing", prefecture: "Tokyo", category: "City", lat: 35.66, lng: 139.7, description: "The famous scramble crossing under giant screens.", image: img(87), bestSeason: "Year-round, evenings" },
  { id: "kamakura-great-buddha", name: "Kamakura Great Buddha", prefecture: "Kanagawa", category: "Heritage", lat: 35.32, lng: 139.54, description: "13th-century bronze Buddha seated in the open air at Kotoku-in.", image: img(92), bestSeason: "Hydrangea June, winter clarity" },
  { id: "hakone-and-lake-ashi", name: "Hakone and Lake Ashi", prefecture: "Kanagawa", category: "Nature", lat: 35.2, lng: 139.02, description: "Onsen town, ropeways and a lake with Fuji views on clear days.", image: img(97), bestSeason: "Clear winter mornings" },
  { id: "yokohama-minatomirai", name: "Yokohama Minatomirai", prefecture: "Kanagawa", category: "City", lat: 35.46, lng: 139.63, description: "Waterfront skyline, ferris wheel and harbour walks.", image: img(102), bestSeason: "Evenings year-round" },
  { id: "sado-island", name: "Sado Island", prefecture: "Niigata", category: "Beach & Islands", lat: 38.03, lng: 138.37, description: "Tub boats, gold-mine history and rugged Sea of Japan coast.", image: img(107), bestSeason: "Summer" },
  { id: "tateyama-kurobe-alpine-route", name: "Tateyama Kurobe Alpine Route", prefecture: "Toyama", category: "Mountains & Falls", lat: 36.58, lng: 137.62, description: "Mountain crossing with towering spring snow walls and Kurobe Dam.", image: img(112), bestSeason: "April to June snow walls" },
  { id: "kenrokuen-garden", name: "Kenrokuen Garden", prefecture: "Ishikawa", category: "Nature", lat: 36.56, lng: 136.66, description: "One of Japan's three great gardens, beside Kanazawa Castle.", image: img(117), bestSeason: "Winter snow, spring blossom" },
  { id: "tojinbo-cliffs", name: "Tojinbo Cliffs", prefecture: "Fukui", category: "Nature", lat: 36.24, lng: 136.13, description: "Columnar basalt cliffs dropping into the Sea of Japan.", image: img(122), bestSeason: "Sunset, winter waves" },
  { id: "chureito-pagoda", name: "Chureito Pagoda", prefecture: "Yamanashi", category: "Heritage", lat: 35.5, lng: 138.8, description: "Five-storey pagoda framing Mount Fuji, the classic postcard view.", image: img(127), bestSeason: "Clear winter mornings, blossom" },
  { id: "lake-kawaguchi", name: "Lake Kawaguchi", prefecture: "Yamanashi", category: "Nature", lat: 35.51, lng: 138.75, description: "Fuji reflected across the lake from its northern shore.", image: img(132), bestSeason: "Winter clarity, autumn colour" },
  { id: "jigokudani-monkey-park", name: "Jigokudani Monkey Park", prefecture: "Nagano", category: "Nature", lat: 36.73, lng: 138.46, description: "Wild snow monkeys soaking in an outdoor hot spring.", image: img(137), bestSeason: "Winter snow" },
  { id: "matsumoto-castle", name: "Matsumoto Castle", prefecture: "Nagano", category: "Heritage", lat: 36.24, lng: 137.97, description: "Black-and-white original castle keep against the Alps.", image: img(142), bestSeason: "Spring blossom" },
  { id: "kamikochi", name: "Kamikochi", prefecture: "Nagano", category: "Mountains & Falls", lat: 36.25, lng: 137.63, description: "Alpine valley of clear river, larch forest and jagged peaks.", image: img(147), bestSeason: "May to October" },
  { id: "shirakawa-go", name: "Shirakawa-go", prefecture: "Gifu", category: "Heritage", lat: 36.26, lng: 136.91, description: "Steep thatched gassho farmhouses in a mountain valley.", image: img(152), bestSeason: "Winter snow, summer green" },
  { id: "takayama-old-town", name: "Takayama Old Town", prefecture: "Gifu", category: "Heritage", lat: 36.14, lng: 137.26, description: "Edo merchant streets, sake breweries and morning markets.", image: img(157), bestSeason: "Spring and autumn festivals" },
  { id: "miho-no-matsubara", name: "Miho no Matsubara", prefecture: "Shizuoka", category: "Beach & Islands", lat: 35.0, lng: 138.52, description: "Pine shore framing Mount Fuji across Suruga Bay.", image: img(162), bestSeason: "Clear winter days" },
  { id: "shuzenji-onsen", name: "Shuzenji Onsen", prefecture: "Shizuoka", category: "Onsen", lat: 34.97, lng: 138.93, description: "Riverside hot-spring town in the Izu hills with bamboo grove.", image: img(167), bestSeason: "Autumn colour" },
  { id: "nagoya-castle", name: "Nagoya Castle", prefecture: "Aichi", category: "Heritage", lat: 35.18, lng: 136.9, description: "Golden shachihoko above reconstructed palace rooms.", image: img(172), bestSeason: "Spring blossom" },
  { id: "ise-grand-shrine-naiku", name: "Ise Grand Shrine (Naiku)", prefecture: "Mie", category: "Heritage", lat: 34.45, lng: 136.73, description: "Japan's most sacred Shinto shrine in ancient forest by the Isuzu River.", image: img(177), bestSeason: "Early morning year-round" },
  { id: "lake-biwa", name: "Lake Biwa", prefecture: "Shiga", category: "Nature", lat: 35.25, lng: 136.08, description: "Japan's largest lake, ringed by castles, temples and cycle routes.", image: img(182), bestSeason: "Spring and autumn" },
  { id: "fushimi-inari-taisha", name: "Fushimi Inari Taisha", prefecture: "Kyoto", category: "Heritage", lat: 34.97, lng: 135.77, description: "Thousands of vermilion torii climbing Mount Inari.", image: img(187), bestSeason: "Early morning year-round" },
  { id: "arashiyama", name: "Arashiyama", prefecture: "Kyoto", category: "Nature", lat: 35.01, lng: 135.67, description: "Bamboo grove, river and mountain backdrop in western Kyoto.", image: img(192), bestSeason: "Autumn colour, spring blossom" },
  { id: "kinkaku-ji", name: "Kinkaku-ji", prefecture: "Kyoto", category: "Heritage", lat: 35.04, lng: 135.73, description: "Golden Pavilion mirrored in its pond garden.", image: img(197), bestSeason: "Winter snow, autumn colour" },
  { id: "dotonbori", name: "Dotonbori", prefecture: "Osaka", category: "City", lat: 34.67, lng: 135.5, description: "Canal-side neon, giant food signs and Osaka street food.", image: img(202), bestSeason: "Evenings year-round" },
  { id: "osaka-castle", name: "Osaka Castle", prefecture: "Osaka", category: "Heritage", lat: 34.69, lng: 135.53, description: "Castle keep in a vast park of moats and cherry trees.", image: img(207), bestSeason: "Spring blossom" },
  { id: "himeji-castle", name: "Himeji Castle", prefecture: "Hyogo", category: "Heritage", lat: 34.84, lng: 134.69, description: "Japan's finest surviving castle, white above the city.", image: img(212), bestSeason: "Spring blossom" },
  { id: "nara-park-and-todai-ji", name: "Nara Park and Todai-ji", prefecture: "Nara", category: "Heritage", lat: 34.69, lng: 135.84, description: "Great Buddha hall and deer roaming temple lawns.", image: img(217), bestSeason: "Spring blossom, autumn colour" },
  { id: "koyasan", name: "Koyasan", prefecture: "Wakayama", category: "Heritage", lat: 34.21, lng: 135.59, description: "Mountain temple town and vast Okunoin cemetery in cedars.", image: img(222), bestSeason: "Spring and autumn" },
  { id: "nachi-falls", name: "Nachi Falls", prefecture: "Wakayama", category: "Mountains & Falls", lat: 33.68, lng: 135.89, description: "Japan's tallest single-drop falls beside a vermilion pagoda.", image: img(227), bestSeason: "After rain, autumn" },
  { id: "tottori-sand-dunes", name: "Tottori Sand Dunes", prefecture: "Tottori", category: "Nature", lat: 35.54, lng: 134.23, description: "Wind-sculpted dunes meeting the Sea of Japan.", image: img(232), bestSeason: "Summer, sunset" },
  { id: "izumo-taisha", name: "Izumo Taisha", prefecture: "Shimane", category: "Heritage", lat: 35.4, lng: 132.69, description: "One of Japan's oldest shrines, famed for its giant sacred rope.", image: img(237), bestSeason: "Autumn gathering season" },
  { id: "kurashiki-bikan-district", name: "Kurashiki Bikan District", prefecture: "Okayama", category: "Heritage", lat: 34.6, lng: 133.77, description: "White-walled storehouses along a willow-lined canal.", image: img(242), bestSeason: "Spring and autumn" },
  { id: "miyajima-itsukushima-shrine", name: "Miyajima (Itsukushima Shrine)", prefecture: "Hiroshima", category: "Beach & Islands", lat: 34.3, lng: 132.32, description: "Floating torii and shrine piers on a sacred island.", image: img(247), bestSeason: "Autumn maples, high tide" },
  { id: "peace-memorial-park", name: "Peace Memorial Park", prefecture: "Hiroshima", category: "Heritage", lat: 34.39, lng: 132.45, description: "Memorial park and museum beside the Atomic Bomb Dome.", image: img(252), bestSeason: "Year-round" },
  { id: "kintaikyo-bridge", name: "Kintaikyo Bridge", prefecture: "Yamaguchi", category: "Heritage", lat: 34.17, lng: 132.18, description: "Five wooden arches crossing the Nishiki River at Iwakuni.", image: img(257), bestSeason: "Spring blossom" },
  { id: "iya-valley", name: "Iya Valley", prefecture: "Tokushima", category: "Mountains & Falls", lat: 33.88, lng: 133.83, description: "Deep gorge, vine bridges and thatched hamlets in Shikoku's interior.", image: img(262), bestSeason: "Autumn colour" },
  { id: "ritsurin-garden", name: "Ritsurin Garden", prefecture: "Kagawa", category: "Nature", lat: 34.33, lng: 134.04, description: "Strolling garden of ponds and pine-clad Mount Shiun.", image: img(267), bestSeason: "Spring blossom, autumn colour" },
  { id: "naoshima", name: "Naoshima", prefecture: "Kagawa", category: "Beach & Islands", lat: 34.46, lng: 133.99, description: "Art island of museums, installations and fishing villages.", image: img(272), bestSeason: "Spring and autumn" },
  { id: "dogo-onsen", name: "Dogo Onsen", prefecture: "Ehime", category: "Onsen", lat: 33.85, lng: 132.79, description: "Storied bathhouse town in Matsuyama, steam rising over tiled roofs.", image: img(277), bestSeason: "Year-round" },
  { id: "shimanto-river", name: "Shimanto River", prefecture: "Kochi", category: "Nature", lat: 33.0, lng: 132.9, description: "Japan's clearest river, crossed by low submersible bridges.", image: img(282), bestSeason: "Summer" },
  { id: "dazaifu-tenmangu", name: "Dazaifu Tenmangu", prefecture: "Fukuoka", category: "Heritage", lat: 33.52, lng: 130.53, description: "Scholar-deity shrine with plum trees and a famous approach street.", image: img(287), bestSeason: "Late winter plum blossom" },
  { id: "mount-aso", name: "Mount Aso", prefecture: "Kumamoto", category: "Mountains & Falls", lat: 32.88, lng: 131.1, description: "Vast caldera, grasslands and an active crater (access varies).", image: img(292), bestSeason: "Spring green, autumn grass" },
  { id: "beppu-onsen", name: "Beppu Onsen", prefecture: "Oita", category: "Onsen", lat: 33.28, lng: 131.49, description: "Steaming hells and eight hot-spring districts by the bay.", image: img(297), bestSeason: "Year-round; winter steam" },
  { id: "takachiho-gorge", name: "Takachiho Gorge", prefecture: "Miyazaki", category: "Mountains & Falls", lat: 32.7, lng: 131.3, description: "Basalt gorge and waterfall rowed by small boats.", image: img(302), bestSeason: "Spring green, autumn colour" },
  { id: "sakurajima", name: "Sakurajima", prefecture: "Kagoshima", category: "Nature", lat: 31.59, lng: 130.66, description: "Active volcano across the bay from Kagoshima, reached by ferry.", image: img(307), bestSeason: "Year-round; check ash notices" },
  { id: "yakushima", name: "Yakushima", prefecture: "Kagoshima", category: "Nature", lat: 30.36, lng: 130.53, description: "Ancient cedar rainforest, mossy trails and granite peaks.", image: img(312), bestSeason: "Spring and autumn" },
  { id: "shuri-castle-grounds", name: "Shuri Castle Grounds", prefecture: "Okinawa", category: "Heritage", lat: 26.22, lng: 127.72, description: "Ryukyu kingdom palace site above Naha, gates and stone walls.", image: img(317), bestSeason: "Spring and autumn" },
  { id: "kerama-islands", name: "Kerama Islands", prefecture: "Okinawa", category: "Beach & Islands", lat: 26.2, lng: 127.35, description: "Coral-clear water and white sand a ferry ride from Naha.", image: img(322), bestSeason: "April to October" },
];
