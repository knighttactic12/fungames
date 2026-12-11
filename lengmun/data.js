/* 冷門王 Lang Mun Wong — question data.
 *
 * HOW TO ADD / EDIT A QUESTION
 *  - `;` separates answers, `|` separates aliases of ONE answer.
 *  - Write the Chinese name first and the English name as the first Latin alias:
 *      "維多利亞公園|維園|Victoria Park"  is shown as  "維多利亞公園 Victoria Park".
 *  - t1 = 大路 Mainstream (10) · t2 = 識少少 Know-a-bit (30) · t3 = 冷門 Niche (60) · t4 = 超冷門 Ultra-niche (85)
 *  - Balance per prompt: t1 ≈ 5% (1–5 max), t2 ≈ 15%, t3 ≈ 35%, t4 ≈ 45%. Keep answers in each tier
 *    ordered most famous first, so the tiers can be re-cut by position.
 *  - gem = 神級 Legendary (100): one answer that must also appear in t1..t4.
 *  - strip: words removed from the player's input and from every alias before matching
 *    (e.g. "站" / "station" so "旺角站" = "旺角").
 *  - Simplified Chinese and common variant characters (裏/裡, 着/著, 綫/線 ...) are handled
 *    automatically by game.js, so write traditional Chinese only.
 *  - cat must be one of the 7 category ids below (they are also the 7 daily groups, in order).
 *  - Only add answers you are SURE are correct. Run scripts-lengmun/validate-data.js afterwards.
 */
