export interface QuizQuestion {
  id: string;
  category: string;
  question: string;
  options: string[];
  answerIndex: number;
  explanation: string;
}

export const QUIZ_GAMES = [
  { id: "daily", name: "Daily Quiz", description: "A fresh mix of Japan questions every day." },
  { id: "geography", name: "Geography Quiz", description: "Prefectures, mountains, lakes and islands of Japan." },
  { id: "food", name: "Food Quiz", description: "Regional dishes, ingredients and food traditions." },
  { id: "history", name: "History Quiz", description: "Castles, capitals and turning points in Japanese history." },
  { id: "photo", name: "Guess the Place", description: "Name the place from its photograph and clues." },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  { id: "q01", category: "Geography", question: "What is the tallest mountain in Japan?", options: ["Mount Kita", "Mount Fuji", "Mount Hotaka", "Mount Aso"], answerIndex: 1, explanation: "Mount Fuji rises to 3,776 metres, the highest peak in Japan." },
  { id: "q02", category: "Geography", question: "Which is Japan's largest lake?", options: ["Lake Inawashiro", "Lake Towada", "Lake Biwa", "Lake Hamana"], answerIndex: 2, explanation: "Lake Biwa in Shiga covers about 670 square kilometres." },
  { id: "q03", category: "Geography", question: "How many prefectures does Japan have?", options: ["43", "45", "47", "50"], answerIndex: 2, explanation: "Japan is divided into 47 prefectures, including Tokyo and Hokkaido." },
  { id: "q04", category: "Geography", question: "Which island is Japan's northernmost main island?", options: ["Honshu", "Shikoku", "Kyushu", "Hokkaido"], answerIndex: 3, explanation: "Hokkaido is the northernmost of the four main islands." },
  { id: "q05", category: "Geography", question: "Which city is the capital of Hokkaido?", options: ["Asahikawa", "Sapporo", "Hakodate", "Obihiro"], answerIndex: 1, explanation: "Sapporo is Hokkaido's capital and largest city." },
  { id: "q06", category: "Geography", question: "The Seto Inland Sea lies between Honshu, Shikoku and which other main island?", options: ["Hokkaido", "Kyushu", "Okinawa Island", "Sado Island"], answerIndex: 1, explanation: "The Seto Inland Sea is bordered by Honshu, Shikoku and Kyushu." },
  { id: "q07", category: "Geography", question: "Which prefecture is home to the city of Kobe?", options: ["Osaka", "Kyoto", "Hyogo", "Nara"], answerIndex: 2, explanation: "Kobe is the capital of Hyogo Prefecture." },
  { id: "q08", category: "Geography", question: "Mount Aso, one of the world's largest calderas, is in which prefecture?", options: ["Kagoshima", "Kumamoto", "Oita", "Miyazaki"], answerIndex: 1, explanation: "Mount Aso dominates central Kumamoto Prefecture." },
  { id: "q09", category: "Geography", question: "Which strait separates Honshu from Hokkaido?", options: ["Kanmon Strait", "Tsugaru Strait", "Naruto Strait", "Korea Strait"], answerIndex: 1, explanation: "The Tsugaru Strait separates Honshu and Hokkaido; the Seikan Tunnel runs beneath it." },
  { id: "q10", category: "Geography", question: "What is the southernmost prefecture of Japan?", options: ["Kagoshima", "Miyazaki", "Okinawa", "Kochi"], answerIndex: 2, explanation: "Okinawa, a chain of subtropical islands, is the southernmost prefecture." },
  { id: "q11", category: "Food", question: "Sanuki udon comes from which prefecture?", options: ["Kagawa", "Ehime", "Tokushima", "Kochi"], answerIndex: 0, explanation: "Kagawa, once Sanuki Province, is Japan's udon heartland." },
  { id: "q12", category: "Food", question: "What is the main ingredient of miso soup's flavouring paste?", options: ["Rice vinegar", "Fermented soybeans", "Seaweed powder", "Sesame oil"], answerIndex: 1, explanation: "Miso is a fermented soybean paste, sometimes made with rice or barley koji." },
  { id: "q13", category: "Food", question: "Takoyaki are filled with what?", options: ["Shrimp", "Octopus", "Squid ink", "Pork belly"], answerIndex: 1, explanation: "Takoyaki are batter balls with a piece of octopus inside, an Osaka classic." },
  { id: "q14", category: "Food", question: "Which city is famous for tonkotsu ramen with thin noodles?", options: ["Sapporo", "Fukuoka (Hakata)", "Kitakata", "Nagoya"], answerIndex: 1, explanation: "Hakata ramen from Fukuoka uses rich pork-bone broth and thin noodles." },
  { id: "q15", category: "Food", question: "Wasabi is traditionally grated on what?", options: ["A metal box grater", "Sharkskin", "A bamboo mat", "Pumice stone"], answerIndex: 1, explanation: "A sharkskin grater gives fresh wasabi its fine, creamy texture." },
  { id: "q16", category: "Food", question: "What does 'sushi' originally refer to?", options: ["Raw fish", "Seasoned rice", "Seaweed wraps", "Pickled ginger"], answerIndex: 1, explanation: "Sushi means the vinegared rice; toppings vary and need not be raw fish." },
  { id: "q17", category: "Food", question: "Katsuo tataki, seared bonito, is the signature dish of which prefecture?", options: ["Ehime", "Kochi", "Mie", "Wakayama"], answerIndex: 1, explanation: "Kochi sears bonito over straw flame for katsuo tataki." },
  { id: "q18", category: "Food", question: "Which fruit is Aomori Prefecture most famous for?", options: ["Peaches", "Apples", "Grapes", "Melons"], answerIndex: 1, explanation: "Aomori produces more apples than any other prefecture." },
  { id: "q19", category: "Food", question: "What is natto?", options: ["Fermented soybeans", "Pickled plums", "Dried seaweed", "Rice cakes"], answerIndex: 0, explanation: "Natto is fermented soybeans, sticky and strong-smelling, often eaten at breakfast." },
  { id: "q20", category: "Food", question: "Hitsumabushi is grilled eel served how?", options: ["On skewers", "Over rice, eaten three ways", "In soup", "Wrapped in nori"], answerIndex: 1, explanation: "Nagoya's hitsumabushi is eaten plain, with condiments, then with broth." },
  { id: "q21", category: "History", question: "In which year did the Meiji Restoration begin?", options: ["1853", "1868", "1889", "1912"], answerIndex: 1, explanation: "The Meiji Restoration of 1868 returned power to the emperor and modernised Japan." },
  { id: "q22", category: "History", question: "Which city was Japan's capital before Tokyo, for over a thousand years?", options: ["Nara", "Kyoto", "Osaka", "Kamakura"], answerIndex: 1, explanation: "Kyoto was the imperial capital from 794 until 1868." },
  { id: "q23", category: "History", question: "The Great Buddha of Kamakura was cast in which century?", options: ["8th century", "10th century", "13th century", "17th century"], answerIndex: 2, explanation: "Kamakura's Daibutsu dates to about 1252, in the 13th century." },
  { id: "q24", category: "History", question: "Who unified Japan and founded the Tokugawa shogunate?", options: ["Oda Nobunaga", "Toyotomi Hideyoshi", "Tokugawa Ieyasu", "Minamoto no Yoritomo"], answerIndex: 2, explanation: "Tokugawa Ieyasu became shogun in 1603 after victory at Sekigahara." },
  { id: "q25", category: "History", question: "Himeji Castle is nicknamed what, for its white walls?", options: ["White Heron Castle", "Snow Castle", "Pearl Castle", "Moon Castle"], answerIndex: 0, explanation: "Himeji is called Shirasagi-jo, White Heron Castle." },
  { id: "q26", category: "History", question: "Which port was Japan's window to Dutch and Chinese trade during the Edo period?", options: ["Kobe", "Yokohama", "Nagasaki", "Sakai"], answerIndex: 2, explanation: "Nagasaki, through Dejima island, handled Dutch trade during sakoku." },
  { id: "q27", category: "History", question: "The atomic bomb was dropped on Hiroshima on which date?", options: ["6 August 1945", "9 August 1945", "15 August 1945", "2 September 1945"], answerIndex: 0, explanation: "Hiroshima was bombed on 6 August 1945; Nagasaki followed on 9 August." },
  { id: "q28", category: "History", question: "Which ancient capital is home to Todai-ji and its Great Buddha?", options: ["Kyoto", "Nara", "Asuka", "Otsu"], answerIndex: 1, explanation: "Nara was capital from 710 to 784 and holds Todai-ji." },
  { id: "q29", category: "History", question: "Samurai were abolished as a class in which era?", options: ["Heian", "Kamakura", "Edo", "Meiji"], answerIndex: 3, explanation: "The Meiji government abolished samurai status in the 1870s." },
  { id: "q30", category: "Culture", question: "What is the Japanese art of flower arranging called?", options: ["Ikebana", "Origami", "Shodo", "Kendo"], answerIndex: 0, explanation: "Ikebana is the disciplined art of arranging flowers and branches." },
  { id: "q31", category: "Culture", question: "A torii gate marks the entrance to what?", options: ["A Buddhist temple", "A Shinto shrine", "A castle", "A tea house"], answerIndex: 1, explanation: "Torii gates mark the approach to Shinto shrines." },
  { id: "q32", category: "Culture", question: "What do people traditionally do at a shrine before praying?", options: ["Ring a bell only", "Purify hands and mouth at a water basin", "Remove their shoes", "Light incense"], answerIndex: 1, explanation: "Visitors rinse hands and mouth at the temizuya basin before approaching." },
  { id: "q33", category: "Culture", question: "Hanami is the custom of viewing what?", options: ["Autumn leaves", "Cherry blossoms", "The full moon", "Snow"], answerIndex: 1, explanation: "Hanami is cherry-blossom viewing, usually with picnics in spring." },
  { id: "q34", category: "Culture", question: "What is a ryokan?", options: ["A hot spring", "A traditional Japanese inn", "A tea ceremony room", "A festival float"], answerIndex: 1, explanation: "A ryokan is a traditional inn, often with tatami rooms and set meals." },
  { id: "q35", category: "Culture", question: "Which instrument has three strings and is played with a large plectrum?", options: ["Koto", "Shakuhachi", "Shamisen", "Taiko"], answerIndex: 2, explanation: "The shamisen is a three-stringed lute played with a bachi plectrum." },
  { id: "q36", category: "Culture", question: "What does 'itadakimasu' express before a meal?", options: ["Goodbye", "Gratitude for the food", "Please pass the rice", "Delicious"], answerIndex: 1, explanation: "Itadakimasu humbly thanks everyone and everything behind the meal." },
  { id: "q37", category: "Culture", question: "The Awa Odori dance festival is held in which city?", options: ["Tokushima", "Kochi", "Matsuyama", "Takamatsu"], answerIndex: 0, explanation: "Tokushima's Awa Odori fills the streets each August." },
  { id: "q38", category: "Culture", question: "What are geta?", options: ["Wooden sandals", "Paper umbrellas", "Rice straw hats", "Silk sashes"], answerIndex: 0, explanation: "Geta are wooden platform sandals worn with yukata and kimono." },
  { id: "q39", category: "Nature", question: "Snow monkeys soaking in hot springs are famous at which place?", options: ["Nikko", "Jigokudani, Nagano", "Beppu", "Hakone"], answerIndex: 1, explanation: "Japanese macaques bathe at Jigokudani Monkey Park in Nagano." },
  { id: "q40", category: "Nature", question: "Which tree's blossoms are Japan's spring symbol?", options: ["Plum", "Cherry (sakura)", "Magnolia", "Camellia"], answerIndex: 1, explanation: "Sakura cherry blossoms define spring across Japan." },
  { id: "q41", category: "Nature", question: "Yakushima is famous for ancient trees of which kind?", options: ["Pine", "Cedar (yakusugi)", "Bamboo", "Ginkgo"], answerIndex: 1, explanation: "Yakushima's yakusugi cedars can be thousands of years old." },
  { id: "q42", category: "Nature", question: "What is a 'jigoku' in Beppu?", options: ["A temple", "A steaming hot-spring 'hell' for viewing", "A type of bath towel", "A volcanic lake fish"], answerIndex: 1, explanation: "Beppu's jigoku are spectacular, too-hot springs visited for viewing." },
  { id: "q43", category: "Nature", question: "Which animal is protected and free-roaming in Nara Park?", options: ["Monkeys", "Deer", "Cranes", "Foxes"], answerIndex: 1, explanation: "Sika deer roam Nara Park and are regarded as messengers of the gods." },
  { id: "q44", category: "Nature", question: "The red-crowned crane is a symbol of wetlands in which region?", options: ["Kyushu", "Eastern Hokkaido", "Shikoku", "Okinawa"], answerIndex: 1, explanation: "Tancho cranes dance in the Kushiro wetlands of eastern Hokkaido." },
  { id: "q45", category: "Nature", question: "Which season brings typhoons most often to Japan?", options: ["Winter", "Late summer to early autumn", "Early spring", "Mid-spring"], answerIndex: 1, explanation: "Typhoons peak from August to October." },
  { id: "q46", category: "Nature", question: "Mount Fuji last erupted in which year?", options: ["1707", "1854", "1923", "2011"], answerIndex: 0, explanation: "Fuji's Hoei eruption in 1707 formed a new crater on its flank." },
  { id: "q47", category: "Geography", question: "Which city is the gateway to Miyajima island?", options: ["Onomichi", "Hiroshima", "Iwakuni", "Matsuyama"], answerIndex: 1, explanation: "Ferries to Miyajima leave from Miyajimaguchi near Hiroshima." },
  { id: "q48", category: "Culture", question: "What is the name of the short summer robe worn at festivals?", options: ["Hakama", "Yukata", "Haori", "Jinbei shorts only"], answerIndex: 1, explanation: "A yukata is a light cotton robe worn in summer and at onsen." },
];
