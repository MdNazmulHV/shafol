import { PHOTOS } from "./photos";

const img = (i: number): string => PHOTOS[i % PHOTOS.length].url;

export interface Food {
  id: string;
  name: string;
  prefecture: string;
  category: string;
  description: string;
  image: string;
  priceYen: number;
}

// priceYen is a typical serving price in a local restaurant or market.
export const FOODS: Food[] = [
  { id: "sapporo-miso-ramen", name: "Sapporo miso ramen", prefecture: "Hokkaido", category: "Noodles", description: "Rich miso broth with corn, butter and chashu, born in Sapporo's ramen alleys.", image: img(1), priceYen: 1100 },
  { id: "soup-curry", name: "Soup curry", prefecture: "Hokkaido", category: "Curry", description: "Sapporo-style thin, spiced curry soup loaded with vegetables and chicken.", image: img(4), priceYen: 1400 },
  { id: "aomori-apple-pie", name: "Aomori apple pie", prefecture: "Aomori", category: "Sweets", description: "Flaky pie made with the prefecture's famous apples.", image: img(7), priceYen: 600 },
  { id: "wanko-soba", name: "Wanko soba", prefecture: "Iwate", category: "Noodles", description: "Small bowls of soba refilled at speed until you signal you are full.", image: img(10), priceYen: 3000 },
  { id: "gyutan", name: "Gyutan", prefecture: "Miyagi", category: "Grilled", description: "Thick-cut grilled beef tongue, Sendai's signature dish, with barley rice.", image: img(13), priceYen: 2200 },
  { id: "kiritanpo-nabe", name: "Kiritanpo nabe", prefecture: "Akita", category: "Hot pot", description: "Grilled pounded-rice sticks simmered with chicken and vegetables.", image: img(16), priceYen: 1800 },
  { id: "yamagata-cherries", name: "Yamagata cherries", prefecture: "Yamagata", category: "Fruit", description: "Sato Nishiki cherries, prized across Japan in early summer.", image: img(19), priceYen: 1500 },
  { id: "kitakata-ramen", name: "Kitakata ramen", prefecture: "Fukushima", category: "Noodles", description: "Flat curly noodles in a clear soy broth, a morning-ramen tradition.", image: img(22), priceYen: 900 },
  { id: "mito-natto", name: "Mito natto", prefecture: "Ibaraki", category: "Fermented", description: "Sticky fermented soybeans; Mito is Japan's natto capital.", image: img(25), priceYen: 400 },
  { id: "utsunomiya-gyoza", name: "Utsunomiya gyoza", prefecture: "Tochigi", category: "Dumplings", description: "Pan-fried dumplings from a city that takes gyoza very seriously.", image: img(28), priceYen: 600 },
  { id: "mizusawa-udon", name: "Mizusawa udon", prefecture: "Gunma", category: "Noodles", description: "Firm, glossy wheat noodles served chilled with dipping sauce.", image: img(31), priceYen: 1000 },
  { id: "kawagoe-imo-sweets", name: "Kawagoe imo sweets", prefecture: "Saitama", category: "Sweets", description: "Sweet-potato cakes, chips and soft serve from Little Edo's lanes.", image: img(34), priceYen: 500 },
  { id: "chiba-peanuts", name: "Chiba peanuts", prefecture: "Chiba", category: "Snacks", description: "Japan's peanut heartland; try them boiled, roasted or as soft serve.", image: img(37), priceYen: 700 },
  { id: "monjayaki", name: "Monjayaki", prefecture: "Tokyo", category: "Griddled", description: "Tokyo's runny, savoury griddle batter scraped up with tiny spatulas.", image: img(40), priceYen: 1200 },
  { id: "yokohama-chinatown-nikuman", name: "Yokohama Chinatown nikuman", prefecture: "Kanagawa", category: "Street food", description: "Steamed pork buns from Japan's largest Chinatown.", image: img(43), priceYen: 500 },
  { id: "hegi-soba", name: "Hegi soba", prefecture: "Niigata", category: "Noodles", description: "Soba bound with seaweed, served on a wooden hegi tray.", image: img(46), priceYen: 1300 },
  { id: "toyama-black-ramen", name: "Toyama black ramen", prefecture: "Toyama", category: "Noodles", description: "Dark soy broth with black pepper, made to go with rice.", image: img(49), priceYen: 1000 },
  { id: "kaisendon", name: "Kaisendon", prefecture: "Ishikawa", category: "Seafood", description: "A bowl of rice topped with the day's sashimi at Omicho Market.", image: img(52), priceYen: 2800 },
  { id: "sauce-katsudon", name: "Sauce katsudon", prefecture: "Fukui", category: "Rice bowl", description: "Pork cutlet in tangy Worcestershire-style sauce over rice.", image: img(55), priceYen: 1100 },
  { id: "hoto", name: "Hoto", prefecture: "Yamanashi", category: "Noodles", description: "Flat noodles and pumpkin simmered in miso, a Koshu farmhouse classic.", image: img(58), priceYen: 1300 },
  { id: "shinshu-soba", name: "Shinshu soba", prefecture: "Nagano", category: "Noodles", description: "Buckwheat noodles from highland fields, best with fresh wasabi.", image: img(61), priceYen: 1200 },
  { id: "hida-beef", name: "Hida beef", prefecture: "Gifu", category: "Beef", description: "Marbled Hida wagyu, often as sushi, skewers or sukiyaki.", image: img(64), priceYen: 3500 },
  { id: "shizuoka-oden", name: "Shizuoka oden", prefecture: "Shizuoka", category: "Simmered", description: "Dark-broth oden with fish-powder topping, eaten at counter stalls.", image: img(67), priceYen: 900 },
  { id: "hitsumabushi", name: "Hitsumabushi", prefecture: "Aichi", category: "Eel", description: "Nagoya grilled eel over rice, eaten three ways with condiments and broth.", image: img(70), priceYen: 3800 },
  { id: "matsusaka-beef", name: "Matsusaka beef", prefecture: "Mie", category: "Beef", description: "One of Japan's three great wagyu brands, rich and finely marbled.", image: img(73), priceYen: 6000 },
  { id: "omi-beef", name: "Omi beef", prefecture: "Shiga", category: "Beef", description: "Japan's oldest wagyu brand, from cattle raised near Lake Biwa.", image: img(76), priceYen: 5000 },
  { id: "yudofu", name: "Yudofu", prefecture: "Kyoto", category: "Tofu", description: "Simmered tofu in kombu broth, a temple-cuisine staple near Nanzen-ji.", image: img(79), priceYen: 1800 },
  { id: "takoyaki", name: "Takoyaki", prefecture: "Osaka", category: "Street food", description: "Crisp octopus balls with sauce, mayo and dancing bonito flakes.", image: img(82), priceYen: 700 },
  { id: "kobe-beef", name: "Kobe beef", prefecture: "Hyogo", category: "Beef", description: "World-famous Tajima wagyu, grilled simply to let the marbling speak.", image: img(85), priceYen: 8000 },
  { id: "kakinoha-sushi", name: "Kakinoha sushi", prefecture: "Nara", category: "Sushi", description: "Pressed mackerel or salmon sushi wrapped in persimmon leaves.", image: img(88), priceYen: 1200 },
  { id: "wakayama-ramen", name: "Wakayama ramen", prefecture: "Wakayama", category: "Noodles", description: "Rich tonkotsu-shoyu broth, often with hayazushi on the side.", image: img(91), priceYen: 900 },
  { id: "matsuba-crab", name: "Matsuba crab", prefecture: "Tottori", category: "Seafood", description: "Winter snow crab landed at Tottori ports.", image: img(94), priceYen: 5000 },
  { id: "izumo-soba", name: "Izumo soba", prefecture: "Shimane", category: "Noodles", description: "Dark, whole-grain soba served in stacked lacquer bowls.", image: img(97), priceYen: 1100 },
  { id: "barazushi", name: "Barazushi", prefecture: "Okayama", category: "Sushi", description: "Colourful scattered sushi with seafood and vegetables from the Seto Sea.", image: img(100), priceYen: 1600 },
  { id: "hiroshima-okonomiyaki", name: "Hiroshima okonomiyaki", prefecture: "Hiroshima", category: "Griddled", description: "Layered cabbage, noodles and egg on a thin batter base.", image: img(103), priceYen: 1100 },
  { id: "kawara-soba", name: "Kawara soba", prefecture: "Yamaguchi", category: "Noodles", description: "Green tea soba crisped on a hot roof tile with beef and egg.", image: img(106), priceYen: 1400 },
  { id: "tokushima-ramen", name: "Tokushima ramen", prefecture: "Tokushima", category: "Noodles", description: "Sweet-salty pork broth topped with raw egg and simmered pork belly.", image: img(109), priceYen: 900 },
  { id: "sanuki-udon", name: "Sanuki udon", prefecture: "Kagawa", category: "Noodles", description: "Thick, chewy udon; Kagawa eats more udon per person than anywhere.", image: img(112), priceYen: 600 },
  { id: "taimeshi", name: "Taimeshi", prefecture: "Ehime", category: "Rice", description: "Sea bream rice, cooked with the fish or served sashimi-style over rice.", image: img(115), priceYen: 1500 },
  { id: "katsuo-tataki", name: "Katsuo tataki", prefecture: "Kochi", category: "Seafood", description: "Bonito seared over straw flame, with garlic, onion and ponzu.", image: img(118), priceYen: 1600 },
  { id: "hakata-tonkotsu-ramen", name: "Hakata tonkotsu ramen", prefecture: "Fukuoka", category: "Noodles", description: "Creamy pork-bone broth with thin noodles and pickled ginger.", image: img(121), priceYen: 950 },
  { id: "yobuko-squid", name: "Yobuko squid", prefecture: "Saga", category: "Seafood", description: "Translucent live squid sashimi, then the rest tempura-fried.", image: img(124), priceYen: 2500 },
  { id: "champon", name: "Champon", prefecture: "Nagasaki", category: "Noodles", description: "Pork, seafood and vegetables simmered with thick noodles in rich broth.", image: img(127), priceYen: 1000 },
  { id: "karashi-renkon", name: "Karashi renkon", prefecture: "Kumamoto", category: "Snacks", description: "Lotus root stuffed with spicy mustard miso, crumbed and fried.", image: img(130), priceYen: 600 },
  { id: "toriten", name: "Toriten", prefecture: "Oita", category: "Chicken", description: "Lightly battered chicken tempura, a Beppu and Oita favourite.", image: img(133), priceYen: 900 },
  { id: "chicken-nanban", name: "Chicken nanban", prefecture: "Miyazaki", category: "Chicken", description: "Fried chicken in sweet vinegar with tartar sauce, born in Miyazaki.", image: img(136), priceYen: 1100 },
  { id: "kurobuta-tonkatsu", name: "Kurobuta tonkatsu", prefecture: "Kagoshima", category: "Pork", description: "Berkshire black-pork cutlet, juicy and sweet.", image: img(139), priceYen: 1800 },
  { id: "okinawa-soba", name: "Okinawa soba", prefecture: "Okinawa", category: "Noodles", description: "Thick wheat noodles in pork-bonito broth with braised pork belly.", image: img(142), priceYen: 900 },
  { id: "goya-champuru", name: "Goya champuru", prefecture: "Okinawa", category: "Stir-fry", description: "Bitter melon stir-fried with tofu, egg and pork.", image: img(145), priceYen: 800 },
  { id: "matcha-soft-serve", name: "Matcha soft serve", prefecture: "Kyoto", category: "Sweets", description: "Uji matcha ice cream, intensely green and lightly bitter.", image: img(148), priceYen: 550 },
  { id: "mentaiko", name: "Mentaiko", prefecture: "Fukuoka", category: "Seafood", description: "Spicy cured cod roe, eaten with rice or folded through pasta.", image: img(151), priceYen: 800 },
  { id: "mikan-oranges", name: "Mikan oranges", prefecture: "Ehime", category: "Fruit", description: "Sweet Ehime mandarins, and juice from taps in Matsuyama.", image: img(154), priceYen: 500 },
  { id: "shirasu-don", name: "Shirasu don", prefecture: "Kanagawa", category: "Seafood", description: "Tiny whitebait over rice in Kamakura and Enoshima, raw or boiled.", image: img(157), priceYen: 1300 },
  { id: "wasabi", name: "Wasabi", prefecture: "Shizuoka", category: "Condiment", description: "Fresh-grated wasabi from Izu's clear streams, sweet before the heat.", image: img(160), priceYen: 600 },
  { id: "akafuku-mochi", name: "Akafuku mochi", prefecture: "Mie", category: "Sweets", description: "Soft mochi under sweet red-bean paste, Ise's pilgrim souvenir.", image: img(163), priceYen: 400 },
  { id: "castella", name: "Castella", prefecture: "Nagasaki", category: "Sweets", description: "Honey sponge cake from Portuguese traders, perfected in Nagasaki.", image: img(166), priceYen: 700 },
  { id: "yuba", name: "Yuba", prefecture: "Tochigi", category: "Tofu", description: "Delicate tofu skin from Nikko, served sashimi-style or simmered.", image: img(169), priceYen: 1000 },
  { id: "zunda-mochi", name: "Zunda mochi", prefecture: "Miyagi", category: "Sweets", description: "Mochi topped with sweet crushed edamame paste, Sendai's green treat.", image: img(172), priceYen: 500 },
];