window.GAME_DATA = {
  categories: [
    {
      id: "places",
      name: "地方 Places",
      zh: "地方",
      en: "Places",
      icon: "🗺️"
    },
    {
      id: "transport",
      name: "交通 Transport & MTR",
      zh: "交通",
      en: "Transport & MTR",
      icon: "🚇"
    },
    {
      id: "nature",
      name: "大自然 Nature",
      zh: "大自然",
      en: "Nature",
      icon: "🌿"
    },
    {
      id: "food",
      name: "食 Food",
      zh: "食",
      en: "Food",
      icon: "🥢"
    },
    {
      id: "life",
      name: "生活 Daily life & slang",
      zh: "生活",
      en: "Daily life & slang",
      icon: "🏙️"
    },
    {
      id: "music",
      name: "音樂 Music",
      zh: "音樂",
      en: "Music",
      icon: "🎤"
    },
    {
      id: "screen",
      name: "影視 Film & TV",
      zh: "影視",
      en: "Film & TV",
      icon: "🎬"
    }
  ],
  questions: [
    {
      id: "places-landmark",
      cat: "places",
      zh: "講一個香港地標或景點",
      q: "Name a Hong Kong landmark or attraction",
      gem: "怡和午炮",
      t1: "太平山頂|山頂|太平山|The Peak|Victoria Peak; 天星小輪|天星碼頭|Star Ferry|Star Ferry Pier; 維多利亞港|維港|Victoria Harbour|Victoria Harbor; 天壇大佛|大佛|Tian Tan Buddha|Big Buddha; 星光大道|Avenue of Stars",
      t2: "尖沙咀鐘樓|鐘樓|前九廣鐵路鐘樓|Clock Tower|TST Clock Tower; 海洋公園|Ocean Park; 香港迪士尼樂園|迪士尼|迪士尼樂園|Hong Kong Disneyland|Disneyland|Disney; 國際金融中心|國金|IFC|International Finance Centre; 蘭桂坊|Lan Kwai Fong|LKF; 黃大仙祠|黃大仙廟|嗇色園|Wong Tai Sin Temple|Sik Sik Yuen; 金紫荊廣場|金紫荊|Golden Bauhinia Square|Golden Bauhinia; 香港會議展覽中心|會展|會議展覽中心|Hong Kong Convention and Exhibition Centre|HKCEC|Convention Centre; 山頂纜車|Peak Tram; 香港體育館|紅館|紅磡體育館|Hong Kong Coliseum|HK Coliseum; 香港國際機場|赤鱲角機場|香港機場|Hong Kong International Airport|HKIA; 中銀大廈|中銀|中國銀行大廈|Bank of China Tower|BOC Tower; 環球貿易廣場|ICC|International Commerce Centre; 昂坪360|昂坪纜車|Ngong Ping 360|Ngong Ping Cable Car; 寶蓮寺|寶蓮禪寺|Po Lin Monastery; 青馬大橋|青馬橋|Tsing Ma Bridge; 獅子山|Lion Rock; 廟街|Temple Street|Temple Street Night Market",
      t3: "女人街|通菜街|Ladies' Market|Ladies Market|Tung Choi Street; 大澳|Tai O|Tai O Fishing Village; 中環摩天輪|摩天輪|香港摩天輪|Hong Kong Observation Wheel|Observation Wheel|Ferris Wheel; 凌霄閣|Peak Tower; 港珠澳大橋|Hong Kong-Zhuhai-Macao Bridge|Hong Kong Zhuhai Macau Bridge|HZMB; 中環至半山自動扶梯|半山扶手電梯|半山電梯|Mid-Levels Escalator|Central-Mid-Levels Escalator; 香港文化中心|文化中心|Hong Kong Cultural Centre|Cultural Centre; 香港太空館|太空館|Hong Kong Space Museum|Space Museum; 半島酒店|The Peninsula|Peninsula Hotel; 文武廟|Man Mo Temple; 車公廟|Che Kung Temple; 志蓮淨苑|Chi Lin Nunnery; 天際100|Sky100|Sky 100; 時代廣場|Times Square; 滙豐總行大廈|滙豐大廈|HSBC Building|HSBC Main Building|HSBC Headquarters; 重慶大廈|Chungking Mansions; 赤柱|Stanley; 淺水灣|Repulse Bay; 大館|Tai Kwun; 西九文化區|西九|West Kowloon Cultural District|West Kowloon; M+|M+博物館|M Plus|Mplus; 香港故宮文化博物館|香港故宮|故宮|Hong Kong Palace Museum|Palace Museum; 鯉魚門|Lei Yue Mun; 九龍寨城公園|九龍城寨公園|寨城公園|Kowloon Walled City Park; 南蓮園池|Nan Lian Garden; 香港大球場|大球場|Hong Kong Stadium; 啟德體育園|啟德主場館|Kai Tak Sports Park|Kai Tak Stadium; 跑馬地馬場|Happy Valley Racecourse; 沙田馬場|Sha Tin Racecourse; 美利樓|Murray House; 1881|1881 Heritage|前水警總部|Former Marine Police Headquarters; 彩虹邨|Choi Hung Estate; 怪獸大廈|益昌大廈|海山樓|Monster Building|Yick Cheong Building; 花墟|Flower Market; 雀鳥花園|雀仔街|Bird Garden|Yuen Po Street Bird Garden; 金魚街|Goldfish Market|Goldfish Street; 波鞋街|Sneakers Street|Fa Yuen Street; 終審法院大樓|終審法院|舊立法會大樓|Court of Final Appeal|Old Supreme Court Building; 元創方|PMQ; 香港歷史博物館|歷史博物館|Hong Kong Museum of History|Museum of History; 香港科學館|科學館|Hong Kong Science Museum|Science Museum; 香港藝術館|藝術館|Hong Kong Museum of Art|Museum of Art; 力寶中心|Lippo Centre",
      t4: "中環街市|Central Market; 香港仔避風塘|Aberdeen Typhoon Shelter; 珍寶海鮮舫|珍寶|Jumbo Floating Restaurant|Jumbo; 香港大會堂|大會堂|Hong Kong City Hall|City Hall; 皇后像廣場|Statue Square; 圓玄學院|Yuen Yuen Institute; 萬佛寺|Ten Thousand Buddhas Monastery; 林村許願樹|許願樹|Lam Tsuen Wishing Trees|Wishing Tree; 香港海防博物館|海防博物館|Hong Kong Museum of Coastal Defence; 香港文化博物館|文化博物館|Hong Kong Heritage Museum|Heritage Museum; 香港中央圖書館|中央圖書館|Hong Kong Central Library|Central Library; 啟德郵輪碼頭|郵輪碼頭|Kai Tak Cruise Terminal; 幻彩詠香江|A Symphony of Lights|Symphony of Lights; 禮賓府|Government House; 石板街|砵典乍街|Pottinger Street; 嘉道理農場|嘉道理農場暨植物園|Kadoorie Farm and Botanic Garden|Kadoorie Farm; 米埔自然保護區|米埔|Mai Po Nature Reserve|Mai Po Marshes; 亞洲國際博覽館|博覽館|AsiaWorld-Expo; 香港科學園|科學園|Hong Kong Science Park|Science Park; 昂坪市集|Ngong Ping Village; 張保仔洞|Cheung Po Tsai Cave; 尖沙咀海濱長廊|海濱長廊|Tsim Sha Tsui Promenade|TST Promenade; 望夫石|Amah Rock; 伊利沙伯體育館|伊館|Queen Elizabeth Stadium; 中環碼頭|Central Piers; 蘇豪|SOHO; 美荷樓|Mei Ho House; 茶具文物館|Flagstaff House Museum of Tea Ware|Flagstaff House; 香港動植物公園|兵頭花園|Hong Kong Zoological and Botanical Gardens|Zoological and Botanical Gardens; 景賢里|King Yin Lei; 甘棠第|孫中山紀念館|Kom Tong Hall|Dr Sun Yat-sen Museum; 蓮花宮|Lin Fa Kung; 宋王臺|宋王臺花園|Sung Wong Toi Garden|Sung Wong Toi; 舊灣仔郵政局|Old Wan Chai Post Office; 藍屋|Blue House; 雷生春|Lui Seng Chun; 青松觀|Ching Chung Koon; 香港鐵路博物館|鐵路博物館|Hong Kong Railway Museum|Railway Museum; 香港醫學博物館|Hong Kong Museum of Medical Sciences; 香港海事博物館|海事博物館|Hong Kong Maritime Museum|Maritime Museum; 立法會綜合大樓|立法會|Legislative Council Complex|LegCo; 政府總部|Central Government Offices|Central Government Complex; 聖約翰座堂|St. John's Cathedral; 心經簡林|Wisdom Path; 青山寺|Tsing Shan Monastery; 鴨靈號|Dukling; 北帝廟|玉虛宮|Pak Tai Temple; 屏山文物徑|Ping Shan Heritage Trail; 三棟屋博物館|Sam Tung Uk Museum; 荔枝窩|Lai Chi Wo; 破邊洲|Po Pin Chau; 和昌大押|The Pawn; 南生圍|Nam Sang Wai; 香港文物探知館|Hong Kong Heritage Discovery Centre; 饒宗頤文化館|Jao Tsung-I Academy; 萬宜水庫東壩|東壩|High Island Reservoir East Dam|East Dam; 怡和午炮|午炮|Noonday Gun"
    },
    {
      id: "places-island",
      cat: "places",
      zh: "講一個香港嘅島嶼",
      q: "Name an island in Hong Kong",
      gem: "東平洲",
      strip: ["islands","island","島"],
      t1: "香港島|港島|Hong Kong Island|HK Island; 大嶼山|大嶼|Lantau Island|Lantau",
      t2: "南丫島|Lamma Island|Lamma; 長洲|Cheung Chau; 坪洲|Peng Chau; 青衣|Tsing Yi; 馬灣|Ma Wan; 鴨脷洲|Ap Lei Chau; 赤鱲角|Chek Lap Kok",
      t3: "蒲台島|Po Toi; 塔門|Tap Mun|Grass Island; 吉澳|Kat O|Crooked Island; 橋咀洲|橋咀|Kiu Tsui Chau|Sharp Island; 鹽田梓|Yim Tin Tsai; 東龍洲|Tung Lung Chau|Tung Lung Island; 滘西洲|Kau Sai Chau; 喜靈洲|Hei Ling Chau; 昂船洲|Stonecutters Island|Stonecutters; 石鼓洲|Shek Kwu Chau; 索罟群島|Soko Islands|Soko; 大鴉洲|Tai A Chau; 小鴉洲|Siu A Chau; 果洲群島|Ninepin Group|Ninepins; 鴨洲|Ap Chau; 赤洲|Port Island",
      t4: "周公島|Sunshine Island; 交椅洲|Kau Yi Chau; 青洲|Green Island; 馬屎洲|Ma Shi Chau; 往灣洲|Wong Wan Chau; 橫瀾島|Waglan Island; 螺洲|Beaufort Island; 宋崗|Sung Kong; 火石洲|Basalt Island; 沙洲|Sha Chau; 龍鼓洲|Lung Kwu Chau; 大磨刀|Tai Mo To; 小磨刀|Siu Mo To; 燈籠洲|Tang Lung Chau; 小交椅洲|Siu Kau Yi Chau; 頭顱洲|Tau Lo Chau; 甕缸群島|Ung Kong Group; 橫洲|Wang Chau; 印洲|Yan Chau; 吊鐘洲|Jin Island; 白沙洲|Pak Sha Chau; 東平洲|平洲|Tung Ping Chau|Ping Chau"
    },
    {
      id: "places-park",
      cat: "places",
      zh: "講一個市區公園或者花園（郊野公園除外）",
      q: "Name a city park or garden in HK (not a country park)",
      gem: "卜公花園",
      strip: ["park","公園"],
      t1: "維多利亞公園|維園|Victoria Park; 九龍公園|Kowloon Park",
      t2: "香港公園|Hong Kong Park; 香港濕地公園|濕地公園|Hong Kong Wetland Park|Wetland Park; 香港動植物公園|動植物公園|兵頭花園|Hong Kong Zoological and Botanical Gardens|Botanical Gardens|Zoological and Botanical Gardens; 九龍寨城公園|寨城公園|Kowloon Walled City Park; 沙田公園|Sha Tin Park; 屯門公園|Tuen Mun Park; 添馬公園|Tamar Park",
      t3: "南蓮園池|Nan Lian Garden; 大埔海濱公園|Tai Po Waterfront Park; 荔枝角公園|Lai Chi Kok Park; 鰂魚涌公園|Quarry Bay Park; 摩士公園|Morse Park; 中山紀念公園|Sun Yat Sen Memorial Park; 天水圍公園|Tin Shui Wai Park; 遮打花園|Chater Garden; 西九藝術公園|藝術公園|Art Park|West Kowloon Art Park; 青衣公園|Tsing Yi Park; 城門谷公園|Shing Mun Valley Park; 荃灣公園|Tsuen Wan Park; 元朗公園|Yuen Long Park; 北區公園|North District Park; 馬鞍山公園|Ma On Shan Park; 啟德跑道公園|跑道公園|Kai Tak Runway Park",
      t4: "九龍仔公園|Kowloon Tsai Park; 觀塘海濱花園|觀塘海濱|Kwun Tong Promenade; 將軍澳海濱公園|Tseung Kwan O Waterfront Park; 賈炳達道公園|Carpenter Road Park; 蒲崗村道公園|Po Kong Village Road Park; 卑路乍灣公園|Belcher Bay Park; 石硤尾公園|Shek Kip Mei Park; 深水埗公園|Sham Shui Po Park; 柴灣公園|Chai Wan Park; 鯉魚門公園|Lei Yue Mun Park; 九龍灣公園|Kowloon Bay Park; 梳士巴利花園|Salisbury Garden; 灣仔公園|Wan Chai Park; 佐治五世紀念公園|King George V Memorial Park; 葵涌公園|Kwai Chung Park; 荃灣海濱公園|Tsuen Wan Riviera Park; 彭福公園|Penfold Park; 宋王臺花園|宋皇臺花園|Sung Wong Toi Garden; 牛池灣公園|Ngau Chi Wan Park; 苗圃公園|Nursery Park; 卜公花園|Blake Garden"
    },
    {
      id: "places-beach",
      cat: "places",
      zh: "講一個香港泳灘",
      q: "Name a beach in Hong Kong",
      gem: "蘆鬚城",
      strip: ["beach","泳灘","海灘"],
      t1: "淺水灣|Repulse Bay; 石澳|Shek O",
      t2: "深水灣|Deep Water Bay; 赤柱正灘|赤柱|Stanley Main Beach|Stanley; 大浪灣|Big Wave Bay; 銀線灣|Silverstrand|Silver Strand; 清水灣第一灣|清水灣一灣|Clear Water Bay First Beach; 清水灣第二灣|清水灣二灣|Clear Water Bay Second Beach; 黃金泳灘|黃金|Golden Beach",
      t3: "長沙|長沙灘|Cheung Sha|上長沙|下長沙|Upper Cheung Sha|Lower Cheung Sha; 長洲東灣|東灣|Cheung Chau Tung Wan|Tung Wan; 中灣|Middle Bay; 南灣|South Bay; 大浪西灣|西灣|Tai Long Sai Wan|Sai Wan; 咸田灣|咸田|Ham Tin; 大灣|Tai Wan; 塘福|Tong Fuk; 貝澳|Pui O; 銀礦灣|梅窩|Silver Mine Bay|Mui Wo|銀鑛灣; 洪聖爺灣|洪聖爺|Hung Shing Yeh; 觀音灣|Kwun Yam Wan; 麗都灣|Lido; 汀九灣|汀九|Ting Kau; 蝴蝶灣|Butterfly Beach",
      t4: "舂坎角|Chung Hom Kok; 聖士提反灣|St. Stephen's Beach|St Stephen's; 浪茄|浪茄灣|Long Ke; 廈門灣|Hap Mun Bay; 龍尾|大埔龍尾|Lung Mei|Tai Po Lung Mei; 近水灣|Approach Beach; 馬灣東灣|Ma Wan Tung Wan; 加多利灣|Kadoorie Beach; 青山灣|Castle Peak Beach; 舊咖啡灣|Old Cafeteria Beach; 新咖啡灣|New Cafeteria Beach; 夏萍灣|Hairpin Beach; 龜背灣|Turtle Cove; 石澳後灘|Rocky Bay; 釣魚灣|Anglers' Beach; 雙仙灣|Gemini Beaches|Gemini; 海美灣|Hoi Mei Wan; 更生灣|Casam Beach; 三星灣|Trio Beach; 橋咀|Kiu Tsui Beach; 蘆鬚城|Lo So Shing"
    },
    {
      id: "places-hike",
      cat: "places",
      zh: "講一座香港山峰或者一條行山徑",
      q: "Name a hill, peak or hiking trail in Hong Kong",
      gem: "釣魚翁",
      strip: ["trail","徑"],
      t1: "獅子山|Lion Rock; 太平山|扯旗山|山頂|Victoria Peak|The Peak; 大帽山|Tai Mo Shan",
      t2: "龍脊|Dragon's Back; 鳳凰山|Lantau Peak|Fung Wong Shan; 麥理浩徑|MacLehose Trail; 馬鞍山|Ma On Shan; 飛鵝山|Kowloon Peak|Fei Ngo Shan; 八仙嶺|Pat Sin Leng; 大東山|Sunset Peak; 衛奕信徑|Wilson Trail; 港島徑|Hong Kong Trail; 鳳凰徑|Lantau Trail",
      t3: "筆架山|Beacon Hill; 青山|Castle Peak; 蚺蛇尖|Sharp Peak; 針山|Needle Hill; 草山|Grassy Hill; 大刀屻|Tai To Yan; 柏架山|Mount Parker; 畢拿山|Mount Butler; 渣甸山|Jardine's Lookout; 紫羅蘭山|Violet Hill; 孖崗山|The Twins; 大老山|Tate's Cairn; 西高山|High West; 摩星嶺|Mount Davis; 盧吉道|Lugard Road; 金督馳馬徑|Sir Cecil's Ride; 布力徑|Black's Link; 寶雲道|Bowen Road; 慈雲山|Tsz Wan Shan; 吊手岩|Pyramid Hill; 尖山|鷹巢山|Eagle's Nest; 九龍坑山|Cloudy Hill; 屏風山|Ping Fung Shan; 水牛山|Buffalo Hill",
      t4: "魔鬼山|Devil's Peak; 老虎頭|Lo Fu Tau; 觀音山|Kwun Yam Shan; 寶馬山|Braemar Hill; 雞公山|Kai Kung Shan; 歌賦山|Mount Gough; 奇力山|Mount Kellett; 聶高信山|Mount Nicholson; 二東山|Yi Tung Shan; 蓮花山|Lin Fa Shan; 夏力道|Harlech Road; 雞公嶺|大羅天|Kai Kung Leng|Tai Lo Tin; 狗牙嶺|Kau Nga Ling; 東洋山|Tung Yeung Shan; 九逕山|Kau Keng Shan; 牛押山|Ngau Ngak Shan|The Hunch Backs; 金馬倫山|Mount Cameron; 小馬山|Siu Ma Shan; 哥連臣山|Mount Collinson; 鶴咀山|D'Aguilar Peak; 砵甸乍山|Pottinger Peak; 西灣山|Sai Wan Shan; 山地塘|Mount Stenhouse; 犁壁山|Lai Pek Shan; 彌勒山|Nei Lak Shan; 四方山|Sze Fong Shan; 妙高台|Miu Ko Toi; 紅花寨|Hung Fa Chai; 吊燈籠|Tiu Tang Lung; 三支香|青衣山|Tsing Yi Peak; 照鏡環山|Chiu Keng Wan Shan; 釣魚翁|High Junk Peak"
    },
    {
      id: "places-district",
      cat: "places",
      zh: "講出香港十八區其中一區",
      q: "Name one of Hong Kong's 18 districts",
      gem: "葵青",
      strip: ["district","區"],
      t1: "灣仔|Wan Chai; 沙田|Sha Tin|Shatin",
      t2: "觀塘|Kwun Tong; 元朗|Yuen Long; 屯門|Tuen Mun",
      t3: "荃灣|Tsuen Wan; 深水埗|Sham Shui Po|SSP; 黃大仙|Wong Tai Sin; 油尖旺|Yau Tsim Mong|YTM; 九龍城|Kowloon City; 大埔|Tai Po",
      t4: "西貢|Sai Kung; 東區|Eastern|East; 南區|Southern|South; 北區|North|Northern; 中西區|Central and Western|Central & Western; 離島|Islands|Island; 葵青|Kwai Tsing"
    },
    {
      id: "places-area",
      cat: "places",
      zh: "講一個香港地區（街坊叫得出嘅地方名）",
      q: "Name a Hong Kong neighbourhood or area",
      gem: "打鼓嶺",
      t1: "旺角|Mong Kok|Mongkok|MK; 銅鑼灣|Causeway Bay|CWB; 尖沙咀|尖沙嘴|Tsim Sha Tsui|TST; 中環|Central; 灣仔|Wan Chai",
      t2: "油麻地|Yau Ma Tei|YMT; 深水埗|Sham Shui Po|SSP; 沙田|Sha Tin|Shatin; 荃灣|Tsuen Wan; 元朗|Yuen Long; 屯門|Tuen Mun; 觀塘|Kwun Tong; 將軍澳|Tseung Kwan O|TKO; 西貢|Sai Kung; 大埔|Tai Po; 太子|Prince Edward; 北角|North Point; 九龍城|Kowloon City; 土瓜灣|To Kwa Wan; 紅磡|Hung Hom; 九龍灣|Kowloon Bay; 尖東|尖沙咀東|Tsim Sha Tsui East|TST East; 何文田|Ho Man Tin; 九龍塘|Kowloon Tong; 黃大仙|Wong Tai Sin; 鑽石山|Diamond Hill; 彩虹|Choi Hung; 牛頭角|Ngau Tau Kok; 藍田|Lam Tin",
      t3: "油塘|Yau Tong; 坑口|Hang Hau; 大圍|Tai Wai; 火炭|Fo Tan; 馬鞍山|Ma On Shan; 粉嶺|Fanling; 上水|Sheung Shui; 天水圍|Tin Shui Wai; 葵涌|Kwai Chung; 青衣|Tsing Yi; 東涌|Tung Chung; 赤柱|Stanley; 香港仔|Aberdeen; 鴨脷洲|Ap Lei Chau; 堅尼地城|堅城|Kennedy Town|K Town; 西環|Sai Wan; 西營盤|Sai Ying Pun|SYP; 上環|Sheung Wan; 金鐘|Admiralty; 跑馬地|Happy Valley; 天后|Tin Hau; 鰂魚涌|Quarry Bay; 太古|Tai Koo|Taikoo|太古城|Taikoo Shing; 筲箕灣|Shau Kei Wan; 柴灣|Chai Wan; 長沙灣|Cheung Sha Wan; 荔枝角|Lai Chi Kok; 美孚|Mei Foo; 佐敦|Jordan; 大角咀|Tai Kok Tsui; 半山|Mid-Levels|Mid Levels; 山頂|The Peak; 淺水灣|Repulse Bay; 薄扶林|Pok Fu Lam; 樂富|Lok Fu; 慈雲山|Tsz Wan Shan; 新蒲崗|San Po Kong; 啟德|Kai Tak; 石硤尾|Shek Kip Mei; 橫頭磡|Wang Tau Hom; 牛池灣|Ngau Chi Wan; 秀茂坪|Sau Mau Ping; 鯉魚門|Lei Yue Mun; 調景嶺|Tiu Keng Leng; 寶琳|Po Lam; 康城|日出康城|LOHAS Park; 清水灣|Clear Water Bay; 大坑|Tai Hang; 炮台山|Fortress Hill; 西灣河|Sai Wan Ho; 杏花邨|Heng Fa Chuen; 小西灣|Siu Sai Wan; 石澳|Shek O; 黃竹坑|Wong Chuk Hang; 數碼港|Cyberport; 華富|Wah Fu",
      t4: "黃埔|Whampoa; 京士柏|King's Park; 又一村|Yau Yat Chuen; 葵芳|Kwai Fong; 荔景|Lai King; 大窩口|Tai Wo Hau; 深井|Sham Tseng; 馬灣|Ma Wan; 汀九|Ting Kau; 錦田|Kam Tin; 洪水橋|Hung Shui Kiu; 流浮山|Lau Fau Shan; 大澳|Tai O; 梅窩|Mui Wo; 愉景灣|Discovery Bay|DB; 沙頭角|Sha Tau Kok; 羅湖|Lo Wu; 落馬洲|Lok Ma Chau; 古洞|Kwu Tung; 太和|Tai Wo; 大埔墟|Tai Po Market; 林村|Lam Tsuen; 烏溪沙|Wu Kai Sha; 掃管笏|So Kwun Wat; 石塘咀|Shek Tong Tsui; 南昌|Nam Cheong; 奧運|Olympic; 馬頭圍|Ma Tau Wai; 馬頭角|Ma Tau Kok; 寶馬山|Braemar Hill; 深水灣|Deep Water Bay; 米埔|Mai Po; 兆康|Siu Hong; 八鄉|Pat Heung; 坪輋|Ping Che; 鹿頸|Luk Keng; 白石角|Pak Shek Kok; 茶果嶺|Cha Kwo Ling; 摩星嶺|Mount Davis; 渣甸山|Jardine's Lookout; 屏山|Ping Shan; 廈村|Ha Tsuen; 小瀝源|Siu Lek Yuen; 沙田圍|Sha Tin Wai; 水泉澳|Shui Chuen O; 顯徑|Hin Keng; 石門|Shek Mun; 九肚山|Kau To Shan; 順利|Shun Lee; 坪石|Ping Shek; 彩雲|Choi Wan; 竹園|Chuk Yuen; 東頭|Tung Tau; 大潭|Tai Tam; 壽臣山|Shouson Hill; 田灣|Tin Wan; 石排灣|Shek Pai Wan; 聯和墟|Luen Wo Hui; 大埔滘|Tai Po Kau; 馬料水|Ma Liu Shui; 白沙灣|Pak Sha Wan; 青龍頭|Tsing Lung Tau; 欣澳|Sunny Bay; 三聖|Sam Shing; 藍地|Lam Tei; 朗屏|Long Ping; 新田|San Tin; 石崗|Shek Kong; 船灣|Shuen Wan; 大水坑|Tai Shui Hang; 舂坎角|Chung Hom Kok; 石籬|Shek Lei; 梨木樹|Lei Muk Shue; 石蔭|Shek Yam; 打鼓嶺|Ta Kwu Ling"
    },
    {
      id: "places-mall",
      cat: "places",
      zh: "講一個香港商場",
      q: "Name a Hong Kong shopping mall",
      gem: "好景商業中心",
      strip: ["shopping centre","shopping mall","商場"],
      t1: "海港城|海運大廈|海洋中心|Harbour City|Ocean Terminal|Ocean Centre; 時代廣場|Times Square; 國際金融中心商場|IFC商場|IFC|IFC Mall; 太古廣場|Pacific Place",
      t2: "朗豪坊|Langham Place; 新城市廣場|New Town Plaza|NTP; 又一城|Festival Walk; APM; 圓方|Elements; 希慎廣場|Hysan Place; 利園|Lee Gardens; 置地廣場|The Landmark|Landmark; K11 Musea; K11|K11 Art Mall; 太古城中心|Cityplaza|City Plaza; 荷里活廣場|Plaza Hollywood",
      t3: "MegaBox|Mega Box; 奧海城|Olympian City; 西九龍中心|Dragon Centre; 黃金商場|黃金電腦商場|高登電腦中心|高登|Golden Computer Arcade|Golden Computer Centre; 信和中心|Sino Centre; 東港城|East Point City; 新都城|Metro City Plaza|Metro City; 青衣城|Maritime Square; 荃新天地|Citywalk|City Walk; 屯門市廣場|Tuen Mun Town Plaza|TMTP; 形點|元朗形點|YOHO Mall|YOHO; 東薈城|Citygate; 崇光|SOGO; 世貿中心|World Trade Centre|WTC; 德福廣場|Telford Plaza; 淘大商場|Amoy Plaza; 美麗華廣場|Mira Place; 國際廣場|iSQUARE|i Square; The ONE; 星光行|Star House; 中港城|China Hong Kong City; 名店坊|Fashion Walk; 利舞臺廣場|利舞臺|Lee Theatre Plaza; 皇室堡|Windsor House; 太子大廈|Prince's Building; 新世紀廣場|MOKO|Grand Century Place; PopCorn|Pop Corn; 嘉湖銀座|Kingswood Ginza",
      t4: "大埔超級城|Tai Po Mega Mall; 上水廣場|Landmark North; 新港城中心|新港城|MOSTown|Sunshine City Plaza; 愉景新城|Discovery Park; 荃灣廣場|Tsuen Wan Plaza; V City|VCity; AIRSIDE|啟德AIRSIDE; 數碼港商場|The Arcade|Cyberport Arcade; 圍方|The Wai; 如心廣場|Nina Mall; 新都會廣場|Metroplaza; 葵涌廣場|Kwai Chung Plaza; 黃埔天地|The Whampoa|Whampoa Garden; 樂富廣場|Lok Fu Place; 黃大仙中心|Temple Mall; The LOHAS|康城The LOHAS; 利東街|Lee Tung Avenue; 先達廣場|Sin Tat Plaza; 旺角中心|Argyle Centre; D2 Place; T.O.P|This Is Our Place; 綠楊坊|Luk Yeung Galleria; 沙田廣場|Shatin Plaza; 好運中心|Lucky Plaza; 上水中心|Sheung Shui Centre; 元朗廣場|Yuen Long Plaza; 銅鑼灣廣場|Causeway Bay Plaza; 金鐘廊|Queensway Plaza; 海富中心|Admiralty Centre; 柏麗購物大道|Park Lane Shopper's Boulevard|Park Lane; 匯景廣場|Sceneway Plaza; 兆萬中心|CTMA Centre; 裕民坊|YM²; T Town; 粉嶺中心|Fanling Centre; 好景商業中心|好景|Ho King Commercial Centre|Ho King"
    },
    {
      id: "places-reservoir",
      cat: "places",
      zh: "講一個香港水塘",
      q: "Name a reservoir in Hong Kong",
      gem: "黃泥涌水塘",
      strip: ["reservoirs","reservoir","淡水湖","水塘","水庫"],
      t1: "萬宜水庫|High Island Reservoir|High Island; 船灣淡水湖|Plover Cove Reservoir|Plover Cove",
      t2: "城門水塘|銀禧水塘|Shing Mun Reservoir|Jubilee Reservoir; 大潭水塘|Tai Tam Reservoir|Tai Tam; 大欖涌水塘|大欖|Tai Lam Chung Reservoir|Tai Lam Chung|Tai Lam",
      t3: "石壁水塘|Shek Pik Reservoir; 薄扶林水塘|Pok Fu Lam Reservoir; 九龍水塘|Kowloon Reservoir; 下城門水塘|Lower Shing Mun Reservoir; 香港仔水塘|Aberdeen Reservoir; 石梨貝水塘|Shek Lei Pui Reservoir; 九龍接收水塘|Kowloon Reception Reservoir; 九龍副水塘|Kowloon Byewash Reservoir",
      t4: "鶴藪水塘|Hok Tau Reservoir; 流水響水塘|Lau Shui Heung Reservoir; 香港仔上水塘|Aberdeen Upper Reservoir|Upper Aberdeen; 香港仔下水塘|Aberdeen Lower Reservoir|Lower Aberdeen; 大潭上水塘|Tai Tam Upper Reservoir|Upper Tai Tam; 大潭副水塘|Tai Tam Byewash Reservoir; 大潭中水塘|Tai Tam Intermediate Reservoir; 大潭篤水塘|Tai Tam Tuk Reservoir; 河背水塘|Ho Pui Reservoir; 黃泥涌水塘|Wong Nai Chung Reservoir"
    },
    {
      id: "mtr-any",
      cat: "transport",
      zh: "講一個港鐵站（重鐵，2025年路綫）",
      q: "Name an MTR station (heavy rail, 2025 network)",
      gem: "馬場",
      strip: ["station","mtr","站","港鐵"],
      t1: "旺角|Mong Kok|Mongkok|MK; 中環|Central; 銅鑼灣|Causeway Bay|CWB; 尖沙咀|尖沙嘴|Tsim Sha Tsui|TST; 金鐘|Admiralty",
      t2: "灣仔|Wan Chai|Wanchai; 油麻地|Yau Ma Tei|YMT; 太子|Prince Edward; 九龍塘|Kowloon Tong; 沙田|Sha Tin|Shatin; 荃灣|Tsuen Wan; 觀塘|Kwun Tong; 屯門|Tuen Mun; 元朗|Yuen Long; 將軍澳|Tseung Kwan O|TKO; 東涌|Tung Chung; 機場|Airport; 北角|North Point; 紅磡|Hung Hom; 鑽石山|Diamond Hill",
      t3: "黃大仙|Wong Tai Sin; 深水埗|Sham Shui Po|SSP; 佐敦|Jordan; 上環|Sheung Wan; 大埔墟|Tai Po Market; 上水|Sheung Shui; 天水圍|Tin Shui Wai; 九龍灣|Kowloon Bay; 迪士尼|迪士尼樂園|Disneyland Resort|Disneyland|Disney; 大圍|Tai Wai; 粉嶺|Fanling; 羅湖|Lo Wu; 堅尼地城|堅城|Kennedy Town|K Town; 香港大學|港大|HKU|Hong Kong University|University of Hong Kong; 西營盤|Sai Ying Pun|SYP; 天后|Tin Hau; 鰂魚涌|Quarry Bay; 太古|Tai Koo|Taikoo; 筲箕灣|Shau Kei Wan; 柴灣|Chai Wan; 牛頭角|Ngau Tau Kok; 藍田|Lam Tin; 油塘|Yau Tong; 彩虹|Choi Hung; 樂富|Lok Fu; 美孚|Mei Foo; 長沙灣|Cheung Sha Wan; 荔枝角|Lai Chi Kok|LCK; 葵芳|Kwai Fong; 青衣|Tsing Yi; 海洋公園|Ocean Park; 馬鞍山|Ma On Shan; 坑口|Hang Hau; 寶琳|Po Lam",
      t4: "何文田|Ho Man Tin; 黃埔|Whampoa; 九龍|Kowloon; 香港|Hong Kong; 火炭|Fo Tan; 大學|University; 尖東|East Tsim Sha Tsui|Tsim Sha Tsui East; 啟德|Kai Tak; 土瓜灣|To Kwa Wan; 調景嶺|Tiu Keng Leng|TKL; 旺角東|Mong Kok East|MK East; 會展|Exhibition Centre|Exhibition Center; 石硤尾|Shek Kip Mei; 荔景|Lai King; 葵興|Kwai Hing; 大窩口|Tai Wo Hau; 南昌|Nam Cheong; 奧運|Olympic; 欣澳|Sunny Bay; 康城|日出康城|LOHAS Park; 太和|Tai Wo; 落馬洲|Lok Ma Chau; 黃竹坑|Wong Chuk Hang; 烏溪沙|Wu Kai Sha; 車公廟|Che Kung Temple; 第一城|沙田第一城|City One; 沙田圍|Sha Tin Wai; 石門|Shek Mun; 荃灣西|Tsuen Wan West; 柯士甸|Austin; 朗屏|Long Ping; 宋皇臺|宋王臺|Sung Wong Toi; 海怡半島|海怡|South Horizons; 炮台山|Fortress Hill; 西灣河|Sai Wan Ho; 杏花邨|Heng Fa Chuen|HFC; 博覽館|亞洲國際博覽館|AsiaWorld-Expo|Asia World Expo|AWE; 利東|Lei Tung; 大水坑|Tai Shui Hang; 恆安|Heng On; 顯徑|Hin Keng; 錦上路|Kam Sheung Road; 兆康|Siu Hong; 馬場|Racecourse|Race Course"
    },
    {
      id: "mtr-island",
      cat: "transport",
      zh: "講一個港島綫車站",
      q: "Name a station on the Island Line",
      gem: "炮台山",
      strip: ["station","mtr","站","港鐵"],
      t1: "中環|Central",
      t2: "金鐘|Admiralty; 灣仔|Wan Chai|Wanchai",
      t3: "銅鑼灣|Causeway Bay|CWB; 北角|North Point; 上環|Sheung Wan; 堅尼地城|堅城|Kennedy Town|K Town; 西營盤|Sai Ying Pun|SYP; 天后|Tin Hau",
      t4: "鰂魚涌|Quarry Bay; 太古|Tai Koo|Taikoo; 筲箕灣|Shau Kei Wan; 柴灣|Chai Wan; 香港大學|港大|HKU|Hong Kong University|University of Hong Kong; 西灣河|Sai Wan Ho; 杏花邨|Heng Fa Chuen|HFC; 炮台山|Fortress Hill"
    },
    {
      id: "mtr-tsuenwan",
      cat: "transport",
      zh: "講一個荃灣綫車站",
      q: "Name a station on the Tsuen Wan Line",
      gem: "大窩口",
      strip: ["station","mtr","站","港鐵"],
      t1: "中環|Central",
      t2: "金鐘|Admiralty; 尖沙咀|尖沙嘴|Tsim Sha Tsui|TST",
      t3: "旺角|Mong Kok|Mongkok|MK; 油麻地|Yau Ma Tei|YMT; 荃灣|Tsuen Wan; 太子|Prince Edward; 深水埗|Sham Shui Po|SSP",
      t4: "佐敦|Jordan; 美孚|Mei Foo; 長沙灣|Cheung Sha Wan; 荔枝角|Lai Chi Kok|LCK; 葵芳|Kwai Fong; 荔景|Lai King; 葵興|Kwai Hing; 大窩口|Tai Wo Hau"
    },
    {
      id: "mtr-kwuntong",
      cat: "transport",
      zh: "講一個觀塘綫車站",
      q: "Name a station on the Kwun Tong Line",
      gem: "石硤尾",
      strip: ["station","mtr","站","港鐵"],
      t1: "旺角|Mong Kok|Mongkok|MK",
      t2: "油麻地|Yau Ma Tei|YMT; 觀塘|Kwun Tong",
      t3: "九龍塘|Kowloon Tong; 黃大仙|Wong Tai Sin; 鑽石山|Diamond Hill; 太子|Prince Edward; 彩虹|Choi Hung; 九龍灣|Kowloon Bay",
      t4: "牛頭角|Ngau Tau Kok; 藍田|Lam Tin; 樂富|Lok Fu; 何文田|Ho Man Tin; 黃埔|Whampoa; 油塘|Yau Tong; 調景嶺|Tiu Keng Leng|TKL; 石硤尾|Shek Kip Mei"
    },
    {
      id: "mtr-eastrail",
      cat: "transport",
      zh: "講一個東鐵綫車站（金鐘至羅湖／落馬洲）",
      q: "Name a station on the East Rail Line (Admiralty to Lo Wu / Lok Ma Chau)",
      gem: "馬場",
      strip: ["station","mtr","站","港鐵"],
      t1: "金鐘|Admiralty",
      t2: "紅磡|Hung Hom; 九龍塘|Kowloon Tong",
      t3: "沙田|Sha Tin|Shatin; 大圍|Tai Wai; 上水|Sheung Shui; 羅湖|Lo Wu; 大埔墟|Tai Po Market",
      t4: "旺角東|Mong Kok East|MK East; 火炭|Fo Tan; 大學|University; 粉嶺|Fanling; 會展|Exhibition Centre|Exhibition Center; 落馬洲|Lok Ma Chau; 太和|Tai Wo; 馬場|Racecourse|Race Course"
    },
    {
      id: "mtr-tuenma",
      cat: "transport",
      zh: "講一個屯馬綫車站",
      q: "Name a station on the Tuen Ma Line",
      gem: "顯徑",
      strip: ["station","mtr","站","港鐵"],
      t1: "屯門|Tuen Mun; 元朗|Yuen Long",
      t2: "天水圍|Tin Shui Wai; 大圍|Tai Wai; 鑽石山|Diamond Hill; 紅磡|Hung Hom",
      t3: "馬鞍山|Ma On Shan; 美孚|Mei Foo; 何文田|Ho Man Tin; 啟德|Kai Tak; 烏溪沙|Wu Kai Sha; 車公廟|Che Kung Temple; 沙田圍|Sha Tin Wai; 第一城|沙田第一城|City One; 土瓜灣|To Kwa Wan",
      t4: "尖東|East Tsim Sha Tsui|Tsim Sha Tsui East; 南昌|Nam Cheong; 荃灣西|Tsuen Wan West; 宋皇臺|宋王臺|Sung Wong Toi; 石門|Shek Mun; 柯士甸|Austin; 朗屏|Long Ping; 兆康|Siu Hong; 恆安|Heng On; 大水坑|Tai Shui Hang; 錦上路|Kam Sheung Road; 顯徑|Hin Keng"
    },
    {
      id: "mtr-small",
      cat: "transport",
      zh: "講一個將軍澳綫、東涌綫、機場快綫、迪士尼綫或南港島綫車站",
      q: "Name a station on the Tseung Kwan O, Tung Chung, Airport Express, Disneyland Resort or South Island Line",
      gem: "利東",
      strip: ["station","mtr","站","港鐵"],
      t1: "將軍澳|Tseung Kwan O|TKO; 東涌|Tung Chung",
      t2: "機場|Airport; 迪士尼|迪士尼樂園|Disneyland Resort|Disneyland|Disney; 北角|North Point",
      t3: "海洋公園|Ocean Park; 坑口|Hang Hau; 寶琳|Po Lam; 康城|日出康城|LOHAS Park; 調景嶺|Tiu Keng Leng|TKL; 油塘|Yau Tong; 鰂魚涌|Quarry Bay; 青衣|Tsing Yi",
      t4: "香港|Hong Kong; 九龍|Kowloon; 欣澳|Sunny Bay; 黃竹坑|Wong Chuk Hang; 金鐘|Admiralty; 南昌|Nam Cheong; 荔景|Lai King; 奧運|Olympic; 博覽館|亞洲國際博覽館|AsiaWorld-Expo|Asia World Expo|AWE; 海怡半島|海怡|South Horizons; 利東|Lei Tung"
    },
    {
      id: "transport-type",
      cat: "transport",
      zh: "講一種香港公共交通工具（或者營辦商）",
      q: "Name a kind of public transport in HK (or an operator)",
      gem: "街渡",
      t1: "港鐵|地鐵|MTR|subway|metro|underground; 巴士|雙層巴士|bus|double-decker|專營巴士|franchised bus",
      t2: "小巴|公共小巴|minibus|public light bus|van; 的士|計程車|taxi|cab; 電車|叮叮|tram|ding ding|dingding; 天星小輪|Star Ferry; 紅色小巴|紅van|red minibus|red van; 綠色小巴|綠van|green minibus|green van",
      t3: "渡輪|小輪|ferry; 山頂纜車|Peak Tram; 輕鐵|Light Rail|LRT; 機場快綫|Airport Express|AEL; 高鐵|廣深港高鐵|High Speed Rail|XRL; 九巴|KMB|Kowloon Motor Bus; 城巴|Citybus; 火車|鐵路|train|railway; 昂坪360|昂坪纜車|纜車|Ngong Ping 360|cable car; 新巴|New World First Bus|NWFB; 龍運|龍運巴士|Long Win|Long Win Bus; 新大嶼山巴士|嶼巴|New Lantao Bus|NLB; 跨境巴士|過境巴士|cross-border bus|cross boundary coach; 中環至半山自動扶梯|半山扶手電梯|Mid-Levels Escalator|escalator; 港鐵巴士|港鐵接駁巴士|MTR Bus|feeder bus",
      t4: "機場巴士|airport bus|Airbus; 噴射船|噴射飛航|TurboJET|jetfoil; 水上的士|water taxi; 居民巴士|residents' bus|resident bus|村巴|village bus; 金巴|港珠澳大橋穿梭巴士|HZMB shuttle bus|Golden Bus; 綠色的士|綠的|green taxi|NT taxi; 藍色的士|藍的|blue taxi|Lantau taxi; 紅色的士|紅的|red taxi|urban taxi; 海洋公園纜車|Ocean Park cable car; 人力車|rickshaw; 港九小輪|Hong Kong and Kowloon Ferry|HKKF; 新渡輪|Sun Ferry; 珊瑚海船務|Coral Sea Ferry; 富裕小輪|Fortune Ferry; 愉景灣航運|Discovery Bay Transportation; 舢舨|sampan; 皇巴|皇崗穿梭巴士|Huanggang shuttle bus; 直升機|空中快線|helicopter|Sky Shuttle; 九廣鐵路|九鐵|KCR|Kowloon-Canton Railway; 街渡|kaito|kai-to"
    },
    {
      id: "transport-tunnel",
      cat: "transport",
      zh: "講一條香港行車隧道或者大橋",
      q: "Name a Hong Kong road tunnel or bridge",
      gem: "愉景灣隧道",
      t1: "海底隧道|紅隧|紅磡海底隧道|Cross-Harbour Tunnel|CHT; 東區海底隧道|東隧|Eastern Harbour Crossing|EHC",
      t2: "西區海底隧道|西隧|Western Harbour Crossing|WHC; 獅子山隧道|獅隧|Lion Rock Tunnel; 青馬大橋|青馬橋|Tsing Ma Bridge; 港珠澳大橋|Hong Kong-Zhuhai-Macao Bridge|Hong Kong Zhuhai Macau Bridge|HZMB",
      t3: "大老山隧道|Tate's Cairn Tunnel; 城門隧道|Shing Mun Tunnels|Shing Mun Tunnel; 香港仔隧道|Aberdeen Tunnel; 將軍澳隧道|Tseung Kwan O Tunnel; 大欖隧道|Tai Lam Tunnel; 汀九橋|Ting Kau Bridge; 昂船洲大橋|Stonecutters Bridge; 青嶼幹線|Lantau Link; 尖山隧道|Eagle's Nest Tunnel; 長青隧道|Cheung Tsing Tunnel",
      t4: "啟德隧道|機場隧道|Kai Tak Tunnel|Airport Tunnel; 中環灣仔繞道|中環及灣仔繞道|Central-Wan Chai Bypass; 將軍澳—藍田隧道|將藍隧道|Tseung Kwan O-Lam Tin Tunnel|TKO Lam Tin Tunnel; 屯門至赤鱲角隧道|屯赤隧道|Tuen Mun-Chek Lap Kok Tunnel|Tuen Mun Chek Lap Kok Link; 汲水門大橋|Kap Shui Mun Bridge; 深圳灣公路大橋|深圳灣大橋|Shenzhen Bay Bridge; 鴨脷洲大橋|Ap Lei Chau Bridge; 將軍澳跨灣連接路|跨灣連接路|Cross Bay Link; 沙田嶺隧道|Sha Tin Heights Tunnel; 南灣隧道|Nam Wan Tunnel; 青衣大橋|Tsing Yi Bridge; 青衣北橋|Tsing Yi North Bridge; 愉景灣隧道|Discovery Bay Tunnel"
    },
    {
      id: "nature-animal",
      cat: "nature",
      zh: "講一種喺香港野外搵到嘅動物",
      q: "Name a wild animal you can find in Hong Kong",
      gem: "盧氏小樹蛙",
      t1: "中華白海豚|白海豚|粉紅海豚|Chinese white dolphin|pink dolphin|white dolphin|Indo-Pacific humpback dolphin; 野豬|wild boar|boar|wild pig; 獼猴|馬騮|猴子|macaque|monkey|rhesus macaque",
      t2: "黃牛|牛|cattle|cow|feral cattle; 水牛|water buffalo|buffalo; 蛇|snake; 蝙蝠|bat; 老鼠|rat|mouse; 曱甴|蟑螂|cockroach|roach; 蚊|蚊子|mosquito; 穿山甲|pangolin|Chinese pangolin; 豪豬|porcupine|Malayan porcupine",
      t3: "果子狸|masked palm civet|palm civet|civet; 青蛙|蛙|frog; 赤麂|黃麖|barking deer|muntjac|red muntjac; 黑臉琵鷺|black-faced spoonbill|spoonbill; 緬甸蟒|蟒蛇|Burmese python|python; 眼鏡蛇|cobra|Chinese cobra; 綠海龜|海龜|green turtle|sea turtle|turtle; 馬蹄蟹|鱟|horseshoe crab; 螢火蟲|firefly; 壁虎|gecko|house gecko; 江豚|finless porpoise|porpoise; 蝴蝶|butterfly; 竹葉青|bamboo pit viper|white-lipped pit viper|green pit viper; 豹貓|leopard cat; 水獺|Eurasian otter|otter; 寄居蟹|hermit crab; 蜥蜴|lizard; 香港瘰螈|香港蠑螈|Hong Kong newt|newt; 鼬獾|ferret badger|Chinese ferret badger; 金環蛇|banded krait; 銀環蛇|many-banded krait",
      t4: "彈塗魚|mudskipper; 招潮蟹|fiddler crab; 三線閉殼龜|金錢龜|golden coin turtle|three-striped box turtle; 變色樹蜥|changeable lizard|garden lizard; 黑眶蟾蜍|蟾蜍|Asian common toad|toad; 螳螂|praying mantis|mantis; 蟬|cicada; 蜻蜓|dragonfly; 珊瑚|coral; 海膽|sea urchin; 水母|jellyfish; 香港湍蛙|Hong Kong cascade frog; 裳鳳蝶|birdwing|birdwing butterfly; 赤腹松鼠|紅腹松鼠|Pallas's squirrel|red-bellied squirrel|squirrel; 海星|starfish|sea star; 海葵|sea anemone; 黃喉貂|yellow-throated marten; 大頭龜|big-headed turtle; 小靈貓|small Indian civet; 食蟹獴|crab-eating mongoose; 短吻果蝠|short-nosed fruit bat; 海馬|seahorse; 大綠蛙|green cascade frog; 花狹口蛙|Asiatic painted frog|painted frog; 中國水蛇|Chinese water snake; 長尾南蜥|long-tailed skink; 藤壺|barnacle; 盧氏小樹蛙|Romer's tree frog|Romers tree frog"
    },
    {
      id: "nature-bird",
      cat: "nature",
      zh: "講一種喺香港見到嘅雀鳥",
      q: "Name a bird you can see in Hong Kong",
      gem: "小葵花鳳頭鸚鵡",
      t1: "麻雀|sparrow|tree sparrow|Eurasian tree sparrow; 白鴿|鴿子|pigeon|rock dove|feral pigeon; 烏鴉|crow|large-billed crow",
      t2: "麻鷹|黑鳶|black kite|kite; 白鷺|小白鷺|little egret|egret; 八哥|crested myna|myna|mynah; 黑臉琵鷺|black-faced spoonbill|spoonbill; 鵲鴝|豬屎渣|oriental magpie-robin|magpie robin; 喜鵲|magpie|oriental magpie; 貓頭鷹|owl; 海鷗|gull|seagull; 白頭翁|白頭鵯|light-vented bulbul|Chinese bulbul|bulbul; 紅耳鵯|red-whiskered bulbul",
      t3: "翠鳥|普通翠鳥|common kingfisher|kingfisher; 燕子|家燕|barn swallow|swallow; 珠頸斑鳩|斑鳩|spotted dove|dove; 噪鵑|Asian koel|koel; 繡眼鳥|暗綠繡眼鳥|white-eye|Japanese white-eye|Swinhoe's white-eye; 蒼鷺|grey heron|gray heron|heron; 鸕鷀|great cormorant|cormorant; 紅嘴藍鵲|red-billed blue magpie|blue magpie; 白胸翡翠|white-throated kingfisher; 黑領椋鳥|black-collared starling; 長尾縫葉鶯|common tailorbird|tailorbird; 夜鷺|black-crowned night heron|night heron; 池鷺|Chinese pond heron|pond heron; 牛背鷺|cattle egret; 大白鷺|great egret; 白腹海鵰|white-bellied sea eagle|sea eagle; 畫眉|hwamei|Chinese hwamei; 遊隼|peregrine falcon|peregrine; 黑翅長腳鷸|black-winged stilt; 白鶺鴒|white wagtail|wagtail; 大山雀|cinereous tit|great tit; 鶚|魚鷹|osprey; 紅隼|common kestrel|kestrel; 黑水雞|common moorhen|moorhen",
      t4: "白胸苦惡鳥|white-breasted waterhen|waterhen; 紅嘴鷗|black-headed gull; 白頸鴉|collared crow; 棕背伯勞|long-tailed shrike|shrike; 反嘴鷸|pied avocet|avocet; 叉尾太陽鳥|fork-tailed sunbird|sunbird; 朱背啄花鳥|scarlet-backed flowerpecker|flowerpecker; 黑臉噪鶥|masked laughingthrush|laughingthrush; 斑魚狗|pied kingfisher; 勺嘴鷸|spoon-billed sandpiper; 黑喉噪鶥|black-throated laughingthrush; 紅嘴相思鳥|red-billed leiothrix; 黃眉柳鶯|yellow-browed warbler; 鷓鴣|中華鷓鴣|Chinese francolin; 鳳頭鷹|crested goshawk; 蛇鵰|crested serpent eagle; 小鸊鷉|little grebe; 斑嘴鴨|eastern spot-billed duck|spot-billed duck; 琵嘴鴨|northern shoveler; 針尾鴨|northern pintail|pintail; 鳳頭潛鴨|tufted duck; 青腳鷸|common greenshank|greenshank; 褐魚鴞|brown fish owl; 領角鴞|collared scops owl; 紅領綠鸚鵡|rose-ringed parakeet; 黑卷尾|black drongo; 髮冠卷尾|hair-crested drongo; 絲光椋鳥|red-billed starling; 灰背椋鳥|white-shouldered starling; 家八哥|common myna; 白肩鵰|eastern imperial eagle|imperial eagle; 小葵花鳳頭鸚鵡|鳳頭鸚鵡|yellow-crested cockatoo|cockatoo"
    },
    {
      id: "nature-flower",
      cat: "nature",
      zh: "講一種花（香港野外、公園或者花墟見到）",
      q: "Name a flower you can see in Hong Kong (wild, in a park or at the flower market)",
      gem: "吊鐘",
      strip: ["flowers","flower","花"],
      t1: "洋紫荊|洋紫荊花|紫荊花|紫荊|紅花羊蹄甲|Bauhinia|Bauhinia blakeana|Hong Kong orchid tree; 木棉花|木棉|kapok|red cotton tree|cotton tree; 玫瑰|玫瑰花|rose",
      t2: "桃花|peach blossom; 菊花|chrysanthemum; 蘭花|orchid; 向日葵|sunflower; 百合|百合花|lily; 簕杜鵑|勒杜鵑|bougainvillea|bougainvillaea; 杜鵑|杜鵑花|azalea|rhododendron; 水仙|水仙花|narcissus|Chinese sacred lily|daffodil; 雞蛋花|frangipani|plumeria; 大紅花|扶桑|hibiscus",
      t3: "荷花|蓮花|lotus; 牽牛花|morning glory; 康乃馨|carnation; 鬱金香|tulip; 劍蘭|gladiolus; 桂花|osmanthus; 茉莉花|茉莉|jasmine; 繡球花|hydrangea; 蝴蝶蘭|moth orchid|phalaenopsis; 牡丹|peony; 梅花|plum blossom; 山茶花|茶花|camellia; 鳳凰木|鳳凰花|flame tree|royal poinciana|flamboyant; 黃花風鈴木|golden trumpet tree|yellow trumpet tree|tabebuia; 一品紅|聖誕花|poinsettia; 滿天星|baby's breath|gypsophila; 薑花|ginger lily|white ginger lily|butterfly ginger; 銀柳|pussy willow; 金銀花|honeysuckle; 曇花|night-blooming cereus|queen of the night; 雞冠花|cockscomb|celosia; 野牡丹|melastoma; 崗棯|rose myrtle",
      t4: "火焰木|African tulip tree; 宮粉羊蹄甲|Bauhinia variegata|orchid tree; 炮仗花|flame vine|orange trumpet vine|firecracker vine; 睡蓮|water lily; 白蘭花|白蘭|white champaca|white jade orchid; 九里香|orange jasmine|murraya; 紫薇|crape myrtle|crepe myrtle; 洋金鳳|peacock flower|pride of Barbados; 馬蹄蘭|calla lily; 薰衣草|lavender; 勿忘我|毋忘我|forget-me-not; 非洲菊|gerbera; 蒲公英|dandelion; 三色堇|pansy; 夾竹桃|oleander; 馬纓丹|lantana; 龍船花|ixora; 鶴望蘭|天堂鳥|bird of paradise; 萬壽菊|marigold; 波斯菊|cosmos; 紫羅蘭|violet|stock; 香港茶|Hong Kong camellia; 紅花荷|Rhodoleia; 大頭茶|Gordonia|Polyspora; 毛棉杜鵑|Moulmein rhododendron|Rhododendron moulmainense; 洋桔梗|lisianthus|eustoma; 鳳仙花|impatiens|balsam; 長春花|Madagascar periwinkle|periwinkle; 紫藤|wisteria; 蟛蜞菊|wedelia|creeping daisy; 含笑|banana shrub; 吊鐘|吊鐘花|Enkianthus|Chinese New Year flower"
    },
    {
      id: "nature-tree",
      cat: "nature",
      zh: "講一種喺香港見到嘅樹",
      q: "Name a tree you can see in Hong Kong",
      gem: "土沉香",
      strip: ["trees","tree","樹"],
      t1: "榕樹|榕|細葉榕|banyan|Chinese banyan; 木棉|木棉樹|kapok|red cotton tree|cotton tree; 洋紫荊|紫荊|紅花羊蹄甲|Bauhinia|Bauhinia blakeana|Hong Kong orchid tree",
      t2: "松樹|松|馬尾松|pine|Chinese red pine; 椰樹|椰子樹|椰子|coconut palm|coconut|palm; 鳳凰木|flame tree|royal poinciana|flamboyant; 紅樹|紅樹林|mangrove; 樟樹|樟|camphor tree|camphor; 相思樹|台灣相思|Taiwan acacia|acacia; 白千層|paperbark|melaleuca; 荔枝|荔枝樹|lychee|litchi; 龍眼|龍眼樹|longan",
      t3: "芒果|芒果樹|mango; 香蕉|蕉樹|banana; 年桔|桔|桔樹|kumquat|calamondin|mandarin tree; 尤加利|桉樹|eucalyptus|gum tree; 黃花風鈴木|golden trumpet tree|yellow trumpet tree|tabebuia; 楓香|楓香樹|Chinese sweetgum|sweetgum|Formosan gum; 石栗|candlenut; 印度橡膠榕|橡膠樹|Indian rubber tree|rubber tree|rubber fig; 秋楓|autumn maple tree|bishop wood|Bischofia; 銀合歡|white popinjay|leucaena|lead tree; 大王椰|大王椰子|royal palm; 蒲葵|Chinese fan palm|fan palm; 魚尾葵|fishtail palm; 南洋杉|Norfolk Island pine|araucaria|hoop pine; 紫薇|crape myrtle|crepe myrtle; 白蘭|白蘭樹|white champaca|white jade orchid tree; 火焰木|African tulip tree|tulip tree; 黃槿|sea hibiscus; 大頭茶|Gordonia|Polyspora; 檸檬桉|lemon-scented gum",
      t4: "木麻黃|casuarina|horsetail tree|she-oak; 宮粉羊蹄甲|Bauhinia variegata|orchid tree; 菩提樹|bodhi tree|bo tree|sacred fig; 雞蛋花|frangipani|plumeria; 番石榴|guava; 木瓜|papaya; 苦楝|chinaberry; 落羽杉|落羽松|bald cypress|swamp cypress; 臘腸樹|阿勃勒|golden shower tree|Indian laburnum; 美麗異木棉|silk floss tree; 羅漢松|Buddhist pine|yew plum pine; 秋茄|Kandelia; 白骨壤|grey mangrove|gray mangrove|Avicennia; 桐花樹|river mangrove|Aegiceras; 假蘋婆|lance-leaved sterculia|Sterculia; 黃牛木|yellow cow wood|Cratoxylum; 鴨腳木|ivy tree|Schefflera; 黃皮|wampee; 楊桃|star fruit|carambola; 高山榕|Ficus altissima|council tree; 垂葉榕|weeping fig; 人面子|Dracontomelon; 朴樹|Chinese hackberry; 烏桕|Chinese tallow tree|tallow tree; 大葉紫薇|queen's crape myrtle; 土沉香|牙香樹|沉香|incense tree|Aquilaria sinensis|agarwood"
    },
    {
      id: "nature-countrypark",
      cat: "nature",
      zh: "講一個郊野公園",
      q: "Name a country park",
      gem: "布心排",
      strip: ["country park","country parks","郊野公園"],
      t1: "獅子山|Lion Rock; 西貢東|Sai Kung East",
      t2: "西貢西|Sai Kung West; 城門|Shing Mun; 大帽山|Tai Mo Shan",
      t3: "船灣|Plover Cove; 八仙嶺|Pat Sin Leng; 馬鞍山|Ma On Shan; 大潭|Tai Tam; 香港仔|Aberdeen; 金山|馬騮山|Kam Shan|Monkey Hill; 南大嶼|Lantau South|South Lantau; 北大嶼|Lantau North|North Lantau",
      t4: "大欖|Tai Lam; 清水灣|Clear Water Bay; 石澳|Shek O; 林村|Lam Tsuen; 薄扶林|Pok Fu Lam; 龍虎山|Lung Fu Shan; 橋咀|Kiu Tsui; 大潭(鰂魚涌擴建部分)|鰂魚涌擴建部分|Tai Tam (Quarry Bay Extension)|Quarry Bay Extension; 西貢西(灣仔擴建部分)|灣仔擴建部分|Sai Kung West (Wan Tsai Extension)|Wan Tsai Extension; 布心排|Robin's Nest"
    },
    {
      id: "nature-weather",
      cat: "nature",
      zh: "講一個天文台警告或者風球",
      q: "Name a Hong Kong weather warning or typhoon signal",
      gem: "新界北部水浸特別報告",
      t1: "八號風球|八號|8號風球|Gale or Storm Signal No. 8|T8|signal 8|No. 8|number 8; 黑雨|黑色暴雨警告|Black Rainstorm Warning|black rainstorm|black rain",
      t2: "十號風球|十號|Hurricane Signal No. 10|T10|signal 10|No. 10|hurricane signal; 三號風球|三號|Strong Wind Signal No. 3|T3|signal 3|strong wind signal; 一號風球|一號|Standby Signal No. 1|T1|signal 1|standby signal",
      t3: "紅雨|紅色暴雨警告|Red Rainstorm Warning|red rainstorm|red rain; 黃雨|黃色暴雨警告|Amber Rainstorm Warning|amber rainstorm|amber rain|yellow rain; 酷熱天氣警告|酷熱|very hot weather warning|very hot; 寒冷天氣警告|寒冷|cold weather warning; 雷暴警告|雷暴|thunderstorm warning|thunderstorm; 九號風球|九號|Increasing Gale or Storm Signal No. 9|T9|signal 9; 山泥傾瀉警告|山泥傾瀉|landslip warning|landslide warning; 強烈季候風信號|季候風信號|strong monsoon signal|monsoon signal",
      t4: "黃色火災危險警告|黃色火災|yellow fire danger warning|yellow fire; 紅色火災危險警告|紅色火災|red fire danger warning|red fire; 霜凍警告|frost warning|frost; 極端情況|extreme conditions; 海嘯警告|tsunami warning; 八號東北烈風或暴風信號|八號東北|No. 8 Northeast Gale or Storm Signal|T8NE|signal 8 northeast; 八號西北烈風或暴風信號|八號西北|No. 8 Northwest Gale or Storm Signal|T8NW|signal 8 northwest; 八號東南烈風或暴風信號|八號東南|No. 8 Southeast Gale or Storm Signal|T8SE|signal 8 southeast; 八號西南烈風或暴風信號|八號西南|No. 8 Southwest Gale or Storm Signal|T8SW|signal 8 southwest; 新界北部水浸特別報告|水浸特別報告|special announcement on flooding in the northern New Territories|flooding announcement"
    },
    {
      id: "nature-insect",
      cat: "nature",
      zh: "講一種喺香港見到嘅昆蟲或者小蟲",
      q: "Name an insect or creepy-crawly you can find in Hong Kong",
      gem: "荔枝椿象",
      t1: "曱甴|蟑螂|cockroach|roach; 蚊|蚊子|白紋伊蚊|mosquito|Asian tiger mosquito; 烏蠅|蒼蠅|fly|flies|housefly|house fly",
      t2: "螞蟻|蟻|ant; 蜘蛛|spider; 蝴蝶|butterfly; 蜜蜂|bee|honeybee|honey bee; 黃蜂|wasp|hornet; 蜻蜓|dragonfly; 螢火蟲|firefly; 蟬|cicada",
      t3: "螳螂|praying mantis|mantis; 蟋蟀|cricket; 蚱蜢|grasshopper|草蜢; 蜈蚣|centipede; 白蟻|termite; 木蝨|臭蟲|bed bug|bedbug; 蛾|飛蛾|moth; 瓢蟲|ladybird|ladybug; 蝸牛|snail; 毛蟲|caterpillar; 蚯蚓|earthworm|worm; 果蠅|fruit fly; 千足蟲|馬陸|millipede; 鼻涕蟲|蛞蝓|slug; 跳蚤|狗蝨|flea; 蠹魚|衣魚|silverfish; 天牛|longhorn beetle; 甲蟲|beetle",
      t4: "沙蠓|蠓|sandfly|midge|biting midge; 豆娘|damselfly; 竹節蟲|stick insect; 頭蝨|蝨|蝨子|head lice|lice|louse; 塵蟎|dust mite; 蜱|牛蜱|tick; 椿象|臭屁蟲|stink bug; 蝗蟲|locust; 金龜子|scarab beetle|chafer; 蚜蟲|aphid; 獨角仙|rhinoceros beetle; 鍬形蟲|stag beetle; 蛀米蟲|米蟲|rice weevil|weevil; 鳳蝶|swallowtail; 粉蝶|白粉蝶|cabbage white|white butterfly; 隱翅蟲|rove beetle|Paederus; 紅火蟻|火蟻|red imported fire ant|fire ant; 蠼螋|earwig; 水黽|water strider|pond skater; 裳鳳蝶|birdwing|birdwing butterfly; 龍眼雞|lantern bug|lanternfly; 書蝨|booklouse|booklice; 叩頭蟲|click beetle; 荔枝椿象|lychee stink bug|litchi stink bug"
    },
    {
      id: "nature-seafood",
      cat: "nature",
      zh: "講一種街市或者海鮮酒家有得賣嘅魚或者海鮮",
      q: "Name a fish or seafood sold at a Hong Kong wet market or seafood restaurant",
      gem: "泥鯭",
      t1: "蝦|prawn|shrimp; 蟹|crab; 龍蝦|lobster; 生蠔|蠔|oyster",
      t2: "鮑魚|abalone; 帶子|扇貝|scallop; 三文魚|salmon; 魷魚|squid; 石斑|石斑魚|grouper; 青口|mussel; 蜆|clam; 八爪魚|章魚|octopus; 瀨尿蝦|mantis shrimp|蝦蛄; 墨魚|cuttlefish; 大閘蟹|hairy crab|Chinese mitten crab|mitten crab",
      t3: "象拔蚌|geoduck; 花甲|花蛤; 海膽|sea urchin|uni; 海參|sea cucumber; 鯧魚|倉魚|pomfret; 黃花魚|黃魚|yellow croaker; 鱸魚|sea bass|bass; 鰻魚|鰻|eel; 蟶子|聖子|razor clam; 東星斑|leopard coral grouper|coral trout; 老虎斑|tiger grouper; 龍躉|giant grouper; 吞拿魚|金槍魚|tuna; 鱈魚|銀鱈魚|cod; 皇帝蟹|king crab; 蘇眉|humphead wrasse|Napoleon wrasse; 馬友|threadfin|fourfinger threadfin; 牙帶|帶魚|hairtail|ribbonfish|cutlassfish; 鯇魚|鯇|grass carp; 鯪魚|mud carp|dace; 花蟹|crucifix crab; 膏蟹|肉蟹|青蟹|mud crab; 響螺|whelk|conch; 白飯魚|icefish|whitebait; 左口魚|左口|flounder|flatfish",
      t4: "桂花魚|mandarin fish; 基圍蝦|greasyback shrimp|gei wai shrimp; 大頭魚|鱅魚|bighead carp; 生魚|snakehead; 烏頭|grey mullet|gray mullet|mullet; 海蜇|edible jellyfish|jellyfish; 鯖魚|mackerel; 秋刀魚|Pacific saury|saury; 沙甸魚|sardine; 鯉魚|carp; 紅斑|Hong Kong grouper|red grouper; 多寶魚|turbot; 田螺|river snail; 小龍蝦|crayfish|crawfish; 松葉蟹|snow crab; 珍寶蟹|Dungeness crab; 麵包蟹|edible crab|brown crab; 虎蝦|tiger prawn; 金鯧|golden pompano; 九肚魚|Bombay duck; 撻沙|sole|tongue sole; 紅衫魚|golden threadfin bream|threadfin bream; 黃腳鱲|yellowfin seabream|yellowfin bream; 大眼雞|bigeye; 東風螺|babylon snail|spotted babylon; 鯽魚|crucian carp; 黃鱔|swamp eel; 沙蝦|sand shrimp; 牡丹蝦|botan shrimp; 甜蝦|sweet shrimp; 竹節蝦|kuruma prawn; 海鱺|cobia; 泥鯭|rabbitfish"
    },
    {
      id: "food-streetsnack",
      cat: "food",
      zh: "講一樣香港街頭小食",
      q: "Name a Hong Kong street snack",
      gem: "糖葱餅",
      t1: "魚蛋|咖喱魚蛋|curry fish balls|fish balls|fish ball|yu dan; 雞蛋仔|egg waffle|eggette|gai daan jai|egg puff",
      t2: "燒賣|魚肉燒賣|siu mai|siumai|shumai; 格仔餅|waffle|grid waffle; 臭豆腐|stinky tofu|chau dau fu; 碗仔翅|imitation shark fin soup|wun jai chi; 車仔麵|cart noodles|che jai min; 牛雜|beef offal|ngau jaap",
      t3: "煎釀三寶|三寶|stuffed three treasures|three treasures|煎釀茄子|煎釀豆腐|煎釀青椒; 咖喱魷魚|魷魚|curry squid|squid; 雞蛋糕|egg sponge cake|egg cake; 缽仔糕|砵仔糕|put chai ko|bowl pudding|but jai go; 炒栗子|栗子|roasted chestnuts|chestnuts; 烤番薯|番薯|roasted sweet potato|sweet potato; 炸大腸|豬大腸|大腸|fried intestine|pig intestine; 串燒|skewers; 牛丸|牛肉丸|beef balls|beef ball; 墨魚丸|cuttlefish balls|cuttlefish ball; 龜苓膏|herbal jelly|turtle jelly; 雞翼|炸雞翼|chicken wings; 豬腸粉|腸粉|rice noodle roll|cheung fun|chee cheong fun; 腸仔|炸腸仔|香腸|sausage|fried sausage; 魷魚鬚|炸魷魚鬚|squid tentacles",
      t4: "鵪鶉蛋|quail eggs|quail egg; 龍鬚糖|dragon's beard candy|dragon beard candy; 涼茶|herbal tea|leung cha; 甘蔗汁|sugarcane juice|sugar cane juice; 雪糕車|富豪雪糕|Mister Softee|ice cream van|ice cream truck; 豬皮|pork skin|pig skin; 牛脷酥|ox tongue pastry; 油炸鬼|油條|youtiao|fried dough stick; 豬紅|pig blood|pig's blood; 雞髀|炸雞髀|chicken drumstick|drumstick; 糯米糍|lo mai chi|mochi; 蟹柳|crab stick; 蔥油餅|scallion pancake|spring onion pancake; 粢飯|sticky rice roll|ci fan; 豆腐花|tofu pudding|tofu fa|dau fu fa; 叮叮糖|ding ding candy|ding ding tong; 麥芽糖餅|maltose crackers; 白糖糕|white sugar cake|baak tong go; 炸魚皮|fried fish skin|fish skin; 豬耳|滷水豬耳|pig's ear|pig ear; 糖葱餅|sugar onion pancake|tong chung beng"
    },
    {
      id: "food-chachaanteng",
      cat: "food",
      zh: "講一樣茶餐廳嘢食或者飲品",
      q: "Name a cha chaan teng dish or drink",
      gem: "飛沙走奶",
      t1: "奶茶|港式奶茶|絲襪奶茶|milk tea|Hong Kong milk tea|HK milk tea|nai cha; 鴛鴦|yuenyeung|yuen yeung|yin yeung|coffee tea; 檸檬茶|凍檸茶|檸茶|lemon tea|iced lemon tea|熱檸茶",
      t2: "菠蘿油|pineapple bun with butter|bolo yau|polo yau; 西多士|French toast|HK French toast|法蘭西多士; 餐蛋麵|luncheon meat and egg noodles|spam and egg noodles; 公仔麵|instant noodles; 豬扒包|pork chop bun; 焗豬扒飯|baked pork chop rice; 乾炒牛河|beef chow fun|dry fried beef ho fun; 菠蘿包|pineapple bun|bolo bao; 蛋撻|egg tart",
      t3: "沙嗲牛肉麵|沙嗲牛麵|satay beef noodles; 火腿通粉|通粉|ham macaroni|macaroni; 奶油多|condensed milk toast; 炒蛋多士|scrambled egg toast; 揚州炒飯|Yeung Chow fried rice|Yangzhou fried rice; 星洲炒米|Singapore noodles|Singapore fried vermicelli; 檸檬可樂|lemon coke|lemon cola|檸樂; 咸檸七|salted lemon 7up|salted lemon sprite; 好立克|Horlicks; 阿華田|華田|Ovaltine; 出前一丁|Demae Iccho|Demae Ramen; 咖喱牛腩|curry beef brisket|curry brisket; 常餐|set meal; 茶走|cha jau; 紅豆冰|red bean ice; 叉燒煎蛋飯|char siu and fried egg rice; 腿蛋治|ham and egg sandwich|ham egg sandwich; 滑蛋蝦仁飯|shrimp and scrambled egg rice; 咖啡|coffee; 焗肉醬意粉|肉醬意粉|spaghetti bolognese|bolognese",
      t4: "公司三文治|club sandwich; 瑞士雞翼|Swiss chicken wings|Swiss wings; 福建炒飯|Fujian fried rice|Fukien fried rice; 羅宋湯|borscht; 忌廉湯|cream soup; 齋啡|black coffee; 熱檸水|hot lemon water|lemon water; 鐵板牛扒|sizzling steak; 雪菜肉絲米|preserved vegetable and shredded pork vermicelli; 鹹魚雞粒炒飯|salted fish and chicken fried rice; 豉油王炒麵|soy sauce fried noodles; 檸蜜|lemon honey|honey lemon; 焗葡國雞飯|葡國雞飯|Portuguese chicken rice; 咖喱雞飯|curry chicken rice; 蕃茄牛肉飯|番茄牛肉飯|tomato beef rice; 粟米肉粒飯|corn and diced pork rice; 腸仔煎蛋|腸蛋|sausage and egg; 奄列|火腿奄列|omelette|omelet; 熱朱古力|hot chocolate; 蛋治|egg sandwich; 熱狗|hot dog; 奶油豬|condensed milk piggy bun; 菠蘿冰|pineapple ice; 牛油多|butter toast; 杏仁霜|almond drink; 凍檸啡|iced lemon coffee; 飛沙走奶|fei sa jau nai|no sugar no milk"
    },
    {
      id: "food-dimsum",
      cat: "food",
      zh: "講一樣點心",
      q: "Name a dim sum",
      gem: "豬潤燒賣",
      t1: "蝦餃|har gow|ha gau|shrimp dumpling; 燒賣|乾蒸燒賣|siu mai|shumai|siumai",
      t2: "叉燒包|char siu bao|cha siu bao|BBQ pork bun|char siu bun; 腸粉|cheung fun|rice noodle roll|rice roll|蝦腸|鮮蝦腸|牛肉腸|叉燒腸|齋腸; 鳳爪|豉汁鳳爪|chicken feet|phoenix claws; 排骨|豉汁排骨|spare ribs|pork ribs; 蛋撻|egg tart|daan taat; 糯米雞|lo mai gai|sticky rice in lotus leaf; 馬拉糕|ma lai go|Malay sponge cake|malay cake",
      t3: "蘿蔔糕|turnip cake|radish cake|lo bak go; 春卷|spring roll; 牛肉球|山竹牛肉|beef balls|steamed beef balls; 鹹水角|ham sui gok|fried glutinous rice dumpling; 流沙包|lava bun|salted egg custard bun|lau sa bao|liu sha bao; 奶黃包|custard bun|nai wong bao|奶皇包; 芋角|taro dumpling|wu gok; 鮮竹卷|腐皮卷|bean curd roll|beancurd skin roll|tofu skin roll; 粉粿|潮州粉粿|Chiu Chow dumpling|fun gor|fun guo; 韭菜餃|chive dumpling; 小籠包|xiao long bao|XLB; 炸兩|zaa leung|ja leung; 叉燒酥|char siu puff|char siu pastry; 金錢肚|honeycomb tripe|tripe; 牛柏葉|牛百葉|beef tripe|omasum; 珍珠雞|pearl chicken; 灌湯餃|gun tong gau|soup dumpling",
      t4: "千層糕|thousand layer cake; 馬蹄糕|water chestnut cake; 煎堆|sesame ball|jin deui; 鴨腳紮|鴨腳扎|duck feet bundle; 蝦多士|shrimp toast|prawn toast; 蘿蔔絲酥|turnip puff|radish pastry; 荷葉飯|lotus leaf rice; 皮蛋瘦肉粥|century egg and pork congee|century egg congee; 艇仔粥|sampan congee; 豆腐花|tofu pudding|tofu fa|dau fu fa; 椰汁糕|coconut pudding; 芝麻卷|sesame roll|black sesame roll; 芋頭糕|taro cake; 炸雲吞|fried wonton; 榴槤酥|durian pastry|durian puff; 蓮蓉包|lotus seed paste bun|lotus seed bun; 壽桃包|壽包|longevity peach bun|longevity bun; 雞扎|雞紮|chicken bundle|gai jaat; 鳳爪排骨飯|chicken feet and spare ribs rice; 煎釀青椒|stuffed green peppers; 魚翅餃|shark fin dumpling; 雞球大包|大包|big bun|chicken big bun; 蛋散|dan san; 豬潤燒賣|pig liver siu mai|pork liver siu mai"
    },
    {
      id: "food-bakery",
      cat: "food",
      zh: "講一樣唐餅或者麵包舖嘢食",
      q: "Name a Hong Kong bakery item",
      gem: "光酥餅",
      t1: "蛋撻|egg tart|daan taat; 菠蘿包|pineapple bun|bolo bao|polo bun",
      t2: "雞尾包|cocktail bun; 腸仔包|sausage bun; 菠蘿油|pineapple bun with butter|bolo yau; 月餅|mooncake; 墨西哥包|Mexican bun; 椰撻|coconut tart",
      t3: "叉燒餐包|叉燒包|char siu bun|BBQ pork bun; 老婆餅|wife cake|sweetheart cake|lo po beng; 吞拿魚包|tuna bun; 豬仔包|piggy bun; 合桃酥|walnut cookie; 雞仔餅|chicken biscuit|gai jai beng|kai tsai beng; 瑞士卷|Swiss roll; 紙包蛋糕|paper-wrapped cake|paper wrapped cake; 葡撻|Portuguese egg tart|Portuguese tart; 熱狗包|hot dog bun|hot dog; 蛋卷|egg roll|egg rolls; 杏仁餅|almond cookie|almond biscuit; 拿破崙|Napoleon|mille-feuille; 蝴蝶酥|palmier|butterfly cookie; 沙翁|sa yung|sugar puff",
      t4: "牛脷酥|ox tongue pastry; 皮蛋酥|century egg pastry; 雞批|chicken pie; 方包|sandwich loaf|white bread; 牛角包|croissant; 提子包|raisin bun; 餐包|dinner roll; 奶油包|cream bun; 嫁女餅|Chinese wedding cake; 老公餅|husband cake; 蛋黃酥|egg yolk pastry; 鹹煎餅|ham chim beng; 黑森林|黑森林蛋糕|Black Forest cake|Black Forest; 曲奇|牛油曲奇|cookies|butter cookies; 西米布甸|sago pudding; 豆沙餅|red bean pastry; 龍鳳餅|dragon and phoenix cake; 蓮蓉酥|lotus seed paste pastry; 炒米餅|toasted rice cake; 牛耳仔|ox ear biscuit; 光酥餅|kwong so beng|gwong sou beng"
    },
    {
      id: "food-dessert",
      cat: "food",
      zh: "講一樣糖水或者港式甜品",
      q: "Name a Hong Kong dessert or tong sui",
      gem: "喳咋",
      t1: "楊枝甘露|mango pomelo sago; 芒果布甸|mango pudding",
      t2: "紅豆沙|red bean soup; 綠豆沙|海帶綠豆沙|mung bean soup|green bean soup; 芝麻糊|black sesame soup|sesame paste; 豆腐花|tofu pudding|tofu fa|dau fu fa; 湯圓|tong yuen|glutinous rice balls|tang yuan|芝麻湯圓|湯丸",
      t3: "雙皮奶|double skin milk|double-skin milk pudding; 薑汁撞奶|ginger milk curd|ginger milk pudding; 合桃露|walnut soup; 杏仁茶|杏仁糊|almond soup|almond tea; 西米露|椰汁西米露|sago|coconut sago; 龜苓膏|herbal jelly|turtle jelly; 芒果班戟|mango pancake|mango crepe; 榴槤班戟|durian pancake|durian crepe; 燉蛋|steamed egg custard|steamed egg pudding; 番薯糖水|sweet potato soup; 涼粉|grass jelly; 糖不甩|tong but lat",
      t4: "腐竹雞蛋糖水|腐竹糖水|tofu skin and egg sweet soup|bean curd sheet sweet soup; 木瓜燉雪耳|木瓜雪耳|papaya and snow fungus; 椰汁糕|coconut pudding; 桂花糕|osmanthus cake|osmanthus jelly; 擂沙湯丸|lui sa tong yuen; 芒果糯米糍|mango mochi; 燕窩|燉燕窩|bird's nest; 燉奶|燉鮮奶|steamed milk pudding; 綠豆爽|split mung bean soup; 年糕|New Year cake|nian gao; 冰糖燉雪梨|燉雪梨|stewed pear|double-boiled pear; 杏汁燉蛋白|almond juice with egg white; 黑糯米|black glutinous rice|black sticky rice|紫米露|椰汁紫米露; 馬蹄露|water chestnut soup; 喳咋|cha cha|chacha|ja ja"
    },
    {
      id: "food-chain",
      cat: "food",
      zh: "講一間香港連鎖餐廳或者快餐店",
      q: "Name a restaurant or fast-food chain in HK",
      gem: "檀島咖啡餅店",
      t1: "大家樂|Café de Coral|Cafe de Coral; 大快活|Fairwood; 美心MX|美心|Maxim's MX|Maxim's|MX",
      t2: "麥當勞|麥記|McDonald's|McDonalds|McD; 肯德基|KFC|Kentucky Fried Chicken; 譚仔雲南米線|譚仔|TamJai|Tam Jai; 吉野家|Yoshinoya; 譚仔三哥米線|三哥米線|三哥|TamJai SamGor|Sam Gor; 太興|Tai Hing; 翠華|Tsui Wah; 元氣壽司|Genki Sushi; 板長壽司|Itacho Sushi|Itacho",
      t3: "壽司郎|Sushiro; 稻香|Tao Heung; 美心皇宮|Maxim's Palace; 必勝客|Pizza Hut; 漢堡王|Burger King; 星巴克|Starbucks; 太平洋咖啡|Pacific Coffee; 牛角|Gyu-Kaku|Gyukaku; 一蘭|Ichiran; 海底撈|Haidilao; 薩莉亞|Saizeriya; 味千拉麵|味千|Ajisen Ramen|Ajisen; 爭鮮|Sushi Express; 添好運|Tim Ho Wan; 一粥麵|Super Super Congee and Noodles; 滿記甜品|滿記|Honeymoon Dessert; 許留山|Hui Lau Shan; 糖朝|Sweet Dynasty; 蘭芳園|Lan Fong Yuen; 點點心|Dim Dim Sum; 米線陣|Mixian Sense",
      t4: "鴻星|鴻星海鮮酒家|Super Star Seafood|Super Star; 摩斯漢堡|MOS Burger; 達美樂|Domino's|Dominos; 快樂蜂|Jollibee; 貢茶|Gong Cha; 八方雲集|Bafang Dumpling|Bafang; Subway; Shake Shack; 一風堂|Ippudo; 藏壽司|Kura Sushi; 千両|Sen-ryo; 利苑|利苑酒家|Lei Garden; 鮮芋仙|Meet Fresh; 喜茶|HEYTEA; 丸亀製麵|丸龜製麵|Marugame Seimen|Marugame; 意粉屋|Spaghetti House; 板前壽司|Itamae Sushi|Itamae; Five Guys; 王家沙|Wang Jia Sha; 翠園|Jade Garden; 池記|Chee Kei; 正斗|Tasty Congee & Noodle Wantun Shop|Tasty; PizzaExpress; Delifrance; % Arabica; Pret A Manger|Pret; 檀島咖啡餅店|檀島|Honolulu Coffee Shop|Honolulu"
    },
    {
      id: "life-supermarket",
      cat: "life",
      zh: "講一間香港超級市場",
      q: "Name a supermarket chain in Hong Kong",
      gem: "佳寶",
      strip: ["supermarket","超級市場","超市"],
      t1: "百佳|PARKnSHOP|Park n Shop|Park'n Shop",
      t2: "惠康|Wellcome; 華潤萬家|萬家|CR Vanguard|Vanguard",
      t3: "一田|YATA; 吉之島|AEON|JUSCO|永旺; city'super|citysuper|city super; 759阿信屋|阿信屋|759|759 Store; 大昌食品市場|大昌食品|DCH Food Mart|DCH",
      t4: "Market Place|Market Place by Jasons|Jasons; 3hreesixty|Three Sixty; Taste; Fusion; 驚安之殿堂|唐吉訶德|DON DON DONKI|Donki|Don Don Donki; Great Food Hall; Oliver's|Oliver's The Delicatessen|Olivers; 佳寶|佳寶食品|Kai Bo|Kai Bo Food Supermarket"
    },
    {
      id: "life-bank",
      cat: "life",
      zh: "講一間喺香港有營業嘅銀行（包括虛擬銀行）",
      q: "Name a bank operating in Hong Kong (virtual banks count)",
      gem: "集友銀行",
      strip: ["bank","銀行"],
      t1: "滙豐|滙豐銀行|HSBC|Hongkong and Shanghai Banking Corporation|Hong Kong and Shanghai Bank; 中國銀行|中銀|中銀香港|Bank of China|BOC|BOCHK",
      t2: "恒生銀行|恒生|Hang Seng Bank|Hang Seng; 渣打銀行|渣打|Standard Chartered|StanChart; 東亞銀行|東亞|Bank of East Asia|BEA; 花旗銀行|花旗|Citibank|Citi; 星展銀行|星展|DBS Bank|DBS; 大新銀行|大新|Dah Sing Bank|Dah Sing",
      t3: "中信銀行國際|中信銀行（國際）|信銀國際|中信|China CITIC Bank International|CITIC|CNCBI; 工銀亞洲|工商銀行|ICBC|ICBC Asia; 建行亞洲|建設銀行|建行|China Construction Bank|CCB; 交通銀行|交行|Bank of Communications|BoCom; 眾安銀行|眾安|ZA Bank|ZA; Mox|Mox Bank; 創興銀行|創興|Chong Hing Bank|Chong Hing|廖創興; 上海商業銀行|上商|Shanghai Commercial Bank; 南洋商業銀行|南商|Nanyang Commercial Bank|NCB; 招商永隆銀行|永隆銀行|招商永隆|CMB Wing Lung Bank|Wing Lung Bank; 華僑銀行|永亨銀行|華僑永亨|OCBC Bank|OCBC|OCBC Wing Hang|Wing Hang Bank; 大眾銀行|Public Bank; 匯立銀行|WeLab Bank|WeLab; 理慧銀行|livi bank|livi; 農業銀行|農行|Agricultural Bank of China|ABC",
      t4: "富邦銀行|Fubon Bank|Fubon; 招商銀行|China Merchants Bank|CMB; 摩根大通|JPMorgan Chase|J.P. Morgan; 法國巴黎銀行|BNP Paribas; 德意志銀行|Deutsche Bank; 瑞銀|瑞士銀行|UBS; 三菱日聯銀行|MUFG Bank; 天星銀行|Airstar Bank|Airstar; 螞蟻銀行|Ant Bank; 富融銀行|Fusion Bank; 平安壹賬通銀行|PAObank|PAO Bank; 美國銀行|Bank of America; 上海浦東發展銀行|浦發|SPDB; 興業銀行|Industrial Bank; 中國民生銀行|民生銀行|China Minsheng Bank; 三井住友銀行|SMBC|Sumitomo Mitsui; 瑞穗銀行|Mizuho Bank; 巴克萊銀行|Barclays; 澳新銀行|ANZ; 集友銀行|集友|Chiyu Banking Corporation|Chiyu Bank|Chiyu"
    },
    {
      id: "life-shop",
      cat: "life",
      zh: "講一間香港連鎖店（便利店、藥房、電器、餅店、百貨…超市除外）",
      q: "Name a chain store in HK (convenience store, pharmacy, electronics, bakery, department store… not supermarkets)",
      gem: "千色店",
      t1: "7-Eleven|7仔|七仔|seven eleven|711|7-11; OK便利店|Circle K|OK; 萬寧|Mannings",
      t2: "屈臣氏|Watsons; 莎莎|Sasa; 豐澤|Fortress; 百老匯|Broadway; 日本城|JHC|Japan Home Centre; 卓悅|Bonjour; 實惠|Pricerite; 宜家家居|宜家|IKEA; 玩具反斗城|Toys R Us; 優衣庫|UNIQLO",
      t3: "無印良品|MUJI; ZARA; H&M; 蘇寧|Suning; 優品360|Bestmart 360|Bestmart; 美心西餅|Maxim's Cake Shop|Maxim's Cakes; 聖安娜餅屋|聖安娜|Saint Honore|St Honore; 奇華餅家|奇華|Kee Wah Bakery|Kee Wah; 周大福|Chow Tai Fook; 六福珠寶|六福|Lukfook|Luk Fook; 周生生|Chow Sang Sang; 鴻福堂|Hung Fook Tong; 佐丹奴|Giordano; 崇光|SOGO; 中原地產|中原|Centaline; 美聯物業|美聯|Midland; 位元堂|Wai Yuen Tong; 余仁生|Eu Yan Sang; 謝瑞麟|TSL; 堡獅龍|Bossini; 東海堂|Arome; 零食物語|Okashi Land",
      t4: "先施|Sincere; 永安百貨|永安|Wing On; 連卡佛|Lane Crawford; 利嘉閣|Ricacorp; G2000; 鱷魚恤|Crocodile; 中原電器|Chung Yuen Electrical; 榮華餅家|榮華|Wing Wah; 大班麵包西餅|大班|Taipan Bread & Cakes|Taipan; 曲奇四重奏|Cookies Quartet; 英皇鐘錶珠寶|英皇鐘錶|Emperor Watch & Jewellery|Emperor; 時間廊|City Chain; 班尼路|Baleno; I.T; 馬莎|Marks & Spencer|M&S; 商務印書館|商務|Commercial Press; 三聯書店|三聯|Joint Publishing; 中華書局|Chung Hwa Book; 誠品|誠品書店|Eslite; 世紀21|Century 21; 香港置業|Hong Kong Property Services; 優之良品|Aji Ichiban; 迪卡儂|Decathlon; Log-On; 恒香老餅家|恒香|Hang Heung; 東方表行|Oriental Watch; 華潤堂|CR Care; 大眾書局|Popular Bookstore; 海天堂|Hoi Tin Tong; 千色店|Colourmix"
    },
    {
      id: "life-slang",
      cat: "life",
      zh: "講一句香港潮語或者廣東話俗語",
      q: "Name a piece of Hong Kong slang or Cantonese expression",
      gem: "食詐糊",
      t1: "收皮|sau pei; hea|hea下; chur|好chur; 屈機|wat gei; 食檸檬|eat lemon",
      t2: "甩底|lat dai; 放飛機|fong fei gei; 吹水|chui sui|chui seui; 黐線|chi sin|chisin; 大鑊|dai wok; 搞掂|搞定|gau dim; 是但|si dan; 港女|kong nui|gong neoi; 毒男|duk nam; 鬼佬|gweilo|gwailo|gweilou; 靚仔|leng jai|leng zai|lengjai; 走鬼|jau gwai; 炒魷魚|chau yau yu; 扮嘢|ban ye; 老奉|lo fung; 中伏|jung fuk|zung fuk; 打卡|da ka",
      t3: "爆seed; 潛水|chim sui; 蛇王|se wong; 劈炮|pek paau; 搏懵|bok mung; 擺烏龍|baai wu lung; 冇眼睇|mo ngaan tai|mo ngan tai; 雞同鴨講|gai tung aap gong; 拍拖|paak to|pak tor; 掟煲|deng bou|deng bo; 撞板|jong baan; 抽水|chau sui; 頂唔順|ding m seun; 師奶|si nai; 差佬|chai lo|chai lou; 著數|jetso|jet so; on9; 正|jeng|zeng; 頹|tui; chok|chok樣; 靚女|leng neui|leng lui; 八卦|baat gwaa|bat gwa; 無厘頭|mo lei tau|mou lei tau; 勁|ging; 型|ying; 好嘢|hou ye; 老細|lo sai|lou sai; 阿sir|a sir; 冇得頂|mo dak ding; 嘥氣|saai hei; MK仔|MK jai; O嘴|O jui; 唔該|m goi|mm goi; 九唔搭八|gau m daap baat; 黐脷筋|chi lei gan; 食塞米|sik sak mai; 跪低|gwai dai; 求其|kau kei; 筍|筍盤|sun",
      t4: "摺|摺毒|jip; 港豬|kong jyu; 小學雞|siu hok gai; 戇居|ngong geui; 嗱嗱臨|na na lam; 食軟飯|sik yuen faan; 戴綠帽|daai luk mou; 擦鞋|chat haai|chat hai; 大癲|dai din; 雞碎|gai seui; 巴打|ba da; 絲打|si da; 樓主|lau zyu; 食花生|sik fa sang; 見光死|gin gwong sei; 頭頭碰著黑|tau tau pung jeuk hak; 港孩|kong hai; 怪獸家長|monster parent; 出pool|chut pool; 醒目|sing muk; 懶醒|laan sing; 蝦人|ha yan; 離地|lei dei; 蛇齋餅糭|se jaai beng jung; 港燦|gong chaan; 白撞|baak jong; 撞鬼|jong gwai; 蝦碌|ha luk; 瀨嘢|laai ye; 吹脹|chui jeung; 激氣|gik hei; 黐孖筋|chi ma gan; 扭計|nau gai; 有排|yau paai; MK妹|MK mui; 心大心細|sam dai sam sai; 有冇搞錯|yau mo gau cho; 揩嘢|haai ye; 你條粉腸|fan cheung; 吹雞|chui gai; 鹹濕|haam sap|ham sap; 老坑|lo haang; 鬼妹|gwai mui; 失驚無神|sat ging mo san; 一雞死一雞鳴; 豬朋狗友|jyu pang gau yau; 撈過界|lou gwo gaai; 鬼食泥|gwai sik nai; 十卜|sap buk; 食詐糊|sik ja wu"
    },
    {
      id: "life-newspaper",
      cat: "life",
      zh: "講一份香港報紙（現存或者已停刊都得）",
      q: "Name a Hong Kong newspaper (current or defunct)",
      gem: "華僑日報",
      t1: "蘋果日報|蘋果|Apple Daily; 東方日報|東方|Oriental Daily News|Oriental Daily",
      t2: "明報|Ming Pao; 星島日報|星島|Sing Tao Daily|Sing Tao; 南華早報|South China Morning Post|SCMP; 頭條日報|頭條|Headline Daily",
      t3: "太陽報|The Sun; 成報|Sing Pao; 信報|Hong Kong Economic Journal|HKEJ; 經濟日報|香港經濟日報|Hong Kong Economic Times|HKET; 大公報|Ta Kung Pao; 文匯報|Wen Wei Po; 英文虎報|The Standard|Standard; 都市日報|Metro Daily|Metro; 晴報|Sky Post",
      t4: "am730; 香港商報|Hong Kong Commercial Daily; 新報|Hong Kong Daily News; 天天日報|Tin Tin Daily News|Tin Tin Daily; 爽報|Sharp Daily; 工商日報|Kung Sheung Daily News|Kung Sheung Daily; 新晚報|New Evening Post; 香港快報|快報|Hong Kong Express|Express; 星島晚報|Sing Tao Evening Post; 中國日報香港版|中國日報|China Daily; 香港時報|Hong Kong Times; 華僑日報|Wah Kiu Yat Po"
    },
    {
      id: "life-university",
      cat: "life",
      zh: "講一間香港大學或者專上院校",
      q: "Name a university or tertiary institution in Hong Kong",
      gem: "珠海學院",
      t1: "香港大學|港大|HKU|University of Hong Kong|Hong Kong University; 香港中文大學|中大|CUHK|Chinese University of Hong Kong|Chinese University",
      t2: "香港科技大學|科大|HKUST|UST|Hong Kong University of Science and Technology; 香港理工大學|理大|理工|PolyU|Hong Kong Polytechnic University; 香港城市大學|城大|CityU|City University of Hong Kong",
      t3: "香港浸會大學|浸大|浸會|HKBU|Hong Kong Baptist University|Baptist University; 嶺南大學|嶺大|Lingnan University|Lingnan; 香港教育大學|教大|教院|EdUHK|Education University of Hong Kong|HKIEd; 香港都會大學|都大|公開大學|公大|HKMU|Hong Kong Metropolitan University|Open University|OUHK; 香港樹仁大學|樹仁|Hong Kong Shue Yan University|Shue Yan|HKSYU; 香港恒生大學|恒大|恒生管理學院|Hang Seng University of Hong Kong|HSUHK; 香港演藝學院|演藝|Hong Kong Academy for Performing Arts|HKAPA; 香港聖方濟各大學|聖方濟各|明愛專上學院|Saint Francis University|Caritas Institute of Higher Education",
      t4: "東華學院|Tung Wah College; 香港高等教育科技學院|THEi|Technological and Higher Education Institute of Hong Kong; 香港專業教育學院|IVE|職業訓練局|VTC; 港大專業進修學院|港大SPACE|HKU SPACE; 香港知專設計學院|知專|HKDI|Hong Kong Design Institute; 能仁專上學院|能仁|Hong Kong Nang Yan College|Nang Yan; 宏恩基督教學院|宏恩|Gratia Christian College; 港專|HKCT; 香港理工大學香港專上學院|理大專上學院|HKCC|Hong Kong Community College; 香港伍倫貢學院|UOW College Hong Kong|UOW College; 珠海學院|Chu Hai College|Chu Hai"
    },
    {
      id: "life-festival",
      cat: "life",
      zh: "講一個香港人會過嘅節日",
      q: "Name a festival or holiday celebrated in Hong Kong",
      gem: "驚蟄",
      t1: "農曆新年|新年|春節|過年|Chinese New Year|Lunar New Year|CNY|Spring Festival; 中秋節|中秋|Mid-Autumn Festival|Mid Autumn|Mooncake Festival",
      t2: "端午節|端午|五月節|Tuen Ng Festival|Dragon Boat Festival|Tuen Ng; 聖誕節|聖誕|Christmas|Xmas; 清明節|清明|Ching Ming Festival|Ching Ming|Qingming|Tomb Sweeping Day; 復活節|Easter; 重陽節|重陽|Chung Yeung Festival|Chung Yeung|Double Ninth; 元宵節|元宵|Lantern Festival; 冬至|Winter Solstice|Dong Zhi",
      t3: "佛誕|Buddha's Birthday; 情人節|Valentine's Day|Valentines; 萬聖節|Halloween; 國慶日|國慶|National Day; 香港特別行政區成立紀念日|回歸紀念日|七一|HKSAR Establishment Day|July 1; 元旦|New Year's Day|New Year; 勞動節|五一|Labour Day|Labor Day|May Day; 長洲太平清醮|太平清醮|搶包山|Cheung Chau Bun Festival|Bun Festival; 平安夜|Christmas Eve; 年三十晚|除夕|年卅晚|Chinese New Year's Eve|CNY Eve; 愚人節|April Fools' Day|April Fools; 盂蘭節|盂蘭|中元節|鬼節|Hungry Ghost Festival|Yu Lan Festival|Yu Lan; 七夕|七姐誕|乞巧節|Qixi|Chinese Valentine's Day|Seven Sisters Festival; 天后誕|Tin Hau Festival|Tin Hau's Birthday; 母親節|Mother's Day; 父親節|Father's Day",
      t4: "大坑舞火龍|舞火龍|Tai Hang Fire Dragon Dance|Fire Dragon Dance; 耶穌受難節|Good Friday; 聖誕節後第一個周日|Boxing Day|拆禮物日; 感恩節|Thanksgiving; 白色情人節|White Day; 光棍節|雙十一|Singles' Day; 開年|年初二; 新年倒數|跨年|倒數|New Year's Eve; 車公誕|Che Kung Festival|Che Kung's Birthday; 譚公誕|Tam Kung Festival; 人日|Yan Yat|Renri; 洪聖誕|Hung Shing Festival; 觀音開庫|Kwun Yam Treasury Opening; 赤口|年初三; 開齋節|Eid al-Fitr|Eid; 排燈節|Diwali; 臘八節|臘八|Laba Festival; 黃大仙誕|Wong Tai Sin's Birthday; 關帝誕|Kwan Tai's Birthday; 北帝誕|Pak Tai Festival|Pak Tai's Birthday; 中秋節翌日|追月|Day after Mid-Autumn Festival; 驚蟄|打小人|Jingzhe|Ging Jat|villain hitting"
    },
    {
      id: "music-70s",
      cat: "music",
      zh: "講一個七十年代紅嘅粵語歌手或者組合",
      q: "Name a Cantopop singer or group who was big in the 1970s",
      gem: "泰迪羅賓",
      t1: "許冠傑|Sam Hui; 羅文|Roman Tam",
      t2: "甄妮|Jenny Tseng; 汪明荃|Liza Wang; 徐小鳳|Paula Tsui; 溫拿|溫拿樂隊|The Wynners|Wynners",
      t3: "譚詠麟|Alan Tam; 葉麗儀|Frances Yip; 關正傑|Michael Kwan; 林子祥|George Lam; 鄭少秋|Adam Cheng; 鍾鎮濤|Kenny Bee; 陳秋霞|Chelsia Chan; 仙杜拉|Sandra Lang; 張德蘭|Teresa Cheung; 區瑞強|Albert Au",
      t4: "陳美齡|Agnes Chan; 杜麗莎|Teresa Carpio; 關菊英|Susanna Kwan; 黃霑|James Wong; 葉振棠|Johnny Yip; 薰妮|Fun Ni|Fan Ni; 葉德嫻|Deanie Ip; 鄧麗君|Teresa Teng; 尹光|Wan Kwong; 鄭錦昌|Cheng Kam Cheong; 李龍基; 方伊琪; 蓮花樂隊|The Lotus; 泰迪羅賓|Teddy Robin"
    },
    {
      id: "music-80s",
      cat: "music",
      zh: "講一個八十年代紅嘅粵語歌手或者組合",
      q: "Name a Cantopop singer or group who was big in the 1980s",
      gem: "Raidas",
      t1: "張國榮|哥哥|Leslie Cheung; 梅艷芳|Anita Mui",
      t2: "譚詠麟|校長|Alan Tam; 陳百強|Danny Chan; Beyond; 張學友|Jacky Cheung; 劉德華|Andy Lau; 林子祥|George Lam",
      t3: "葉蒨文|Sally Yeh; 陳慧嫻|Priscilla Chan; 林憶蓮|Sandy Lam; 達明一派|Tat Ming Pair|Tat Ming; 太極|太極樂隊|Taichi; 呂方|David Lui; 李克勤|Hacken Lee; 徐小鳳|Paula Tsui; 甄妮|Jenny Tseng; 羅文|Roman Tam; 草蜢|Grasshopper; 杜德偉|Alex To; 夏韶聲|Danny Summer; 關淑怡|Shirley Kwan; 劉美君|Prudence Liew",
      t4: "黃凱芹|Christopher Wong; 鄺美雲|Cally Kwong; 陳潔靈|Elisa Chan; 林志美|Samantha Lam; 區瑞強|Albert Au; 葉振棠|Johnny Yip; 鍾鎮濤|Kenny Bee; 王傑|Dave Wang; 蔡國權|Choi Kwok Kuen; 蔡楓華|Choi Fung Wah; 關正傑|Michael Kwan; 盧冠廷|Lowell Lo; 葉德嫻|Deanie Ip; 鄭少秋|Adam Cheng; 汪明荃|Liza Wang; 蔣志光|Ram Chiang; 韋綺珊|Wai Yee Shan; 雷安娜; 小島樂隊; Raidas"
    },
    {
      id: "music-90s",
      cat: "music",
      zh: "講一個九十年代紅嘅粵語歌手或者組合",
      q: "Name a Cantopop singer or group who was big in the 1990s",
      gem: "彭羚",
      t1: "張學友|歌神|Jacky Cheung; 劉德華|華仔|Andy Lau",
      t2: "黎明|Leon Lai; 郭富城|Aaron Kwok; 王菲|Faye Wong|王靖雯|Shirley Wong; 鄭秀文|Sammi Cheng; 陳慧琳|Kelly Chen; 周慧敏|Vivian Chow; 梁詠琪|Gigi Leung",
      t3: "李克勤|Hacken Lee; 許志安|Andy Hui; 陳奕迅|Eason Chan; 古巨基|Leo Ku; 鄭伊健|Ekin Cheng; 謝霆鋒|Nicholas Tse; 張智霖|Julian Cheung; 莫文蔚|Karen Mok; 林憶蓮|Sandy Lam; 葉蒨文|Sally Yeh; Beyond; 草蜢|Grasshopper; 蘇永康|William So; 楊千嬅|Miriam Yeung; 陳曉東|Daniel Chan; 梁漢文|Edmond Leung",
      t4: "黃耀明|Anthony Wong; 鄭中基|Ronald Cheng; 關淑怡|Shirley Kwan; 劉美君|Prudence Liew; 陳小春|Jordan Chan; 軟硬天師|軟硬|Softhard; 杜德偉|Alex To; 湯寶如|Tong Po Yu; 黎瑞恩|Lai Sui Yan; 李蕙敏|Amanda Lee; 張國榮|哥哥|Leslie Cheung; 梅艷芳|Anita Mui; 張衛健|Dicky Cheung; 王馨平|Linda Wong; 林海峰|Jan Lamb; 葛民輝|Eric Kot; 陳慧嫻|Priscilla Chan; 陳松伶|Nadia Chan; 黎姿|Gigi Lai; 雷頌德|Mark Lui; 劉小慧; 黃凱芹|Christopher Wong; 彭羚|Cass Phang"
    },
    {
      id: "music-2000s",
      cat: "music",
      zh: "講一個二千年代紅嘅粵語歌手或者組合",
      q: "Name a Cantopop singer or group who was big in the 2000s",
      gem: "at17",
      t1: "陳奕迅|Eason Chan|Eason; 容祖兒|Joey Yung; Twins",
      t2: "楊千嬅|Miriam Yeung; 古巨基|Leo Ku; 謝霆鋒|Nicholas Tse; 鄭秀文|Sammi Cheng; 方大同|Khalil Fong; 側田|Justin Lo; 衛蘭|Janice Vidal|Janice; 謝安琪|Kay Tse; 鄧麗欣|Stephy Tang",
      t3: "薛凱琪|Fiona Sit; 何韻詩|Denise Ho|HOCC; 王菀之|Ivana Wong; 張敬軒|Hins Cheung; 周柏豪|Pakho Chau; 吳雨霏|Kary Ng; 鄧紫棋|G.E.M.|GEM; 陳柏宇|Jason Chan; 林峯|Raymond Lam; 李克勤|Hacken Lee; 許志安|Andy Hui; 梁詠琪|Gigi Leung; 陳慧琳|Kelly Chen; Shine; 農夫|FAMA; Boy'z|Boyz; 官恩娜|Ella Koon; 周國賢|Endy Chow; 鄭融|Stephanie Cheng; 泳兒|Vincy Chan|Vincy; 洪卓立|Ken Hung",
      t4: "方力申|Alex Fong; 陳冠希|Edison Chen; 劉浩龍|Wilfred Lau; 吳浩康|Deep Ng; 麥浚龍|Juno Mak; 鄭希怡|Yumiko Cheng; 關心妍|Jade Kwan; 李逸朗|Don Li; Mr.; RubberBand|Rubber Band; 蘇永康|William So; 梁漢文|Edmond Leung; Cookies; 蔡卓妍|阿Sa|Charlene Choi; 鍾欣潼|阿嬌|Gillian Chung; 方皓玟|Charmaine Fong; 2R; Sun Boy'z|Sun Boyz; 張繼聰|Louis Cheung; 陳偉霆|William Chan; Hotcha; 林一峰|Chet Lam; 余文樂|Shawn Yue; 衛詩|Jill Vidal; 梁洛施|Isabella Leong; 周麗淇|Niki Chow; 4 In Love; at17"
    },
    {
      id: "music-2010s",
      cat: "music",
      zh: "講一個2010年代至今冒起嘅粵語歌手或者組合",
      q: "Name a Cantopop singer or group who rose to fame in the 2010s–2020s",
      gem: "my little airport",
      t1: "MIRROR|Mirror; 姜濤|Keung To; 鄧紫棋|G.E.M.|GEM",
      t2: "盧瀚霆|Anson Lo; Dear Jane; Collar; ERROR; 張天賦|MC 張天賦|MC Cheung Tinfu|MC; 陳卓賢|Ian Chan|Ian; 林家謙|Terence Lam; 炎明熹|Gigi Yim",
      t3: "馮允謙|Jay Fung; 胡鴻鈞|Hubert Wu; 周殷廷|Yan Ting|Yanting; 鄭欣宜|Joyce Cheng; C AllStar|C Allstar; 陳蕾|Panther Chan; 林欣彤|Mag Lam; 柳應廷|Jer Lau|Jer; 呂爵安|Edan Lui|Edan; 江𤒹生|江烱生|Anson Kong|AK; Supper Moment; Tyson Yoshi; 許靖韻|Angela Hui; 菊梓喬|Hana Kuk; 小塵埃|Serrini; 岑寧兒|Yoyo Sham; 雲浩影|Cloud Wan; 姚焯菲|Chantel Yiu; 江海迦|AGA",
      t4: "林奕匡|Phil Lam; 陳健安|On Chan; 黃妍|Cath Wong; 郭嘉駿|193; 邱士縉|Stanley Yau|Stanley; 李駿傑|Jeremy Lee|Jeremy; 盧凱彤|Ellen Joyce Loo|Ellen Loo; Kolor; ToNick; 李幸倪|Gin Lee; 吳若希|Jinny Ng; 林二汶|Eman Lam; 許廷鏗|Alfred Hui; 鄭俊弘|Fred Cheng; 王灝兒|JW; 連詩雅|Shiga Lin; 洪嘉豪|Hung Kaho; Gareth.T|Gareth T; 陳凱詠|Jace Chan; 鄧小巧|Moon Tang; Kiri T; Zpecial; 吳業坤; my little airport"
    },
    {
      id: "music-band",
      cat: "music",
      zh: "講一隊香港樂隊或者組合",
      q: "Name a Hong Kong band or pop group",
      gem: "Raidas",
      t1: "Beyond; Twins",
      t2: "MIRROR|Mirror; 草蜢|Grasshopper; 溫拿|溫拿樂隊|The Wynners|Wynners; 達明一派|Tat Ming Pair|Tat Ming; 太極|太極樂隊|Taichi",
      t3: "軟硬天師|軟硬|Softhard; Dear Jane; RubberBand|Rubber Band; Mr.; ERROR; Collar; 農夫|FAMA; at17; Shine; Boy'z|Boyz; C AllStar|C Allstar; Supper Moment; my little airport",
      t4: "Cookies; 2R; Sun Boy'z|Sun Boyz; ToNick; Kolor; Lollipop F|Lollipop@F|Lollipop; Hotcha; Zpecial; 4 In Love; 觸執毛|Chochukmo; 24Herbs; LMF|大懶堂; The Lotus|蓮花樂隊; 小島樂隊; Robynn & Kendy; Nowhere Boys; Raidas"
    },
    {
      id: "music-mirror",
      cat: "music",
      zh: "講一個MIRROR或者ERROR成員",
      q: "Name a member of MIRROR or ERROR",
      gem: "陳瑞輝",
      t1: "姜濤|Keung To|姜B",
      t2: "盧瀚霆|Anson Lo|AL; 陳卓賢|Ian Chan|Ian",
      t3: "柳應廷|Jer Lau|Jer; 呂爵安|Edan Lui|Edan; 江𤒹生|江烱生|Anson Kong|AK; 楊樂文|Lokman Yeung|Lokman; 邱士縉|Stanley Yau|Stanley",
      t4: "何啟華|肥仔|Fatboy; 李駿傑|Jeremy Lee|Jeremy; 王智德|Alton Wong|Alton; 邱傲然|Tiger Yau|Tiger; 鄧肇欣|Dee; 郭嘉駿|193; 梁業|阿業|Ah Yip|Yip; 陳瑞輝|Frankie Chan|Frankie"
    },
    {
      id: "song-eason",
      cat: "music",
      zh: "講一首陳奕迅嘅歌",
      q: "Name a song by Eason Chan 陳奕迅",
      hint: "中文歌名 Chinese title",
      gem: "沙龍",
      t1: "浮誇; K歌之王; 富士山下; 單車; 十年",
      t2: "好久不見; 陀飛輪; 孤勇者; 明年今日; 葡萄成熟時; 愛情轉移; 苦瓜; 人來人往; 最佳損友; 夕陽無限好; 不要說話; 你的背包; 淘汰; 不如不見; 阿牛; 1874; 紅玫瑰; 白玫瑰; 歲月如歌; 無條件; Shall We Talk; 裙下之臣; 月球上的人; 謝謝儂; Lonely Christmas; 十面埋伏; 幸福摩天輪",
      t3: "打回原形; 粵語殘片; 主旋律; 因為愛情; 張氏情歌; 致明日的舞; 是但求其愛; 綿綿; 最冷一天; 兄妹; 七百年後; 讓我留在你身邊; 陪你度過漫長歲月; 一絲不掛; 任我行; 落花流水; 黃金時代; 孤獨患者; 四季; 龍舌蘭; 披風; 解藥; 與我常在; 我甚麼都沒有|我乜都冇; 天下無雙; 時代曲; 2001太空漫遊; 打得火熱; 黑擇明; 歌‧頌; 我們; 無人之境; 碌卡; 低等動物; 我的快樂時代; 大激想; 每一個明天; 第五個現代化; 天使的禮物; 衝口而出; 大開眼戒; 他一個人; 給愛麗斯; 孤兒仔; 隨意門; 第一類接觸; 忘記歌詞; 聽聽; 不然你要我怎麼樣; 想聽; 演唱會; 時代巨輪; 路...一直都在; Allegro Opus 3.3am|Allegro; 講男講女; 六月飛霜; 最後派對; 神奇化妝師; 重口味; 完; 床頭床尾; 遠在咫尺; 娛樂天空",
      t4: "可以了; 起點‧終站; 人生馬拉松; 明天何其多; 誰來剪月光; 之外; 漸漸; 可一可再; 我們萬歲; 人啊人; 塵大師; 社交恐懼癌; 空城記; I Want...; Crying In The Party; 斯德哥爾摩情人; 婚禮的祝福; 聖誕結; 你給我聽好; 安守本份|安守本分; 傷信; 拜訪; 抱擁這分鐘; 今天等我來; 預感; 新生活; 終於一百日; 今日; 貝多芬與我; 快高長大; 時光倒流二十年; 專家話; 忽然難過; 黑夜不再來; 請你抬頭; 美麗有罪; 當這地球沒有花; 孤獨探戈; 愛是懷疑; 阿士匹靈; 活著多好; 不知所謂; 五星級逼爆; 細路; King Kong; 少見不怪; 猜情尋; 幸災樂禍; 數字人生; 一切還好; 不死傳說; 人車誌; 暴殄天物; 流金頌; 第一個雅皮士; 兄弟; 熱島小夜曲; 乜嘢啫; 然後怎樣; Aren't You Glad; 後台; 於心有愧|于心有愧; 今天只做一件事; 給你; 這樣的一個麻煩; 大人; 超錯; 葉問風中轉; 樂園; 看穿; 內疚; 積木; 信任; 暴風雨; 心燒; 交換愛情; 黑洞; 破壞王; 盲婚啞嫁; 相信你的人; 這樣很好; 心深傷透; 一個旅人; 太陽照常升起; 不來也不去; 還有什麼可以送給你; 沙龍"
    },
    {
      id: "song-anita",
      cat: "music",
      zh: "講一首梅艷芳嘅歌",
      q: "Name a song by Anita Mui 梅艷芳",
      hint: "中文歌名 Chinese title",
      gem: "似火探戈",
      t1: "似水流年; 夕陽之歌; 壞女孩|bad girl; 女人花; 似是故人來",
      t2: "烈焰紅唇|烈燄紅唇; 胭脂扣; 親密愛人; 赤的疑惑; 冰山大火; 夢伴; 芳華絕代; 抱緊眼前人; 蔓珠莎華|曼珠沙華; 愛將; 妖女; 淑女; 夏日戀人; 封面女郎; 慾望野獸街",
      t3: "心仍是冷; 將冰山劈開; 夢姬; 飛躍舞台; IQ博士; 一舞傾情; 不如不見; Stand By Me; 心肝寶貝; 夢裡共醉; 床前明月光; 我很快樂; 相愛很難; 裝飾的眼淚; 傷心教堂; 黑夜的豹; 耶利亞; 情歸何處; 如夜; 朦朧夜雨裡; 交出我的心; 心債; 不信愛有罪; 歌之女; 艷舞台; 笑看風雲變; 珍惜再會時; Touch; 回頭已是百年身; 是這樣的; 路始終告一段|路...始終告一段; 何日; Faithfully; 教父的女人; 假如我是男人; 愛你想你|愛你、想你",
      t4: "邁向新一天; 緣份; 他令我改變; 歌衫淚影; 逝去的愛; 夢幻的擁抱; 人在風裡; 赤的衝擊|赤的沖擊; 迎風上路; 殘月碎春風; 孤身走我路; 癲多一千晚; 抱你十個世紀; 緋聞中的女人; 放鬆; Oh No! Oh Yes!; 小天使; 四海一心; 愛我便說愛我吧; 火紅色人生; 女人心; 放開你的頭腦; 感激; 小心; 醉矇矓; 愛我的只有我; 心全蝕; 愛是沒餘地; 夜蛇; 鏡花水月; 朝朝暮暮; 你留我在此; 檳城艷; 東山飄雨西山晴; 愛上狼的羊; 長藤掛銅鈴; 下輩子別再做女人|下輩別再做女人; 不快不吐; 女人煩; 愛的教育; 床呀床|床呀!床!|牀呀牀; 單身女人; 女人之苦; 醉人情懷; 強吻之前; 白色新娘; 似火探戈"
    },
    {
      id: "song-beyond",
      cat: "music",
      zh: "講一首Beyond嘅歌",
      q: "Name a song by Beyond",
      hint: "中文歌名 Chinese title",
      gem: "永遠等待",
      t1: "海闊天空; 光輝歲月; 真的愛你; 喜歡你; 不再猶豫",
      t2: "灰色軌跡; 情人; 大地; 冷雨夜; 午夜怨曲; 長城; 再見理想; 歲月無聲; 原諒我今天; Amani|AMANI; 早班火車; 誰伴我闖蕩; 不可一世; 曾是擁有; 午夜迷牆; 無悔這一生; 命運是你家; 和平與愛; 秘密警察; 爸爸媽媽; 可否衝破",
      t3: "未曾後悔; 舊日的足跡; 逝去日子; 俾面派對; 無聲的告別; 遙望; 抗戰二十年; 我是憤怒; 你知道我的迷惘; 真的見証|真的見證; 亞拉伯跳舞女郎; 東方寶藏; 現代舞台; 衝開一切; 摩登時代; 又是黃昏; 送給不懂環保的人(包括我)|送給不懂環保的人; 戰勝心魔; 文武英傑宣言; 無淚的遺憾; 相依的心; 可知道; 心中的太陽; 堅持信念; 無語問蒼天; 快樂王國; 繼續沉醉; 狂人山莊; 走不開的快樂; 無無謂; 無盡空虛; 點解點解; 曾經擁有; 總有愛; 冷雨沒暫停; 醒你; 教壞細路; 活著便精彩; 無名英雄; 遙遠的Paradise; 打不死; 喜歡一個人; 打救你; 傷口; 和平世界; 聲音; 農民; 大廈; 飛越苦海",
      t4: "Dead Romance (Part II)|Dead Romance; 巨人; Myth; Long Way Without Friends; 誰是勇敢; 灰色的心; 昔日舞曲; Water Boy; 金屬狂人; 新天地; 孤單一吻; 水晶球; 隨意飄蕩; 玻璃箱; 過去與今天; 沙丘魔女; 追憶; 天真的創傷; 衝上雲霄; 赤紅熱血; 城市獵人; 迷離境界; 未知賽事的長跑; 爆裂都市; 勇闖新世界; 破壞遊戲的孩子; 漆黑的空間; 和自己的心比賽; 今天有我; 射手座咒語; 係要聽Rock N'Roll; 高溫派對; 關心永遠在; 今天就做; 年輕; 問自己; 最想念你|最想念妳; 愛過的罪; Bye Bye; The Wall; 孤獨; 手紙; 全是愛; 九十年代的憂傷; 撒旦的詛咒; 是錯也再不分; 不需要太懂; 短暫的溫柔; 兩顆心; 懷念你; 厭倦寂寞; 溫暖的家鄉; 仍然是要闖; 祝你愉快; 嘆息; 缺口; 最後的答案; 荒謬世界; 候診室; 完全的擁有; 熱情過後; 十字路口; 身不由己; 命運是我家; 永遠等待"
    },
    {
      id: "song-leslie",
      cat: "music",
      zh: "講一首張國榮嘅歌",
      q: "Name a song by Leslie Cheung 張國榮",
      hint: "中文歌名 Chinese title",
      gem: "由零開始",
      t1: "風繼續吹; Monica; 當年情; 沉默是金; 倩女幽魂",
      t2: "我; 追; 紅; 有誰共鳴; 春夏秋冬; 共同度過|共同渡過; 拒絕再玩; 無心睡眠; 側面; 最冷一天; 當愛已成往事; 怪你過分美麗|怪你過份美麗; 芳華絕代; 這些年來; 貼身; 想你|想妳; 最愛; 兜風心情; 透明的你; 偷情; 玻璃之情; 我知你好; 取暖; 不羈的風; 儂本多情; 為你鍾情; 有心人; 今生今世; 左右手; 大熱",
      t3: "陪你倒數; 夢到內河; 緣份; 紅顏白髮; 風再起時; 一片痴; 我走我路; 始終會行運; 柔情蜜意; H2O; 誰負了誰; 第一次; 痴心的我; 黑色午夜; 分手; Love Me More; 為誰瘋癲; 刻骨銘心; 愛慕; 迷惑我; 情到濃時; 停止轉動; 午夜奔馳; 你在何地; 無形鎖扣; 妄想; 夠了; 請勿越軌; 熱辣辣; 雪中情; 妒忌; 愛的兇手; Hot Summer; 可否多一吻; 濃情; 烈火燈蛾; 需要你; 愛的狂徒; 天使之愛; 明月夜; Miss You Much; Forever 愛你; 我眼中的她; 寂寞夜晚; 還有誰; 談情說愛; 不想擁抱我的人; 夢死醉生; 寂寞有害; 心跳呼吸正常; 你是明星; 侯斯頓之戀; 午後紅茶; 沒有愛; 千嬌百美; 紅蝴蝶; 路過蜻蜓; 枕頭; 被愛; 全世界只想你來愛我; 潔身自愛; 全賴有你; 留住昨天; Stand Up; 無需要太多; 一切隨風; 那一記耳光; 片段; 共你別離; 緣份有幾多; 流浪",
      t4: "讓我飛; 不管你是誰; 難以再說對不起; 人生的鼓手; 默默向上游; 我要逆風去; 愛情路裏; 願能比翼飛; 燕子的故事; 情自困; 戀愛交叉; 妳的一切|你的一切; 闖進新領域; 盡情地愛; 無膽入情關; 迷路; 這刻相見後; 不怕寂寞; 藍色憂鬱; 全身都是愛; 一盞小明燈; 我願意; 甜蜜的禁果; 心中情; 少女心事; 七色的愛; 雨中的浪漫; 愛情離合器; 打開信箱; 寂寞獵人; 可人兒; 隱身人; 愛的抉擇; 烈火邊緣; 愛火; Crazy Rock; Miracle; 不確定的年紀; 悲傷的語言; 背棄命運; 叫妳一聲|叫你一聲; 讓我消失去; 情難自控; 奔向未來日子; 從未可以; 燒毀我眼睛; 妳是我一半|你是我一半; Hey!不要玩; 繼續跳舞; 內心爭鬥; 再戀; 偏心; 暴風一族; 放蕩; 情感的刺; 抵抗夜寒; 別話; 狂野如我; 守住風口; 夢裏藍天; 在你的眼裏看不見我的心; 直到世界沒有愛情; 絕不可以; 月正亮; 禁片; 未來之歌; 你我之間; 怨男; 意猶未盡; My God; Love Like Magic; 宿醉; 真相; 作伴; 知道愛; 電風扇; 小明星; 同道中人; 不要愛他; 身邊有人; 奇蹟; Don't Lie To Me; 願你決定; 沒有煙總有花; 發燒; 敢愛; 隨心; 蝶變; 挪亞方舟; 上帝; 以後; 你這樣恨我; Tonight And Forever; 你聽見沒有; 床單; 愛得不夠壞; 你的眼我的淚; 由零開始"
    },
    {
      id: "song-jacky",
      cat: "music",
      zh: "講一首張學友嘅歌",
      q: "Name a song by Jacky Cheung 張學友",
      hint: "中文歌名 Chinese title",
      gem: "夕陽醉了",
      t1: "吻別; 一千個傷心的理由; 每天愛你多一些; 她來聽我的演唱會; 遙遠的她",
      t2: "祝福; 情書; 只想一生跟你走|祇想一生跟你走; 餓狼傳說; 李香蘭; 一路上有你; 我真的受傷了; 偷心; 心如刀割; 你好毒; 秋意濃; 月半彎; 慢慢; 情網; 我等到花兒也謝了; 如果這都不算愛; 相思風雨中; 分手總要在雨天; 不老的傳說; 頭髮亂了; 真情流露; 愛得比你深; 還是覺得你最好; 想和你去吹吹風; 一顆不變心; 太陽星辰",
      t3: "藍雨; 你最珍貴; 忘記你我做不到; 這個冬天不太冷; 等你等到我心痛; 心碎了無痕; 回頭太難; 愛是永恆; 相愛很難; 只願一生愛一人; 用餘生去愛; 如果·愛; 不後悔; 釋放自己; 花與琴的流星; 夢中的你; 情不禁; 暗戀你; 等你回來; 你是我今生唯一傳奇; 我應該; 有個人; 你的名字我的姓氏|妳的名字我的姓氏; 壯志驕陽; 昨夜夢魂中; 天變地變情不變; 相愛; 別戀; Amour|遙遠的她Amour; Smile Again瑪莉亞|Smile Again Maria|瑪莉亞; Linda; Cry!; 再度重遇你; 明日世界終結時; 愛·火·花; 日出時讓戀愛終結; 舊情綿綿; 如來神掌; 總有一天等到你; 來來回回; 非常夏日; 只有你不知道; 屈到病; 怎麼捨得你; 原來只要共你活一天; 三天兩夜; 甲乙丙丁; 樓上來的聲音; 日與夜; Life Is Like A Dream; 忘記他; 好久不見; 情已逝; 偷心者; 恕難從命; 絲絲記憶; 輕撫你的臉; 交叉算了; 溫柔; 溫馨; 你每句說話",
      t4: "飛機師的風衣; 孤單的佔領; 誰之過; 沉默的眼睛; 迷情; 夢裡的聲音; 給我親愛的; 仍是會喜歡你; 親親; 花花公子; 忘情冷雨夜; 地震; 早已離開我; 再愛上你; 今晚要盡情; 別讓我發現你在哭; 偷閒加油站; Honey B; 歲月流情; 長流不息; 夜了...又破曉; 不經不覺; 永不放棄; 望月; 讓妳愉快|讓你愉快; 我哭了; 離開以後; 這麼近(那麼遠); 多麼的需要你; 高!高!; 無心戀; 失眠夜; 左右為難; 抱雪; 紐約的司機駕著北京的夢; 一些感覺; 不想這是場戲; 留言; 悲與喜; 寂寞的男人; 和好不如初; 感激; 耐人尋味; 讓妳飛|讓你飛; 愛下去; 一生一火花; 捉迷藏; 沒有童話時; 有病呻吟; 天下第一流; 天氣這麼熱; 從頭到尾; 我得你; 禮物; 講妳知|講你知; 給朋友; 黑白畫映; 問月; 讓奇妙飛翔; 天下太平; 在你身邊; 淹沒; 紅遍全球; 迷你; 十二個音; Double Trouble; Let It Go; 找對你; 月巴女且; 旗開得勝; 三分拍; 無聲的吉他; 火光; 定風波; 童真年代; 我醒著做夢; 你說的; 停格; 堅持的意義; 日出時讓街燈安睡; 又十年; 很遠的地方; 夕陽醉了"
    },
    {
      id: "song-faye",
      cat: "music",
      zh: "講一首王菲嘅歌",
      q: "Name a song by Faye Wong 王菲",
      hint: "中文歌名 Chinese title",
      gem: "冷戰",
      t1: "紅豆; 容易受傷的女人; 我願意; 傳奇; 匆匆那年",
      t2: "夢中人; 因為愛情; 約定; 人間; 執迷不悔; 曖昧; 催眠; 但願人長久; 你快樂所以我快樂; 流年; 笑忘書; 天空; 棋子; 夢遊; 季候風; 知己知彼; 愛與痛的邊緣; 誓言; 旋木; 當時的月亮; Eyes On Me; 如願; 清風徐來; 致青春; 你在終點等我; Di-Dar",
      t3: "浮躁; 寒武紀; 百年孤寂; 我也不想這樣; 胡思亂想; 只愛陌生人; 給自己的情書; 暗湧; 開到荼蘼; 將愛; 新房客; 香奈兒; 阿修羅; 彼岸花; 如果你是假的; 不愛我的我不愛; 你喜歡不如我喜歡; 再見螢火蟲; 光之翼; 有時愛情徒有虛名; 流浪的紅舞鞋; 兩個人的聖經; 空城; 不留; 美錯; 陽寶; 四月雪; 臉; 半途而廢; 小聰明; 醒不來; 原諒自己; 情誡; 感情生活; 假期; 迷路; 或者; 享受; 一半; 流星; 討好自己; 蜜月期; 我怕; 平凡最浪漫; 天使; 影子; 眷戀; 心太野; 只願為你守著約; 誘惑我; 動心; 純情; 天與地; 紅粉菲菲; 可愛眼睛; 浪漫風暴; 重燃; 可否抱緊我; 麻醉; 悶; 撲火",
      t4: "玩具; 守時; 自便; 蝴蝶; 過眼雲煙; 嗶一聲之後; 推翻; 精彩; 郵差; 相約1998|相約一九九八; 夜妝; 假愛之名; 花事了; 心經; 乘客; 寓言; 為非作歹; 出路; 飄; 背影; 天不變地變; 不變; 矜持; 掙脫; 變幻的世界在轉; 軟弱; 沉醉; 只有我自己; 遊戲的終點; 藍色時分; 回憶是紅色天空; 不再兒嬉; 我永遠珍惜你我; 情敵; 從明日開始; 夜半醉; Miss You Night and Day; 不相識的約會; 把鑰匙投進信箱; 這些...那些...; 開心眼淚; 兜兜轉; Kisses in the Wind; 巴黎塔尖; Everything; 遊蕩; 鬥快說笑話; 哭牆; 無悔今夜; 一剎那; 激流; 我想; 娛樂場; 小題大做; 懷念; 雲端; 我信; 守護天使; 無常; 想像; 分裂; 不安; 哪兒; 墮落; 掃興; 末日; 野三坡; 飛; 童; 守望麥田; 等等; 打錯了; 夜會; 白癡; 單行道; 煙; MV; 螢火蟲; 幽蘭操; 塵埃; 無問西東; 英雄; 冷戰"
    },
    {
      id: "song-samhui",
      cat: "music",
      zh: "講一首許冠傑嘅歌",
      q: "Name a song by Sam Hui 許冠傑",
      hint: "中文歌名 Chinese title",
      gem: "制水歌",
      t1: "半斤八兩; 浪子心聲; 鬼馬雙星; 天才與白痴|天才白痴; 沉默是金",
      t2: "滄海一聲笑; 世事如棋; 最緊要好玩; 學生哥; 賣身契; 最佳拍檔; 雙星情歌; 話知你97|話知你九七; 鐵塔凌雲; 打雀英雄傳; 財神到; 梨渦淺笑; 心思思; 做個自由人; 潮流興夾Band; 錢會繼續嚟|錢會繼續來; 阿郎戀曲; 斤両十足|斤兩十足; 宇宙無限; 天才白痴往日情|往日情; 摩登保鑣; 加價熱潮; 尖沙咀Susie; 印象; 急流勇退; 杯酒當歌; 莫等待; 父母恩",
      t3: "飲勝; 十個女仔; 一生中幾許歡笑; 搵嘢做; 再會！香港！; 長春不老; 恭喜！恭喜！; 擦鞋仔; 我未驚過; 香港製造|Made in HK; 天才白痴錢錢錢; 天才白痴夢; 有酒今朝醉; 夜半輕私語; 咪當我老襯; 交織千個心; 我是太空人; 風中趕路人; 最喜歡你; 活在今天; 兩個世界; 需要你; 不要問; 我有一個夢; 日本娃娃; 你有你講|你有你講(佢有佢講)|佢有佢講; 青年人; 斷腸夢; 鬼馬大家樂; 何處覓蓬萊; 柔情淚; 佛跳牆; 人生的道路; 相思萬千重; 應該要自愛; 錫曬你; 知心友; 夜夜念奴嬌; 好景自己去尋; 先敬羅衣後敬人; 發嗡風; 每事問; 扮嘢; 笑就算; 我問; 我像一片雲; 十全十美; 知恥近乎勇; 跟佢做個Friend; 是雨？是淚？; 瑪莉！我好鍾意您！; 父親的鋼琴; 木屋區; 洋紫荊; 這雙手; 藍牛仔褲; 沙灘派對; 海報女郎; 真金不怕熊爐火; 愛到心震; 封佢做偶像; 皆因你冇得彈; 橫財夢; 悶到透; 我信韻律全能; 成日記住笑",
      t4: "同舟共濟; 千載願望; 亦算是緣份; 發開口夢; 兩個寂寞人; 寂寞聖誕; 珍惜; Radio好知己; 為你; 獨上西樓; 春夢良宵; 甜蜜伴侶; 傀儡; 忍; 時光倒流; 偷心的人; 新的開始; 無情夜冷風; 等玉人; 夜雨聲; 情人離別去; 青春夢裡人; 齊齊唱首歌; 歡樂桃源; 故苑懷舊; 大家跟住唱; 知音夢裡尋; 追求三部曲; 流水恨; 麻雀耍樂; 舞伴; 男兒漢; 那裡是吾家; 何日再相逢; 腐朽化神奇; 催眠曲; 說一聲再見; 這一曲送給您; 始終被愁困; 我的心仍屬於您; 甜蜜的往事; 歌曲解困憂; 難忘您; 迷途的小羔羊; 紙船; 是你那一吻; 愛像黃昏; 這一種感覺; 共妳常為伴; 在回憶中; 茫茫前路; 美麗的片段; 泡影; 愛韻; 自從您一去; 氹氹轉; 愉快的旅程; 眼前人; 我是幸運人; 再譜新愛歌; 你是誰; 小趣味; 忘掉我; 星夜; 愛情保險; 長夜裡的相隨; 不想知道; 心裡日記; 愛情逃犯; 愛在別離時; 懷傷; 歡笑吧!Rosemary; 做人要識Do; 悄然離去; 星空奇遇; 武士精神; 愛是無言; 這一個日子; 神秘女子; 他的下半生; 愉快皆因妳; 不速之客; 未肯放棄; 哭泣風雨間; 重遇晚上; 仍是要走; 甜蜜印象; 永久的癡情; 你如果離開我; 繼續微笑; 制水歌"
    },
    {
      id: "song-alantam",
      cat: "music",
      zh: "講一首譚詠麟嘅歌",
      q: "Name a song by Alan Tam 譚詠麟",
      hint: "中文歌名 Chinese title",
      gem: "捕風的漢子",
      t1: "愛在深秋; 朋友; 一生中最愛; 講不出再見; 水中花",
      t2: "霧之戀; 愛情陷阱; 半夢半醒; 卡拉永遠OK; 酒紅色的心; 遲來的春天; 幻影; 雨夜的浪漫; 無言感激; 知心當玩偶; 再見亦是淚; 暴風女神|暴風女神Lorelei|Lorelei; 午夜麗人; 愛的根源; 夏日寒風; 傲骨; 誰可改變; Don't Say Goodbye; 左鄰右里; 第一滴淚; Maggie; 情義兩心知|情義倆心知; 忘情都市; 也曾相識; 情人; 擁抱; 愛的替身; 都市戀歌; 天邊一隻雁; 忘不了您|忘不了你; 愛人女神|愛人‧女神; 雨絲情愁|雨絲、情愁; 反斗星; 愛到你發狂; 一首歌一個故事; 夢幻的笑容; 情憑誰來定錯對; 千金一刻; 痴心的廢墟; 曾經; 理想與和平; 愛念; 明天仍要繼續; 無邊的思憶; 情是永遠著迷|情(是永遠著迷); 此刻你在何處; 幸運星; 最愛的你; 火美人; 恭喜發財; 世外情; 楚河漢界; 你要等我; 命途戰士; 午夜騎士; 吻別; 的士司機; 永不想你; 最佳福星; 舊信紙; 刺客; 珍重; 衝線; 千面女郎",
      t3: "牆上的肖像; 計時炸彈; 情不變; 黑色快車; C級愛情; 迷痴的心; 再見吧浪漫|再見吧！浪漫; 黃昏的聲音; 一個永遠不好的傷口; 我的背後你的手; 玩出火; 不見不散; 午夜戀人路; 愛的逃兵; 偏愛; 萬能的你; 假刺激; 午夜皇后; 變奏; 同根生; 領航燈; 都市獵人; 從後趕上; 八十歲後; 命運賭注; 再續無盡愛; 傷心帶笑者; 愛你兩個人; 魔鬼之女; 我愛唱機; 微笑革命; 爭氣; 零晨之後; 浪漫之後; 我心如雷; 你知我知; 獨醉街頭; 應有此報; 生命的詩篇; 至尊無上; 藝海浮台; 離別心曲; 誰可比親心; 怎可忘記; 夢仍是一樣; 愛情斑馬線; 凌晨一吻; 冷傲的化妝; 世外桃源; 路疊路; 愛莫能助; 無盡情結; 地獄天使; 爵士怨曲; 還有愛我的朋友; 留住天真; 北風; 友誼永在; 搖擺神話; 一千一個春與冬; 昨天的歌; 明天你是否依然愛我; 曾到此; 今夜情為証|今夜情為證; 無聲的信箋; 星球本色; 俗世洪流; 失陪; 幫我欺騙我|幫我，欺騙我; 知不知; 我做得到; Elaine; 小說人生; 珍惜的珍惜; 墨西哥情人; 這一刻你可想我; 越獄漢子; 有淚不輕流; 愛極愛|愛．極愛; 再等幾天; 緣未了; 夢美人; 只有你; 月下戀人; 離不開的心; 太陽精神; 這世界已瘋癲; 天才白痴夢; 夢醒愛更深; 令世界變得更暖; 我的生命我的愛; 壯志豪情; 你是我的女人; 無名份的結束; 永遠都深愛你; 烈火街頭; 豪情夜; 仍是任性; 決鬥; 紅塵歲月; 一世風雲; 笑看人生; 漂亮愛心; 片刻的無題; 呼呼風中痛楚; 無邊的沉醉; 愛多一次痛多一次; 還是你懂得愛我; 我永遠都愛你; 一段浪漫; 狂小子; 但願與她相擁; 下雨晚上; 另結新歡; 喜愛; 單身一族; 在2048年; 倘愛是緣; 仍在夢裡; 緣份有限期; 獨來獨往; 一心一意; 人生基本法; 天地初開情已在; Lucianna; 追擊; 情緣巴士站; 某月某天; 伴我飛翔; 瘋狂一夜; 醒覺; 你我之間; 避世烈車; 真實的謊話; 還我真情; 迷香; 是你是你; 忘不了停不了逃不掉; 笑笑看一生; 情中情戲中戲; 大話街; 世事無絕對; 情在雪天; 網路情迷; 獨一無二; 門前說; 失戀通告; 讓我繼續忘記你; 創世記; 活得瀟灑",
      t4: "夢遊蕩; 知道又如何; 善心; 正中要害; 沒框框的逍遙; 醒一醒; 從來麻煩自找; 感情回歸; 再不糾纏; 肝膽相照; 放縱; 天曉得; 浪漫舞曲; 在乎; 想跟你愛一季; 無悔一生; 人生影畫戲; 一知半解; 無限感覺在這天; 天堂小說; 不要待妳這麼好|不要待你這麼好; 用去最後那半分溫柔; 一片天; 情若冤家一線差; OLE OLE永不放棄|永不放棄; 酒後吐真言; 逆流鬥士; 電波中年絕食記; 背後拍掌; 愛到出界; 飛馬; 感激; 你走的那天下著雨; 自選角度; 依然在; 愛的主宰; 一千種記憶; 約你; 不必說廢話; 親愛是疼; 祇想你開心|只想你開心; 慢鏡重溫; 回贈; 愛自己; 遙望; 浪漫極限; 撲朔迷離; 日落時份; 一雙翅膀; 愛是風; 愛我多一點; 飛一般的遐想; 山下的人; 只想孤單一個自己; 門外門內; 絲絲入扣; 難得糊塗; 被窩; 邂逅; 講不會清楚; 浪漫是無道理; 不一樣的再見; 嗱嗱聲; 老友記; 仰慕者; 有了你世界更美; 星光大道; 仍愛著你; 舊情復熾; 舊名單; 我在乎; 感激不淺; 接受我的愛; 家鄉的龍眼樹; 香港香港; 讀愛; 再問前程錦繡; 其實你可以; 那些感動過人的歌; 上善如水; 小悲咒; 上次無下次; 高低一起; 糖衣陷阱; 約翰人生; 事事有天知; 智能世代; 宅男日記; 再難又如何; 偷喝酒的故事; 一點光; 情思中獨困; 情海方舟; 舊生會派對; 理直氣柔; 愛未等於擁有; 莫名的淚; 等你不等你; 畢竟深愛過; 揮之不去; 我無醉我無碎; 定風波; 水中傳奇; 路過人間; 勿忘心安; 微笑達人; 勁舞熱辣辣; 唱一首好歌; 可會有明天; 愛在陽光空氣中; 不要囉嗦; 玩得開心啲; 恩愛盡變; 星語; 個心立立亂; 滿天飛; 成功需苦幹; 苦戀; 還是那一天; 我愛Disco Queen; 輕鬆碰一碰; 相識非偶然; 愛嘅熱力; 張開那心; 人生滿希望; 想將來; 山野閒情; 情兩牽; 我心喜歡你; 尋樂真啱數; 愛上您; 不必伸手給我; 愛意怎擋; 小風波; 柔柔河畔; 將軍抽車; 樣樣做到好; 無法不想你; 離別酒; 我愛大自然; 請說聲再會; 那次到海邊; 小生怕怕; 雲似是妳|雲似是你; 魔與道; 與你心一致; 天降財神; 影子; 風中勁草; 少爺威威; 小珊瑚; 一於少理; 俾我試一次; 我心只有你; 亮了紅燈; 創造命運; 愛火; 火一般眼波; 愛是這樣甜; 但願不改變; 我愛雀斑; 欠了你; 觸電舞; 愛你太深; 我愛世界; 花仔世界; 編織; 冬之寒號; 孩兒; 莫說愛情重; 不可以逃避; 半夢半醒之間; 像我這樣的朋友; 難捨難分; 讓愛繼續; 不滅的愛; 我真的和他們不同; 青春夢; 把你藏在歌裡面|把你藏在歌裏面; 千里情牽; 心手相連; 愛情玩偶; 魔法愛情; 瑪麗安; 夜未央; 一生一次; 別說多情好; 楊花; 都為了愛; 最愛笑的人; 明天何其多; 簡單是福; 脫胎換骨; 等一個可能; 愛上風雨中走來的你; 不要放棄愛你的人; 愛你的最後一天; 曾經靠緊我的妳|曾經靠緊我的你; 聽了一夜的雨; 一輩子要的不多; 彈起來唱起來; 你的凝望; 千年萬年; 地球人醒來吧; 陪我去尋夢; 南風; 玩的格言; 大大時代; 望愛; 相愛維命; 捕風的漢子"
    },
    {
      id: "song-priscilla",
      cat: "music",
      zh: "講一首陳慧嫻嘅歌",
      q: "Name a song by Priscilla Chan 陳慧嫻",
      hint: "中文歌名 Chinese title",
      gem: "花店",
      t1: "千千闕歌; 飄雪; 傻女; 人生何處不相逢; 逝去的諾言",
      t2: "夜機; 跳舞街; 紅茶館; 歸來吧; 永遠是你的朋友; 情意結; 反叛; 玻璃窗的愛; 秋色; 今天再不可; 為何仍是你; 無意逗留; 痴情意外; 不羈戀人; 月亮; 凌晨舊戲; 戀戀風塵; 永遠愛你的人; 海邊之戀; 千年戀人; 不要再問; 只要我開心",
      t3: "讓我快樂; 痴情夢醒; 多少柔情多少夢; 熱愛; 青春的我誰可擋; 夢中人; 監視眼睛; 時代插圖; 與淚抱擁|與淚擁抱; 壞習慣; 忘記悲傷; 變,變,變變變|變變變; 懶洋洋的下午; 鐵心人; 浪女孩; 大情人; 幾時再見; 今天夜裡總下雨; 不想你,還想你; 放不開你放下我; 還是告別吧; 我寂寞; 一夢半醒; 正是愛; 什麼都想要; 山手線; 靈犀; 長情; 他知道我知道; 流水行雲; 明天已是下世紀; 這一天; 柯德莉夏萍穿過的鞋; 到處留情; 拈花惹草; 蕭邦與我; 心滿意足; 愛亦要捨棄; 飄; 今天的愛人是誰; 地球和月亮的故事; 夕陽家鄉; 悲哀的催眠曲; 神秘的遊戲; 人生的風浪; 藍藍的情調; 愛是個問號; 心裡的刀痕; 夏日; 六月某天; 牆",
      t4: "天意; 去吧; 請勿接近; 最真的愛; 心動; 地球大追蹤; 可否; 夜半驚魂; 印心; 從來是一對; 還是喜歡看你; 留戀; 不清晰的戀愛; 拋拋; 銷魂夜; 變心; 月夜的隨想; 從今夕到永恆; 你喜歡我什麼; 愛是空氣; 失戀的主角; 越愛越陌生; 問題女人; 那一年我們相戀; 奇妙旅程; 戀愛季節; 幸福的條件; 男人的答案; 緣了就是完; 拉鋸; 我肯、我等、我害怕; 最美的預兆; 房客; 不眠夜; 時間瓶; 相戀300小時; 畫一度掌紋; 玩味; 從一而終; 你留低的信; 距離; 想算命; 心潮; 為你好; 睡公主; 新戀愛時代; 等人; 無奈是女人; 今日不一樣; 通宵; 明日有明天; 把悲傷看透時; 依然愛你; 舞動的心; 昨日的傳說; 心就要飛了; 沒有消息的明信片; 熱淚撥亂心弦; 讓我抱著你哭; 驕傲與落寞; 把愛留下來; Jealousy; 夜了點; 七分愛情三分騙; 我心不死; 碎花; 回報; 應該不應該; Let's Get Married; 花店"
    },
    {
      id: "song-joey",
      cat: "music",
      zh: "講一首容祖兒嘅歌",
      q: "Name a song by Joey Yung 容祖兒",
      hint: "中文歌名 Chinese title",
      gem: "跟珍芳達做健身操",
      t1: "我的驕傲; 揮著翅膀的女孩; 痛愛; 小小; 心淡",
      t2: "逃避你; 搜神記; 黃色大門; 抱抱; 世上只有; 習慣失戀; 花千樹; 未知; 誰來愛我; 爭氣; 一面之緣; 明日恩典; 華麗邂逅; 零時零分; 陪我長大; 可歌可泣; 桃色冒險; 雙冠軍; 13點|十三點; 小日子; 途經北海道; 充電器; 天然呆; 鴛鴦襪; 摩登時代; 情歌的情歌; 愛一個上一課",
      t3: "逃; Show Up!; 出賣; 獨照; 心病; 分身術; 這麼近那麼遠; 隆重登場; 16號愛人; 怯; 破相; 天窗; 東京人壽; 一拍兩散; 牆紙; 山口百惠; 越唱越強; 蜉蝣; 不容錯失; 天之驕女; 好事多為; Lucky Star; 貪嗔癡; 最新消息; Lovin' U|Loving U; 相當刺激; 美麗在望; 你說得對; 告解; 全身暑假; 再見我的初戀; 走著睡; 啜泣; 電我; 特別嘉賓; 想得太遠; 歌姬; 夢路; 朱古力萬歲; 蜃樓; Chihuahua; 赤地雪; 喜喜; 跑步機上; 與蝶同眠; 愛怪物的你; 我所知的兩三事; 時不與我; 開動快樂; 一直看見天使; 綠野仙踪; Number 6; 澎湃; 我要玩; 另眼相看; 我杯茶; 續集; 樂觀; 飄紅; 黃昏點唱機; Gotta Get High; 我好得閒",
      t4: "無人知道雙子座; 玩家; 新貴; 最好時光; 心之科學; 一種永遠; Pretty Crazy; 悲觀生物學; 煙花紀; 不配; 辛苦你了; 九秒九; One Last Time; 漂白的心; 正好; 霧裡看花; 加大力度; 愛情復興; 很忙; 這就是愛嗎; 信今生愛過; 出色; 快樂最快; 借過; 去火星戀愛; 空港; 最後的茱麗葉; 心花怒放; 這分鐘更愛你; 你是我堅強的唯一理由; 為你萬歲; 精神戀愛; 一個人砌圖; 阿門; 他狠過你; 麻煩你; 拍拖; 小天使; 神魂顛倒; 與貓共舞; 最後一課; 他都不愛我; 流汗; 會很美; 我也不想這樣; 溶; 候鳥樹; 天氣報告; 身驕肉貴; 損友; 混血兒; 亂唱歌; 金銀島; 上次坐飛機; 冬眠; 搖搖搖; 卸妝; 如果睡袍太少布; 很忘; 密友; 床前無月光; 解語花; 夢非夢; 二人浴; 忘憂草; 28個我; 心賊難防; 花城; 圓謊; 世界小姐; 戀人未滿; 馬賽克; 蟲之家; 七不思議; 無電才是災難; 近在咫尺; 深閨; 時間的錯; 布穀鳥大反擊; 共你痴痴愛在; 女皇; 像我們這種女子; 明天見; 刻不容緩; 跟珍芳達做健身操"
    },
    {
      id: "song-twins",
      cat: "music",
      zh: "講一首Twins嘅歌",
      q: "Name a song by Twins",
      hint: "中文歌名 Chinese title",
      gem: "冬令時間",
      t1: "戀愛大過天; 下一站天后",
      t2: "明愛暗戀補習社; 女生宿舍; 我們的紀念冊; 士多啤梨蘋果橙; 眼紅紅",
      t3: "死性不改; 莫斯科沒有眼淚; 女校男生; 愛情當入樽; 二人世界杯; 風箏與風; 八十塊環遊世界; 星光遊樂園; 女人味; 飲歌; 幼稚園; 快熟時代; 多謝失戀",
      t4: "人人彈起; 亂世佳人; 那天很愛笑; 千金; 傷心情歌; 你不是好情人; 救生圈; 飄零燕; 換季; 盲頭烏蠅; 我們要睡覺; 我的爸爸媽媽; 講玩; 女朋友; 童子軍; 咩世界; 冬令時間"
    },
    {
      id: "song-andylau",
      cat: "music",
      zh: "講一首劉德華嘅歌",
      q: "Name a song by Andy Lau 劉德華",
      hint: "中文歌名 Chinese title",
      gem: "開心的馬騮",
      t1: "忘情水; 中國人; 冰雨; 謝謝你的愛; 今天",
      t2: "男人哭吧不是罪; 一起走過的日子; 練習; 笨小孩; 恭喜發財; 來生緣; 天意; 暗裡著迷; 真我的風采; 愛你一萬年; 只知道此刻愛你; 我恨我癡心; 愛不完; 情是那麼笨|情是那么笨; 真永遠; 你是我的溫柔; 相思成災; 一人一步; 再說一次我愛你; 愛如此神奇; 世界第一等; 17歲|十七歲; 黃種人; 可不可以; 我和我追逐的夢; 獨自去偷歡; 誰人知; 法內情",
      t3: "獻給你; 長夜多浪漫; 不可不信緣; 你是我的女人; 木魚與金魚; 共你傷心過; 回到你身邊; 說好不流淚; 魔鬼的門徒; 熱血男兒; 癡情歲月; 再吻我吧; 夜了,好嗎; 愛在同一天空下; 痴心也是錯; 今夜夢還暖; 纏綿; 不該愛上你; 一個人睡; 心藍; 常言道; 我的心只可容納你; 張開眼睛; 長途伴侶; 繼續談情; 天比高; 舊情人; 一生痴戀; 記不住你的容顏; 情深的一句; 隨風而去; 朱顏記; 鐵了心愛你; 因為愛; 舞照跳; 真生命; 男朋友; 上帝創造女人; 愛無知; 未到傷心處; 飛鳥; 對所愛奉獻; 怎可以; 我願獨行; 第二次的愛; 寂寞的不是只有你; 站在世界的盡頭; 世事多磨; 深夜到訪; 只有一個人; 停不了的愛; 隨緣; 緣盡; 誰說不可以; 把今生忘掉; 跟我一起飛; 我真的可以; 給我一點真的愛; 情歌有沒有唱錯; 憑什麼; 若我哭泣; 今晚沒藉口; 最後…你也走了; 邂逅",
      t4: "天從人願; 不死的夢; 紅塵夢; 城市獵人; 紅塵天使; 風中的歌; 你總是最晚來最先走; 千萬個不願意; 有你的地方就是我的家; 愛似是遊戲; 風雨依然; 怒劍嘯狂沙; 捨不得恨你; 末世天使; 忘我精神; 你震撼我的心靈; 愛人皇后; 一杯咖啡一晚夜; 媽媽的臉; 浪淘沙; 沒有你沒有我; 我用眼神留住你; 一輩子的錯; 真情難收; 無心人; 答案就是你; 情意綿綿; 一生一次; 小情人; 愛你太深; 寧願我傷心; 似曾相戀; 不能沒有你; 欲哭無淚; 你是我驚喜; 原來是你最可愛; 錯怪; 最孤單的人是我; 想要飛; 花花世界; 換一個方式愛你; 友誼歷久一樣濃; 等你忘了我是誰; 害怕愛一回; 愛火燒不盡; 絕不放棄; 心如止水; 為了你乾杯; 如果看到她請告訴我; 太多太多的抱歉; 男人眼淚; 倒轉地球; 半生愛的女人; 不能溶化的冰; 愛太難; 匹夫最勇; 兄弟姊妹; 情種; 死剩把口; 無出息漢子; 公寓; 回家真好; 分開不要在雨天; 拉鋸戰; 將自己給你; 你是我一生中最大的驕傲; 我不夠愛你; 享用我的姓; 當我遇上你; 只有你當我聖誕樹; 踢出個未來; 原來你才是天堂; 按摩女郎; 的士司機; 魔鬼在戀愛; 我唔識字; 馬龍白蘭度; 苦命梁祝; 美人痛; 心照; 大俠; 觀世音; 痴心不再流行; 你是我所有; 大男人; 我只想你好; 恩賜; 開心的馬騮"
    },
    {
      id: "screen-tvbdrama",
      cat: "screen",
      zh: "講一套TVB劇",
      q: "Name a TVB drama series",
      gem: "家變",
      t1: "大時代|The Greed of Man; 衝上雲霄|Triumph in the Skies; 宮心計|Beyond the Realm of Conscience; 溏心風暴|Heart of Greed; 金枝慾孽|War and Beauty",
      t2: "射鵰英雄傳|射雕英雄傳|The Legend of the Condor Heroes|射鵰英雄傳之鐵血丹心; 尋秦記|A Step into the Past; 上海灘|The Bund; 愛．回家|愛回家|Come Home Love; 新聞女王|The Queen of News; 神鵰俠侶|神雕俠侶|The Return of the Condor Heroes|The Condor Heroes 95; 天龍八部|Demi-Gods and Semi-Devils; 鹿鼎記|The Duke of Mount Deer; 笑傲江湖|State of Divinity|The Smiling, Proud Wanderer; 楚留香|Chor Lau-heung; 倚天屠龍記|The Heaven Sword and Dragon Saber|The Heaven Sword and Dragon Sabre; 西遊記|Journey to the West; 壹號皇庭|File of Justice; 刑事偵緝檔案|Detective Investigation Files; 真情|A Kindred Spirit; 陀槍師姐|Armed Reaction|陀槍師姐II|陀槍師姐III|陀槍師姐IV; 妙手仁心|Healing Hands; 創世紀|At the Threshold of an Era; 包青天|Justice Pao|Justice Bao; 皆大歡喜|Virtues of Harmony; 法證先鋒|Forensic Heroes; 巾幗梟雄|Rosy Business; 公主嫁到|Can't Buy Me Love; 天與地|When Heaven Burns; 使徒行者|Line Walker; 網中人|The Good, the Bad and the Ugly; 義不容情|Looking Back in Anger; 新紮師兄|Police Cadet '84|Police Cadet; 千王之王|The Shell Game; 天地男兒|Cold Blood Warm Heart; 天地豪情|Secret of the Heart; 學警雄心|The Academy; 家好月圓|溏心風暴之家好月圓|Moonlight Resonance; 珠光寶氣|The Gem of Life; 飛虎|Tiger Cubs; 降魔的|The Exorcist's Meter; 金宵大廈|Barrack O'Karma; 白色強人|Big White Duel; 大太監|The Confidant; 回到三國|Three Kingdoms RPG; 怒火街頭|Ghetto Justice; 潛行狙擊|Lives of Omission; 衝上雲霄II|衝上雲霄2|Triumph in the Skies II; 萬凰之王|Curse of the Royal Harem; 名門暗戰|Overachievers; 名媛望族|Silver Spoon, Sterling Shackles; 狂潮; 京華春夢|Yesterday's Glitter; 輪流傳|Five Easy Pieces; 萬水千山總是情|Love and Passion; 流氓大亨|The Feud of Two Brothers; 大運河|The Grand Canal; 雪山飛狐|The Flying Fox of Snowy Mountain|The Flying Fox of the Snowy Mountain; 書劍恩仇錄|The Romance of the Book and Sword|The Legend of the Book and the Sword; 小李飛刀|The Romantic Swordsman; 絕代雙驕|The Twins; 天師執位|The Fearless Duo; 楊門女將|Young's Female Warrior; 我本善良|Blood of Good and Evil; 大家族|The Big Family; 今生無悔|The Breaking Point; 卡拉屋企|The Family Squad; 原振俠|The Legendary Ranger; 天倫|The Link; 金牙大狀|Man of Wisdom; 笑看風雲|Instinct; 醉打金枝|Taming of the Princess; 難兄難弟|He Ain't Heavy He Is My Brother|Old Time Buddy; 狀王宋世傑|Justice Sung; 烈火雄心|Burning Flame; 鑑證實錄|Untraceable Evidence; 金玉滿堂|Happy Ever After; 洗冤錄|Witness to a Prosecution; 網上有情人|Web of Love; 先生貴性|Feminine Masculinity; 十月初五的月光|澳門街|Return of the Cuckoo|A Love Of No Words; 金裝四大才子|The Legendary Four Aces; 男親女愛|War of the Genders; 洛神|Where the Legend Begins; 談判專家|Take My Word for It; 帝女花|Perish in the Name of Love; 律政新人王|Survivor's Law; 酒店風雲|Revolving Doors of Vengeance; 學警出更|On the First Beat; 同事三分親|Best Selling Secrets; 畢打自己人|Off Pedder; 古靈精探|D.I.E.; 我的野蠻奶奶|Wars of In-laws; 阿旺新傳|Life Made Simple; 點解阿Sir係阿Sir|Yes, Sir. Sorry, Sir!; 依家有喜|Show Me the Happy; On Call 36小時|Hippocratic Crush; 心戰|Master of Play; 巨輪|Brother's Keeper; 老表，你好嘢！|Inbound Troubles; 張保仔|Captain of Destiny; 城寨英雄|A Fist Within Four Walls; 溏心風暴3|Heart and Greed; 再創世紀|Another Era; 逆天奇案|Sinister Beings; 星空下的仁醫|Kids' Lives Matter; 家族榮耀|Modern Dynasty; 黯夜守護者|Against Darkness; 美麗戰場|The Beauty of War; 大亨|Vanity Fair; 碧血劍|The Sword Stained with Royal Blood|Crimson Sabre; 天子屠龍|The Ching Emperor; 西關大少|Point of No Return; 戇夫成龍|Square Pegs; 刑事偵緝檔案II|Detective Investigation Files II; 陸小鳳|陸小鳳之金鵬之謎; 天虹|Over the Rainbow; 流氓皇帝|The Misadventure of Zoo; 季節; 成吉思汗|Genghis Khan; 城市故事|City Story; 誓不低頭|The Final Verdict; 大都會|Behind Silk Curtains; 他來自江湖|The Justice of Life; 賴布衣|The Fortune Teller; 魔域桃源|The Other Side of the Horizon; 決戰玄武門|The Foundation; 啼笑因緣; 新紮師兄續集|Police Cadet '85; 蓋世豪俠|Final Combat; 江湖浪子|The Young Wanderer; 楚留香之蝙蝠傳奇|The New Adventures of Chor Lau-heung; 武林世家|The Fallen Family; 阿SIR早晨|Class of Distinction; 新上海灘|Once Upon a Time in Shanghai",
      t3: "苗翠花|Lady Flower Fist; 大澳的天空|A Place of One's Own; 茶是故鄉濃|Plain Love II; 聊齋|Dark Tales; 河東獅吼|Mutual Affection; 刀馬旦|A Stage of Turbulence; 千歲情人|Eternity; 男人四十打功夫|Drunken Angels; 白髮魔女傳|The Romance of the White Hair Maiden; 兄兄我我|Being Twins; 大地飛鷹|Land of the Condor; 龍兄鼠弟|The Edge of Righteousness; 雙面伊人|Face to Face; 布袋和尚|Road to Eternity; 乾隆大帝|War and Remembrance; 花木蘭|A Tough Side of a Lady; 師奶強人|As Sure As Fate; 情濃大地|Plain Love; 900重案追兇|Outburst; 天降財神|Money Just Can't Buy; 寵物情緣|Man's Best Friend; 西遊記(貳)|西遊記2|Journey to the West II; 創世紀II天地有情|天地有情|At the Threshold of an Era II; 妙手仁心II|Healing Hands II; 美味情緣|A Taste of Love; 洗冤錄II|Witness to a Prosecution II; 九五至尊|The King of Yesterday and Tomorrow; 天子尋龍|Whatever It Takes; 棟篤神探|To Catch the Uncatchable; 楚漢驕雄|The Conqueror's Story; 大唐雙龍傳|Twin of Brothers; 下一站彩虹|Dream of Colours; 爭分奪秒|Split Second; 天涯俠醫|The Last Breakthrough; 秀才遇著兵|The Gentle Crackdown; 同撈同煲|Scavengers' Paradise; 女人唔易做|La Femme Desperado; 火舞黃沙|The Dance of Passion; 覆雨翻雲|Lethal Weapons of Love and Passion; 施公奇案|A Pillow Case of Mystery; 東方之珠|Glittering Days; 爭霸|The Conquest; 師奶兵團|The Family Link; 十兄弟|Ten Brothers; 歲月風雲|The Drive of Life; 法證先鋒II|Forensic Heroes II; 原來愛上賊|Catch Me Now; 絕代商驕|You're Hired; 老婆大人|Just Love; 烈火雄心II|Burning Flame II; 封神榜|Gods of Honour; 七姊妹|Seven Sisters; 錦繡良緣|Colourful Life; 美麗人生|Reaching Out; 我師傅係黃飛鴻|Wong Fei Hung – Master of Kung Fu; 本草藥王|The Herbalist's Manual; 心花放|Love Bond; 人間蒸發|Into Thin Air; 謎情家族|Greed Mask; 兩妻時代|Marriage of Inconvenience; 奸人堅|Men Don't Cry; 野蠻奶奶大戰戈師奶|Wars of In-Laws II; 搜神傳|Legend of the Demigods; 銀樓金粉|The Silver Chamber of Sorrows; 富貴門|Born Rich; 碧血鹽梟|Sweetness in the Salt; 學警狙擊|E.U.; 有營煮婦|The Stew of Life; 天幕下的戀人|Under the Canopy of Love; 誰家灶頭無煙火|Be Home for Dinner; 法證先鋒III|Forensic Heroes III; 護花危情|Witness Insecurity; 雷霆掃毒|Highs and Lows; 造王者|King Maker; 情逆三世緣|Always and Ever; 金枝慾孽貳|Beauty at War; 食為奴|Gilded Chopsticks; 單戀雙城|Outbound Love; 宦海奇官|Noblesse Oblige; 寒山潛龍|Ghost Dragon of Cold Mountain; 梟雄|Lord of Shanghai; 拆局專家|The Fixer; 東坡家事|With or Without You; 鬼同你OT|Ghost of Relativity; 一屋老友記|House of Spirits; 警犬巴打|K9 Cop; 巾幗梟雄之諜血長天|No Reserve; 使徒行者2|Line Walker: The Prelude; 誇世代|My Ages Apart; 同盟|The Unholy Alliance; 宮心計2:深宮計|宮心計2|深宮計|Deep in the Realm of Conscience; 跳躍生命線|Life on the Line; 大帥哥|The Learning Curve of a Warlord; 是咁的，法官閣下|OMG, Your Honour; 法證先鋒IV|Forensic Heroes IV; 機場特警|Airport Strikers; 殺手|Death By Zero; 那些我愛過的人|Life After Death; 大醬園|The Dripping Sauce; 十八年後的終極告白|Brutally Young; 拳王|Gloves Come Off|The Ringmaster; 法證先鋒V|Forensic Heroes V; 白色強人II|Big White Duel 2; 隱形戰隊|The Invisibles; 新四十二章|Treasure of Destiny; 破毒強人|Narcotics Heroes; 你好，我的大夫|Let Me Take Your Pulse; 飛常日誌|The Airport Diary; 企業強人|Big Biz Duel; 巾幗梟雄之懸崖|No Return; 婚後事|Happily Ever After?; 新聞女王2|The Queen of News 2; 金式森林|The Fading Gold; 麻雀樂團|Heavenly Hand; 俠醫|Heroes in White; 天眼|Eye in the Sky; 使徒行者3|Line Walker: Bull Fight; 巾幗梟雄之義海豪情|No Regrets; 讀心神探|Every Move You Make; 談情說案|The Mysteries of Love; 女拳|Grace Under Fire; 紫禁驚雷|The Life and Times of a Sentinel; 三年零八個月; 強人|The Giants; 奮鬥|Conflict; 抉擇; 名劍風流|The Sword of Romance; 風雲|This Land Is Mine; 鹽梟|The Salt Lord; 親情|The Brothers; 發現灣|Discovery Bay; 火鳳凰|The Fate; 過客|The Lonely Hunter; 飛鷹|The Hawk; 他的一生|Road to Success; 英雄出少年|The Young Heroes of Shaolin; 女黑俠木蘭花|The Legend of Wonder Lady; 十三太保|The Wild Bunch; 蘇乞兒|The Legend of Master So; 香城浪子|Soldier of Fortune; 獵鷹|The Emissary; 播音人|The Radio Tycoon; 無冕天使|The Adventure of the Woman Reporter; 霹靂神探|The Private Eye; 北斗雙雄|Angels and Devils; 再版人|The Clones; 五虎將|The Rise and Fall of a Stand-in; 寶芝林|The Return of Wong Fei Hung; 挑戰|The Rough Ride; 大廈|The Condo; 開心女鬼|Happy Spirit; 楚河漢界|The Battlefield; 六指琴魔|The Possessed; 中四丁班|Form 4D; 陸小鳳之鳳舞九天|The Return of Luk Siu Fung; 真命天子|Heir to the Throne Is...; 孖寶太子|The Twin Heirs; 黃金十年|The Turbulent Decade; 英雄故事|Turn Around and Die; 男兒本色|Foundling's Progress; 大班密令|The SIB Files; 日落紫禁城|Sunrise in Forbidden City; 太平天國|Twilight of a Nation; 名門|Withered in the Wind; 當代男兒|And Yet We Live; 義薄雲天|The Vendetta; 摘星的女人|Battle of the Heart; 天涯歌女|Song Bird; 回到唐山|Yanky Boy; 連城訣; 天變|The War Heroes; 還我本色|War of the Dragon; 上海大風暴|The Shanghai Conspiracy; 淘氣雙子星|Two of a Kind; 南拳蔡李佛|The Rise of a Kung Fu Master; 薛仁貴征東|Legend of the General Who Never Was; 香港八一|香港81|香港八二|香港八三|香港八四|香港八五|香港八六|Hong Kong 1983|Hong Kong 1984; 上海灘續集|The Bund II; 七女性; 七十三|73; 大報復|The Great Vendetta; 萬事有我|Auntie Shirley; 貼錯門神|The Misfits; 有樓收租|The Landlord; 四眼神探|Cheap Detective; 女人三十|I'm a Woman; 刀神|God of Sabre; 過埠新娘|A Girl with a Suitcase; 英雄無淚|Hero Without Tears; 家在香港|Home in Hong Kong; 離別鈎|In Search Of; 龍仇鳳血|Eunuch; 勢不兩立|The Family|幸福一家人; 上海灘龍虎鬥|The Bund III; 千王群英會|The Shell Game II; 佛山贊先生|Kung Fu Master of Fat Shan; 紅顏|Summer of '61; 富貴榮華|Brother Four; 鱷魚潭|The Good Old Times; 新民間傳奇|Chinese Folklore; 戲班小子|The Understudy; 花艇小英雄|The Restless Trio; 神女有心|Ladies of the House; 星塵|Star Palace; 老洞|The Old Miao Myth; 十三妹; 扭計雙星; 老爺大過天|Father Knows Best; 儂本多情|Once Upon an Ordinary Girl; 香江花月夜|Summer Kisses Winter Tears; 碧血洗銀槍|Beware of Your Bosom Buddies; 皇上保重|Take Care, Your Highness!; 呂四娘|The Legend of the Ching Lady; 薛丁山征西|General Father, General Son; 薛剛反唐|Destined to Rebel; 黃大仙|Legendary of Wong Tai Sin; 鑽石王老五|A Taste of Bachelorhood; 達摩; 大城小子|The Greenhorns; 生命之旅|The Price of Growing Up; 鄭成功; 大明群英|Born to be a King; 阿嬌正傳|The Story of Ah Qual; 天狼劫; 都市方程式; 不再少年時|Summer of 1988; 狙擊神探|The Undercover Story; 大茶園|Fate Cast in the Wind; 吉星報喜|The Legend of Master Chan; 家山有福|Family Fortune; 香港雲起時|Fate in Our Hands; 俠客行; 大城小警|The Joy of Being Simple; 賴布衣妙算玄機|The Fortune Teller II; 再見十九歲|Beyond the Rose Garden; 警花出更|Woman on the Beat; 新CID|New C.I.D.; 孤城客|The Mavericks; 前路|Seekers; 遊龍戲鳳|Happy Ending; 錯體姻緣|To Each Its Own; 好女當差|The Brave Squad; 大香港|The Battle Among the Clans; 成功路上|Rain in the Heart; 茶煲世家|Three in a Family; 同居三人組|When the Sun Shines; 蜀山奇俠|The Gods and Demons of Zu Mountain; 天若有情|The Witness of Time; 回到未嫁時|Cherished Moments; 燃燒歲月|A Time of Taste; 我係黃飛鴻|Man from Guangdong; 情陷特區|Land of Glory; 邊城浪子|The Black Sabre; 打工貴族|Yuppies on the Move; 日月神劍|Mystery of the Twin Swords; 灰網|On the Edge; 怒劍嘯狂沙|The Sword of Conquest; 92鍾無豔|The Mark of Triumph; 我為錢狂|Source of Evil; 龍影俠|Eastern Hero; 賭霸|The Stake; 火玫瑰|Vengeance; 巨人|The Key Man; 血濺塘西|Once Upon a Time in Hong Kong; 風之刀|Revelation of the Last Hero; 我愛牙擦蘇|The Wong Fei Hung Returns; 中神通王重陽|Rage and Passion; 水滸英雄傳|Story of the Water Margin; 人鬼狐|The Man The Ghost and The Fox; 都市的童話|Romance Beyond; 怒火羔羊|The Partner; 大頭綠衣鬥殭屍|The Vampire Returns; 九彩霸王花|The Yang's Women Warriors; 如來神掌再戰江湖|The Buddhism Palm Strikes Back; 開心華之里|Mind Our Own Business; 金蛇郎君|Golden Snake Sword; 馬場大亨|Racing Peak; 餐餐有宋家|Happy Harmony; 方世玉與乾隆皇|The Emperor and I; 南俠展昭|The Conspiracy of the Eunuch; 孤星劍|The Lone Star Swordsman; 金毛獅王|The Legend of the Golden Lion; 黃飛鴻系列之鐵膽梁寬|The Master of Martial Arts; 清宮氣數錄|Fate of the Last Empire; 再見亦是老婆|Fate of the Clairvoyant; 天降奇緣|A Good Match from Heaven; 大捕快|The Fist of Law; 新同居關係|When A Man Loves a Woman; 尋龍劍俠賴布衣|Swordsman Lai Bo Yee; O記實錄|The Criminal Investigator; 男人四十一頭家|Forty Something; 南拳北腿|Fist of Power; 總有出頭天|Stepping Stones; 武當張三豐|The Rise of the Taiji Master; 隋唐群英會|Ancient Heroes; 闔府統請|Food of Love; 樂壇插班生|Show Time Blues; 美味天王|A Recipe for the Heart; 濟公|The Legend of Master Chai; 迷離檔案|Mystery Files; 保護證人組|Deadly Protection; 香港人在廣州|A Road and a Will; 圓月彎刀|Against the Blade of Honour; 林世榮|Simply Ordinary",
      t4: "離島特警|Rural Hero; 掃黃先鋒|Crimes of Passion; 衝上人間|A Smiling Ghost Story; 反黑先鋒|Anti-Crime Squad; 騙中傳奇|Game of Deceit; 人龍傳說|Dragon Love; 全院滿座|A Loving Spirit; 非常保鑣|Ultra Protection; 西鐵情緣|West Rail of Love; 廉政行動|ICAC Investigators; 壹號皇庭II|File of Justice II; 大鬧廣昌隆|Time Before Time; 劍魔獨孤求敗; 優皮幹探|The Enforcer's Experience; 人在邊緣|Challenge of Life; 笑傲在明天|Where I Belong; 飛越官場|An Elite Choice; 玉面飛狐|The Jade Fox; 大唐名捕|The Blood Hounds; 男人勿近|A Tale of One City; 未婚爸爸|Impossible Dream; 皇家鐵馬|Police on the Road; 命運快車|Beyond Trust; 鐵血男兒|Blood and Iron; 屬雞的男人|Love and Marriage; 摩登小男人|Big Little Man; 他來自天堂|Angel's Call; 大賭場|Bet on Fate; 居者冇其屋|For Home's Sake; 梟情|The Hero from Shanghai; 精武五虎|Five Knights from Shanghai; 射鵰英雄傳之九陰真經|The Mystery of the Condor Hero; 一夫三妻|Trespassing; 第三類法庭|Conscience; 婚姻物語|Knot to Treasure; 新重案傳真|Crime and Passion; 異度凶情|Shade of Darkness; 黃埔傾情|Remembrance; 廉政英雌|Corruption Doesn't Pay; 金牙大狀(貳)|Man of Wisdom II; 忘情闊少爺|Debts of a Life Time; 五個醒覺的少年|The Price to Pay; 殭屍福星|Night Journey; 廉政行動組|Wars of Bribery; 緝私群英|Nothing to Declare; 地獄天使|One Good Turn Deserves Another; 大刺客|The Hitman Chronicles; 真命天師|Triumph Over Evil; 皇家反千組|Corner the Con Man; 當女人愛上男人|Working Women; 隱形怪傑|The Disappearance; 英雄貴姓|Weapons of Power; 孝感動天|Self Denial; 聊齋(貳)|Dark Tales II; 難兄難弟之神探李奇|Old Time Buddy - To Catch a Thief; 外父唔怕做|Moments of Endearment; 緣來沒法擋|A Measure of Love; 冤家宜結不宜解|Till When Do Us Part; 愛在暴風的日子|Before Dawn; 千里姻緣兜錯圈|A Matter of Business; 命轉情真|Life for Life; 十三密殺令|Unnatural Born Killer; 吾係差人|Side Beat; 狀王宋世傑(貳)|Justice Sung II; 鑑證實錄II|Untraceable Evidence II; 無業樓民|Ups and Downs; 撻出愛火花|Aiming High; 楊貴妃|The Legend of Lady Yang; 大囍之家|Lost in Love; 廟街·媽·兄弟|Street Fighters; 雷霆第一關|A Matter of Customs; 新鮮人|The Green Hope; 醫神華佗|Incurable Traits; 京城教一|The Kung Fu Master; 緣份無邊界|The Sky is the Limit; 新楚留香|Chor Lau Heung 2001; 公私戀事多|In the Realm of Success; 勇往直前|On the Track or Off; 婚前昏後|The Awakening Story; 酒是故鄉醇|Country Spirit; 勇探實錄|Law Enforcers; 南龍北鳳|Kung Fu Master from Guangdong; 龍堂|Dragon Hall; 街市的童話|Hope For Sale; 肥婆奶奶扭計媳|The Stamp of Love; 情牽百子櫃|A Herbalist Affair; 少年張三豐|Taiji Prodigy; 再生緣|Eternal Happiness; 我要Fit一Fit|Slim Chances; 絕世好爸|Family Man; 齊天大聖孫悟空|The Monkey King: Quest for the Sutra; 法網伊人|Legal Entanglement; 騎呢大狀|A Case of Misadventure; 情事緝私檔案|The Trust of a Lifetime; 流金歲月|Golden Faith; 七號差館|Police Station No. 7; 智勇新警界|Vigilante Force; 十萬噸情緣|Ups and Downs in the Sea of Love; 非常外父|The Driving Power; 撲水冤家|Back to Square One; 黑夜彩虹|Fate Twisters; 金牌冰人|Better Halves; 戀愛自由式|Aqua Heroes; 衛斯理|The 'W' Files; 美麗在望|Not Just a Pretty Face; 花樣中年|Life Begins at Forty; 當四葉草碰上劍尖時|Hearts of Fencing; 青出於藍|Shine On You; 隔世追兇|To Get Unstuck in Time; 烽火奇遇結良緣|Lady Fan; 一屋兩家三姓人|A Handful of Love; 血薦軒轅|Blade Heart; 功夫足球|Kung Fu Soccer; 怪俠一枝梅|The Vigilantes in Masks; 翡翠戀曲|Hard Fate; 水滸無間道|Shades of Truth; 心理心裏有個謎|Placebo Cure; 御用閒人|The Prince's Shadow; 西廂奇緣|Lost in the Chamber of Love; 情迷黑森林|The Gâteau Affairs; 胭脂水粉|The Charm Beneath; 甜孫爺爺|My Family; 識法代言人|When Rules Turn Loose; 妙手仁心III|Healing Hands III; 佛山贊師父|Real Kung Fu; 隨時候命|Always Ready; 驚艷一槍|Strike at Heart; 肝膽崑崙|Guts of Man; 潮爆大狀|Bar Bender; 鳳凰四重奏|Maidens' Vow; 男人之苦|Men in Pain; 高朋滿座|Welcome to the House; 鐵血保鏢|Safe Guards; 刑事情報科|C.I.B. Files; 滙通天下|Land of Wealth; 賭場風雲|Dicey Business; 布衣神相|Face to Fate; 千謊百計|The Price of Greed; 爸爸閉翳|Fathers and Sons; 緣來自有機|The Green Grass of Home; 舞動全城|Steps; 亂世佳人|War and Destiny; 天機算|A Change of Destiny; 強劍|Devil's Disciples; 突圍行動|The Brink of Law; 迎妻接福|Best Bet; 我外母唔係人|Heavenly In-Laws; 蘭花劫|Phoenix Rising; 律政新人王II|Survivor's Law II; 甜言蜜語|Speech of Silence; 太極|The Master of Tai Chi; 師奶股神|The Money-Maker Recipe; 少年四大名捕|The Four; 盛裝舞步愛作戰|Dressage to Win; 古靈精探B|D.I.E. Again; ID精英|The Threshold of a Persona; 巴不得爸爸|A Chip Off the Old Block; 王老虎搶親|A Bride for a Ride; 老婆大人II|Just Love II; 幕後大老爺|Man in Charge; 桌球天王|The King of Snooker; 蔡鍔與小鳳仙|In the Chamber of Bliss; 美麗高解像|The Beauty of the Game; 烈火雄心3|Burning Flame III; 生命有Take 2|Time Off; 我愛你|The Threat of Love; 無頭東宮|Love Is Beautiful; 無考不成冤家|Let's Face It; 雲海玉弓緣|Lofty Waters Verdant Bow; 蕭十一郎|Treasure Raiders; 點指賊賊賊捉賊|Good Against Evil; 談談情‧練練武|Fight for Love; 英雄·刀·少年|Find the Light; 足秤老婆八両夫|To Love with No Regrets; 無名天使3D|Angels of Mission; 赤沙印記@四葉草.2|Sunshine Heartbeat; 開心賓館|Fantasy Hotel; 翻新大少|Hidden Treasures; 奪命真夫|Misleading Track; 窈窕熟女|Women on the Run; 肥田囍事|To Grow with Love; 愛情全保|Love Guaranteed; 人生馬戲團|The Biter Bitten; 飛短留長父子兵|Trimming Success; 樓住有情人|At Home With Love; 追魂交易|Net Deception; 心慌·心鬱·逐個捉|Summer Heat; 游劍江湖|Vagabond Vigilante; 鐵咀銀牙|Word Twisters' Adventures; 建築有情天|The Building Blocks of Life; 寫意人生|Life Art; 通天幹探|The Ultimate Crime Fighter; 凶城計中計|The Slicing of the Demon; 疑情別戀|Love Exchange; 金石良緣|A Journey Called Life; 當狗愛上貓|When a Dog Loves a Cat; 和味濃情|Wasabi Mon Amour; 尖子攻略|Your Class or Mine; 東山飄雨西關晴|When Easterly Showers Fall on the Sunny West; Click入黃金屋|Pages of Treasures; 秀才愛上兵|The Gentle Crackdown II; 最美麗的第七天|The Seventh Day; 與敵同行|Last One Standing; 大冬瓜|The Winter Melon Tale; 天天天晴|Some Day; 施公奇案II|A Pillow Case of Mystery II; 情越雙白線|When Lanes Merge; 刑警|Gun Metal Grey; 蒲松齡|Ghost Writer; 鐵馬尋橋|A Fistful of Stances; 情人眼裏高一D|Don Juan DeMercado; 女王辦公室|OL Supreme; 魚躍在花見|The Rippling Blossom; 真相|The Other Truth; 結·分@謊情式|Til Love Do Us Lie; 居家兵團|Home Troopers; 隔離七日情|7 Days in Life; 洪武三十二|Relic of an Emissary; 團圓|Wax and Wane; 九江十二坊|River of Wine; 荃加福祿壽探案|Super Snoops; 我的如意狼君|Bottled Passion; 你們我們他們|Dropping by Cloud Nine; 巴不得媽媽|Divas in Distress; 當旺爸爸|Daddy Good Deeds; 缺宅男女|L'Escargot; 東西宮略|Queens of Diamonds and Hearts; 耀舞長安|House of Harmony and Vengeance; 換樂無窮|Wish and Switch; 怒火街頭2|Ghetto Justice II; 法網狙擊|Friendly Fire; 女警愛作戰|Sergeant Tabloid; My盛Lady|Bounty Lady; 仁心解碼II|A Great Way to Care II; 好心作怪|A Change of Heart; 法外風雲|Will Power; 幸福摩天輪|Missing You; 神探高倫布|Bullet Brain; 熟男有惑|Awfully Lawful; 師父·明白了|Karma Rider; 舌劍上的公堂|Return of the Silver Tongue; 神鎗狙擊|Sniper Standoff; 載得有情人|Rear Mirror; 守業者|Storm in a Cocoon; 老表，你好hea！|Come On, Cousin; 忠奸人|Black Heart White Soul; 叛逃|Ruse of Engagement; 新抱喜相逢|Queen Divas; 大藥坊|All That Is Bitter Is Sweet; 醋娘子|Lady Sour; 貓屎媽媽|Coffee Cat Mama; 點金勝手|The Ultimate Addiction; 再戰明天|Tomorrow Is Another Day; 八卦神探|Officer Geomancer; 愛情來的時候|A Time of Love; 飛虎II|Tiger Cubs II; 樓奴|Brick Slaves; 以和為貴|Smooth Talker; 師奶MADAM|Madam Cutie On Duty; 四個女仔三個Bar|Raising the Bar; 衝線|Young Charioteers; 華麗轉身|Limelight Years; 潮拜武當|Wudang Rules; 風雲天地|Master of Destiny; 刀下留人|The Executioner; 收規華|Momentary Lapse of Reason; 公公出宮|Short End of the Stick; 鐵馬戰車|Speed of Life; 潮流教主|Fashion War; 幕後玩家|Two Steps From Heaven; 火線下的江湖大佬|My Dangerous Mafia Retirement Plan; 末代御醫|The Last Healer In Forbidden City; 超能老豆|Daddy Dearest; 巨輪II|Brother's Keeper II; 殭|Blue Veins; 為食神探|Inspector Gourmet; 律政強人|Law dis-Order; 來自喵喵星的妳|My Lover From the Planet Meow; 隱世者們|The Hiddens; 超時空男臣|A General, a Scholar and a Eunuch; 親親我好媽|Tiger Mom Blues; 不懂撒嬌的女人|My Unfair Lady; 全職沒女|The No No Girl; 老表，畢業喇!|Oh My Grad; 燦爛的外母|The Tofu War; 財神駕到|May Fortune Smile On You; 踩過界|Legal Mavericks; 乘勝狙擊|Burning Hands; 心理追兇|My Dearly Sinful Mind; 兄弟|Fist Fight; 逆緣|Daddy Cool; 果欄中的江湖大嫂|Apple-colada; 飛虎之潛行極戰|Flying Tiger; 波士早晨|Watch Out, Boss; 翻生武林|Birth of a Hero; 守護神之保險調查|Guardian Angel; 棟仁的時光|Stealing Seconds; 天命|Succession War; 特技人|The Stunt; 三個女人一個「因」|Threesome; 冒險王衛斯理|The Great Adventurer Wesley; 救妻同學會|Wife Interrupted; 鐵探|The Defected; 多功能老婆|Wonder Women; 牛下女高音|Finding Her Voice; 解決師|The Man Who Kills Troubles; 十二傳說|Our Unwinding Ethos; 荷里活有個大老千|I Bet Your Pardon; 包青天再起風雲|Justice Bao: The First Year; 街坊財爺|My Life As Loan Shark; 福爾摩師奶|The Ghetto-Fabulous Lady; 反黑路人甲|Al Cappuccino; 降魔的2.0|The Exorcist's 2nd Meter; 迷網|On-Lie Game; 飛虎之雷霆極戰|Flying Tiger II; 黃金有罪|Of Greed and Ants; 非凡三俠|The Impossible 3; 木棘証人|The Witness; 愛美麗狂想曲|Beauty and the Boss; 伙記辦大事|Shadow of Justice; 失憶24小時|The Forgotten Day; 陀槍師姐2021|Armed Reaction 2021; 七公主|Battle of the Seven Sisters; 我家無難事|The Kwoks And What; 換命真相|Take Two; 異搜店|Used Good; 大步走|The Runner; 欺詐劇團|Fraudstars; 刑偵日記|Murder Diary; 把關者們|The Line Watchers; 下流上車族|Get On A Flat; 痞子殿下|Your Highness; 鐵拳英雄|The Righteous Fists; 飛虎之壯志英雄|Flying Tiger 3; 青春不要臉|Freedom Memories; 食腦喪B|Story of Zom-B; 我的驕傲|My Pride; 有種好男人|A Perfect Man; 金宵大廈2|Barrack O'Karma 1968; 輕·功|Go With The Float; 黃金萬両|The Golden Bowl; 隱門|Secret Door; 靈戲逼人|Unchained Medley; 羅密歐與祝英台|Romeo And His Butterfly Lover; 妳不是她|You're Just Not Her; 飛狐外傳|Side Story of Fox Volant; 女法醫JD|Forensic JD; 法言人|Speaker Of Law; 一舞傾城|Night Beauties; 香港人在北京|From Hong Kong To Beijing; 疊影狙擊|Dead Ringer; 本尊就位|A Fallen Xian; 再見·枕邊人|In Bed With A Stranger; 逆天奇案2|Sinister Beings 2; 家族榮耀之繼承者|The Heir to the Throne; 反黑英雄|No Room For Crime; 法證先鋒6|Forensic Heroes 6; 異空感應|Call of Destiny; 奔跑吧！勇敢的女人們|Battle of Marriage; 旁觀者|The Spectator; 狀王之王|Justice Sung Begins; 神耆小子|Broken Trust; 森林女王|Serengeti; 執法者們|Prism Breakers; 奪命提示|Anonymous Signal; 刑偵12|D.I.D 12; 痞子無間道|Your Finesse; 富貴千團|Other People's Money; 天梯|The Last Steep Ascent; 戀愛星求人|Cupid Stupid; Only You 只有您|只有您|Only You; 花花世界花家姐|My Sister of Eternal Flower; 誘情轉駁|Links to Temptation; 不速之約|Men with No Shadows; 衝呀！瘦薪兵團|No Good Either Way; 戀愛季節|Season of Love; 情越海岸線|Slow Boat Home; 初五啟市錄|The Day of Days; 心路GPS|Reality Check; 女人俱樂部|Never Dance Alone; 愛我請留言|Swipe Tap Love; 我們的天空|Shades of Life; 水髮胭脂|Romantic Repertoire; 陪着你走|Every Step You Take; 無雙譜|Under the Veil; 倩女喜相逢|My \"Spiritual\" Ex-Lover; 實習天使|Angel In-the-Making; 愛情食物鏈|Love as a Predatory Affair; EU超時任務|Over Run Over; 純熟意外|Presumed Accidents; 完美叛侶|Between Love & Desire; 致命復活|Dead Wrong; 性在有情|Come with Me; 愛情來的時候2|A Time of Love II; 味想天開|Recipes to Live By; 與諜同謀|Provocateur; 迷|Destination Nowhere; 我瞞結婚了|Married but Available; 雜警奇兵|Nothing Special Force; BB來了|Who Wants a Baby?; 平安谷之詭谷傳說|The Forgotten Valley; 好日子|As Time Goes By; 她她她的少女時代|Girlie Days; 丫鬟大聯盟|Handmaidens United; 過街英雄|Ratman To The Rescue; C9特工|Go! Go! Go! Operation C9; 踩過界II|Legal Mavericks 2020; 堅離地愛堅離地|The Offliners; 香港愛情故事|Hong Kong Love Stories; 寶寶大過天|Plan B; 一笑渡凡間|Final Destiny; 智能愛人|AI Romantic; 愛上我的衰神|Hello Missfortune; 青春本我|Forever Young at Heart; 回歸|Communion; 究竟天有幾高|Touch In The Sky; 雙生陌生人|Stranger Anniversary; 十八年後的終極告白2.0|Brutally Young 2.0; 童時愛上你|Childhood In A Capsule; 超能使者|I've Got The Power; 寵愛Pet Pet|My Pet My Angel; 廉政狙擊|Mission Run; 黑色月光|Darkside of the Moon; 虛擬情人|Love Virtually; 麻辣商驕|Fry To The Moon; 太陽星辰|See Her Again; 婆．媽．女婿|My Son-In-Law; 老友狗狗|A Watchdog's Tale; 仁心解碼|A Great Way to Care; 盛世仁傑|The Greatness of a Hero; 家變|A House Is Not a Home"
    },
    {
      id: "tvb-drama-70s80s",
      cat: "screen",
      zh: "講一套七、八十年代TVB劇（1970–1989年首播）",
      q: "Name a TVB drama first aired 1970–1989",
      gem: "七女性",
      t1: "上海灘|The Bund; 射鵰英雄傳|射雕英雄傳|射鵰英雄傳之鐵血丹心|The Legend of the Condor Heroes; 神鵰俠侶|神雕俠侶|The Return of the Condor Heroes; 天龍八部|Demi-Gods and Semi-Devils; 鹿鼎記|The Duke of Mount Deer",
      t2: "笑傲江湖|The Smiling Proud Wanderer; 楚留香|Chor Lau-heung; 網中人|The Good, the Bad and the Ugly; 義不容情|Looking Back in Anger; 新紮師兄|Police Cadet '84|Police Cadet; 千王之王|The Shell Game; 倚天屠龍記|Heaven Sword and Dragon Sabre|The Heaven Sword and Dragon Saber; 狂潮; 家變|A House Is Not a Home; 大亨|Vanity Fair; 書劍恩仇錄|The Legend of the Book and the Sword|The Romance of the Book and Sword; 陸小鳳|陸小鳳之金鵬之謎; 小李飛刀|The Romantic Swordsman; 天虹|Over the Rainbow; 絕代雙驕|The Twins; 輪流傳|Five Easy Pieces; 京華春夢|Yesterday's Glitter; 流氓皇帝|The Misadventure of Zoo; 萬水千山總是情|Love and Passion; 天師執位|The Fearless Duo; 碧血劍|Sword Stained with Royal Blood; 雪山飛狐|The Flying Fox of Snowy Mountain|The Flying Fox of the Snowy Mountain; 季節; 大運河|The Grand Canal; 成吉思汗|Genghis Khan",
      t3: "流氓大亨|The Feud of Two Brothers; 城市故事|City Story; 誓不低頭|The Final Verdict; 大都會|Behind Silk Curtains; 他來自江湖|The Justice of Life; 賴布衣|The Fortune Teller; 楊門女將|Young's Female Warrior; 魔域桃源|The Other Side of the Horizon; 決戰玄武門|The Foundation; 啼笑因緣; 新紮師兄續集|Police Cadet '85; 蓋世豪俠|Final Combat; 江湖浪子|The Young Wanderer; 楚留香之蝙蝠傳奇|The New Adventures of Chor Lau-heung; 武林世家|The Fallen Family; 三年零八個月; 強人|The Giants; 奮鬥|Conflict; 抉擇; 名劍風流|The Sword of Romance; 難兄難弟|He Ain't Heavy He Is My Brother; 風雲|This Land Is Mine; 鹽梟|The Salt Lord; 親情|The Brothers; 發現灣|Discovery Bay; 火鳳凰|The Fate; 過客|The Lonely Hunter; 飛鷹|The Hawk; 他的一生|Road to Success; 英雄出少年|The Young Heroes of Shaolin; 女黑俠木蘭花|The Legend of Wonder Lady; 十三太保|The Wild Bunch; 蘇乞兒|The Legend of Master So; 香城浪子|Soldier of Fortune; 獵鷹|The Emissary; 播音人|The Radio Tycoon; 無冕天使|The Adventure of the Woman Reporter; 霹靂神探|The Private Eye; 北斗雙雄|Angels and Devils; 再版人|The Clones; 五虎將|The Rise and Fall of a Stand-in; 寶芝林|The Return of Wong Fei Hung; 挑戰|The Rough Ride; 大廈|The Condo; 開心女鬼|Happy Spirit; 楚河漢界|The Battlefield; 六指琴魔|The Possessed; 中四丁班|Form 4D; 陸小鳳之鳳舞九天|The Return of Luk Siu Fung; 真命天子|Heir to the Throne Is...; 孖寶太子|The Twin Heirs; 黃金十年|The Turbulent Decade; 英雄故事|Turn Around and Die; 男兒本色|Foundling's Progress; 大班密令|The SIB Files; 日落紫禁城|Sunrise in Forbidden City; 太平天國|Twilight of a Nation; 名門|Withered in the Wind",
      t4: "當代男兒|And Yet We Live; 義薄雲天|The Vendetta; 摘星的女人|Battle of the Heart; 天涯歌女|Song Bird; 回到唐山|Yanky Boy; 連城訣; 天變|The War Heroes; 還我本色|War of the Dragon; 上海大風暴|The Shanghai Conspiracy; 淘氣雙子星|Two of a Kind; 南拳蔡李佛|The Rise of a Kung Fu Master; 薛仁貴征東|Legend of the General Who Never Was; 香港八一|香港81|香港八二|香港八三|香港八四|香港八五|香港八六|Hong Kong 1983|Hong Kong 1984; 上海灘續集|The Bund II; 七十三|73; 大報復|The Great Vendetta; 萬事有我|Auntie Shirley; 貼錯門神|The Misfits; 有樓收租|The Landlord; 四眼神探|Cheap Detective; 女人三十|I'm a Woman; 刀神|God of Sabre; 過埠新娘|A Girl with a Suitcase; 英雄無淚|Hero Without Tears; 家在香港|Home in Hong Kong; 離別鈎|In Search Of; 龍仇鳳血|Eunuch; 勢不兩立|The Family; 上海灘龍虎鬥|The Bund III; 千王群英會|The Shell Game II; 佛山贊先生|Kung Fu Master of Fat Shan; 紅顏|Summer of '61; 富貴榮華|Brother Four; 鱷魚潭|The Good Old Times; 新民間傳奇|Chinese Folklore; 戲班小子|The Understudy; 花艇小英雄|The Restless Trio; 神女有心|Ladies of the House; 星塵|Star Palace; 老洞|The Old Miao Myth; 十三妹; 扭計雙星; 老爺大過天|Father Knows Best; 儂本多情|Once Upon an Ordinary Girl; 香江花月夜|Summer Kisses Winter Tears; 碧血洗銀槍|Beware of Your Bosom Buddies; 皇上保重|Take Care, Your Highness!; 呂四娘|The Legend of the Ching Lady; 薛丁山征西|General Father, General Son; 薛剛反唐|Destined to Rebel; 黃大仙|Legendary of Wong Tai Sin; 鑽石王老五|A Taste of Bachelorhood; 達摩; 大城小子|The Greenhorns; 生命之旅|The Price of Growing Up; 鄭成功; 大明群英|Born to be a King; 阿嬌正傳|The Story of Ah Qual; 天狼劫; 都市方程式; 不再少年時|Summer of 1988; 狙擊神探|The Undercover Story; 大茶園|Fate Cast in the Wind; 吉星報喜|The Legend of Master Chan; 家山有福|Family Fortune; 香港雲起時|Fate in Our Hands; 俠客行; 大城小警|The Joy of Being Simple; 賴布衣妙算玄機|The Fortune Teller II; 再見十九歲|Beyond the Rose Garden; 警花出更|Woman on the Beat; 新CID|New C.I.D.; 孤城客|The Mavericks; 前路|Seekers; 遊龍戲鳳|Happy Ending; 錯體姻緣|To Each Its Own; 好女當差|The Brave Squad; 大香港|The Battle Among the Clans; 七女性"
    },
    {
      id: "tvb-drama-1990s",
      cat: "screen",
      zh: "講一套九十年代TVB劇（1990–1999年首播）",
      q: "Name a TVB drama first aired 1990–1999",
      gem: "大鬧廣昌隆",
      t1: "大時代|The Greed of Man; 天龍八部|Demi-Gods and Semi-Devils; 鹿鼎記|The Duke of Mount Deer; 笑傲江湖|State of Divinity|The Smiling, Proud Wanderer; 射鵰英雄傳|射雕英雄傳|The Legend of the Condor Heroes",
      t2: "神鵰俠侶|神雕俠侶|The Condor Heroes 95|The Return of the Condor Heroes; 西遊記|Journey to the West; 壹號皇庭|File of Justice; 刑事偵緝檔案|Detective Investigation Files; 真情|A Kindred Spirit; 陀槍師姐|Armed Reaction; 妙手仁心|Healing Hands; 創世紀|At the Threshold of an Era; 包青天|Justice Pao|Justice Bao; 天地男兒|Cold Blood Warm Heart; 天地豪情|Secret of the Heart; 我本善良|Blood of Good and Evil; 大家族|The Big Family; 今生無悔|The Breaking Point; 卡拉屋企|The Family Squad; 原振俠|The Legendary Ranger; 天倫|The Link; 金牙大狀|Man of Wisdom; 笑看風雲|Instinct; 天子屠龍|The Ching Emperor; 阿SIR早晨|Class of Distinction; 新上海灘|Once Upon a Time in Shanghai; 醉打金枝|Taming of the Princess; 苗翠花|Lady Flower Fist; 難兄難弟|Old Time Buddy; 狀王宋世傑|Justice Sung; 大澳的天空|A Place of One's Own; 烈火雄心|Burning Flame",
      t3: "鑑證實錄|Untraceable Evidence; 雪山飛狐|The Flying Fox of Snowy Mountain; 金玉滿堂|Happy Ever After; 茶是故鄉濃|Plain Love II; 洗冤錄|Witness to a Prosecution; 網上有情人|Web of Love; 聊齋|Dark Tales; 河東獅吼|Mutual Affection; 刀馬旦|A Stage of Turbulence; 千歲情人|Eternity; 男人四十打功夫|Drunken Angels; 白髮魔女傳|The Romance of the White Hair Maiden; 小李飛刀|The Romantic Swordsman; 兄兄我我|Being Twins; 大地飛鷹|Land of the Condor; 龍兄鼠弟|The Edge of Righteousness; 先生貴性|Feminine Masculinity; 雙面伊人|Face to Face; 布袋和尚|Road to Eternity; 乾隆大帝|War and Remembrance; 花木蘭|A Tough Side of a Lady; 師奶強人|As Sure As Fate; 情濃大地|Plain Love; 900重案追兇|Outburst; 天降財神|Money Just Can't Buy; 寵物情緣|Man's Best Friend; 西遊記(貳)|西遊記2|Journey to the West II; 成功路上|Rain in the Heart; 茶煲世家|Three in a Family; 同居三人組|When the Sun Shines; 蜀山奇俠|The Gods and Demons of Zu Mountain; 天若有情|The Witness of Time; 回到未嫁時|Cherished Moments; 燃燒歲月|A Time of Taste; 我係黃飛鴻|Man from Guangdong; 情陷特區|Land of Glory; 邊城浪子|The Black Sabre; 打工貴族|Yuppies on the Move; 日月神劍|Mystery of the Twin Swords; 灰網|On the Edge; 怒劍嘯狂沙|The Sword of Conquest; 92鍾無豔|The Mark of Triumph; 我為錢狂|Source of Evil; 龍影俠|Eastern Hero; 賭霸|The Stake; 火玫瑰|Vengeance; 巨人|The Key Man; 血濺塘西|Once Upon a Time in Hong Kong; 風之刀|Revelation of the Last Hero; 我愛牙擦蘇|The Wong Fei Hung Returns; 中神通王重陽|Rage and Passion; 水滸英雄傳|Story of the Water Margin; 人鬼狐|The Man The Ghost and The Fox; 都市的童話|Romance Beyond; 怒火羔羊|The Partner; 大頭綠衣鬥殭屍|The Vampire Returns; 九彩霸王花|The Yang's Women Warriors; 如來神掌再戰江湖|The Buddhism Palm Strikes Back; 開心華之里|Mind Our Own Business; 金蛇郎君|Golden Snake Sword; 馬場大亨|Racing Peak; 餐餐有宋家|Happy Harmony; 方世玉與乾隆皇|The Emperor and I; 南俠展昭|The Conspiracy of the Eunuch; 孤星劍|The Lone Star Swordsman",
      t4: "金毛獅王|The Legend of the Golden Lion; 黃飛鴻系列之鐵膽梁寬|The Master of Martial Arts; 清宮氣數錄|Fate of the Last Empire; 再見亦是老婆|Fate of the Clairvoyant; 天降奇緣|A Good Match from Heaven; 大捕快|The Fist of Law; 新同居關係|When A Man Loves a Woman; 尋龍劍俠賴布衣|Swordsman Lai Bo Yee; O記實錄|The Criminal Investigator; 男人四十一頭家|Forty Something; 南拳北腿|Fist of Power; 總有出頭天|Stepping Stones; 武當張三豐|The Rise of the Taiji Master; 隋唐群英會|Ancient Heroes; 闔府統請|Food of Love; 樂壇插班生|Show Time Blues; 美味天王|A Recipe for the Heart; 濟公|The Legend of Master Chai; 迷離檔案|Mystery Files; 保護證人組|Deadly Protection; 香港人在廣州|A Road and a Will; 圓月彎刀|Against the Blade of Honour; 林世榮|Simply Ordinary; 離島特警|Rural Hero; 掃黃先鋒|Crimes of Passion; 衝上人間|A Smiling Ghost Story; 反黑先鋒|Anti-Crime Squad; 騙中傳奇|Game of Deceit; 人龍傳說|Dragon Love; 全院滿座|A Loving Spirit; 非常保鑣|Ultra Protection; 西鐵情緣|West Rail of Love; 廉政行動|ICAC Investigators; 刑事偵緝檔案II|Detective Investigation Files II; 壹號皇庭II|File of Justice II; 劍魔獨孤求敗; 優皮幹探|The Enforcer's Experience; 人在邊緣|Challenge of Life; 笑傲在明天|Where I Belong; 飛越官場|An Elite Choice; 玉面飛狐|The Jade Fox; 大唐名捕|The Blood Hounds; 男人勿近|A Tale of One City; 未婚爸爸|Impossible Dream; 皇家鐵馬|Police on the Road; 命運快車|Beyond Trust; 鐵血男兒|Blood and Iron; 屬雞的男人|Love and Marriage; 摩登小男人|Big Little Man; 他來自天堂|Angel's Call; 大賭場|Bet on Fate; 居者冇其屋|For Home's Sake; 梟情|The Hero from Shanghai; 精武五虎|Five Knights from Shanghai; 射鵰英雄傳之九陰真經|The Mystery of the Condor Hero; 一夫三妻|Trespassing; 第三類法庭|Conscience; 婚姻物語|Knot to Treasure; 新重案傳真|Crime and Passion; 異度凶情|Shade of Darkness; 黃埔傾情|Remembrance; 廉政英雌|Corruption Doesn't Pay; 金牙大狀(貳)|Man of Wisdom II; 忘情闊少爺|Debts of a Life Time; 五個醒覺的少年|The Price to Pay; 殭屍福星|Night Journey; 廉政行動組|Wars of Bribery; 緝私群英|Nothing to Declare; 地獄天使|One Good Turn Deserves Another; 大刺客|The Hitman Chronicles; 真命天師|Triumph Over Evil; 皇家反千組|Corner the Con Man; 當女人愛上男人|Working Women; 隱形怪傑|The Disappearance; 英雄貴姓|Weapons of Power; 孝感動天|Self Denial; 聊齋(貳)|Dark Tales II; 難兄難弟之神探李奇|Old Time Buddy - To Catch a Thief; 外父唔怕做|Moments of Endearment; 緣來沒法擋|A Measure of Love; 冤家宜結不宜解|Till When Do Us Part; 愛在暴風的日子|Before Dawn; 千里姻緣兜錯圈|A Matter of Business; 命轉情真|Life for Life; 十三密殺令|Unnatural Born Killer; 吾係差人|Side Beat; 狀王宋世傑(貳)|Justice Sung II; 鑑證實錄II|Untraceable Evidence II; 大鬧廣昌隆|Time Before Time"
    },
    {
      id: "tvb-drama-2000s",
      cat: "screen",
      zh: "講一套二千年代TVB劇（2000–2009年首播）",
      q: "Name a TVB drama first aired 2000–2009",
      gem: "畢打自己人",
      t1: "尋秦記|A Step into the Past; 金枝慾孽|War and Beauty; 衝上雲霄|Triumph in the Skies; 溏心風暴|Heart of Greed; 宮心計|Beyond the Realm of Conscience",
      t2: "皆大歡喜|Virtues of Harmony; 法證先鋒|Forensic Heroes; 學警雄心|The Academy; 巾幗梟雄|Rosy Business; 家好月圓|溏心風暴之家好月圓|Moonlight Resonance; 珠光寶氣|The Gem of Life; 陀槍師姐|陀槍師姐II|陀槍師姐III|陀槍師姐IV|Armed Reaction; 十月初五的月光|澳門街|Return of the Cuckoo; 金裝四大才子|The Legendary Four Aces; 男親女愛|War of the Genders; 創世紀II天地有情|天地有情|At the Threshold of an Era II; 妙手仁心II|Healing Hands II; 美味情緣|A Taste of Love; 洛神|Where the Legend Begins; 談判專家|Take My Word for It; 戇夫成龍|Square Pegs; 洗冤錄II|Witness to a Prosecution II; 西關大少|Point of No Return; 律政新人王|Survivor's Law; 帝女花|Perish in the Name of Love; 九五至尊|The King of Yesterday and Tomorrow; 天子尋龍|Whatever It Takes; 棟篤神探|To Catch the Uncatchable; 楚漢驕雄|The Conqueror's Story; 大唐雙龍傳|Twin of Brothers; 下一站彩虹|Dream of Colours; 爭分奪秒|Split Second; 天涯俠醫|The Last Breakthrough; 我的野蠻奶奶|Wars of In-laws; 阿旺新傳|Life Made Simple; 酒店風雲|Revolving Doors of Vengeance; 秀才遇著兵|The Gentle Crackdown",
      t3: "同撈同煲|Scavengers' Paradise; 女人唔易做|La Femme Desperado; 火舞黃沙|The Dance of Passion; 覆雨翻雲|Lethal Weapons of Love and Passion; 施公奇案|A Pillow Case of Mystery; 東方之珠|Glittering Days; 爭霸|The Conquest; 師奶兵團|The Family Link; 學警出更|On the First Beat; 十兄弟|Ten Brothers; 歲月風雲|The Drive of Life; 同事三分親|Best Selling Secrets; 古靈精探|D.I.E.; 法證先鋒II|Forensic Heroes II; 原來愛上賊|Catch Me Now; 絕代商驕|You're Hired; 老婆大人|Just Love; 烈火雄心II|Burning Flame II; 碧血劍|Crimson Sabre; 倚天屠龍記|The Heaven Sword and Dragon Saber; 封神榜|Gods of Honour; 七姊妹|Seven Sisters; 錦繡良緣|Colourful Life; 美麗人生|Reaching Out; 我師傅係黃飛鴻|Wong Fei Hung – Master of Kung Fu; 本草藥王|The Herbalist's Manual; 心花放|Love Bond; 人間蒸發|Into Thin Air; 謎情家族|Greed Mask; 兩妻時代|Marriage of Inconvenience; 奸人堅|Men Don't Cry; 野蠻奶奶大戰戈師奶|Wars of In-Laws II; 搜神傳|Legend of the Demigods; 銀樓金粉|The Silver Chamber of Sorrows; 富貴門|Born Rich; 碧血鹽梟|Sweetness in the Salt; 學警狙擊|E.U.; 有營煮婦|The Stew of Life; 天幕下的戀人|Under the Canopy of Love; 無業樓民|Ups and Downs; 撻出愛火花|Aiming High; 楊貴妃|The Legend of Lady Yang; 大囍之家|Lost in Love; 廟街·媽·兄弟|Street Fighters; 雷霆第一關|A Matter of Customs; 新鮮人|The Green Hope; 醫神華佗|Incurable Traits; 京城教一|The Kung Fu Master; 緣份無邊界|The Sky is the Limit; 新楚留香|Chor Lau Heung 2001; 公私戀事多|In the Realm of Success; 勇往直前|On the Track or Off; 婚前昏後|The Awakening Story; 酒是故鄉醇|Country Spirit; 勇探實錄|Law Enforcers; 南龍北鳳|Kung Fu Master from Guangdong; 龍堂|Dragon Hall; 街市的童話|Hope For Sale; 肥婆奶奶扭計媳|The Stamp of Love; 情牽百子櫃|A Herbalist Affair; 少年張三豐|Taiji Prodigy; 再生緣|Eternal Happiness; 我要Fit一Fit|Slim Chances; 絕世好爸|Family Man; 齊天大聖孫悟空|The Monkey King: Quest for the Sutra; 法網伊人|Legal Entanglement; 騎呢大狀|A Case of Misadventure; 情事緝私檔案|The Trust of a Lifetime; 流金歲月|Golden Faith; 七號差館|Police Station No. 7; 智勇新警界|Vigilante Force; 十萬噸情緣|Ups and Downs in the Sea of Love; 非常外父|The Driving Power; 撲水冤家|Back to Square One; 黑夜彩虹|Fate Twisters",
      t4: "金牌冰人|Better Halves; 戀愛自由式|Aqua Heroes; 衛斯理|The 'W' Files; 美麗在望|Not Just a Pretty Face; 花樣中年|Life Begins at Forty; 當四葉草碰上劍尖時|Hearts of Fencing; 青出於藍|Shine On You; 隔世追兇|To Get Unstuck in Time; 烽火奇遇結良緣|Lady Fan; 一屋兩家三姓人|A Handful of Love; 血薦軒轅|Blade Heart; 功夫足球|Kung Fu Soccer; 怪俠一枝梅|The Vigilantes in Masks; 翡翠戀曲|Hard Fate; 水滸無間道|Shades of Truth; 心理心裏有個謎|Placebo Cure; 御用閒人|The Prince's Shadow; 西廂奇緣|Lost in the Chamber of Love; 情迷黑森林|The Gâteau Affairs; 胭脂水粉|The Charm Beneath; 甜孫爺爺|My Family; 識法代言人|When Rules Turn Loose; 妙手仁心III|Healing Hands III; 佛山贊師父|Real Kung Fu; 隨時候命|Always Ready; 驚艷一槍|Strike at Heart; 肝膽崑崙|Guts of Man; 潮爆大狀|Bar Bender; 鳳凰四重奏|Maidens' Vow; 男人之苦|Men in Pain; 高朋滿座|Welcome to the House; 鐵血保鏢|Safe Guards; 刑事情報科|C.I.B. Files; 滙通天下|Land of Wealth; 賭場風雲|Dicey Business; 布衣神相|Face to Fate; 千謊百計|The Price of Greed; 爸爸閉翳|Fathers and Sons; 緣來自有機|The Green Grass of Home; 舞動全城|Steps; 亂世佳人|War and Destiny; 天機算|A Change of Destiny; 強劍|Devil's Disciples; 突圍行動|The Brink of Law; 迎妻接福|Best Bet; 我外母唔係人|Heavenly In-Laws; 蘭花劫|Phoenix Rising; 律政新人王II|Survivor's Law II; 甜言蜜語|Speech of Silence; 太極|The Master of Tai Chi; 師奶股神|The Money-Maker Recipe; 少年四大名捕|The Four; 盛裝舞步愛作戰|Dressage to Win; 古靈精探B|D.I.E. Again; ID精英|The Threshold of a Persona; 巴不得爸爸|A Chip Off the Old Block; 王老虎搶親|A Bride for a Ride; 老婆大人II|Just Love II; 幕後大老爺|Man in Charge; 桌球天王|The King of Snooker; 蔡鍔與小鳳仙|In the Chamber of Bliss; 美麗高解像|The Beauty of the Game; 烈火雄心3|Burning Flame III; 生命有Take 2|Time Off; 我愛你|The Threat of Love; 無頭東宮|Love Is Beautiful; 無考不成冤家|Let's Face It; 雲海玉弓緣|Lofty Waters Verdant Bow; 蕭十一郎|Treasure Raiders; 點指賊賊賊捉賊|Good Against Evil; 談談情‧練練武|Fight for Love; 英雄·刀·少年|Find the Light; 足秤老婆八両夫|To Love with No Regrets; 無名天使3D|Angels of Mission; 赤沙印記@四葉草.2|Sunshine Heartbeat; 開心賓館|Fantasy Hotel; 翻新大少|Hidden Treasures; 奪命真夫|Misleading Track; 窈窕熟女|Women on the Run; 肥田囍事|To Grow with Love; 愛情全保|Love Guaranteed; 人生馬戲團|The Biter Bitten; 飛短留長父子兵|Trimming Success; 樓住有情人|At Home With Love; 追魂交易|Net Deception; 心慌·心鬱·逐個捉|Summer Heat; 游劍江湖|Vagabond Vigilante; 鐵咀銀牙|Word Twisters' Adventures; 建築有情天|The Building Blocks of Life; 寫意人生|Life Art; 通天幹探|The Ultimate Crime Fighter; 凶城計中計|The Slicing of the Demon; 疑情別戀|Love Exchange; 金石良緣|A Journey Called Life; 當狗愛上貓|When a Dog Loves a Cat; 和味濃情|Wasabi Mon Amour; 尖子攻略|Your Class or Mine; 東山飄雨西關晴|When Easterly Showers Fall on the Sunny West; Click入黃金屋|Pages of Treasures; 秀才愛上兵|The Gentle Crackdown II; 最美麗的第七天|The Seventh Day; 與敵同行|Last One Standing; 大冬瓜|The Winter Melon Tale; 畢打自己人|Off Pedder"
    },
    {
      id: "tvb-drama-2010s",
      cat: "screen",
      zh: "講一套2010年至今嘅TVB劇（2010年或之後首播）",
      q: "Name a TVB drama first aired 2010 or later",
      gem: "天梯",
      t1: "公主嫁到|Can't Buy Me Love; 天與地|When Heaven Burns; 使徒行者|Line Walker; 新聞女王|The Queen of News; 愛·回家|Come Home Love",
      t2: "飛虎|Tiger Cubs; 降魔的|The Exorcist's Meter; 金宵大廈|Barrack O'Karma; 白色強人|Big White Duel; 大太監|The Confidant; 名媛望族|Silver Spoon, Sterling Shackles; 回到三國|Three Kingdoms RPG; 怒火街頭|Ghetto Justice; 潛行狙擊|Lives of Omission; 衝上雲霄II|衝上雲霄2|Triumph in the Skies II; 萬凰之王|Curse of the Royal Harem; 點解阿Sir係阿Sir|Yes, Sir. Sorry, Sir!; 依家有喜|Show Me the Happy; 誰家灶頭無煙火|Be Home for Dinner; 法證先鋒III|Forensic Heroes III; 護花危情|Witness Insecurity; On Call 36小時|Hippocratic Crush; 雷霆掃毒|Highs and Lows; 心戰|Master of Play; 造王者|King Maker; 巨輪|Brother's Keeper; 老表，你好嘢！|Inbound Troubles; 情逆三世緣|Always and Ever; 金枝慾孽貳|Beauty at War; 食為奴|Gilded Chopsticks; 名門暗戰|Overachievers; 單戀雙城|Outbound Love; 宦海奇官|Noblesse Oblige; 寒山潛龍|Ghost Dragon of Cold Mountain; 張保仔|Captain of Destiny; 梟雄|Lord of Shanghai; 拆局專家|The Fixer; 東坡家事|With or Without You; 鬼同你OT|Ghost of Relativity; 城寨英雄|A Fist Within Four Walls; 一屋老友記|House of Spirits; 警犬巴打|K9 Cop; 巾幗梟雄之諜血長天|No Reserve; 溏心風暴3|Heart and Greed; 使徒行者2|Line Walker: The Prelude; 誇世代|My Ages Apart; 同盟|The Unholy Alliance; 宮心計2:深宮計|宮心計2|深宮計|Deep in the Realm of Conscience; 再創世紀|Another Era; 跳躍生命線|Life on the Line; 大帥哥|The Learning Curve of a Warlord",
      t3: "是咁的，法官閣下|OMG, Your Honour; 法證先鋒IV|Forensic Heroes IV; 機場特警|Airport Strikers; 殺手|Death By Zero; 那些我愛過的人|Life After Death; 大醬園|The Dripping Sauce; 十八年後的終極告白|Brutally Young; 逆天奇案|Sinister Beings; 星空下的仁醫|Kids' Lives Matter; 拳王|Gloves Come Off|The Ringmaster; 家族榮耀|Modern Dynasty; 法證先鋒V|Forensic Heroes V; 白色強人II|Big White Duel 2; 黯夜守護者|Against Darkness; 美麗戰場|The Beauty of War; 隱形戰隊|The Invisibles; 新四十二章|Treasure of Destiny; 破毒強人|Narcotics Heroes; 你好，我的大夫|Let Me Take Your Pulse; 飛常日誌|The Airport Diary; 企業強人|Big Biz Duel; 巾幗梟雄之懸崖|No Return; 婚後事|Happily Ever After?; 新聞女王2|The Queen of News 2; 金式森林|The Fading Gold; 麻雀樂團|Heavenly Hand; 俠醫|Heroes in White; 天眼|Eye in the Sky; 使徒行者3|Line Walker: Bull Fight; 巾幗梟雄之義海豪情|No Regrets; 讀心神探|Every Move You Make; 談情說案|The Mysteries of Love; 女拳|Grace Under Fire; 紫禁驚雷|The Life and Times of a Sentinel; 天天天晴|Some Day; 施公奇案II|A Pillow Case of Mystery II; 情越雙白線|When Lanes Merge; 刑警|Gun Metal Grey; 蒲松齡|Ghost Writer; 鐵馬尋橋|A Fistful of Stances; 情人眼裏高一D|Don Juan DeMercado; 女王辦公室|OL Supreme; 魚躍在花見|The Rippling Blossom; 真相|The Other Truth; 結·分@謊情式|Til Love Do Us Lie; 居家兵團|Home Troopers; 隔離七日情|7 Days in Life; 洪武三十二|Relic of an Emissary; 團圓|Wax and Wane; 九江十二坊|River of Wine; 荃加福祿壽探案|Super Snoops; 我的如意狼君|Bottled Passion; 你們我們他們|Dropping by Cloud Nine; 巴不得媽媽|Divas in Distress; 當旺爸爸|Daddy Good Deeds; 缺宅男女|L'Escargot; 東西宮略|Queens of Diamonds and Hearts; 耀舞長安|House of Harmony and Vengeance; 換樂無窮|Wish and Switch; 怒火街頭2|Ghetto Justice II; 法網狙擊|Friendly Fire; 女警愛作戰|Sergeant Tabloid; My盛Lady|Bounty Lady; 仁心解碼II|A Great Way to Care II; 好心作怪|A Change of Heart; 法外風雲|Will Power; 幸福摩天輪|Missing You; 神探高倫布|Bullet Brain; 熟男有惑|Awfully Lawful; 師父·明白了|Karma Rider; 舌劍上的公堂|Return of the Silver Tongue; 神鎗狙擊|Sniper Standoff; 載得有情人|Rear Mirror; 守業者|Storm in a Cocoon; 老表，你好hea！|Come On, Cousin; 忠奸人|Black Heart White Soul; 叛逃|Ruse of Engagement; 新抱喜相逢|Queen Divas; 大藥坊|All That Is Bitter Is Sweet; 醋娘子|Lady Sour; 貓屎媽媽|Coffee Cat Mama; 點金勝手|The Ultimate Addiction; 再戰明天|Tomorrow Is Another Day; 八卦神探|Officer Geomancer; 愛情來的時候|A Time of Love; 飛虎II|Tiger Cubs II; 樓奴|Brick Slaves; 以和為貴|Smooth Talker; 師奶MADAM|Madam Cutie On Duty; 四個女仔三個Bar|Raising the Bar; 衝線|Young Charioteers; 華麗轉身|Limelight Years; 潮拜武當|Wudang Rules; 風雲天地|Master of Destiny; 刀下留人|The Executioner; 收規華|Momentary Lapse of Reason; 公公出宮|Short End of the Stick; 鐵馬戰車|Speed of Life; 潮流教主|Fashion War; 幕後玩家|Two Steps From Heaven; 火線下的江湖大佬|My Dangerous Mafia Retirement Plan; 末代御醫|The Last Healer In Forbidden City; 超能老豆|Daddy Dearest; 巨輪II|Brother's Keeper II; 殭|Blue Veins; 為食神探|Inspector Gourmet; 律政強人|Law dis-Order; 來自喵喵星的妳|My Lover From the Planet Meow",
      t4: "隱世者們|The Hiddens; 超時空男臣|A General, a Scholar and a Eunuch; 親親我好媽|Tiger Mom Blues; 不懂撒嬌的女人|My Unfair Lady; 全職沒女|The No No Girl; 老表，畢業喇!|Oh My Grad; 燦爛的外母|The Tofu War; 財神駕到|May Fortune Smile On You; 踩過界|Legal Mavericks; 乘勝狙擊|Burning Hands; 心理追兇|My Dearly Sinful Mind; 兄弟|Fist Fight; 逆緣|Daddy Cool; 果欄中的江湖大嫂|Apple-colada; 飛虎之潛行極戰|Flying Tiger; 波士早晨|Watch Out, Boss; 翻生武林|Birth of a Hero; 守護神之保險調查|Guardian Angel; 棟仁的時光|Stealing Seconds; 天命|Succession War; 特技人|The Stunt; 三個女人一個「因」|Threesome; 冒險王衛斯理|The Great Adventurer Wesley; 救妻同學會|Wife Interrupted; 鐵探|The Defected; 多功能老婆|Wonder Women; 牛下女高音|Finding Her Voice; 解決師|The Man Who Kills Troubles; 十二傳說|Our Unwinding Ethos; 荷里活有個大老千|I Bet Your Pardon; 包青天再起風雲|Justice Bao: The First Year; 街坊財爺|My Life As Loan Shark; 福爾摩師奶|The Ghetto-Fabulous Lady; 反黑路人甲|Al Cappuccino; 降魔的2.0|The Exorcist's 2nd Meter; 迷網|On-Lie Game; 飛虎之雷霆極戰|Flying Tiger II; 黃金有罪|Of Greed and Ants; 非凡三俠|The Impossible 3; 木棘証人|The Witness; 愛美麗狂想曲|Beauty and the Boss; 伙記辦大事|Shadow of Justice; 失憶24小時|The Forgotten Day; 陀槍師姐2021|Armed Reaction 2021; 七公主|Battle of the Seven Sisters; 我家無難事|The Kwoks And What; 換命真相|Take Two; 十月初五的月光|A Love Of No Words; 異搜店|Used Good; 大步走|The Runner; 欺詐劇團|Fraudstars; 刑偵日記|Murder Diary; 把關者們|The Line Watchers; 下流上車族|Get On A Flat; 痞子殿下|Your Highness; 鐵拳英雄|The Righteous Fists; 飛虎之壯志英雄|Flying Tiger 3; 青春不要臉|Freedom Memories; 食腦喪B|Story of Zom-B; 我的驕傲|My Pride; 有種好男人|A Perfect Man; 金宵大廈2|Barrack O'Karma 1968; 輕·功|Go With The Float; 黃金萬両|The Golden Bowl; 隱門|Secret Door; 靈戲逼人|Unchained Medley; 羅密歐與祝英台|Romeo And His Butterfly Lover; 妳不是她|You're Just Not Her; 飛狐外傳|Side Story of Fox Volant; 女法醫JD|Forensic JD; 法言人|Speaker Of Law; 一舞傾城|Night Beauties; 香港人在北京|From Hong Kong To Beijing; 疊影狙擊|Dead Ringer; 本尊就位|A Fallen Xian; 再見·枕邊人|In Bed With A Stranger; 逆天奇案2|Sinister Beings 2; 家族榮耀之繼承者|The Heir to the Throne; 反黑英雄|No Room For Crime; 法證先鋒6|Forensic Heroes 6; 異空感應|Call of Destiny; 奔跑吧！勇敢的女人們|Battle of Marriage; 旁觀者|The Spectator; 狀王之王|Justice Sung Begins; 神耆小子|Broken Trust; 森林女王|Serengeti; 執法者們|Prism Breakers; 奪命提示|Anonymous Signal; 刑偵12|D.I.D 12; 痞子無間道|Your Finesse; 富貴千團|Other People's Money; 戀愛星求人|Cupid Stupid; Only You 只有您|只有您|Only You; 花花世界花家姐|My Sister of Eternal Flower; 誘情轉駁|Links to Temptation; 不速之約|Men with No Shadows; 衝呀！瘦薪兵團|No Good Either Way; 戀愛季節|Season of Love; 情越海岸線|Slow Boat Home; 初五啟市錄|The Day of Days; 心路GPS|Reality Check; 女人俱樂部|Never Dance Alone; 愛我請留言|Swipe Tap Love; 我們的天空|Shades of Life; 水髮胭脂|Romantic Repertoire; 陪着你走|Every Step You Take; 無雙譜|Under the Veil; 倩女喜相逢|My \"Spiritual\" Ex-Lover; 實習天使|Angel In-the-Making; 愛情食物鏈|Love as a Predatory Affair; EU超時任務|Over Run Over; 純熟意外|Presumed Accidents; 完美叛侶|Between Love & Desire; 致命復活|Dead Wrong; 性在有情|Come with Me; 愛情來的時候2|A Time of Love II; 味想天開|Recipes to Live By; 與諜同謀|Provocateur; 迷|Destination Nowhere; 我瞞結婚了|Married but Available; 雜警奇兵|Nothing Special Force; BB來了|Who Wants a Baby?; 平安谷之詭谷傳說|The Forgotten Valley; 好日子|As Time Goes By; 她她她的少女時代|Girlie Days; 丫鬟大聯盟|Handmaidens United; 幸福一家人|The Family; 過街英雄|Ratman To The Rescue; C9特工|Go! Go! Go! Operation C9; 踩過界II|Legal Mavericks 2020; 堅離地愛堅離地|The Offliners; 香港愛情故事|Hong Kong Love Stories; 寶寶大過天|Plan B; 一笑渡凡間|Final Destiny; 智能愛人|AI Romantic; 愛上我的衰神|Hello Missfortune; 青春本我|Forever Young at Heart; 回歸|Communion; 究竟天有幾高|Touch In The Sky; 雙生陌生人|Stranger Anniversary; 十八年後的終極告白2.0|Brutally Young 2.0; 童時愛上你|Childhood In A Capsule; 超能使者|I've Got The Power; 寵愛Pet Pet|My Pet My Angel; 廉政狙擊|Mission Run; 黑色月光|Darkside of the Moon; 虛擬情人|Love Virtually; 麻辣商驕|Fry To The Moon; 太陽星辰|See Her Again; 天梯|The Last Steep Ascent"
    },
    {
      id: "screen-tvbactor",
      cat: "screen",
      zh: "講一個TVB出身或者拍過好多TVB劇嘅演員",
      q: "Name a TVB actor or actress (past or present)",
      gem: "廖啟智",
      t1: "周潤發|發哥|Chow Yun-fat; 劉德華|華仔|Andy Lau; 梁朝偉|Tony Leung|Tony Leung Chiu-wai; 鄭少秋|秋官|Adam Cheng; 汪明荃|阿姐|Liza Wang",
      t2: "佘詩曼|Charmaine Sheh; 林峯|Raymond Lam; 古天樂|Louis Koo; 黎耀祥|Wayne Lai; 黃日華|Felix Wong; 馬國明|Kenneth Ma; 陳展鵬|Ruco Chan; 歐陽震華|Bobby Au-yeung; 鄭裕玲|Carol Cheng|Do Do Cheng|Dodo Cheng; 苗僑偉|Michael Miu; 湯鎮業|Kent Tong; 劉嘉玲|Carina Lau; 翁美玲|Barbara Yung; 米雪|Michelle Yim; 趙雅芝|Angie Chiu; 劉青雲|Lau Ching-wan|Sean Lau; 郭晉安|Roger Kwok; 陳豪|Moses Chan; 林保怡|Bowie Lam; 羅嘉良|Gallen Lo; 宣萱|Jessica Hsuan; 郭可盈|Kenix Kwok",
      t3: "蔡少芬|Ada Choi; 黃宗澤|Bosco Wong; 吳卓羲|Ron Ng; 胡杏兒|Myolie Wu; 楊怡|Tavia Yeung; 鍾嘉欣|Linda Chung; 張家輝|Nick Cheung; 周星馳|Stephen Chow; 吳孟達|Ng Man-tat; 張智霖|Julian Cheung; 鄧萃雯|Sheren Tang; 張衛健|Dicky Cheung; 陳玉蓮|Idy Chan; 毛舜筠|Teresa Mo; 馬浚偉|Steven Ma; 王喜|Wong He; 謝天華|Michael Tse; 蒙嘉慧|Yoyo Mung; 滕麗名|Joyce Tang; 陳錦鴻; 曾華倩|Margie Tsang; 黃杏秀|Cecilia Wong; 李司棋|Susanna Au-yeung; 謝賢|Patrick Tse; 曾江|Kenneth Tsang; 鄭伊健|Ekin Cheng; 袁偉豪|Tony Hung; 陳凱琳|Grace Chan; 李佳芯|Ali Lee; 高海寧|Samantha Ko; 吳君如|Sandra Ng; 黃秋生|Anthony Wong; 任達華|Simon Yam; 呂良偉|Ray Lui; 萬梓良|Alex Man; 陳慧珊|Flora Chan; 張可頤|Maggie Cheung Ho-yee; 黎姿|Gigi Lai; 關詠荷|Esther Kwan; 陳鍵鋒|Sammul Chan; 楊茜堯|Elaine Yiu; 唐詩詠|Natalie Tong; 黃浩然|Ben Wong; 王浩信|Vincent Wong; 蕭正楠|Edwin Siu; 黃翠如|Priscilla Wong; 朱千雪|Sisley Choi; 譚俊彥|Shaun Tam; 林家棟|Gordon Lam; 馬德鐘|Joe Ma; 鄭嘉穎|Kevin Cheng; 胡定欣|Nancy Wu",
      t4: "陳法拉|Fala Chen; 徐子珊|Kate Tsui; 吳鎮宇|Francis Ng; 劉松仁|Damian Lau; 周海媚|Kathy Chow; 陳小春|Jordan Chan; 江華|Kong Wah; 林文龍|Alex Lam; 黃智雯|Mandy Wong; 蔡思貝|Cilla Kung; 郭羨妮|Sonija Kwok; 陳山聰|Joel Chan; 繆騫人|Cora Miao; 黃淑儀|Mary Hon; 關海山|Kwan Hoi-san; 劉江|Lau Kong; 盧海鵬|Lo Hoi-pang; 邵美琪|Maggie Siu; 戚美珍; 黎美嫻; 陳啟泰; 魏駿傑; 岑麗香|Eliza Sam; 洪永城|Matthew Ho; 黃心穎; 張繼聰|Louis Cheung; 陳煒|Sharon Chan; 林夏薇|Rosina Lam; 羅仲謙|Him Law; 張振朗|Brian Tse; 江美儀|Kiki Sheung; 鄭則仕|Kent Cheng; 鮑起靜|Pau Hei-ching; 李香琴|Lee Heung-kam; 鄭子誠|Raymond Cho; 蘇玉華|Maggie Shiu; 李施嬅|Selena Li; 田蕊妮|Kristal Tin; 楊明; 吳啟華|Ng Kai-wah; 黃德斌; 姚子羚; 何廣沛; 周嘉洛; 龔嘉欣; 蔣家旻; 陳國邦; 羅子溢; 黎諾懿|Lai Lok-yi; 許紹雄|Benz Hui; 薛家燕|Nancy Sit; 羅蘭|Law Lan; 夏雨|Ha Yu; 秦沛|Paul Chun; 劉丹|Lau Dan; 苑瓊丹|Yuen King-tan; 森森; 林嘉華; 余安安; 李琳琳; 郭峰; 李成昌; 梁舜燕; 夏萍; 譚炳文; 李家鼎; 劉兆銘; 關菊英; 萬綺雯; 劉佩玥; 廖啟智|Liu Kai-chi"
    },
    {
      id: "screen-film",
      cat: "screen",
      zh: "講一套香港電影",
      q: "Name a Hong Kong film",
      gem: "富貴逼人",
      t1: "無間道|Infernal Affairs; 少林足球|Shaolin Soccer; 功夫|Kung Fu Hustle; 英雄本色|A Better Tomorrow; 喜劇之王|King of Comedy|The King of Comedy",
      t2: "大話西遊|A Chinese Odyssey|月光寶盒|仙履奇緣; 唐伯虎點秋香|Flirting Scholar; 食神|The God of Cookery|God of Cookery; 賭神|God of Gamblers; 古惑仔|Young and Dangerous|古惑仔之人在江湖; 葉問|Ip Man; 倩女幽魂|A Chinese Ghost Story; 警察故事|Police Story; 精武門|Fist of Fury; 殭屍先生|Mr. Vampire|Mr Vampire; 賭聖|All for the Winner; 逃學威龍|Fight Back to School; 黃飛鴻|Once Upon a Time in China; 甜蜜蜜|Comrades: Almost a Love Story|Comrades Almost a Love Story; 重慶森林|Chungking Express; 九品芝麻官|Hail the Judge; 國產凌凌漆|From Beijing with Love; 花樣年華|In the Mood for Love; 阿飛正傳|Days of Being Wild; 胭脂扣|Rouge; 喋血雙雄|The Killer; 監獄風雲|Prison on Fire; 秋天的童話|An Autumn's Tale|An Autumn Tale; 麥兜故事|My Life as McDull|McDull; 歲月神偷|Echoes of the Rainbow; 桃姐|A Simple Life; 寒戰|Cold War; 一代宗師|The Grandmaster; 2046; 志明與春嬌|Love in a Puff; 唐山大兄|The Big Boss; 猛龍過江|The Way of the Dragon; 最佳拍檔|Aces Go Places; 醉拳|Drunken Master; A計劃|Project A; 審死官|Justice, My Foot!; 家有囍事|All's Well, Ends Well; 鹿鼎記|Royal Tramp; 東方不敗|Swordsman II|笑傲江湖II東方不敗; 新不了情|C'est la vie, mon chéri; 天若有情|A Moment of Romance; 新警察故事|New Police Story; 頭文字D|Initial D; 黑社會|Election; 金雞|Golden Chicken; 葉問2|Ip Man 2; 狂舞派|The Way We Dance; 毒舌大狀|A Guilty Conscience; 九龍城寨之圍城|Twilight of the Warriors: Walled In|Twilight of the Warriors; 破．地獄|破地獄|The Last Dance; 拆彈專家|Shock Wave",
      t3: "一念無明|Mad World; 十年|Ten Years; 逆流大叔|Men on the Dragon; 淪落人|Still Human; 東邪西毒|Ashes of Time; 墮落天使|Fallen Angels; 辣手神探|Hard Boiled; 阿郎的故事|All About Ah-Long; 竊聽風雲|Overheard; 殺破狼|SPL|Kill Zone; 少林三十六房|The 36th Chamber of Shaolin; 青蛇|Green Snake; 新龍門客棧|New Dragon Gate Inn; 笑傲江湖|Swordsman; 整蠱專家|Tricky Brains; 精裝追女仔|The Romancing Star; 半斤八兩|The Private Eyes; 縱橫四海|Once a Thief; 旺角卡門|As Tears Go By; 英雄本色II|英雄本色2|A Better Tomorrow II; 鬼馬雙星|Games Gamblers Play; 摩登保鑣|Security Unlimited; 賣身契|The Contract; 龍虎風雲|City on Fire; 投奔怒海|Boat People; 蛇形刁手|Snake in the Eagle's Shadow; 龍爭虎鬥|Enter the Dragon; 死亡遊戲|Game of Death; 奇謀妙計五福星|五福星|Winners and Sinners; 福星高照|My Lucky Stars; 夏日福星|Twinkle, Twinkle Lucky Stars; 龍兄虎弟|Armour of God; 警察故事續集|警察故事2|Police Story 2; 八星報喜|The Eighth Happiness; 開心鬼|Happy Ghost; 鬼打鬼|Encounters of the Spooky Kind; 刀馬旦|Peking Opera Blues; 英雄本色III|英雄本色3|A Better Tomorrow III; 奇蹟|Miracles|Mr. Canton and Lady Rose; 新蜀山劍俠|蜀山|Zu: Warriors from the Magic Mountain; 江湖情|Rich and Famous; 富貴列車|The Millionaires' Express; 賭俠|God of Gamblers II; 賭神2|God of Gamblers Return; 情聖|The Magnificent Scoundrels; 新精武門1991|Fist of Fury 1991; 逃學威龍2|Fight Back to School II; 武狀元蘇乞兒|King of Beggars; 鹿鼎記II神龍教|鹿鼎記2|Royal Tramp II; 破壞之王|Love on Delivery; 大內密探零零發|Forbidden City Cop; 算死草|Lawyer Lawyer; 行運一條龍|The Lucky Guy; 千王之王2000|The Tricky Master; 東成西就|The Eagle Shooting Heroes; 春光乍洩|Happy Together; 喋血街頭|Bullet in the Head; 跛豪|To Be Number One; 五億探長雷洛傳|雷洛傳|Lee Rock; 新難兄難弟|He Ain't Heavy, He's My Father; 金枝玉葉|He's a Woman, She's a Man; 女人四十|Summer Snow; 香港製造|Made in Hong Kong; 玻璃之城|City of Glass; 風雲雄霸天下|The Storm Riders; 古惑仔2之猛龍過江|古惑仔2|Young and Dangerous 2; 古惑仔3之隻手遮天|古惑仔3|Young and Dangerous 3; 警察故事III超級警察|警察故事3|Police Story 3: Super Cop|Supercop; 醉拳II|醉拳2|Drunken Master II; 紅番區|Rumble in the Bronx; 黃飛鴻之二男兒當自強|黃飛鴻2|Once Upon a Time in China II; 方世玉|Fong Sai-yuk|The Legend of Fong Sai-yuk; 精武英雄|Fist of Legend; 百變星君|Sixty Million Dollar Man; 回魂夜|Out of the Dark; 大富之家|It's a Wonderful Life; 92黑玫瑰對黑玫瑰|92 Legendary La Rose Noire; 八仙飯店之人肉叉燒包|人肉叉燒包|The Untold Story; 槍火|鎗火|The Mission; 暗花|The Longest Nite; 我是誰|Who Am I?; 中華英雄|A Man Called Hero; 無間道II|無間道2|Infernal Affairs II; 無間道III終極無間|無間道3|Infernal Affairs III; 黑社會以和為貴|黑社會2|Election 2|Triad Election; 金雞2|Golden Chicken 2; 龍虎門|Dragon Tiger Gate; 十月圍城|Bodyguards and Assassins; 長江7號|長江七號|CJ7; 喜馬拉亞星|Himalaya Singh; 大隻佬|Running on Karma; 男人四十|July Rhapsody; 嚦咕嚦咕新年財|Fat Choi Spirit; 見鬼|The Eye; 門徒|Protégé; 神探|Mad Detective; 放．逐|放逐|Exiled; PTU; 導火綫|Flash Point; 新宿事件|Shinjuku Incident; 證人|The Beast Stalker; 千機變|The Twins Effect; 新紮師妹|Love Undercover; 河東獅吼|Lion Roars; 大事件|Breaking News; 情癲大聖|A Chinese Tall Story; 傷城|Confession of Pain; 鎗王|槍王|Double Tap; 麥兜菠蘿油|McDull, Prince de la Bun; 無限復活|Second Time Around; 忘不了|Lost in Time; 江湖|Jiang Hu; 雙雄|Heroic Duo; 老鼠愛上貓|Cat and Mouse; 魔幻廚房|Magic Kitchen; 公主復仇記|Beyond Our Ken; 保持通話|Connected; 打擂台|Gallants; 竊聽風雲2|Overheard 2",
      t4: "竊聽風雲3|Overheard 3; 寒戰II|寒戰2|Cold War 2; 低俗喜劇|Vulgaria; 春嬌與志明|Love in the Buff; 掃毒|The White Storm; 葉問3|Ip Man 3; 葉問4完結篇|葉問4|Ip Man 4: The Finale|Ip Man 4; 葉問外傳：張天志|葉問外傳|Master Z: Ip Man Legacy; 踏血尋梅|Port of Call; 樹大招風|Trivisa; 點五步|Weeds on Fire; 麥路人|I'm Livin' It; 叔．叔|叔叔|Suk Suk; 幻愛|Beyond the Dream; 金都|My Prince Edward; 濁水漂流|Drifting; 智齒|Limbo; 梅艷芳|Anita; 明日戰記|Warriors of Future; 正義迴廊|The Sparring Partner; 飯戲攻心|Table for Six; 窄路微塵|The Narrow Road; 阿媽有咗第二個|Mama's Affair; 白日之下|In Broad Daylight; 年少日記|Time Still Turns the Pages; 填詞L|Lyricist Wannabe; 掃毒2天地對決|掃毒2|The White Storm 2: Drug Lords; 怒火|Raging Fire; 追龍|Chasing the Dragon; 無雙|Project Gutenberg; 殺破狼II|殺破狼2|SPL II: A Time for Consequences; 激戰|Unbeatable; 拆彈專家2|Shock Wave 2; 細路祥|Little Cheung; 非常突然|Expect the Unexpected; 七十二家房客|The House of 72 Tenants; 獨臂刀|The One-Armed Swordsman; 大醉俠|Come Drink with Me; 小生怕怕|Till Death Do Us Scare; 癲佬正傳|The Lunatics; 似水流年|Homecoming; 父子情|Father and Son; 傾城之戀|Love in a Fallen City; 瘋劫|The Secret; 胡越的故事|The Story of Woo Viet; 撞到正|The Spooky Bunch; 省港旗兵|Long Arm of the Law; 學校風雲|School on Fire; 龍的心|Heart of Dragon; 師弟出馬|The Young Master; 笑拳怪招|The Fearless Hyena; 五毒|Five Deadly Venoms; 天下第一拳|King Boxer|Five Fingers of Death; 人在紐約|Full Moon in New York; 衛斯理傳奇|The Legend of Wisely; 等待黎明|Hong Kong 1941; 跳灰|Jumping Ash; 天才與白痴|The Last Message; 大軍閥|The Warlord; 愛奴|Intimate Confessions of a Chinese Courtesan; 倩女幽魂II人間道|倩女幽魂2|A Chinese Ghost Story II; 殭屍家族|Mr. Vampire II; 最佳拍檔大顯神通|Aces Go Places II; 開心鬼撞鬼|Happy Ghost II; 龍少爺|Dragon Lord; 烈火青春|Nomad; 邊緣人|Man on the Brink; 點指兵兵|Cops and Robbers; 蝶變|The Butterfly Murders; 第一類型危險|Dangerous Encounters of the First Kind; 愛殺|Love Massacre; 半邊人|Ah Ying; 法外情|The Unwritten Law; 籠民|Cageman; 豪門夜宴|The Banquet; 何日君再來|Au Revoir, Mon Amour; 濟公|The Mad Monk; 花田囍事; 太極張三豐|Tai Chi Master; 金玉滿堂|The Chinese Feast; 色情男女|Viva Erotica; 旺角揸Fit人|Mongkok Story; 衝鋒隊怒火街頭|Big Bullet; 新上海灘|Shanghai Grand; 一個字頭的誕生|Too Many Ways to Be No. 1; 半生緣|Eighteen Springs; 野獸刑警|Beast Cops; 去年煙花特別多|The Longest Summer; 再見阿郎|Where a Good Man Goes; 黑俠|Black Mask; 秋月|Autumn Moon; 阮玲玉|Center Stage|Centre Stage; 黃飛鴻之三獅王爭霸|Once Upon a Time in China III; 倩女幽魂III道道道|A Chinese Ghost Story III; 東方三俠|The Heroic Trio; 新流星蝴蝶劍|Butterfly and Sword; 白髮魔女傳|The Bride with White Hair; 赤裸羔羊|Naked Killer; 天與地|Tian Di; 九一神鵰俠侶|Saviour of the Soul; 愛在別鄉的季節|Farewell China; 客途秋恨|Song of the Exile; 玻璃樽|Gorgeous; 表姐，你好嘢！|Her Fatal Ways; 夜半歌聲|The Phantom Lover; 金枝玉葉2|Who's the Woman, Who's the Man?; 宋家皇朝|The Soong Sisters; 流星語|The Kid; 千言萬語|Ordinary Heroes; 天水圍的日與夜|The Way We Are; 天水圍的夜與霧|Night and Fog; 文雀|Sparrow; 意外|Accident; 柔道龍虎榜|Throw Down; 早熟; 榴槤飄飄|Durian Durian; 孤男寡女|Needing You...; 瘦身男女|Love on a Diet; 鍾無艷|Wu Yen; 全職殺手|Fulltime Killer; 地下鐵|Sound of Colors; 決戰紫禁之巔|The Duel; 順流逆流|Time and Tide; 辣手回春|Help!!!; 我左眼見到鬼|My Left Eye Sees Ghosts; 百年好合|Love for All Seasons; 黑白道|On the Edge; 鬼域|Re-cycle; 父子|After This Our Exile; 跟蹤|Eye in the Sky; 老港正傳|Mr. Cinema; 每當變幻時; 麥兜響噹噹|McDull, Kung Fu Kindergarten; 餃子|Dumplings; 香港有個荷里活|Hollywood Hong Kong; 玻璃，少女|Glass Tears; 鐵三角|Triangle; 神鎗手|神槍手|Sniper; 復仇|Vengeance; 我老婆唔夠秤|My Wife Is 18; 戀之風景|Floating Landscape; 一個人的武林|Kung Fu Jungle; 救火英雄|As the Light Goes Out; 喜愛夜蒲|Lan Kwai Fong; 哪一天我們會飛|She Remembers, He Forgets; 骨妹|Lazy Hazy Crazy; 翠絲|Tracey; 媽媽的神奇小子|Zero to Hero; 流水落花|Lost Love; 從今以後|All Shall Be Well; 黃金花; 麥兜·我和我媽媽|McDull: Me & My Mum; 綫人|The Stool Pigeon; 維多利亞壹號|Dream Home; 奪命金|Life Without Principle; 毒戰|Drug War; 盲探|Blind Detective; G殺|G Affairs; 手捲煙|Hand Rolled Cigarette; 少年|May You Stay Forever Young; 憂鬱之島|Blue Island; 但願人長久|Fly Me to the Moon; 白日青春|The Sunny Side of the Street; 看我今天怎麼說|The Way We Talk; 爸爸|Papa; 富貴逼人|It's a Mad, Mad, Mad World"
    },
    {
      id: "film-80s",
      cat: "screen",
      zh: "講一套八十年代或之前嘅香港電影（1989年或以前上映）",
      q: "Name a Hong Kong film released in 1989 or earlier",
      gem: "七十二家房客",
      t1: "英雄本色|A Better Tomorrow; 倩女幽魂|A Chinese Ghost Story; 警察故事|Police Story; 精武門|Fist of Fury",
      t2: "唐山大兄|The Big Boss; 猛龍過江|The Way of the Dragon; 殭屍先生|Mr. Vampire; 賭神|God of Gamblers; 喋血雙雄|The Killer; 最佳拍檔|Aces Go Places; 秋天的童話|An Autumn's Tale|An Autumn Tale; 胭脂扣|Rouge; 監獄風雲|Prison on Fire; 醉拳|Drunken Master; A計劃|Project A; 英雄本色II|英雄本色2|A Better Tomorrow II",
      t3: "富貴逼人|It's a Mad, Mad, Mad World; 半斤八兩|The Private Eyes; 鬼馬雙星|Games Gamblers Play; 摩登保鑣|Security Unlimited; 賣身契|The Contract; 旺角卡門|As Tears Go By; 龍虎風雲|City on Fire; 投奔怒海|Boat People; 蛇形刁手|Snake in the Eagle's Shadow; 少林三十六房|The 36th Chamber of Shaolin; 龍爭虎鬥|Enter the Dragon; 死亡遊戲|Game of Death; 奇謀妙計五福星|五福星|Winners and Sinners; 福星高照|My Lucky Stars; 夏日福星|Twinkle, Twinkle Lucky Stars; 龍兄虎弟|Armour of God; 警察故事續集|警察故事2|Police Story 2; 精裝追女仔|The Romancing Star; 八星報喜|The Eighth Happiness; 開心鬼|Happy Ghost; 鬼打鬼|Encounters of the Spooky Kind; 刀馬旦|Peking Opera Blues; 阿郎的故事|All About Ah-Long; 英雄本色III|英雄本色3|A Better Tomorrow III; 奇蹟|Miracles|Mr. Canton and Lady Rose; 新蜀山劍俠|蜀山|Zu: Warriors from the Magic Mountain; 江湖情|Rich and Famous; 富貴列車|The Millionaires' Express",
      t4: "小生怕怕|Till Death Do Us Scare; 癲佬正傳|The Lunatics; 似水流年|Homecoming; 父子情|Father and Son; 傾城之戀|Love in a Fallen City; 瘋劫|The Secret; 胡越的故事|The Story of Woo Viet; 撞到正|The Spooky Bunch; 省港旗兵|Long Arm of the Law; 學校風雲|School on Fire; 龍的心|Heart of Dragon; 師弟出馬|The Young Master; 笑拳怪招|The Fearless Hyena; 五毒|Five Deadly Venoms; 天下第一拳|King Boxer|Five Fingers of Death; 獨臂刀|One-Armed Swordsman; 大醉俠|Come Drink with Me; 人在紐約|Full Moon in New York; 衛斯理傳奇|The Legend of Wisely; 等待黎明|Hong Kong 1941; 跳灰|Jumping Ash; 天才與白痴|The Last Message; 大軍閥|The Warlord; 愛奴|Intimate Confessions of a Chinese Courtesan; 倩女幽魂II人間道|倩女幽魂2|A Chinese Ghost Story II; 殭屍家族|Mr. Vampire II; 最佳拍檔大顯神通|Aces Go Places II; 開心鬼撞鬼|Happy Ghost II; 龍少爺|Dragon Lord; 烈火青春|Nomad; 邊緣人|Man on the Brink; 點指兵兵|Cops and Robbers; 蝶變|The Butterfly Murders; 第一類型危險|Dangerous Encounters of the First Kind; 愛殺|Love Massacre; 半邊人|Ah Ying; 法外情|The Unwritten Law; 七十二家房客|The House of 72 Tenants"
    },
    {
      id: "film-1990s",
      cat: "screen",
      zh: "講一套九十年代香港電影（1990–1999年上映）",
      q: "Name a Hong Kong film released 1990–1999",
      gem: "籠民",
      t1: "賭聖|All for the Winner; 逃學威龍|Fight Back to School; 唐伯虎點秋香|Flirting Scholar; 大話西遊|月光寶盒|仙履奇緣|A Chinese Odyssey; 食神|The God of Cookery",
      t2: "古惑仔|古惑仔之人在江湖|Young and Dangerous; 黃飛鴻|Once Upon a Time in China; 甜蜜蜜|Comrades: Almost a Love Story; 重慶森林|Chungking Express; 九品芝麻官|Hail the Judge; 國產凌凌漆|From Beijing with Love; 審死官|Justice, My Foot!; 家有囍事|All's Well, Ends Well; 喜劇之王|King of Comedy; 鹿鼎記|Royal Tramp; 東方不敗|笑傲江湖II東方不敗|Swordsman II; 新不了情|C'est la vie, mon chéri; 阿飛正傳|Days of Being Wild; 天若有情|A Moment of Romance; 賭俠|God of Gamblers II; 賭神2|God of Gamblers Return",
      t3: "整蠱專家|Tricky Brains; 情聖|The Magnificent Scoundrels; 新精武門1991|Fist of Fury 1991; 逃學威龍2|Fight Back to School II; 武狀元蘇乞兒|King of Beggars; 鹿鼎記II神龍教|鹿鼎記2|Royal Tramp II; 破壞之王|Love on Delivery; 大內密探零零發|Forbidden City Cop; 算死草|Lawyer Lawyer; 行運一條龍|The Lucky Guy; 千王之王2000|The Tricky Master; 東成西就|The Eagle Shooting Heroes; 東邪西毒|Ashes of Time; 墮落天使|Fallen Angels; 春光乍洩|Happy Together; 辣手神探|Hard Boiled; 縱橫四海|Once a Thief; 喋血街頭|Bullet in the Head; 跛豪|To Be Number One; 五億探長雷洛傳|雷洛傳|Lee Rock; 新龍門客棧|New Dragon Gate Inn; 青蛇|Green Snake; 笑傲江湖|Swordsman; 新難兄難弟|He Ain't Heavy, He's My Father; 金枝玉葉|He's a Woman, She's a Man; 女人四十|Summer Snow; 香港製造|Made in Hong Kong; 玻璃之城|City of Glass; 風雲雄霸天下|The Storm Riders; 古惑仔2之猛龍過江|古惑仔2|Young and Dangerous 2; 古惑仔3之隻手遮天|古惑仔3|Young and Dangerous 3; 警察故事III超級警察|警察故事3|Police Story 3: Super Cop|Supercop; 醉拳II|醉拳2|Drunken Master II; 紅番區|Rumble in the Bronx; 黃飛鴻之二男兒當自強|黃飛鴻2|Once Upon a Time in China II; 方世玉|Fong Sai-yuk|The Legend of Fong Sai-yuk",
      t4: "精武英雄|Fist of Legend; 百變星君|Sixty Million Dollar Man; 回魂夜|Out of the Dark; 大富之家|It's a Wonderful Life; 92黑玫瑰對黑玫瑰|92 Legendary La Rose Noire; 八仙飯店之人肉叉燒包|人肉叉燒包|The Untold Story; 鎗火|槍火|The Mission; 暗花|The Longest Nite; 我是誰|Who Am I?; 中華英雄|A Man Called Hero; 豪門夜宴|The Banquet; 何日君再來|Au Revoir, Mon Amour; 濟公|The Mad Monk; 花田囍事; 太極張三豐|Tai Chi Master; 金玉滿堂|The Chinese Feast; 色情男女|Viva Erotica; 旺角揸Fit人|Mongkok Story; 衝鋒隊怒火街頭|Big Bullet; 新上海灘|Shanghai Grand; 一個字頭的誕生|Too Many Ways to Be No. 1; 半生緣|Eighteen Springs; 非常突然|Expect the Unexpected; 野獸刑警|Beast Cops; 去年煙花特別多|The Longest Summer; 細路祥|Little Cheung; 再見阿郎|Where a Good Man Goes; 黑俠|Black Mask; 秋月|Autumn Moon; 阮玲玉|Center Stage|Centre Stage; 黃飛鴻之三獅王爭霸|Once Upon a Time in China III; 倩女幽魂III道道道|A Chinese Ghost Story III; 東方三俠|The Heroic Trio; 新流星蝴蝶劍|Butterfly and Sword; 白髮魔女傳|The Bride with White Hair; 赤裸羔羊|Naked Killer; 天與地|Tian Di; 九一神鵰俠侶|Saviour of the Soul; 愛在別鄉的季節|Farewell China; 客途秋恨|Song of the Exile; 玻璃樽|Gorgeous; 表姐，你好嘢！|Her Fatal Ways; 夜半歌聲|The Phantom Lover; 金枝玉葉2|Who's the Woman, Who's the Man?; 宋家皇朝|The Soong Sisters; 流星語|The Kid; 千言萬語|Ordinary Heroes; 籠民|Cageman"
    },
    {
      id: "film-2000s",
      cat: "screen",
      zh: "講一套二千年代香港電影（2000–2009年上映）",
      q: "Name a Hong Kong film released 2000–2009",
      gem: "天水圍的日與夜",
      t1: "無間道|Infernal Affairs; 少林足球|Shaolin Soccer; 功夫|Kung Fu Hustle; 葉問|Ip Man",
      t2: "花樣年華|In the Mood for Love; 麥兜故事|My Life as McDull|McDull; 2046; 新警察故事|New Police Story; 頭文字D|Initial D; 黑社會|Election; 金雞|Golden Chicken; 無間道II|無間道2|Infernal Affairs II; 無間道III終極無間|無間道3|Infernal Affairs III; 黑社會以和為貴|黑社會2|Election 2|Triad Election; 金雞2|Golden Chicken 2; 殺破狼|SPL|Kill Zone",
      t3: "龍虎門|Dragon Tiger Gate; 十月圍城|Bodyguards and Assassins; 長江7號|長江七號|CJ7; 喜馬拉亞星|Himalaya Singh; 大隻佬|Running on Karma; 男人四十|July Rhapsody; 嚦咕嚦咕新年財|Fat Choi Spirit; 見鬼|The Eye; 門徒|Protégé; 神探|Mad Detective; 放．逐|Exiled; PTU; 導火綫|Flash Point; 新宿事件|Shinjuku Incident; 竊聽風雲|Overheard; 證人|The Beast Stalker; 千機變|The Twins Effect; 新紮師妹|Love Undercover; 河東獅吼|Lion Roars; 大事件|Breaking News; 情癲大聖|A Chinese Tall Story; 傷城|Confession of Pain; 鎗王|槍王|Double Tap; 麥兜菠蘿油|McDull, Prince de la Bun; 無限復活|Second Time Around; 忘不了|Lost in Time; 江湖|Jiang Hu; 雙雄|Heroic Duo",
      t4: "老鼠愛上貓|Cat and Mouse; 魔幻廚房|Magic Kitchen; 公主復仇記|Beyond Our Ken; 保持通話|Connected; 天水圍的夜與霧|Night and Fog; 文雀|Sparrow; 意外|Accident; 柔道龍虎榜|Throw Down; 早熟; 榴槤飄飄|Durian Durian; 孤男寡女|Needing You...; 瘦身男女|Love on a Diet; 鍾無艷|Wu Yen; 全職殺手|Fulltime Killer; 地下鐵|Sound of Colors; 決戰紫禁之巔|The Duel; 順流逆流|Time and Tide; 辣手回春|Help!!!; 我左眼見到鬼|My Left Eye Sees Ghosts; 百年好合|Love for All Seasons; 黑白道|On the Edge; 鬼域|Re-cycle; 父子|After This Our Exile; 跟蹤|Eye in the Sky; 老港正傳|Mr. Cinema; 每當變幻時; 麥兜響噹噹|McDull, Kung Fu Kindergarten; 餃子|Dumplings; 香港有個荷里活|Hollywood Hong Kong; 玻璃，少女|Glass Tears; 鐵三角|Triangle; 神鎗手|神槍手|Sniper; 復仇|Vengeance; 我老婆唔夠秤|My Wife Is 18; 戀之風景|Floating Landscape; 天水圍的日與夜|The Way We Are"
    },
    {
      id: "film-2010s",
      cat: "screen",
      zh: "講一套2010年至今嘅香港電影（2010年或之後上映）",
      q: "Name a Hong Kong film released 2010 or later",
      gem: "窄路微塵",
      t1: "葉問2|Ip Man 2; 歲月神偷|Echoes of the Rainbow; 桃姐|A Simple Life; 寒戰|Cold War",
      t2: "一代宗師|The Grandmaster; 志明與春嬌|Love in a Puff; 狂舞派|The Way We Dance; 毒舌大狀|A Guilty Conscience; 九龍城寨之圍城|Twilight of the Warriors: Walled In|Twilight of the Warriors; 破．地獄|The Last Dance; 拆彈專家|Shock Wave; 一念無明|Mad World; 十年|Ten Years; 逆流大叔|Men on the Dragon; 淪落人|Still Human",
      t3: "打擂台|Gallants; 竊聽風雲2|Overheard 2; 竊聽風雲3|Overheard 3; 寒戰II|寒戰2|Cold War 2; 低俗喜劇|Vulgaria; 春嬌與志明|Love in the Buff; 掃毒|The White Storm; 葉問3|Ip Man 3; 葉問4完結篇|葉問4|Ip Man 4: The Finale|Ip Man 4; 葉問外傳：張天志|葉問外傳|Master Z: Ip Man Legacy; 踏血尋梅|Port of Call; 樹大招風|Trivisa; 點五步|Weeds on Fire; 麥路人|I'm Livin' It; 叔．叔|Suk Suk; 幻愛|Beyond the Dream; 金都|My Prince Edward; 濁水漂流|Drifting; 智齒|Limbo; 梅艷芳|Anita; 明日戰記|Warriors of Future; 正義迴廊|The Sparring Partner; 飯戲攻心|Table for Six; 阿媽有咗第二個|Mama's Affair; 白日之下|In Broad Daylight; 年少日記|Time Still Turns the Pages",
      t4: "填詞L|Lyricist Wannabe; 掃毒2天地對決|掃毒2|The White Storm 2: Drug Lords; 怒火|Raging Fire; 追龍|Chasing the Dragon; 無雙|Project Gutenberg; 殺破狼II|殺破狼2|SPL II: A Time for Consequences; 激戰|Unbeatable; 拆彈專家2|Shock Wave 2; 一個人的武林|Kung Fu Jungle; 救火英雄|As the Light Goes Out; 喜愛夜蒲|Lan Kwai Fong; 哪一天我們會飛|She Remembers, He Forgets; 骨妹|Lazy Hazy Crazy; 翠絲|Tracey; 媽媽的神奇小子|Zero to Hero; 流水落花|Lost Love; 從今以後|All Shall Be Well; 黃金花; 麥兜·我和我媽媽|McDull: Me & My Mum; 綫人|The Stool Pigeon; 維多利亞壹號|Dream Home; 奪命金|Life Without Principle; 毒戰|Drug War; 盲探|Blind Detective; G殺|G Affairs; 手捲煙|Hand Rolled Cigarette; 少年|May You Stay Forever Young; 憂鬱之島|Blue Island; 但願人長久|Fly Me to the Moon; 白日青春|The Sunny Side of the Street; 看我今天怎麼說|The Way We Talk; 爸爸|Papa; 窄路微塵|The Narrow Road"
    },
    {
      id: "screen-director",
      cat: "screen",
      zh: "講一個香港電影導演",
      q: "Name a Hong Kong film director",
      gem: "關錦鵬",
      t1: "王家衛|Wong Kar-wai|WKW; 周星馳|星爺|Stephen Chow; 吳宇森|John Woo; 徐克|Tsui Hark",
      t2: "杜琪峯|Johnnie To|Johnny To; 成龍|Jackie Chan; 許鞍華|Ann Hui; 陳可辛|Peter Chan|Peter Ho-sun Chan; 劉偉強|Andrew Lau; 麥兆輝|Alan Mak; 林嶺東|Ringo Lam; 王晶|Wong Jing; 洪金寶|Sammo Hung; 陳果|Fruit Chan; 爾冬陞|Derek Yee; 彭浩翔|Pang Ho-cheung|Edmond Pang; 葉偉信|Wilson Yip",
      t3: "林超賢|Dante Lam; 陳木勝|Benny Chan; 許冠文|Michael Hui; 韋家輝|Wai Ka-fai; 莊文強|Felix Chong; 張婉婷|Mabel Cheung; 羅啟銳|Alex Law; 劉家良|Lau Kar-leung; 張徹|Chang Cheh; 胡金銓|King Hu; 楚原|Chor Yuen; 李翰祥|Li Han-hsiang; 邱禮濤|Herman Yau; 劉鎮偉|Jeffrey Lau; 李力持|Lee Lik-chi; 鄭保瑞|Soi Cheang; 曾國祥|Derek Tsang; 袁和平|Yuen Woo-ping; 唐季禮|Stanley Tong; 陳嘉上|Gordon Chan; 黃精甫|Wong Ching-po; 譚家明|Patrick Tam; 嚴浩|Yim Ho; 于仁泰|Ronny Yu; 程小東|Ching Siu-tung; 張之亮|Jacob Cheung; 谷德昭|Vincent Kok; 葉念琛|Patrick Kong; 麥當雄|Johnny Mak; 馬偉豪|Joe Ma",
      t4: "陳德森|Teddy Chan; 李仁港|Daniel Lee; 張堅庭|Alfred Cheung; 高志森|Clifton Ko; 葉偉民|Raymond Yip; 翁子光|Philip Yung; 黃百鳴|Raymond Wong; 曾志偉|Eric Tsang; 劉國昌|Lawrence Ah Mon|Lawrence Lau; 方育平|Allen Fong; 黃進|Wong Chun; 陳小娟|Oliver Chan; 黃綺琳|Norris Wong; 李駿碩|Jun Li; 陳茂賢|Anselm Chan; 卓亦謙|Nick Cheuk; 吳煒倫|Jack Ng; 黃修平|Adam Wong; 周冠威|Kiwi Chow; 歐文傑|Jevons Au; 郭子健|Derek Kwok; 麥曦茵|Heiward Mak; 楊曜愷|Ray Yeung; 林森|Lam Sum; 梁樂民|Longman Leung; 黃泰來|Taylor Wong; 章國明|Alex Cheung; 梁普智|Leong Po-chih; 舒琪|Shu Kei; 文雋|Manfred Wong; 霍耀良|Clarence Fok; 陳慶嘉|Chan Hing-ka; 秦小珍|Janet Chun; 羅永昌|Law Wing-cheong; 游乃海|Yau Nai-hoi; 麥浚龍|Juno Mak; 吳思遠|Ng See-yuen; 程剛|Cheng Kang; 何夢華|Ho Meng-hua; 關錦鵬|Stanley Kwan"
    },
    {
      id: "screen-comedian",
      cat: "screen",
      zh: "講一個香港諧星或者棟篤笑演員",
      q: "Name a Hong Kong comedian or comedy actor",
      gem: "梁醒波",
      t1: "周星馳|星爺|Stephen Chow; 黃子華|子華神|Dayo Wong",
      t2: "吳孟達|達叔|Ng Man-tat; 許冠文|Michael Hui; 吳君如|Sandra Ng; 曾志偉|Eric Tsang; 鄭中基|Ronald Cheng; 張達明|Cheung Tat-ming; 林海峰|Jan Lamb",
      t3: "葛民輝|Eric Kot; 詹瑞文|Jim Chim; 阮兆祥|Louis Yuen; 王祖藍|Wong Cho-lam; 許冠英|Ricky Hui; 陳百祥|阿叻|Natalis Chan; 毛舜筠|Teresa Mo; 沈殿霞|肥肥|Lydia Shum; 歐陽震華|Bobby Au-yeung; 林盛斌|Bob Lam; 苑瓊丹|Yuen King-tan; 杜汶澤|Chapman To; 羅家英|Law Kar-ying; 田啟文|Tin Kai-man; 林子聰|Lam Chi-chung; 鄭則仕|Kent Cheng; 鄭丹瑞|旦哥|Lawrence Cheng",
      t4: "新馬師曾|新馬仔|Sun Ma Sze Tsang; 吳耀漢|Richard Ng; 馮淬帆|Fung Tsui-fan; 岑建勳|John Shum; 黃百鳴|Raymond Wong; 劉以達|Tats Lau; 谷德昭|Vincent Kok; 森美|Sammy Leung|Sammy; 盧海鵬|Lo Hoi-pang; 張衛健|Dicky Cheung; 林日曦|Lam Yat-hei; 朱咪咪|Chu Mi-mi; 黃一飛|Wong Yat-fei; 卓韻芝|Cheuk Wan-chi; 廖偉雄|Liu Wai-hung; 林雪|Lam Suet; 午馬|Wu Ma; 鄧寄塵|Tang Kei-chan; 譚炳文|Tam Bing-man; 李健仁|如花|Lee Kin-yan; 鄭君綿|Cheng Kwan-min; 伊秋水; 梁醒波|波叔|Leung Sing-por"
    },
    {
      id: "screen-martialarts",
      cat: "screen",
      zh: "講一個香港武打／功夫片明星",
      q: "Name a Hong Kong martial-arts film star",
      gem: "茅瑛",
      t1: "李小龍|Bruce Lee; 成龍|Jackie Chan; 李連杰|Jet Li",
      t2: "甄子丹|Donnie Yen; 洪金寶|Sammo Hung; 元彪|Yuen Biao; 楊紫瓊|Michelle Yeoh; 劉家輝|Gordon Liu; 狄龍|Ti Lung; 姜大衛|David Chiang; 王羽|Jimmy Wang Yu|Jimmy Wang",
      t3: "林正英|Lam Ching-ying; 趙文卓|Vincent Zhao; 謝霆鋒|Nicholas Tse; 林青霞|Brigitte Lin; 惠英紅|Kara Hui|Kara Wai; 鄭佩佩|Cheng Pei-pei; 傅聲|Alexander Fu Sheng|Fu Sheng; 陳觀泰|Chen Kuan-tai; 羅烈|Lo Lieh; 元華|Yuen Wah; 元秋|Yuen Qiu; 錢小豪|Chin Siu-ho; 梁小龍|Bruce Leung; 楊麗菁|Cynthia Khan; 劉家良|Lau Kar-leung; 袁和平|Yuen Woo-ping; 李賽鳳|Moon Lee; 胡慧中|Sibelle Hu",
      t4: "熊欣欣|Hung Yan-yan; 錢嘉樂|Chin Ka-lok; 樊少皇|Fan Siu-wong; 徐少強|Tsui Siu-keung; 陳惠敏|Chan Wai-man; 梁家仁|Leung Kar-yan; 爾冬陞|Derek Yee; 苗可秀|Nora Miao; 午馬|Wu Ma; 林國斌|Ben Lam; 盧惠光|Billy Chow; 黃家達|Carter Wong; 狄威|Dick Wei; 劉家榮|Lau Kar-wing; 小侯|Hsiao Hou; 孟元文|Meng Yuen-man; 郭追|Philip Kwok|Kuo Chui; 鹿峰|Lu Feng; 江生|Chiang Sheng; 羅莽|Lo Mang; 孫建|Sun Chien; 茅瑛|Angela Mao"
    }
  ]
};
