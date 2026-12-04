/* 冷門王 Lang Mun Wong — question data.
 *
 * HOW TO ADD / EDIT A QUESTION
 *  - `;` separates answers, `|` separates aliases of ONE answer.
 *  - Write the Chinese name first and the English name as the first Latin alias:
 *      "維多利亞公園|維園|Victoria Park"  is shown as  "維多利亞公園 Victoria Park".
 *  - t1 = 大路 Mainstream (10) · t2 = 識少少 Know-a-bit (30) · t3 = 冷門 Niche (60) · t4 = 超冷門 Ultra-niche (85)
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
    { id: "places",    name: "地方 Places",              zh: "地方",   en: "Places",            icon: "🗺️" },
    { id: "transport", name: "交通 Transport & MTR",     zh: "交通",   en: "Transport & MTR",   icon: "🚇" },
    { id: "nature",    name: "大自然 Nature",            zh: "大自然", en: "Nature",            icon: "🌿" },
    { id: "food",      name: "食 Food",                  zh: "食",     en: "Food",              icon: "🥢" },
    { id: "life",      name: "生活 Daily life & slang",  zh: "生活",   en: "Daily life & slang", icon: "🏙️" },
    { id: "music",     name: "音樂 Music",               zh: "音樂",   en: "Music",             icon: "🎤" },
    { id: "screen",    name: "影視 Film & TV",           zh: "影視",   en: "Film & TV",         icon: "🎬" }
  ],

  questions: [

    /* ============================== 地方 PLACES ============================== */
    {
      id: "places-landmark", cat: "places",
      zh: "講一個香港地標或景點", q: "Name a Hong Kong landmark or attraction",
      gem: "怡和午炮",
      t1: `太平山頂|山頂|太平山|The Peak|Victoria Peak; 天星小輪|天星碼頭|Star Ferry|Star Ferry Pier;
        維多利亞港|維港|Victoria Harbour|Victoria Harbor; 天壇大佛|大佛|Tian Tan Buddha|Big Buddha;
        星光大道|Avenue of Stars; 尖沙咀鐘樓|鐘樓|前九廣鐵路鐘樓|Clock Tower|TST Clock Tower;
        海洋公園|Ocean Park; 香港迪士尼樂園|迪士尼|迪士尼樂園|Hong Kong Disneyland|Disneyland|Disney;
        國際金融中心|國金|IFC|International Finance Centre; 蘭桂坊|Lan Kwai Fong|LKF;
        黃大仙祠|黃大仙廟|嗇色園|Wong Tai Sin Temple|Sik Sik Yuen; 金紫荊廣場|金紫荊|Golden Bauhinia Square|Golden Bauhinia;
        香港會議展覽中心|會展|會議展覽中心|Hong Kong Convention and Exhibition Centre|HKCEC|Convention Centre;
        山頂纜車|Peak Tram`,
      t2: `中銀大廈|中銀|中國銀行大廈|Bank of China Tower|BOC Tower; 環球貿易廣場|ICC|International Commerce Centre;
        昂坪360|昂坪纜車|Ngong Ping 360|Ngong Ping Cable Car; 寶蓮寺|寶蓮禪寺|Po Lin Monastery;
        青馬大橋|青馬橋|Tsing Ma Bridge; 獅子山|Lion Rock; 廟街|Temple Street|Temple Street Night Market;
        女人街|通菜街|Ladies' Market|Ladies Market|Tung Choi Street; 大澳|Tai O|Tai O Fishing Village;
        中環摩天輪|摩天輪|香港摩天輪|Hong Kong Observation Wheel|Observation Wheel|Ferris Wheel; 凌霄閣|Peak Tower;
        港珠澳大橋|Hong Kong-Zhuhai-Macao Bridge|Hong Kong Zhuhai Macau Bridge|HZMB;
        中環至半山自動扶梯|半山扶手電梯|半山電梯|Mid-Levels Escalator|Central-Mid-Levels Escalator;
        香港文化中心|文化中心|Hong Kong Cultural Centre|Cultural Centre; 香港太空館|太空館|Hong Kong Space Museum|Space Museum;
        半島酒店|The Peninsula|Peninsula Hotel; 文武廟|Man Mo Temple; 車公廟|Che Kung Temple; 志蓮淨苑|Chi Lin Nunnery;
        天際100|Sky100|Sky 100; 時代廣場|Times Square; 滙豐總行大廈|滙豐大廈|HSBC Building|HSBC Main Building|HSBC Headquarters;
        重慶大廈|Chungking Mansions; 赤柱|Stanley; 淺水灣|Repulse Bay; 大館|Tai Kwun; 西九文化區|西九|West Kowloon Cultural District|West Kowloon;
        M+|M+博物館|M Plus|Mplus; 香港故宮文化博物館|香港故宮|故宮|Hong Kong Palace Museum|Palace Museum`,
      t3: `鯉魚門|Lei Yue Mun; 九龍寨城公園|九龍城寨公園|寨城公園|Kowloon Walled City Park; 南蓮園池|Nan Lian Garden;
        香港大球場|大球場|Hong Kong Stadium; 啟德體育園|啟德主場館|Kai Tak Sports Park|Kai Tak Stadium;
        跑馬地馬場|Happy Valley Racecourse; 沙田馬場|Sha Tin Racecourse; 美利樓|Murray House;
        1881|1881 Heritage|前水警總部|Former Marine Police Headquarters; 彩虹邨|Choi Hung Estate;
        怪獸大廈|益昌大廈|海山樓|Monster Building|Yick Cheong Building; 花墟|Flower Market;
        雀鳥花園|雀仔街|Bird Garden|Yuen Po Street Bird Garden; 金魚街|Goldfish Market|Goldfish Street;
        波鞋街|Sneakers Street|Fa Yuen Street; 終審法院大樓|終審法院|舊立法會大樓|Court of Final Appeal|Old Supreme Court Building;
        元創方|PMQ; 香港歷史博物館|歷史博物館|Hong Kong Museum of History|Museum of History;
        香港科學館|科學館|Hong Kong Science Museum|Science Museum; 香港藝術館|藝術館|Hong Kong Museum of Art|Museum of Art;
        力寶中心|Lippo Centre; 中環街市|Central Market; 香港仔避風塘|Aberdeen Typhoon Shelter;
        珍寶海鮮舫|珍寶|Jumbo Floating Restaurant|Jumbo; 香港大會堂|大會堂|Hong Kong City Hall|City Hall;
        皇后像廣場|Statue Square`,
      t4: `怡和午炮|午炮|Noonday Gun; 美荷樓|Mei Ho House; 茶具文物館|Flagstaff House Museum of Tea Ware|Flagstaff House;
        香港動植物公園|兵頭花園|Hong Kong Zoological and Botanical Gardens|Zoological and Botanical Gardens;
        景賢里|King Yin Lei; 甘棠第|孫中山紀念館|Kom Tong Hall|Dr Sun Yat-sen Museum; 蓮花宮|Lin Fa Kung;
        宋王臺|宋王臺花園|Sung Wong Toi Garden|Sung Wong Toi; 舊灣仔郵政局|Old Wan Chai Post Office;
        藍屋|Blue House; 雷生春|Lui Seng Chun`
    },
    {
      id: "places-island", cat: "places",
      zh: "講一個香港嘅島嶼", q: "Name an island in Hong Kong",
      gem: "東平洲", strip: ["islands", "island", "島"],
      t1: `香港島|港島|Hong Kong Island|HK Island; 大嶼山|大嶼|Lantau Island|Lantau; 南丫島|Lamma Island|Lamma;
        長洲|Cheung Chau`,
      t2: `坪洲|Peng Chau; 青衣|Tsing Yi; 馬灣|Ma Wan; 鴨脷洲|Ap Lei Chau; 赤鱲角|Chek Lap Kok; 蒲台島|Po Toi`,
      t3: `塔門|Tap Mun|Grass Island; 吉澳|Kat O|Crooked Island; 橋咀洲|橋咀|Kiu Tsui Chau|Sharp Island;
        鹽田梓|Yim Tin Tsai; 東龍洲|Tung Lung Chau|Tung Lung Island; 滘西洲|Kau Sai Chau; 喜靈洲|Hei Ling Chau;
        昂船洲|Stonecutters Island|Stonecutters`,
      t4: `東平洲|平洲|Tung Ping Chau|Ping Chau; 石鼓洲|Shek Kwu Chau; 索罟群島|Soko Islands|Soko; 大鴉洲|Tai A Chau;
        小鴉洲|Siu A Chau; 果洲群島|Ninepin Group|Ninepins; 鴨洲|Ap Chau; 赤洲|Port Island; 周公島|Sunshine Island;
        交椅洲|Kau Yi Chau; 青洲|Green Island; 馬屎洲|Ma Shi Chau; 往灣洲|Wong Wan Chau`
    },
    {
      id: "places-park", cat: "places",
      zh: "講一個市區公園或者花園（郊野公園除外）", q: "Name a city park or garden in HK (not a country park)",
      gem: "卜公花園", strip: ["park", "公園"],
      t1: `維多利亞公園|維園|Victoria Park; 九龍公園|Kowloon Park; 香港公園|Hong Kong Park; 香港濕地公園|濕地公園|Hong Kong Wetland Park|Wetland Park`,
      t2: `香港動植物公園|動植物公園|兵頭花園|Hong Kong Zoological and Botanical Gardens|Botanical Gardens|Zoological and Botanical Gardens;
        九龍寨城公園|寨城公園|Kowloon Walled City Park; 沙田公園|Sha Tin Park; 屯門公園|Tuen Mun Park; 添馬公園|Tamar Park;
        南蓮園池|Nan Lian Garden; 大埔海濱公園|Tai Po Waterfront Park; 荔枝角公園|Lai Chi Kok Park`,
      t3: `鰂魚涌公園|Quarry Bay Park; 摩士公園|Morse Park; 中山紀念公園|Sun Yat Sen Memorial Park; 天水圍公園|Tin Shui Wai Park;
        遮打花園|Chater Garden; 西九藝術公園|藝術公園|Art Park|West Kowloon Art Park; 青衣公園|Tsing Yi Park;
        城門谷公園|Shing Mun Valley Park; 荃灣公園|Tsuen Wan Park; 元朗公園|Yuen Long Park; 北區公園|North District Park;
        馬鞍山公園|Ma On Shan Park; 啟德跑道公園|跑道公園|Kai Tak Runway Park`,
      t4: `卜公花園|Blake Garden; 蒲崗村道公園|Po Kong Village Road Park; 卑路乍灣公園|Belcher Bay Park; 石硤尾公園|Shek Kip Mei Park;
        深水埗公園|Sham Shui Po Park; 柴灣公園|Chai Wan Park; 鯉魚門公園|Lei Yue Mun Park`
    },
    {
      id: "places-beach", cat: "places",
      zh: "講一個香港泳灘", q: "Name a beach in Hong Kong",
      gem: "蘆鬚城", strip: ["beach", "泳灘", "海灘"],
      t1: `淺水灣|Repulse Bay; 石澳|Shek O; 深水灣|Deep Water Bay; 赤柱正灘|赤柱|Stanley Main Beach|Stanley`,
      t2: `大浪灣|Big Wave Bay; 銀線灣|Silverstrand|Silver Strand; 清水灣第一灣|清水灣一灣|Clear Water Bay First Beach;
        清水灣第二灣|清水灣二灣|Clear Water Bay Second Beach; 黃金泳灘|黃金|Golden Beach; 長沙|長沙灘|Cheung Sha;
        長洲東灣|東灣|Cheung Chau Tung Wan|Tung Wan; 中灣|Middle Bay; 南灣|South Bay`,
      t3: `大浪西灣|西灣|Tai Long Sai Wan|Sai Wan; 咸田灣|咸田|Ham Tin; 大灣|Tai Wan; 塘福|Tong Fuk; 貝澳|Pui O;
        銀礦灣|梅窩|Silver Mine Bay|Mui Wo; 洪聖爺灣|洪聖爺|Hung Shing Yeh; 觀音灣|Kwun Yam Wan; 麗都灣|Lido;
        汀九灣|汀九|Ting Kau; 蝴蝶灣|Butterfly Beach; 舂坎角|Chung Hom Kok; 聖士提反灣|St. Stephen's Beach|St Stephen's;
        浪茄|浪茄灣|Long Ke`,
      t4: `蘆鬚城|Lo So Shing; 近水灣|Approach Beach; 馬灣東灣|Ma Wan Tung Wan; 加多利灣|Kadoorie Beach;
        青山灣|Castle Peak Beach; 舊咖啡灣|Old Cafeteria Beach; 新咖啡灣|New Cafeteria Beach`
    },
    {
      id: "places-hike", cat: "places",
      zh: "講一座香港山峰或者一條行山徑", q: "Name a hill, peak or hiking trail in Hong Kong",
      gem: "釣魚翁", strip: ["trail", "徑"],
      t1: `獅子山|Lion Rock; 太平山|扯旗山|山頂|Victoria Peak|The Peak; 大帽山|Tai Mo Shan; 龍脊|Dragon's Back;
        鳳凰山|Lantau Peak|Fung Wong Shan; 麥理浩徑|MacLehose Trail`,
      t2: `馬鞍山|Ma On Shan; 飛鵝山|Kowloon Peak|Fei Ngo Shan; 八仙嶺|Pat Sin Leng; 大東山|Sunset Peak;
        衛奕信徑|Wilson Trail; 港島徑|Hong Kong Trail; 鳳凰徑|Lantau Trail; 筆架山|Beacon Hill; 青山|Castle Peak`,
      t3: `蚺蛇尖|Sharp Peak; 針山|Needle Hill; 草山|Grassy Hill; 大刀屻|Tai To Yan; 柏架山|Mount Parker;
        畢拿山|Mount Butler; 渣甸山|Jardine's Lookout; 紫羅蘭山|Violet Hill; 孖崗山|The Twins; 大老山|Tate's Cairn;
        西高山|High West; 摩星嶺|Mount Davis; 盧吉道|Lugard Road; 金督馳馬徑|Sir Cecil's Ride; 布力徑|Black's Link;
        寶雲道|Bowen Road; 慈雲山|Tsz Wan Shan`,
      t4: `釣魚翁|High Junk Peak; 雞公山|Kai Kung Shan; 歌賦山|Mount Gough; 奇力山|Mount Kellett; 聶高信山|Mount Nicholson;
        黃牛山|Buffalo Hill; 二東山|Yi Tung Shan; 蓮花山|Lin Fa Shan; 夏力道|Harlech Road`
    },
    {
      id: "places-district", cat: "places",
      zh: "講出香港十八區其中一區", q: "Name one of Hong Kong's 18 districts",
      gem: "葵青", strip: ["district", "區"],
      t1: `灣仔|Wan Chai; 沙田|Sha Tin|Shatin; 觀塘|Kwun Tong; 元朗|Yuen Long; 屯門|Tuen Mun; 荃灣|Tsuen Wan;
        深水埗|Sham Shui Po|SSP; 黃大仙|Wong Tai Sin`,
      t2: `油尖旺|Yau Tsim Mong|YTM; 九龍城|Kowloon City; 大埔|Tai Po; 西貢|Sai Kung; 東區|Eastern|East;
        南區|Southern|South; 北區|North|Northern`,
      t3: `中西區|Central and Western|Central & Western; 離島|Islands|Island`,
      t4: `葵青|Kwai Tsing`
    },
    {
      id: "places-area", cat: "places",
      zh: "講一個香港地區（街坊叫得出嘅地方名）", q: "Name a Hong Kong neighbourhood or area",
      gem: "打鼓嶺",
      t1: `旺角|Mong Kok|Mongkok|MK; 銅鑼灣|Causeway Bay|CWB; 尖沙咀|尖沙嘴|Tsim Sha Tsui|TST; 中環|Central; 灣仔|Wan Chai;
        油麻地|Yau Ma Tei|YMT; 深水埗|Sham Shui Po|SSP; 沙田|Sha Tin|Shatin; 荃灣|Tsuen Wan; 元朗|Yuen Long; 屯門|Tuen Mun;
        觀塘|Kwun Tong; 將軍澳|Tseung Kwan O|TKO; 西貢|Sai Kung; 大埔|Tai Po; 太子|Prince Edward; 北角|North Point`,
      t2: `九龍城|Kowloon City; 土瓜灣|To Kwa Wan; 紅磡|Hung Hom; 何文田|Ho Man Tin; 九龍塘|Kowloon Tong; 黃大仙|Wong Tai Sin;
        鑽石山|Diamond Hill; 彩虹|Choi Hung; 牛頭角|Ngau Tau Kok; 藍田|Lam Tin; 油塘|Yau Tong; 坑口|Hang Hau; 大圍|Tai Wai;
        火炭|Fo Tan; 馬鞍山|Ma On Shan; 粉嶺|Fanling; 上水|Sheung Shui; 天水圍|Tin Shui Wai; 葵涌|Kwai Chung; 青衣|Tsing Yi;
        東涌|Tung Chung; 赤柱|Stanley; 香港仔|Aberdeen; 鴨脷洲|Ap Lei Chau; 堅尼地城|堅城|Kennedy Town|K Town;
        西環|Sai Wan; 西營盤|Sai Ying Pun|SYP; 上環|Sheung Wan; 金鐘|Admiralty; 跑馬地|Happy Valley; 天后|Tin Hau;
        鰂魚涌|Quarry Bay; 太古|Tai Koo|Taikoo; 筲箕灣|Shau Kei Wan; 柴灣|Chai Wan; 長沙灣|Cheung Sha Wan;
        荔枝角|Lai Chi Kok; 美孚|Mei Foo; 佐敦|Jordan; 大角咀|Tai Kok Tsui; 半山|Mid-Levels|Mid Levels; 山頂|The Peak;
        淺水灣|Repulse Bay; 薄扶林|Pok Fu Lam; 樂富|Lok Fu; 慈雲山|Tsz Wan Shan; 新蒲崗|San Po Kong; 啟德|Kai Tak`,
      t3: `石硤尾|Shek Kip Mei; 橫頭磡|Wang Tau Hom; 牛池灣|Ngau Chi Wan; 秀茂坪|Sau Mau Ping; 鯉魚門|Lei Yue Mun;
        調景嶺|Tiu Keng Leng; 寶琳|Po Lam; 康城|日出康城|LOHAS Park; 清水灣|Clear Water Bay; 大坑|Tai Hang;
        炮台山|Fortress Hill; 西灣河|Sai Wan Ho; 杏花邨|Heng Fa Chuen; 小西灣|Siu Sai Wan; 石澳|Shek O;
        黃竹坑|Wong Chuk Hang; 數碼港|Cyberport; 華富|Wah Fu; 黃埔|Whampoa; 京士柏|King's Park; 又一村|Yau Yat Chuen;
        葵芳|Kwai Fong; 荔景|Lai King; 大窩口|Tai Wo Hau; 深井|Sham Tseng; 馬灣|Ma Wan; 汀九|Ting Kau; 錦田|Kam Tin;
        洪水橋|Hung Shui Kiu; 流浮山|Lau Fau Shan; 大澳|Tai O; 梅窩|Mui Wo; 愉景灣|Discovery Bay|DB; 沙頭角|Sha Tau Kok;
        羅湖|Lo Wu; 落馬洲|Lok Ma Chau; 古洞|Kwu Tung; 太和|Tai Wo; 大埔墟|Tai Po Market; 林村|Lam Tsuen;
        烏溪沙|Wu Kai Sha; 掃管笏|So Kwun Wat`,
      t4: `打鼓嶺|Ta Kwu Ling; 八鄉|Pat Heung; 坪輋|Ping Che; 鹿頸|Luk Keng; 白石角|Pak Shek Kok; 茶果嶺|Cha Kwo Ling;
        摩星嶺|Mount Davis; 渣甸山|Jardine's Lookout; 屏山|Ping Shan; 廈村|Ha Tsuen; 小瀝源|Siu Lek Yuen;
        沙田圍|Sha Tin Wai; 水泉澳|Shui Chuen O; 顯徑|Hin Keng; 石門|Shek Mun; 九肚山|Kau To Shan`
    },
    {
      id: "places-mall", cat: "places",
      zh: "講一個香港商場", q: "Name a Hong Kong shopping mall",
      gem: "好景商業中心", strip: ["shopping centre", "shopping mall", "商場"],
      t1: `海港城|海運大廈|海洋中心|Harbour City|Ocean Terminal|Ocean Centre; 時代廣場|Times Square;
        國際金融中心商場|IFC商場|IFC|IFC Mall; 太古廣場|Pacific Place; 朗豪坊|Langham Place; 新城市廣場|New Town Plaza|NTP;
        又一城|Festival Walk; APM; 圓方|Elements`,
      t2: `希慎廣場|Hysan Place; 利園|Lee Gardens; 置地廣場|The Landmark|Landmark; K11 Musea; K11|K11 Art Mall;
        太古城中心|Cityplaza|City Plaza; 荷里活廣場|Plaza Hollywood; MegaBox|Mega Box; 奧海城|Olympian City;
        西九龍中心|Dragon Centre; 黃金商場|黃金電腦商場|高登電腦中心|高登|Golden Computer Arcade|Golden Computer Centre;
        信和中心|Sino Centre; 東港城|East Point City; 新都城|Metro City Plaza|Metro City; 青衣城|Maritime Square;
        荃新天地|Citywalk|City Walk; 屯門市廣場|Tuen Mun Town Plaza|TMTP; 形點|元朗形點|YOHO Mall|YOHO; 東薈城|Citygate;
        崇光|SOGO; 世貿中心|World Trade Centre|WTC`,
      t3: `德福廣場|Telford Plaza; 淘大商場|Amoy Plaza; 美麗華廣場|Mira Place; 國際廣場|iSQUARE|i Square; The ONE;
        星光行|Star House; 中港城|China Hong Kong City; 名店坊|Fashion Walk; 利舞臺廣場|利舞臺|Lee Theatre Plaza;
        皇室堡|Windsor House; 太子大廈|Prince's Building; 新世紀廣場|MOKO|Grand Century Place; PopCorn|Pop Corn;
        嘉湖銀座|Kingswood Ginza; 大埔超級城|Tai Po Mega Mall; 上水廣場|Landmark North; 新港城中心|新港城|MOSTown|Sunshine City Plaza;
        愉景新城|Discovery Park; 荃灣廣場|Tsuen Wan Plaza; V City|VCity; AIRSIDE|啟德AIRSIDE; 數碼港商場|The Arcade|Cyberport Arcade`,
      t4: `好景商業中心|好景|Ho King Commercial Centre|Ho King; 先達廣場|Sin Tat Plaza; 旺角中心|Argyle Centre`
    },
    {
      id: "places-reservoir", cat: "places",
      zh: "講一個香港水塘", q: "Name a reservoir in Hong Kong",
      gem: "黃泥涌水塘", strip: ["reservoirs", "reservoir", "淡水湖", "水塘", "水庫"],
      t1: `萬宜水庫|High Island Reservoir|High Island; 船灣淡水湖|Plover Cove Reservoir|Plover Cove;
        城門水塘|銀禧水塘|Shing Mun Reservoir|Jubilee Reservoir`,
      t2: `大潭水塘|Tai Tam Reservoir|Tai Tam; 大欖涌水塘|大欖|Tai Lam Chung Reservoir|Tai Lam Chung|Tai Lam;
        石壁水塘|Shek Pik Reservoir; 薄扶林水塘|Pok Fu Lam Reservoir; 九龍水塘|Kowloon Reservoir;
        下城門水塘|Lower Shing Mun Reservoir`,
      t3: `香港仔水塘|Aberdeen Reservoir; 石梨貝水塘|Shek Lei Pui Reservoir; 九龍接收水塘|Kowloon Reception Reservoir;
        九龍副水塘|Kowloon Byewash Reservoir; 鶴藪水塘|Hok Tau Reservoir; 流水響水塘|Lau Shui Heung Reservoir`,
      t4: `黃泥涌水塘|Wong Nai Chung Reservoir; 香港仔上水塘|Aberdeen Upper Reservoir|Upper Aberdeen;
        香港仔下水塘|Aberdeen Lower Reservoir|Lower Aberdeen; 大潭上水塘|Tai Tam Upper Reservoir|Upper Tai Tam;
        大潭副水塘|Tai Tam Byewash Reservoir; 大潭中水塘|Tai Tam Intermediate Reservoir; 大潭篤水塘|Tai Tam Tuk Reservoir;
        河背水塘|Ho Pui Reservoir`
    },

    /* ============================== 交通 TRANSPORT & MTR ============================== */
    {
      id: "mtr-any", cat: "transport",
      zh: "講一個港鐵站（重鐵，2025年路綫）", q: "Name an MTR station (heavy rail, 2025 network)",
      gem: "馬場", strip: ["station", "mtr", "站", "港鐵"],
      t1: `旺角|Mong Kok|Mongkok|MK; 中環|Central; 銅鑼灣|Causeway Bay|CWB; 尖沙咀|尖沙嘴|Tsim Sha Tsui|TST; 金鐘|Admiralty; 灣仔|Wan Chai|Wanchai; 油麻地|Yau Ma Tei|YMT; 太子|Prince Edward; 九龍塘|Kowloon Tong; 沙田|Sha Tin|Shatin; 荃灣|Tsuen Wan; 觀塘|Kwun Tong; 屯門|Tuen Mun; 元朗|Yuen Long; 將軍澳|Tseung Kwan O|TKO; 東涌|Tung Chung; 機場|Airport; 北角|North Point`, t2: `紅磡|Hung Hom; 鑽石山|Diamond Hill; 黃大仙|Wong Tai Sin; 深水埗|Sham Shui Po|SSP; 佐敦|Jordan; 上環|Sheung Wan; 大埔墟|Tai Po Market; 上水|Sheung Shui; 天水圍|Tin Shui Wai; 九龍灣|Kowloon Bay; 迪士尼|迪士尼樂園|Disneyland Resort|Disneyland|Disney; 大圍|Tai Wai; 粉嶺|Fanling; 羅湖|Lo Wu; 堅尼地城|堅城|Kennedy Town|K Town; 香港大學|港大|HKU|Hong Kong University|University of Hong Kong; 西營盤|Sai Ying Pun|SYP; 天后|Tin Hau; 鰂魚涌|Quarry Bay; 太古|Tai Koo|Taikoo; 筲箕灣|Shau Kei Wan; 柴灣|Chai Wan; 牛頭角|Ngau Tau Kok; 藍田|Lam Tin; 油塘|Yau Tong; 彩虹|Choi Hung; 樂富|Lok Fu; 美孚|Mei Foo; 長沙灣|Cheung Sha Wan; 荔枝角|Lai Chi Kok|LCK; 葵芳|Kwai Fong; 青衣|Tsing Yi; 海洋公園|Ocean Park; 馬鞍山|Ma On Shan; 坑口|Hang Hau; 寶琳|Po Lam; 何文田|Ho Man Tin; 黃埔|Whampoa; 九龍|Kowloon; 香港|Hong Kong; 火炭|Fo Tan; 大學|University; 尖東|East Tsim Sha Tsui|Tsim Sha Tsui East; 啟德|Kai Tak; 土瓜灣|To Kwa Wan; 調景嶺|Tiu Keng Leng|TKL`, t3: `旺角東|Mong Kok East|MK East; 會展|Exhibition Centre|Exhibition Center; 石硤尾|Shek Kip Mei; 荔景|Lai King; 葵興|Kwai Hing; 大窩口|Tai Wo Hau; 南昌|Nam Cheong; 奧運|Olympic; 欣澳|Sunny Bay; 康城|日出康城|LOHAS Park; 太和|Tai Wo; 落馬洲|Lok Ma Chau; 黃竹坑|Wong Chuk Hang; 烏溪沙|Wu Kai Sha; 車公廟|Che Kung Temple; 第一城|沙田第一城|City One; 沙田圍|Sha Tin Wai; 石門|Shek Mun; 荃灣西|Tsuen Wan West; 柯士甸|Austin; 朗屏|Long Ping; 宋皇臺|宋王臺|Sung Wong Toi; 海怡半島|海怡|South Horizons; 炮台山|Fortress Hill; 西灣河|Sai Wan Ho; 杏花邨|Heng Fa Chuen|HFC`, t4: `馬場|Racecourse|Race Course; 博覽館|亞洲國際博覽館|AsiaWorld-Expo|Asia World Expo|AWE; 利東|Lei Tung; 大水坑|Tai Shui Hang; 恆安|Heng On; 顯徑|Hin Keng; 錦上路|Kam Sheung Road; 兆康|Siu Hong`
    },
    {
      id: "mtr-island", cat: "transport",
      zh: "講一個港島綫車站", q: "Name a station on the Island Line",
      gem: "炮台山", strip: ["station", "mtr", "站", "港鐵"],
      t1: `中環|Central; 金鐘|Admiralty; 灣仔|Wan Chai|Wanchai; 銅鑼灣|Causeway Bay|CWB; 北角|North Point; 上環|Sheung Wan`, t2: `堅尼地城|堅城|Kennedy Town|K Town; 西營盤|Sai Ying Pun|SYP; 天后|Tin Hau; 鰂魚涌|Quarry Bay; 太古|Tai Koo|Taikoo; 筲箕灣|Shau Kei Wan; 柴灣|Chai Wan`, t3: `香港大學|港大|HKU|Hong Kong University|University of Hong Kong; 西灣河|Sai Wan Ho; 杏花邨|Heng Fa Chuen|HFC`, t4: `炮台山|Fortress Hill`
    },
    {
      id: "mtr-tsuenwan", cat: "transport",
      zh: "講一個荃灣綫車站", q: "Name a station on the Tsuen Wan Line",
      gem: "大窩口", strip: ["station", "mtr", "站", "港鐵"],
      t1: `中環|Central; 金鐘|Admiralty; 尖沙咀|尖沙嘴|Tsim Sha Tsui|TST; 旺角|Mong Kok|Mongkok|MK; 油麻地|Yau Ma Tei|YMT; 荃灣|Tsuen Wan; 太子|Prince Edward; 深水埗|Sham Shui Po|SSP`, t2: `佐敦|Jordan; 美孚|Mei Foo; 長沙灣|Cheung Sha Wan; 荔枝角|Lai Chi Kok|LCK; 葵芳|Kwai Fong`, t3: `荔景|Lai King; 葵興|Kwai Hing`, t4: `大窩口|Tai Wo Hau`
    },
    {
      id: "mtr-kwuntong", cat: "transport",
      zh: "講一個觀塘綫車站", q: "Name a station on the Kwun Tong Line",
      gem: "石硤尾", strip: ["station", "mtr", "站", "港鐵"],
      t1: `旺角|Mong Kok|Mongkok|MK; 油麻地|Yau Ma Tei|YMT; 觀塘|Kwun Tong; 九龍塘|Kowloon Tong; 黃大仙|Wong Tai Sin; 鑽石山|Diamond Hill; 太子|Prince Edward`, t2: `彩虹|Choi Hung; 九龍灣|Kowloon Bay; 牛頭角|Ngau Tau Kok; 藍田|Lam Tin; 樂富|Lok Fu; 何文田|Ho Man Tin; 黃埔|Whampoa`, t3: `油塘|Yau Tong; 調景嶺|Tiu Keng Leng|TKL`, t4: `石硤尾|Shek Kip Mei`
    },
    {
      id: "mtr-eastrail", cat: "transport",
      zh: "講一個東鐵綫車站（金鐘至羅湖／落馬洲）", q: "Name a station on the East Rail Line (Admiralty to Lo Wu / Lok Ma Chau)",
      gem: "馬場", strip: ["station", "mtr", "站", "港鐵"],
      t1: `金鐘|Admiralty; 紅磡|Hung Hom; 九龍塘|Kowloon Tong; 沙田|Sha Tin|Shatin; 大圍|Tai Wai; 上水|Sheung Shui; 羅湖|Lo Wu; 大埔墟|Tai Po Market`, t2: `旺角東|Mong Kok East|MK East; 火炭|Fo Tan; 大學|University; 粉嶺|Fanling; 會展|Exhibition Centre|Exhibition Center; 落馬洲|Lok Ma Chau`, t3: `太和|Tai Wo`, t4: `馬場|Racecourse|Race Course`
    },
    {
      id: "mtr-tuenma", cat: "transport",
      zh: "講一個屯馬綫車站", q: "Name a station on the Tuen Ma Line",
      gem: "顯徑", strip: ["station", "mtr", "站", "港鐵"],
      t1: `屯門|Tuen Mun; 元朗|Yuen Long; 天水圍|Tin Shui Wai; 大圍|Tai Wai; 鑽石山|Diamond Hill; 紅磡|Hung Hom; 馬鞍山|Ma On Shan; 美孚|Mei Foo; 何文田|Ho Man Tin; 啟德|Kai Tak`, t2: `烏溪沙|Wu Kai Sha; 車公廟|Che Kung Temple; 沙田圍|Sha Tin Wai; 第一城|沙田第一城|City One; 土瓜灣|To Kwa Wan; 尖東|East Tsim Sha Tsui|Tsim Sha Tsui East; 南昌|Nam Cheong; 荃灣西|Tsuen Wan West; 宋皇臺|宋王臺|Sung Wong Toi; 石門|Shek Mun`, t3: `柯士甸|Austin; 朗屏|Long Ping; 兆康|Siu Hong; 恆安|Heng On; 大水坑|Tai Shui Hang; 錦上路|Kam Sheung Road`, t4: `顯徑|Hin Keng`
    },
    {
      id: "mtr-small", cat: "transport",
      zh: "講一個將軍澳綫、東涌綫、機場快綫、迪士尼綫或南港島綫車站",
      q: "Name a station on the Tseung Kwan O, Tung Chung, Airport Express, Disneyland Resort or South Island Line",
      gem: "利東", strip: ["station", "mtr", "站", "港鐵"],
      t1: `將軍澳|Tseung Kwan O|TKO; 東涌|Tung Chung; 機場|Airport; 迪士尼|迪士尼樂園|Disneyland Resort|Disneyland|Disney; 北角|North Point; 海洋公園|Ocean Park`, t2: `坑口|Hang Hau; 寶琳|Po Lam; 康城|日出康城|LOHAS Park; 調景嶺|Tiu Keng Leng|TKL; 油塘|Yau Tong; 鰂魚涌|Quarry Bay; 青衣|Tsing Yi; 香港|Hong Kong; 九龍|Kowloon; 欣澳|Sunny Bay; 黃竹坑|Wong Chuk Hang; 金鐘|Admiralty; 南昌|Nam Cheong; 荔景|Lai King`, t3: `奧運|Olympic; 博覽館|亞洲國際博覽館|AsiaWorld-Expo|Asia World Expo|AWE; 海怡半島|海怡|South Horizons`, t4: `利東|Lei Tung`
    },
    {
      id: "transport-type", cat: "transport",
      zh: "講一種香港公共交通工具（或者營辦商）", q: "Name a kind of public transport in HK (or an operator)",
      gem: "街渡",
      t1: `港鐵|地鐵|MTR|subway|metro|underground; 巴士|雙層巴士|bus|double-decker; 小巴|公共小巴|minibus|public light bus|van;
        的士|計程車|taxi|cab; 電車|叮叮|tram|ding ding|dingding; 天星小輪|Star Ferry`,
      t2: `紅色小巴|紅van|red minibus|red van; 綠色小巴|綠van|green minibus|green van; 渡輪|小輪|ferry;
        山頂纜車|Peak Tram; 輕鐵|Light Rail|LRT; 機場快綫|Airport Express|AEL; 高鐵|廣深港高鐵|High Speed Rail|XRL;
        九巴|KMB|Kowloon Motor Bus; 城巴|Citybus`,
      t3: `昂坪360|昂坪纜車|纜車|Ngong Ping 360|cable car; 新巴|New World First Bus|NWFB; 龍運|龍運巴士|Long Win|Long Win Bus;
        新大嶼山巴士|嶼巴|New Lantao Bus|NLB; 跨境巴士|過境巴士|cross-border bus|cross boundary coach;
        中環至半山自動扶梯|半山扶手電梯|Mid-Levels Escalator|escalator; 港鐵巴士|港鐵接駁巴士|MTR Bus|feeder bus;
        機場巴士|airport bus|Airbus`,
      t4: `街渡|kaito|kai-to; 水上的士|water taxi; 居民巴士|residents' bus|resident bus; 金巴|港珠澳大橋穿梭巴士|HZMB shuttle bus|Golden Bus;
        綠色的士|綠的|green taxi|NT taxi; 藍色的士|藍的|blue taxi|Lantau taxi; 紅色的士|紅的|red taxi|urban taxi;
        海洋公園纜車|Ocean Park cable car; 人力車|rickshaw; 港九小輪|Hong Kong and Kowloon Ferry|HKKF; 新渡輪|Sun Ferry`
    },

    /* ============================== 大自然 NATURE ============================== */
    {
      id: "nature-animal", cat: "nature",
      zh: "講一種喺香港野外搵到嘅動物", q: "Name a wild animal you can find in Hong Kong",
      gem: "盧氏小樹蛙",
      t1: `中華白海豚|白海豚|粉紅海豚|Chinese white dolphin|pink dolphin|white dolphin|Indo-Pacific humpback dolphin;
        野豬|wild boar|boar|wild pig; 獼猴|馬騮|猴子|macaque|monkey|rhesus macaque; 黃牛|牛|cattle|cow|feral cattle;
        水牛|water buffalo|buffalo; 蛇|snake; 蝙蝠|bat; 老鼠|rat|mouse; 曱甴|蟑螂|cockroach|roach; 蚊|蚊子|mosquito`,
      t2: `穿山甲|pangolin|Chinese pangolin; 豪豬|porcupine|Malayan porcupine; 果子狸|masked palm civet|palm civet|civet;
        赤麂|黃麖|barking deer|muntjac|red muntjac; 黑臉琵鷺|black-faced spoonbill|spoonbill; 緬甸蟒|蟒蛇|Burmese python|python;
        眼鏡蛇|cobra|Chinese cobra; 綠海龜|海龜|green turtle|sea turtle|turtle; 馬蹄蟹|鱟|horseshoe crab; 螢火蟲|firefly;
        壁虎|gecko|house gecko; 江豚|finless porpoise|porpoise; 蝴蝶|butterfly; 竹葉青|bamboo pit viper|white-lipped pit viper|green pit viper;
        豹貓|leopard cat; 水獺|Eurasian otter|otter`,
      t3: `香港瘰螈|香港蠑螈|Hong Kong newt|newt; 鼬獾|ferret badger|Chinese ferret badger; 金環蛇|banded krait;
        銀環蛇|many-banded krait; 彈塗魚|mudskipper; 招潮蟹|fiddler crab; 三線閉殼龜|金錢龜|golden coin turtle|three-striped box turtle;
        變色樹蜥|changeable lizard|garden lizard; 黑眶蟾蜍|蟾蜍|Asian common toad|toad; 螳螂|praying mantis|mantis; 蟬|cicada;
        蜻蜓|dragonfly; 珊瑚|coral; 海膽|sea urchin; 水母|jellyfish; 香港湍蛙|Hong Kong cascade frog; 裳鳳蝶|birdwing|birdwing butterfly`,
      t4: `盧氏小樹蛙|Romer's tree frog|Romers tree frog; 黃喉貂|yellow-throated marten; 大頭龜|big-headed turtle;
        小靈貓|small Indian civet; 食蟹獴|crab-eating mongoose; 短吻果蝠|short-nosed fruit bat; 海馬|seahorse`
    },
    {
      id: "nature-bird", cat: "nature",
      zh: "講一種喺香港見到嘅雀鳥", q: "Name a bird you can see in Hong Kong",
      gem: "小葵花鳳頭鸚鵡",
      t1: `麻雀|sparrow|tree sparrow|Eurasian tree sparrow; 白鴿|鴿子|pigeon|rock dove|feral pigeon; 烏鴉|crow|large-billed crow;
        麻鷹|黑鳶|black kite|kite; 白鷺|小白鷺|little egret|egret; 八哥|crested myna|myna|mynah`,
      t2: `黑臉琵鷺|black-faced spoonbill|spoonbill; 鵲鴝|豬屎渣|oriental magpie-robin|magpie robin; 喜鵲|magpie|oriental magpie;
        白頭翁|白頭鵯|light-vented bulbul|Chinese bulbul|bulbul; 紅耳鵯|red-whiskered bulbul; 翠鳥|普通翠鳥|common kingfisher|kingfisher;
        燕子|家燕|barn swallow|swallow; 珠頸斑鳩|斑鳩|spotted dove|dove; 噪鵑|Asian koel|koel;
        繡眼鳥|暗綠繡眼鳥|white-eye|Japanese white-eye|Swinhoe's white-eye; 蒼鷺|grey heron|gray heron|heron;
        鸕鷀|great cormorant|cormorant`,
      t3: `紅嘴藍鵲|red-billed blue magpie|blue magpie; 白胸翡翠|white-throated kingfisher; 黑領椋鳥|black-collared starling;
        長尾縫葉鶯|common tailorbird|tailorbird; 夜鷺|black-crowned night heron|night heron; 池鷺|Chinese pond heron|pond heron;
        牛背鷺|cattle egret; 大白鷺|great egret; 白腹海鵰|white-bellied sea eagle|sea eagle; 畫眉|hwamei|Chinese hwamei;
        遊隼|peregrine falcon|peregrine; 黑翅長腳鷸|black-winged stilt`,
      t4: `小葵花鳳頭鸚鵡|鳳頭鸚鵡|yellow-crested cockatoo|cockatoo; 反嘴鷸|pied avocet|avocet;
        叉尾太陽鳥|fork-tailed sunbird|sunbird; 朱背啄花鳥|scarlet-backed flowerpecker|flowerpecker;
        黑臉噪鶥|masked laughingthrush|laughingthrush; 斑魚狗|pied kingfisher; 勺嘴鷸|spoon-billed sandpiper`
    },
    {
      id: "nature-flower", cat: "nature",
      zh: "講一種花（香港野外、公園或者花墟見到）", q: "Name a flower you can see in Hong Kong (wild, in a park or at the flower market)",
      gem: "吊鐘", strip: ["flowers", "flower", "花"],
      t1: `洋紫荊|洋紫荊花|紫荊花|紫荊|紅花羊蹄甲|Bauhinia|Bauhinia blakeana|Hong Kong orchid tree; 木棉花|木棉|kapok|red cotton tree|cotton tree;
        玫瑰|玫瑰花|rose; 桃花|peach blossom; 菊花|chrysanthemum; 蘭花|orchid; 向日葵|sunflower; 百合|百合花|lily`,
      t2: `簕杜鵑|勒杜鵑|bougainvillea|bougainvillaea; 杜鵑|杜鵑花|azalea|rhododendron; 水仙|水仙花|narcissus|Chinese sacred lily|daffodil;
        雞蛋花|frangipani|plumeria; 大紅花|扶桑|hibiscus; 荷花|蓮花|lotus; 牽牛花|morning glory; 康乃馨|carnation; 鬱金香|tulip;
        劍蘭|gladiolus; 桂花|osmanthus; 茉莉花|茉莉|jasmine; 繡球花|hydrangea; 蝴蝶蘭|moth orchid|phalaenopsis; 牡丹|peony;
        梅花|plum blossom; 山茶花|茶花|camellia; 鳳凰木|鳳凰花|flame tree|royal poinciana|flamboyant;
        黃花風鈴木|golden trumpet tree|yellow trumpet tree|tabebuia`,
      t3: `薑花|ginger lily|white ginger lily|butterfly ginger; 銀柳|pussy willow; 金銀花|honeysuckle; 曇花|night-blooming cereus|queen of the night;
        雞冠花|cockscomb|celosia; 野牡丹|melastoma; 崗棯|rose myrtle; 火焰木|African tulip tree; 宮粉羊蹄甲|Bauhinia variegata|orchid tree;
        炮仗花|flame vine|orange trumpet vine|firecracker vine; 睡蓮|water lily; 白蘭花|白蘭|white champaca|white jade orchid;
        九里香|orange jasmine|murraya; 紫薇|crape myrtle|crepe myrtle; 洋金鳳|peacock flower|pride of Barbados`,
      t4: `吊鐘|吊鐘花|Enkianthus|Chinese New Year flower; 香港茶|Hong Kong camellia; 紅花荷|Rhodoleia; 大頭茶|Gordonia|Polyspora;
        毛棉杜鵑|Moulmein rhododendron|Rhododendron moulmainense`
    },
    {
      id: "nature-tree", cat: "nature",
      zh: "講一種喺香港見到嘅樹", q: "Name a tree you can see in Hong Kong",
      gem: "土沉香", strip: ["trees", "tree", "樹"],
      t1: `榕樹|榕|細葉榕|banyan|Chinese banyan; 木棉|木棉樹|kapok|red cotton tree|cotton tree;
        洋紫荊|紫荊|紅花羊蹄甲|Bauhinia|Bauhinia blakeana|Hong Kong orchid tree; 松樹|松|馬尾松|pine|Chinese red pine;
        椰樹|椰子樹|椰子|coconut palm|coconut|palm`,
      t2: `鳳凰木|flame tree|royal poinciana|flamboyant; 紅樹|紅樹林|mangrove; 樟樹|樟|camphor tree|camphor;
        相思樹|台灣相思|Taiwan acacia|acacia; 白千層|paperbark|melaleuca; 荔枝|荔枝樹|lychee|litchi; 龍眼|龍眼樹|longan;
        芒果|芒果樹|mango; 香蕉|蕉樹|banana; 年桔|桔|桔樹|kumquat|calamondin|mandarin tree;
        尤加利|桉樹|eucalyptus|gum tree; 黃花風鈴木|golden trumpet tree|yellow trumpet tree|tabebuia;
        楓香|楓香樹|Chinese sweetgum|sweetgum|Formosan gum`,
      t3: `石栗|candlenut; 印度橡膠榕|橡膠樹|Indian rubber tree|rubber tree|rubber fig; 秋楓|autumn maple tree|bishop wood|Bischofia;
        銀合歡|white popinjay|leucaena|lead tree; 大王椰|大王椰子|royal palm; 蒲葵|Chinese fan palm|fan palm; 魚尾葵|fishtail palm;
        南洋杉|Norfolk Island pine|araucaria|hoop pine; 紫薇|crape myrtle|crepe myrtle; 白蘭|白蘭樹|white champaca|white jade orchid tree;
        火焰木|African tulip tree|tulip tree; 黃槿|sea hibiscus; 大頭茶|Gordonia|Polyspora; 檸檬桉|lemon-scented gum;
        木麻黃|casuarina|horsetail tree|she-oak; 宮粉羊蹄甲|Bauhinia variegata|orchid tree; 菩提樹|bodhi tree|bo tree|sacred fig;
        雞蛋花|frangipani|plumeria`,
      t4: `土沉香|牙香樹|沉香|incense tree|Aquilaria sinensis|agarwood; 秋茄|Kandelia; 白骨壤|grey mangrove|gray mangrove|Avicennia;
        桐花樹|river mangrove|Aegiceras; 假蘋婆|lance-leaved sterculia|Sterculia; 黃牛木|yellow cow wood|Cratoxylum;
        鴨腳木|ivy tree|Schefflera`
    },
    {
      id: "nature-countrypark", cat: "nature",
      zh: "講一個郊野公園", q: "Name a country park",
      gem: "布心排", strip: ["country park", "country parks", "郊野公園"],
      t1: `獅子山|Lion Rock; 西貢東|Sai Kung East; 西貢西|Sai Kung West; 城門|Shing Mun; 大帽山|Tai Mo Shan`,
      t2: `船灣|Plover Cove; 八仙嶺|Pat Sin Leng; 馬鞍山|Ma On Shan; 大潭|Tai Tam; 香港仔|Aberdeen;
        金山|馬騮山|Kam Shan|Monkey Hill; 南大嶼|Lantau South|South Lantau; 北大嶼|Lantau North|North Lantau`,
      t3: `大欖|Tai Lam; 清水灣|Clear Water Bay; 石澳|Shek O; 林村|Lam Tsuen; 薄扶林|Pok Fu Lam`,
      t4: `龍虎山|Lung Fu Shan; 橋咀|Kiu Tsui; 布心排|Robin's Nest`
    },
    {
      id: "nature-weather", cat: "nature",
      zh: "講一個天文台警告或者風球", q: "Name a Hong Kong weather warning or typhoon signal",
      gem: "新界北部水浸特別報告",
      t1: `八號風球|八號|8號風球|Gale or Storm Signal No. 8|T8|signal 8|No. 8|number 8; 黑雨|黑色暴雨警告|Black Rainstorm Warning|black rainstorm|black rain;
        十號風球|十號|Hurricane Signal No. 10|T10|signal 10|No. 10|hurricane signal; 三號風球|三號|Strong Wind Signal No. 3|T3|signal 3|strong wind signal;
        一號風球|一號|Standby Signal No. 1|T1|signal 1|standby signal`,
      t2: `紅雨|紅色暴雨警告|Red Rainstorm Warning|red rainstorm|red rain; 黃雨|黃色暴雨警告|Amber Rainstorm Warning|amber rainstorm|amber rain|yellow rain;
        酷熱天氣警告|酷熱|very hot weather warning|very hot; 寒冷天氣警告|寒冷|cold weather warning;
        雷暴警告|雷暴|thunderstorm warning|thunderstorm; 九號風球|九號|Increasing Gale or Storm Signal No. 9|T9|signal 9`,
      t3: `山泥傾瀉警告|山泥傾瀉|landslip warning|landslide warning; 強烈季候風信號|季候風信號|strong monsoon signal|monsoon signal;
        黃色火災危險警告|黃色火災|yellow fire danger warning|yellow fire; 紅色火災危險警告|紅色火災|red fire danger warning|red fire;
        霜凍警告|frost warning|frost; 極端情況|extreme conditions`,
      t4: `新界北部水浸特別報告|水浸特別報告|special announcement on flooding in the northern New Territories|flooding announcement;
        海嘯警告|tsunami warning; 八號東北烈風或暴風信號|八號東北|No. 8 Northeast Gale or Storm Signal|T8NE|signal 8 northeast;
        八號西北烈風或暴風信號|八號西北|No. 8 Northwest Gale or Storm Signal|T8NW|signal 8 northwest; 八號東南烈風或暴風信號|八號東南|No. 8 Southeast Gale or Storm Signal|T8SE|signal 8 southeast;
        八號西南烈風或暴風信號|八號西南|No. 8 Southwest Gale or Storm Signal|T8SW|signal 8 southwest`
    },

    {
      id: "nature-insect", cat: "nature",
      zh: "講一種喺香港見到嘅昆蟲或者小蟲", q: "Name an insect or creepy-crawly you can find in Hong Kong",
      gem: "荔枝椿象",
      t1: `曱甴|蟑螂|cockroach|roach; 蚊|蚊子|白紋伊蚊|mosquito|Asian tiger mosquito; 烏蠅|蒼蠅|fly|flies|housefly|house fly;
        螞蟻|蟻|ant; 蜘蛛|spider; 蝴蝶|butterfly; 蜜蜂|bee|honeybee|honey bee`,
      t2: `黃蜂|wasp|hornet; 蜻蜓|dragonfly; 螢火蟲|firefly; 蟬|cicada; 螳螂|praying mantis|mantis; 蟋蟀|cricket; 蚱蜢|grasshopper;
        蜈蚣|centipede; 白蟻|termite; 木蝨|臭蟲|bed bug|bedbug; 蛾|飛蛾|moth; 瓢蟲|ladybird|ladybug; 蝸牛|snail;
        毛蟲|caterpillar; 蚯蚓|earthworm|worm`,
      t3: `千足蟲|馬陸|millipede; 鼻涕蟲|蛞蝓|slug; 跳蚤|狗蝨|flea; 蠹魚|衣魚|silverfish; 天牛|longhorn beetle; 甲蟲|beetle;
        沙蠓|蠓|sandfly|midge|biting midge; 豆娘|damselfly; 竹節蟲|stick insect; 頭蝨|蝨|蝨子|head lice|lice|louse;
        塵蟎|dust mite; 蜱|牛蜱|tick; 椿象|臭屁蟲|stink bug`,
      t4: `荔枝椿象|lychee stink bug|litchi stink bug; 隱翅蟲|rove beetle|Paederus; 紅火蟻|火蟻|red imported fire ant|fire ant;
        蠼螋|earwig; 水黽|water strider|pond skater; 裳鳳蝶|birdwing|birdwing butterfly`
    },
    {
      id: "nature-seafood", cat: "nature",
      zh: "講一種街市或者海鮮酒家有得賣嘅魚或者海鮮", q: "Name a fish or seafood sold at a Hong Kong wet market or seafood restaurant",
      gem: "泥鯭",
      t1: `蝦|prawn|shrimp; 蟹|crab; 龍蝦|lobster; 生蠔|蠔|oyster; 鮑魚|abalone; 帶子|扇貝|scallop; 三文魚|salmon; 魷魚|squid;
        石斑|石斑魚|grouper; 青口|mussel; 蜆|clam; 八爪魚|章魚|octopus`,
      t2: `瀨尿蝦|mantis shrimp; 墨魚|cuttlefish; 大閘蟹|hairy crab|Chinese mitten crab|mitten crab; 象拔蚌|geoduck; 花甲|花蛤;
        海膽|sea urchin|uni; 海參|sea cucumber; 鯧魚|倉魚|pomfret; 黃花魚|黃魚|yellow croaker; 鱸魚|sea bass|bass;
        鰻魚|鰻|eel; 蟶子|聖子|razor clam; 東星斑|leopard coral grouper|coral trout; 老虎斑|tiger grouper; 龍躉|giant grouper;
        吞拿魚|金槍魚|tuna; 鱈魚|銀鱈魚|cod`,
      t3: `蘇眉|humphead wrasse|Napoleon wrasse; 馬友|threadfin|fourfinger threadfin; 牙帶|帶魚|hairtail|ribbonfish|cutlassfish;
        鯇魚|鯇|grass carp; 鯪魚|mud carp|dace; 花蟹|crucifix crab; 膏蟹|肉蟹|青蟹|mud crab; 響螺|whelk|conch;
        白飯魚|icefish|whitebait; 左口魚|左口|flounder|flatfish; 桂花魚|mandarin fish; 基圍蝦|greasyback shrimp|gei wai shrimp;
        大頭魚|鱅魚|bighead carp; 生魚|snakehead; 烏頭|grey mullet|gray mullet|mullet; 海蜇|edible jellyfish|jellyfish`,
      t4: `泥鯭|rabbitfish; 九肚魚|Bombay duck; 撻沙|sole|tongue sole; 紅衫魚|golden threadfin bream|threadfin bream;
        黃腳鱲|yellowfin seabream|yellowfin bream; 大眼雞|bigeye; 東風螺|babylon snail|spotted babylon`
    },
    /* ============================== 食 FOOD ============================== */
    {
      id: "food-streetsnack", cat: "food",
      zh: "講一樣香港街頭小食", q: "Name a Hong Kong street snack",
      gem: "糖葱餅",
      t1: `魚蛋|咖喱魚蛋|curry fish balls|fish balls|fish ball|yu dan; 雞蛋仔|egg waffle|eggette|gai daan jai|egg puff;
        燒賣|魚肉燒賣|siu mai|siumai|shumai; 格仔餅|waffle|grid waffle; 臭豆腐|stinky tofu|chau dau fu;
        碗仔翅|imitation shark fin soup|wun jai chi; 車仔麵|cart noodles|che jai min; 牛雜|beef offal|ngau jaap`,
      t2: `煎釀三寶|三寶|stuffed three treasures|three treasures; 咖喱魷魚|魷魚|curry squid|squid; 雞蛋糕|egg sponge cake|egg cake;
        缽仔糕|砵仔糕|put chai ko|bowl pudding|but jai go; 炒栗子|栗子|roasted chestnuts|chestnuts; 烤番薯|番薯|roasted sweet potato|sweet potato;
        炸大腸|豬大腸|大腸|fried intestine|pig intestine; 串燒|skewers; 牛丸|牛肉丸|beef balls|beef ball; 墨魚丸|cuttlefish balls|cuttlefish ball;
        龜苓膏|herbal jelly|turtle jelly; 雞翼|炸雞翼|chicken wings; 豬腸粉|腸粉|rice noodle roll|cheung fun|chee cheong fun`,
      t3: `鵪鶉蛋|quail eggs|quail egg; 糖葱餅|sugar onion pancake|tong chung beng; 龍鬚糖|dragon's beard candy|dragon beard candy;
        涼茶|herbal tea|leung cha; 甘蔗汁|sugarcane juice|sugar cane juice; 雪糕車|富豪雪糕|Mister Softee|ice cream van|ice cream truck;
        豬皮|pork skin|pig skin; 牛脷酥|ox tongue pastry; 油炸鬼|油條|youtiao|fried dough stick; 豬紅|pig blood|pig's blood`,
      t4: `叮叮糖|ding ding candy|ding ding tong; 麥芽糖餅|maltose crackers; 白糖糕|white sugar cake|baak tong go;
        炸魚皮|fried fish skin|fish skin`
    },
    {
      id: "food-chachaanteng", cat: "food",
      zh: "講一樣茶餐廳嘢食或者飲品", q: "Name a cha chaan teng dish or drink",
      gem: "飛沙走奶",
      t1: `奶茶|港式奶茶|絲襪奶茶|milk tea|Hong Kong milk tea|HK milk tea|nai cha; 鴛鴦|yuenyeung|yuen yeung|yin yeung|coffee tea;
        檸檬茶|凍檸茶|檸茶|lemon tea|iced lemon tea; 菠蘿油|pineapple bun with butter|bolo yau|polo yau; 西多士|French toast|HK French toast;
        餐蛋麵|luncheon meat and egg noodles|spam and egg noodles; 公仔麵|instant noodles; 豬扒包|pork chop bun;
        焗豬扒飯|baked pork chop rice; 乾炒牛河|beef chow fun|dry fried beef ho fun`,
      t2: `沙嗲牛肉麵|沙嗲牛麵|satay beef noodles; 火腿通粉|通粉|ham macaroni|macaroni; 奶油多|condensed milk toast;
        炒蛋多士|scrambled egg toast; 揚州炒飯|Yeung Chow fried rice|Yangzhou fried rice; 星洲炒米|Singapore noodles|Singapore fried vermicelli;
        檸檬可樂|lemon coke|lemon cola; 咸檸七|salted lemon 7up|salted lemon sprite; 好立克|Horlicks; 阿華田|華田|Ovaltine;
        出前一丁|Demae Iccho|Demae Ramen; 咖喱牛腩|curry beef brisket|curry brisket; 常餐|set meal; 茶走|cha jau;
        紅豆冰|red bean ice; 叉燒煎蛋飯|char siu and fried egg rice; 腿蛋治|ham and egg sandwich|ham egg sandwich;
        滑蛋蝦仁飯|shrimp and scrambled egg rice`,
      t3: `公司三文治|club sandwich; 瑞士雞翼|Swiss chicken wings|Swiss wings; 福建炒飯|Fujian fried rice|Fukien fried rice;
        羅宋湯|borscht; 忌廉湯|cream soup; 齋啡|black coffee; 熱檸水|hot lemon water|lemon water; 鐵板牛扒|sizzling steak;
        雪菜肉絲米|preserved vegetable and shredded pork vermicelli; 鹹魚雞粒炒飯|salted fish and chicken fried rice;
        豉油王炒麵|soy sauce fried noodles; 檸蜜|lemon honey|honey lemon`,
      t4: `飛沙走奶|fei sa jau nai|no sugar no milk; 奶油豬|condensed milk piggy bun; 菠蘿冰|pineapple ice; 牛油多|butter toast;
        杏仁霜|almond drink`
    },
    {
      id: "food-dimsum", cat: "food",
      zh: "講一樣點心", q: "Name a dim sum",
      gem: "豬潤燒賣",
      t1: `蝦餃|har gow|ha gau|shrimp dumpling; 燒賣|乾蒸燒賣|siu mai|shumai|siumai; 叉燒包|char siu bao|cha siu bao|BBQ pork bun|char siu bun;
        腸粉|cheung fun|rice noodle roll|rice roll; 鳳爪|豉汁鳳爪|chicken feet|phoenix claws; 排骨|豉汁排骨|spare ribs|pork ribs;
        蛋撻|egg tart|daan taat; 糯米雞|lo mai gai|sticky rice in lotus leaf`,
      t2: `馬拉糕|ma lai go|Malay sponge cake|malay cake; 蘿蔔糕|turnip cake|radish cake|lo bak go; 春卷|spring roll;
        牛肉球|山竹牛肉|beef balls|steamed beef balls; 鹹水角|ham sui gok|fried glutinous rice dumpling;
        流沙包|lava bun|salted egg custard bun|lau sa bao|liu sha bao; 奶黃包|custard bun|nai wong bao; 芋角|taro dumpling|wu gok;
        鮮竹卷|腐皮卷|bean curd roll|beancurd skin roll|tofu skin roll; 粉粿|潮州粉粿|Chiu Chow dumpling|fun gor|fun guo;
        韭菜餃|chive dumpling; 小籠包|xiao long bao|XLB; 炸兩|zaa leung|ja leung; 叉燒酥|char siu puff|char siu pastry;
        金錢肚|honeycomb tripe|tripe; 牛柏葉|牛百葉|beef tripe|omasum`,
      t3: `珍珠雞|pearl chicken; 灌湯餃|gun tong gau|soup dumpling; 千層糕|thousand layer cake; 馬蹄糕|water chestnut cake;
        煎堆|sesame ball|jin deui; 鴨腳紮|鴨腳扎|duck feet bundle; 蝦多士|shrimp toast|prawn toast; 蘿蔔絲酥|turnip puff|radish pastry;
        荷葉飯|lotus leaf rice; 皮蛋瘦肉粥|century egg and pork congee|century egg congee; 艇仔粥|sampan congee;
        豆腐花|tofu pudding|tofu fa|dau fu fa; 椰汁糕|coconut pudding; 芝麻卷|sesame roll|black sesame roll`,
      t4: `豬潤燒賣|pig liver siu mai|pork liver siu mai; 雞扎|雞紮|chicken bundle|gai jaat; 鳳爪排骨飯|chicken feet and spare ribs rice;
        煎釀青椒|stuffed green peppers`
    },
    {
      id: "food-bakery", cat: "food",
      zh: "講一樣唐餅或者麵包舖嘢食", q: "Name a Hong Kong bakery item",
      gem: "光酥餅",
      t1: `蛋撻|egg tart|daan taat; 菠蘿包|pineapple bun|bolo bao|polo bun; 雞尾包|cocktail bun; 腸仔包|sausage bun`,
      t2: `菠蘿油|pineapple bun with butter|bolo yau; 墨西哥包|Mexican bun; 椰撻|coconut tart; 叉燒餐包|叉燒包|char siu bun|BBQ pork bun;
        吞拿魚包|tuna bun; 老婆餅|wife cake|sweetheart cake|lo po beng; 豬仔包|piggy bun; 合桃酥|walnut cookie;
        雞仔餅|chicken biscuit|gai jai beng|kai tsai beng; 瑞士卷|Swiss roll; 紙包蛋糕|paper-wrapped cake|paper wrapped cake;
        葡撻|Portuguese egg tart|Portuguese tart; 熱狗包|hot dog bun|hot dog`,
      t3: `杏仁餅|almond cookie|almond biscuit; 拿破崙|Napoleon|mille-feuille; 蝴蝶酥|palmier|butterfly cookie; 沙翁|sa yung|sugar puff;
        牛脷酥|ox tongue pastry; 皮蛋酥|century egg pastry; 雞批|chicken pie; 方包|sandwich loaf|white bread; 牛角包|croissant;
        提子包|raisin bun`,
      t4: `光酥餅|kwong so beng|gwong sou beng; 西米布甸|sago pudding; 豆沙餅|red bean pastry`
    },
    {
      id: "food-dessert", cat: "food",
      zh: "講一樣糖水或者港式甜品", q: "Name a Hong Kong dessert or tong sui",
      gem: "喳咋",
      t1: `楊枝甘露|mango pomelo sago; 芒果布甸|mango pudding; 紅豆沙|red bean soup; 綠豆沙|海帶綠豆沙|mung bean soup|green bean soup;
        芝麻糊|black sesame soup|sesame paste; 豆腐花|tofu pudding|tofu fa|dau fu fa; 湯圓|tong yuen|glutinous rice balls|tang yuan;
        雙皮奶|double skin milk|double-skin milk pudding`,
      t2: `薑汁撞奶|ginger milk curd|ginger milk pudding; 合桃露|walnut soup; 杏仁茶|杏仁糊|almond soup|almond tea;
        西米露|椰汁西米露|sago|coconut sago; 龜苓膏|herbal jelly|turtle jelly; 芒果班戟|mango pancake|mango crepe;
        榴槤班戟|durian pancake|durian crepe; 燉蛋|steamed egg custard|steamed egg pudding; 番薯糖水|sweet potato soup;
        涼粉|grass jelly`,
      t3: `糖不甩|tong but lat; 腐竹雞蛋糖水|腐竹糖水|tofu skin and egg sweet soup|bean curd sheet sweet soup;
        木瓜燉雪耳|木瓜雪耳|papaya and snow fungus; 椰汁糕|coconut pudding; 桂花糕|osmanthus cake|osmanthus jelly;
        擂沙湯丸|lui sa tong yuen`,
      t4: `喳咋|cha cha|chacha|ja ja; 杏汁燉蛋白|almond juice with egg white; 黑糯米|black glutinous rice|black sticky rice`
    },
    {
      id: "food-chain", cat: "food",
      zh: "講一間香港連鎖餐廳或者快餐店", q: "Name a restaurant or fast-food chain in HK",
      gem: "檀島咖啡餅店",
      t1: `大家樂|Café de Coral|Cafe de Coral; 大快活|Fairwood; 美心MX|美心|Maxim's MX|Maxim's|MX;
        麥當勞|麥記|McDonald's|McDonalds|McD; 肯德基|KFC|Kentucky Fried Chicken; 譚仔雲南米線|譚仔|TamJai|Tam Jai; 吉野家|Yoshinoya`,
      t2: `譚仔三哥米線|三哥米線|三哥|TamJai SamGor|Sam Gor; 太興|Tai Hing; 翠華|Tsui Wah; 元氣壽司|Genki Sushi; 板長壽司|Itacho Sushi|Itacho;
        壽司郎|Sushiro; 稻香|Tao Heung; 美心皇宮|Maxim's Palace; 必勝客|Pizza Hut; 漢堡王|Burger King; 星巴克|Starbucks;
        太平洋咖啡|Pacific Coffee; 牛角|Gyu-Kaku|Gyukaku; 一蘭|Ichiran; 海底撈|Haidilao`,
      t3: `爭鮮|Sushi Express; 添好運|Tim Ho Wan; 一粥麵|Super Super Congee and Noodles; 滿記甜品|滿記|Honeymoon Dessert;
        許留山|Hui Lau Shan; 糖朝|Sweet Dynasty; 蘭芳園|Lan Fong Yuen; 點點心|Dim Dim Sum; 米線陣|Mixian Sense;
        鴻星|鴻星海鮮酒家|Super Star Seafood|Super Star; 摩斯漢堡|MOS Burger; 達美樂|Domino's|Dominos; 快樂蜂|Jollibee;
        貢茶|Gong Cha; 八方雲集|Bafang Dumpling|Bafang; Subway; Shake Shack`,
      t4: `檀島咖啡餅店|檀島|Honolulu Coffee Shop|Honolulu; 王家沙|Wang Jia Sha`
    },

    /* ============================== 生活 DAILY LIFE ============================== */
    {
      id: "life-supermarket", cat: "life",
      zh: "講一間香港超級市場", q: "Name a supermarket chain in Hong Kong",
      gem: "佳寶", strip: ["supermarket", "超級市場", "超市"],
      t1: `百佳|PARKnSHOP|Park n Shop|Park'n Shop; 惠康|Wellcome`,
      t2: `華潤萬家|萬家|CR Vanguard|Vanguard; 一田|YATA; 吉之島|AEON|JUSCO; city'super|citysuper|city super;
        759阿信屋|阿信屋|759|759 Store`,
      t3: `大昌食品市場|大昌食品|DCH Food Mart|DCH; Market Place|Market Place by Jasons|Jasons; 3hreesixty|Three Sixty;
        Taste; Fusion; 驚安之殿堂|唐吉訶德|DON DON DONKI|Donki|Don Don Donki; 佳寶|佳寶食品|Kai Bo|Kai Bo Food Supermarket`,
      t4: `Great Food Hall; Oliver's|Oliver's The Delicatessen|Olivers`
    },
    {
      id: "life-bank", cat: "life",
      zh: "講一間喺香港有營業嘅銀行（包括虛擬銀行）", q: "Name a bank operating in Hong Kong (virtual banks count)",
      gem: "集友銀行", strip: ["bank", "銀行"],
      t1: `滙豐|滙豐銀行|HSBC|Hongkong and Shanghai Banking Corporation|Hong Kong and Shanghai Bank;
        中國銀行|中銀|中銀香港|Bank of China|BOC|BOCHK; 恒生銀行|恒生|Hang Seng Bank|Hang Seng; 渣打銀行|渣打|Standard Chartered|StanChart`,
      t2: `東亞銀行|東亞|Bank of East Asia|BEA; 花旗銀行|花旗|Citibank|Citi; 星展銀行|星展|DBS Bank|DBS; 大新銀行|大新|Dah Sing Bank|Dah Sing;
        中信銀行國際|中信銀行（國際）|信銀國際|中信|China CITIC Bank International|CITIC|CNCBI; 工銀亞洲|工商銀行|ICBC|ICBC Asia;
        建行亞洲|建設銀行|建行|China Construction Bank|CCB; 交通銀行|交行|Bank of Communications|BoCom; 眾安銀行|眾安|ZA Bank|ZA;
        Mox|Mox Bank`,
      t3: `創興銀行|創興|Chong Hing Bank|Chong Hing; 上海商業銀行|上商|Shanghai Commercial Bank; 南洋商業銀行|南商|Nanyang Commercial Bank|NCB;
        招商永隆銀行|永隆銀行|招商永隆|CMB Wing Lung Bank|Wing Lung Bank; 華僑銀行|永亨銀行|華僑永亨|OCBC Bank|OCBC|OCBC Wing Hang|Wing Hang Bank;
        大眾銀行|Public Bank; 匯立銀行|WeLab Bank|WeLab; 理慧銀行|livi bank|livi; 農業銀行|農行|Agricultural Bank of China|ABC;
        富邦銀行|Fubon Bank|Fubon`,
      t4: `集友銀行|集友|Chiyu Banking Corporation|Chiyu Bank|Chiyu; 天星銀行|Airstar Bank|Airstar; 螞蟻銀行|Ant Bank;
        富融銀行|Fusion Bank; 平安壹賬通銀行|PAObank|PAO Bank`
    },
    {
      id: "life-shop", cat: "life",
      zh: "講一間香港連鎖店（便利店、藥房、電器、餅店、百貨…超市除外）",
      q: "Name a chain store in HK (convenience store, pharmacy, electronics, bakery, department store… not supermarkets)",
      gem: "千色店",
      t1: `7-Eleven|7仔|七仔|seven eleven|711|7-11; OK便利店|Circle K|OK; 萬寧|Mannings; 屈臣氏|Watsons; 莎莎|Sasa;
        豐澤|Fortress; 百老匯|Broadway; 日本城|JHC|Japan Home Centre`,
      t2: `卓悅|Bonjour; 實惠|Pricerite; 宜家家居|宜家|IKEA; 蘇寧|Suning; 優品360|Bestmart 360|Bestmart; 美心西餅|Maxim's Cake Shop|Maxim's Cakes;
        聖安娜餅屋|聖安娜|Saint Honore|St Honore; 奇華餅家|奇華|Kee Wah Bakery|Kee Wah; 周大福|Chow Tai Fook; 六福珠寶|六福|Lukfook|Luk Fook;
        周生生|Chow Sang Sang; 鴻福堂|Hung Fook Tong; 無印良品|MUJI; 優衣庫|UNIQLO; 佐丹奴|Giordano; 崇光|SOGO;
        中原地產|中原|Centaline; 美聯物業|美聯|Midland`,
      t3: `位元堂|Wai Yuen Tong; 余仁生|Eu Yan Sang; 謝瑞麟|TSL; 堡獅龍|Bossini; 東海堂|Arome; 零食物語|Okashi Land;
        先施|Sincere; 永安百貨|永安|Wing On; 連卡佛|Lane Crawford; 利嘉閣|Ricacorp; G2000; 鱷魚恤|Crocodile`,
      t4: `千色店|Colourmix`
    },
    {
      id: "life-slang", cat: "life",
      zh: "講一句香港潮語或者廣東話俗語", q: "Name a piece of Hong Kong slang or Cantonese expression",
      gem: "食詐糊",
      t1: `收皮|sau pei; hea|hea下; chur|好chur; 屈機|wat gei; 食檸檬|eat lemon; 甩底|lat dai; 放飛機|fong fei gei;
        吹水|chui sui|chui seui; 黐線|chi sin|chisin; 大鑊|dai wok; 搞掂|搞定|gau dim; 是但|si dan; 港女|kong nui|gong neoi;
        毒男|duk nam; 鬼佬|gweilo|gwailo|gweilou; 靚仔|leng jai|leng zai|lengjai; 走鬼|jau gwai; 炒魷魚|chau yau yu`,
      t2: `扮嘢|ban ye; 老奉|lo fung; 中伏|jung fuk|zung fuk; 打卡|da ka; 爆seed; 潛水|chim sui; 蛇王|se wong; 劈炮|pek paau;
        搏懵|bok mung; 擺烏龍|baai wu lung; 冇眼睇|mo ngaan tai|mo ngan tai; 雞同鴨講|gai tung aap gong; 拍拖|paak to|pak tor;
        掟煲|deng bou|deng bo; 撞板|jong baan; 抽水|chau sui; 頂唔順|ding m seun; 師奶|si nai; 差佬|chai lo|chai lou;
        著數|jetso|jet so; on9; 正|jeng|zeng; 頹|tui; chok|chok樣`,
      t3: `九唔搭八|gau m daap baat; 黐脷筋|chi lei gan; 食塞米|sik sak mai; 跪低|gwai dai; 求其|kau kei; 筍|筍盤|sun;
        摺|摺毒|jip; 港豬|kong jyu; 小學雞|siu hok gai; 戇居|ngong geui; 嗱嗱臨|na na lam; 食軟飯|sik yuen faan;
        戴綠帽|daai luk mou; 擦鞋|chat haai|chat hai; 大癲|dai din; 雞碎|gai seui; 巴打|ba da; 絲打|si da; 樓主|lau zyu;
        食花生|sik fa sang; 見光死|gin gwong sei; 頭頭碰著黑|tau tau pung jeuk hak; 港孩|kong hai; 怪獸家長|monster parent`,
      t4: `食詐糊|sik ja wu; 心大心細|sam dai sam sai; 有冇搞錯|yau mo gau cho; 揩嘢|haai ye; 你條粉腸|fan cheung;
        吹雞|chui gai; 鹹濕|haam sap|ham sap; 老坑|lo haang; 鬼妹|gwai mui`
    },
    {
      id: "life-newspaper", cat: "life",
      zh: "講一份香港報紙（現存或者已停刊都得）", q: "Name a Hong Kong newspaper (current or defunct)",
      gem: "華僑日報",
      t1: `蘋果日報|蘋果|Apple Daily; 東方日報|東方|Oriental Daily News|Oriental Daily; 明報|Ming Pao; 星島日報|星島|Sing Tao Daily|Sing Tao;
        南華早報|South China Morning Post|SCMP`,
      t2: `頭條日報|頭條|Headline Daily; 太陽報|The Sun; 成報|Sing Pao; 信報|Hong Kong Economic Journal|HKEJ;
        經濟日報|香港經濟日報|Hong Kong Economic Times|HKET; 大公報|Ta Kung Pao; 文匯報|Wen Wei Po; 英文虎報|The Standard|Standard;
        都市日報|Metro Daily|Metro; 晴報|Sky Post; am730`,
      t3: `香港商報|Hong Kong Commercial Daily; 新報|Hong Kong Daily News; 天天日報|Tin Tin Daily News|Tin Tin Daily`,
      t4: `華僑日報|Wah Kiu Yat Po; 工商日報|Kung Sheung Daily News|Kung Sheung Daily`
    },
    {
      id: "life-university", cat: "life",
      zh: "講一間香港大學或者專上院校", q: "Name a university or tertiary institution in Hong Kong",
      gem: "珠海學院",
      t1: `香港大學|港大|HKU|University of Hong Kong|Hong Kong University; 香港中文大學|中大|CUHK|Chinese University of Hong Kong|Chinese University;
        香港科技大學|科大|HKUST|UST|Hong Kong University of Science and Technology; 香港理工大學|理大|理工|PolyU|Hong Kong Polytechnic University;
        香港城市大學|城大|CityU|City University of Hong Kong; 香港浸會大學|浸大|浸會|HKBU|Hong Kong Baptist University|Baptist University`,
      t2: `嶺南大學|嶺大|Lingnan University|Lingnan; 香港教育大學|教大|教院|EdUHK|Education University of Hong Kong|HKIEd;
        香港都會大學|都大|公開大學|公大|HKMU|Hong Kong Metropolitan University|Open University|OUHK;
        香港樹仁大學|樹仁|Hong Kong Shue Yan University|Shue Yan|HKSYU; 香港恒生大學|恒大|恒生管理學院|Hang Seng University of Hong Kong|HSUHK;
        香港演藝學院|演藝|Hong Kong Academy for Performing Arts|HKAPA`,
      t3: `香港聖方濟各大學|聖方濟各|明愛專上學院|Saint Francis University|Caritas Institute of Higher Education; 東華學院|Tung Wah College;
        香港高等教育科技學院|THEi|Technological and Higher Education Institute of Hong Kong; 香港專業教育學院|IVE|職業訓練局|VTC`,
      t4: `珠海學院|Chu Hai College|Chu Hai; 能仁專上學院|能仁|Hong Kong Nang Yan College|Nang Yan; 宏恩基督教學院|宏恩|Gratia Christian College;
        港專|HKCT`
    },
    {
      id: "life-festival", cat: "life",
      zh: "講一個香港人會過嘅節日", q: "Name a festival or holiday celebrated in Hong Kong",
      gem: "驚蟄",
      t1: `農曆新年|新年|春節|過年|Chinese New Year|Lunar New Year|CNY|Spring Festival; 中秋節|中秋|Mid-Autumn Festival|Mid Autumn|Mooncake Festival;
        端午節|端午|五月節|Tuen Ng Festival|Dragon Boat Festival|Tuen Ng; 聖誕節|聖誕|Christmas|Xmas;
        清明節|清明|Ching Ming Festival|Ching Ming|Qingming|Tomb Sweeping Day; 復活節|Easter`,
      t2: `重陽節|重陽|Chung Yeung Festival|Chung Yeung|Double Ninth; 元宵節|元宵|Lantern Festival; 冬至|Winter Solstice|Dong Zhi;
        佛誕|Buddha's Birthday; 情人節|Valentine's Day|Valentines; 萬聖節|Halloween; 國慶日|國慶|National Day;
        香港特別行政區成立紀念日|回歸紀念日|七一|HKSAR Establishment Day|July 1; 元旦|New Year's Day|New Year;
        勞動節|五一|Labour Day|Labor Day|May Day; 長洲太平清醮|太平清醮|搶包山|Cheung Chau Bun Festival|Bun Festival`,
      t3: `盂蘭節|盂蘭|中元節|鬼節|Hungry Ghost Festival|Yu Lan Festival|Yu Lan; 七夕|七姐誕|乞巧節|Qixi|Chinese Valentine's Day|Seven Sisters Festival;
        天后誕|Tin Hau Festival|Tin Hau's Birthday; 母親節|Mother's Day; 父親節|Father's Day;
        大坑舞火龍|舞火龍|Tai Hang Fire Dragon Dance|Fire Dragon Dance`,
      t4: `驚蟄|打小人|Jingzhe|Ging Jat|villain hitting; 車公誕|Che Kung Festival|Che Kung's Birthday; 譚公誕|Tam Kung Festival;
        人日|Yan Yat|Renri; 洪聖誕|Hung Shing Festival; 觀音開庫|Kwun Yam Treasury Opening`
    },

    /* ============================== 音樂 MUSIC ============================== */
    {
      id: "music-70s", cat: "music",
      zh: "講一個七十年代紅嘅粵語歌手或者組合", q: "Name a Cantopop singer or group who was big in the 1970s",
      gem: "泰迪羅賓",
      t1: `許冠傑|Sam Hui; 羅文|Roman Tam; 甄妮|Jenny Tseng; 汪明荃|Liza Wang; 徐小鳳|Paula Tsui`,
      t2: `溫拿|溫拿樂隊|The Wynners|Wynners; 譚詠麟|Alan Tam; 葉麗儀|Frances Yip; 關正傑|Michael Kwan; 林子祥|George Lam;
        鄭少秋|Adam Cheng; 鍾鎮濤|Kenny Bee; 陳秋霞|Chelsia Chan`,
      t3: `仙杜拉|Sandra Lang; 張德蘭|Teresa Cheung; 區瑞強|Albert Au; 陳美齡|Agnes Chan; 杜麗莎|Teresa Carpio;
        關菊英|Susanna Kwan; 黃霑|James Wong; 葉振棠|Johnny Yip; 薰妮|Fun Ni|Fan Ni`,
      t4: `泰迪羅賓|Teddy Robin; 鄧麗君|Teresa Teng; 尹光|Wan Kwong; 鄭錦昌|Cheng Kam Cheong`
    },
    {
      id: "music-80s", cat: "music",
      zh: "講一個八十年代紅嘅粵語歌手或者組合", q: "Name a Cantopop singer or group who was big in the 1980s",
      gem: "Raidas",
      t1: `張國榮|哥哥|Leslie Cheung; 梅艷芳|Anita Mui; 譚詠麟|校長|Alan Tam; 陳百強|Danny Chan; Beyond; 張學友|Jacky Cheung; 劉德華|Andy Lau`,
      t2: `林子祥|George Lam; 葉蒨文|Sally Yeh; 陳慧嫻|Priscilla Chan; 林憶蓮|Sandy Lam; 達明一派|Tat Ming Pair|Tat Ming;
        太極|太極樂隊|Taichi; 呂方|David Lui; 李克勤|Hacken Lee; 徐小鳳|Paula Tsui; 甄妮|Jenny Tseng; 羅文|Roman Tam;
        草蜢|Grasshopper`,
      t3: `杜德偉|Alex To; 夏韶聲|Danny Summer; 關淑怡|Shirley Kwan; 劉美君|Prudence Liew; 黃凱芹|Christopher Wong;
        鄺美雲|Cally Kwong; 陳潔靈|Elisa Chan; 林志美|Samantha Lam; 區瑞強|Albert Au; 葉振棠|Johnny Yip; 鍾鎮濤|Kenny Bee;
        王傑|Dave Wang; 蔡國權|Choi Kwok Kuen; 蔡楓華|Choi Fung Wah`,
      t4: `Raidas; 蔣志光|Ram Chiang; 韋綺珊|Wai Yee Shan`
    },
    {
      id: "music-90s", cat: "music",
      zh: "講一個九十年代紅嘅粵語歌手或者組合", q: "Name a Cantopop singer or group who was big in the 1990s",
      gem: "彭羚",
      t1: `張學友|歌神|Jacky Cheung; 劉德華|華仔|Andy Lau; 黎明|Leon Lai; 郭富城|Aaron Kwok; 王菲|Faye Wong; 鄭秀文|Sammi Cheng;
        陳慧琳|Kelly Chen`,
      t2: `周慧敏|Vivian Chow; 梁詠琪|Gigi Leung; 李克勤|Hacken Lee; 許志安|Andy Hui; 陳奕迅|Eason Chan; 古巨基|Leo Ku;
        鄭伊健|Ekin Cheng; 謝霆鋒|Nicholas Tse; 張智霖|Julian Cheung; 莫文蔚|Karen Mok; 林憶蓮|Sandy Lam; 葉蒨文|Sally Yeh;
        Beyond; 草蜢|Grasshopper; 蘇永康|William So; 楊千嬅|Miriam Yeung`,
      t3: `陳曉東|Daniel Chan; 梁漢文|Edmond Leung; 黃耀明|Anthony Wong; 鄭中基|Ronald Cheng; 關淑怡|Shirley Kwan;
        劉美君|Prudence Liew; 陳小春|Jordan Chan; 軟硬天師|軟硬|Softhard; 杜德偉|Alex To; 湯寶如|Tong Po Yu; 黎瑞恩|Lai Sui Yan;
        李蕙敏|Amanda Lee`,
      t4: `彭羚|Cass Phang; 王馨平|Linda Wong; 林海峰|Jan Lamb; 葛民輝|Eric Kot; 陳慧嫻|Priscilla Chan`
    },
    {
      id: "music-2000s", cat: "music",
      zh: "講一個二千年代紅嘅粵語歌手或者組合", q: "Name a Cantopop singer or group who was big in the 2000s",
      gem: "at17",
      t1: `陳奕迅|Eason Chan|Eason; 容祖兒|Joey Yung; Twins; 楊千嬅|Miriam Yeung; 古巨基|Leo Ku; 謝霆鋒|Nicholas Tse;
        鄭秀文|Sammi Cheng`,
      t2: `方大同|Khalil Fong; 側田|Justin Lo; 衛蘭|Janice Vidal|Janice; 謝安琪|Kay Tse; 鄧麗欣|Stephy Tang; 薛凱琪|Fiona Sit;
        何韻詩|Denise Ho|HOCC; 王菀之|Ivana Wong; 張敬軒|Hins Cheung; 周柏豪|Pakho Chau; 吳雨霏|Kary Ng; 鄧紫棋|G.E.M.|GEM;
        陳柏宇|Jason Chan; 林峯|Raymond Lam; 李克勤|Hacken Lee; 許志安|Andy Hui; 梁詠琪|Gigi Leung; 陳慧琳|Kelly Chen`,
      t3: `Shine; 農夫|FAMA; Boy'z|Boyz; 官恩娜|Ella Koon; 周國賢|Endy Chow; 鄭融|Stephanie Cheng; 泳兒|Vincy Chan|Vincy;
        洪卓立|Ken Hung; 方力申|Alex Fong; 陳冠希|Edison Chen; 劉浩龍|Wilfred Lau; 吳浩康|Deep Ng; 麥浚龍|Juno Mak;
        鄭希怡|Yumiko Cheng; 關心妍|Jade Kwan; 李逸朗|Don Li; Mr.; RubberBand|Rubber Band; 蘇永康|William So;
        梁漢文|Edmond Leung; Cookies`,
      t4: `at17; 2R; Sun Boy'z|Sun Boyz; 張繼聰|Louis Cheung; 陳偉霆|William Chan; Hotcha`
    },
    {
      id: "music-2010s", cat: "music",
      zh: "講一個2010年代至今冒起嘅粵語歌手或者組合", q: "Name a Cantopop singer or group who rose to fame in the 2010s–2020s",
      gem: "my little airport",
      t1: `MIRROR|Mirror; 姜濤|Keung To; 鄧紫棋|G.E.M.|GEM; 盧瀚霆|Anson Lo; Dear Jane`,
      t2: `Collar; ERROR; 張天賦|MC 張天賦|MC Cheung Tinfu|MC; 陳卓賢|Ian Chan|Ian; 林家謙|Terence Lam; 炎明熹|Gigi Yim;
        馮允謙|Jay Fung; 胡鴻鈞|Hubert Wu; 周殷廷|Yan Ting|Yanting; 鄭欣宜|Joyce Cheng; C AllStar|C Allstar; 陳蕾|Panther Chan;
        林欣彤|Mag Lam; 柳應廷|Jer Lau|Jer; 呂爵安|Edan Lui|Edan; 江𤒹生|江烱生|Anson Kong|AK; Supper Moment; Tyson Yoshi`,
      t3: `許靖韻|Angela Hui; 菊梓喬|Hana Kuk; 小塵埃|Serrini; 岑寧兒|Yoyo Sham; 雲浩影|Cloud Wan; 姚焯菲|Chantel Yiu;
        江海迦|AGA; 林奕匡|Phil Lam; 陳健安|On Chan; 黃妍|Cath Wong; 郭嘉駿|193; 邱士縉|Stanley Yau|Stanley;
        李駿傑|Jeremy Lee|Jeremy; 盧凱彤|Ellen Joyce Loo|Ellen Loo; Kolor; ToNick`,
      t4: `my little airport; Gareth.T|Gareth T; 陳凱詠|Jace Chan; 鄧小巧|Moon Tang`
    },
    {
      id: "music-band", cat: "music",
      zh: "講一隊香港樂隊或者組合", q: "Name a Hong Kong band or pop group",
      gem: "Raidas",
      t1: `Beyond; Twins; MIRROR|Mirror; 草蜢|Grasshopper; 溫拿|溫拿樂隊|The Wynners|Wynners`,
      t2: `達明一派|Tat Ming Pair|Tat Ming; 太極|太極樂隊|Taichi; 軟硬天師|軟硬|Softhard; Dear Jane; RubberBand|Rubber Band; Mr.;
        ERROR; Collar; 農夫|FAMA; at17; Shine; Boy'z|Boyz`,
      t3: `C AllStar|C Allstar; Supper Moment; my little airport; Cookies; 2R; Sun Boy'z|Sun Boyz; ToNick; Kolor; Lollipop F|Lollipop@F|Lollipop;
        Hotcha`,
      t4: `Raidas; 觸執毛|Chochukmo; 24Herbs; LMF|大懶堂; The Lotus|蓮花樂隊`
    },
    {
      id: "music-mirror", cat: "music",
      zh: "講一個MIRROR或者ERROR成員", q: "Name a member of MIRROR or ERROR",
      gem: "陳瑞輝",
      t1: `姜濤|Keung To|姜B; 盧瀚霆|Anson Lo|AL`,
      t2: `陳卓賢|Ian Chan|Ian; 柳應廷|Jer Lau|Jer; 呂爵安|Edan Lui|Edan; 江𤒹生|江烱生|Anson Kong|AK; 楊樂文|Lokman Yeung|Lokman;
        邱士縉|Stanley Yau|Stanley; 何啟華|肥仔|Fatboy`,
      t3: `李駿傑|Jeremy Lee|Jeremy; 王智德|Alton Wong|Alton; 邱傲然|Tiger Yau|Tiger; 鄧肇欣|Dee; 郭嘉駿|193`,
      t4: `陳瑞輝|Frankie Chan|Frankie; 梁業|阿業|Ah Yip|Yip`
    },
    {
      id: "song-eason", cat: "music",
      zh: "講一首陳奕迅嘅歌", q: "Name a song by Eason Chan 陳奕迅", hint: "中文歌名 Chinese title",
      gem: "沙龍",
      t1: `浮誇; K歌之王; 富士山下; 單車; 十年; 好久不見; 陀飛輪; 孤勇者; 明年今日`,
      t2: `葡萄成熟時; 愛情轉移; 苦瓜; 不要說話; 你的背包; 淘汰; 夕陽無限好; 人來人往; 最佳損友; 不如不見; 1874; 紅玫瑰; 白玫瑰;
        Shall We Talk; 歲月如歌; 無條件`,
      t3: `兄妹; 七百年後; 讓我留在你身邊; 陪你度過漫長歲月; 一絲不掛; 任我行; 落花流水; 黃金時代; 與我常在; 無人之境; 碌卡; 低等動物`,
      t4: `沙龍; 斯德哥爾摩情人; 婚禮的祝福; 聖誕結; 你給我聽好`
    },
    {
      id: "song-anita", cat: "music",
      zh: "講一首梅艷芳嘅歌", q: "Name a song by Anita Mui 梅艷芳", hint: "中文歌名 Chinese title",
      gem: "似火探戈",
      t1: `似水流年; 壞女孩; 夕陽之歌; 女人花; 胭脂扣; 烈焰紅唇|烈燄紅唇`,
      t2: `親密愛人; 赤的疑惑; 似是故人來; 夢伴; 冰山大火; 芳華絕代; 心債; 飛躍舞台; 蔓珠莎華; 抱緊眼前人`,
      t3: `妖女; 將冰山劈開; 愛將; 淑女; 夢裡共醉; 緣份; 封面女郎; 孤身走我路; 交出我的心; 心仍是冷; 歌之女; 床前明月光; 相愛很難`,
      t4: `似火探戈; 黑夜的豹; 情歸何處; 一舞傾情; 珍惜再會時; IQ博士`
    },
    {
      id: "song-beyond", cat: "music",
      zh: "講一首Beyond嘅歌", q: "Name a song by Beyond", hint: "中文歌名 Chinese title",
      gem: "永遠等待",
      t1: `海闊天空; 光輝歲月; 真的愛你; 喜歡你; 不再猶豫; 灰色軌跡`,
      t2: `情人; 大地; 冷雨夜; 午夜怨曲; 長城; 再見理想; 歲月無聲; 原諒我今天; Amani|AMANI; 早班火車; 誰伴我闖蕩`,
      t3: `舊日的足跡; 逝去日子; 俾面派對; 無聲的告別; 不可一世; 遙望; 抗戰二十年; 我是憤怒; 你知道我的迷惘; 真的見証|真的見證`,
      t4: `永遠等待; 農民`
    },
    {
      id: "song-leslie", cat: "music",
      zh: "講一首張國榮嘅歌", q: "Name a song by Leslie Cheung 張國榮", hint: "中文歌名 Chinese title",
      gem: "由零開始",
      t1: `風繼續吹; Monica; 當年情; 沉默是金; 倩女幽魂; 我; 追; 紅`,
      t2: `有誰共鳴; 春夏秋冬; 共同度過; 拒絕再玩; 無心睡眠; 側面; 最冷一天; 當愛已成往事; 怪你過分美麗; 芳華絕代`,
      t3: `不羈的風; 儂本多情; 為你鍾情; 有心人; 今生今世; 左右手; 大熱; 陪你倒數; 夢到內河; 緣份; 紅顏白髮; 風再起時`,
      t4: `由零開始; Stand Up; 無需要太多; 一切隨風`
    },
    {
      id: "song-jacky", cat: "music",
      zh: "講一首張學友嘅歌", q: "Name a song by Jacky Cheung 張學友", hint: "中文歌名 Chinese title",
      gem: "夕陽醉了",
      t1: `吻別; 一千個傷心的理由; 每天愛你多一些; 她來聽我的演唱會; 遙遠的她; 祝福; 情書; 只想一生跟你走`,
      t2: `一路上有你; 我真的受傷了; 偷心; 心如刀割; 你好毒; 秋意濃; 李香蘭; 月半彎; 慢慢; 情網; 我等到花兒也謝了;
        如果這都不算愛; 相思風雨中; 分手總要在雨天`,
      t3: `等你等到我心痛; 心碎了無痕; 回頭太難; 愛是永恆; 你的名字我的姓氏; 相愛很難`,
      t4: `夕陽醉了; 情已逝`
    },
    {
      id: "song-faye", cat: "music",
      zh: "講一首王菲嘅歌", q: "Name a song by Faye Wong 王菲", hint: "中文歌名 Chinese title",
      gem: "冷戰",
      t1: `紅豆; 傳奇; 因為愛情; 我願意; 容易受傷的女人; 匆匆那年; 夢中人`,
      t2: `約定; 人間; 執迷不悔; 曖昧; 催眠; 但願人長久; 你快樂所以我快樂; 流年; 笑忘書; 天空; 棋子`,
      t3: `浮躁; 寒武紀; 百年孤寂; 我也不想這樣; 胡思亂想; 只愛陌生人; 給自己的情書; 暗湧; 開到荼蘼; 將愛`,
      t4: `冷戰; 心經; 乘客; 寓言`
    },
    {
      id: "song-samhui", cat: "music",
      zh: "講一首許冠傑嘅歌", q: "Name a song by Sam Hui 許冠傑", hint: "中文歌名 Chinese title",
      gem: "制水歌",
      t1: `半斤八兩; 浪子心聲; 鬼馬雙星; 天才與白痴|天才白痴; 沉默是金`,
      t2: `賣身契; 學生哥; 最佳拍檔; 雙星情歌; 話知你97|話知你九七; 鐵塔凌雲; 打雀英雄傳`,
      t3: `摩登保鑣; 加價熱潮; 世事如棋; 最緊要好玩; 尖沙咀Susie; 印象`,
      t4: `制水歌; 日本娃娃; 你有你講`
    },
    {
      id: "song-alantam", cat: "music",
      zh: "講一首譚詠麟嘅歌", q: "Name a song by Alan Tam 譚詠麟", hint: "中文歌名 Chinese title",
      gem: "捕風的漢子",
      t1: `愛在深秋; 朋友; 一生中最愛; 講不出再見; 水中花`,
      t2: `霧之戀; 愛情陷阱; 半夢半醒; 卡拉永遠OK; 酒紅色的心; 幻影`,
      t3: `雨夜的浪漫; 暴風女神|暴風女神Lorelei|Lorelei; 擁抱; 愛的根源`,
      t4: `捕風的漢子; 情憑誰來定錯對`
    },
    {
      id: "song-priscilla", cat: "music",
      zh: "講一首陳慧嫻嘅歌", q: "Name a song by Priscilla Chan 陳慧嫻", hint: "中文歌名 Chinese title",
      gem: "花店",
      t1: `千千闕歌; 飄雪; 傻女; 人生何處不相逢`,
      t2: `逝去的諾言; 夜機; 跳舞街; 紅茶館; 歸來吧; 永遠是你的朋友; 情意結`,
      t3: `痴情意外; 不羈戀人; 孤單背影`,
      t4: `花店; 今天的愛人是誰; 地球和月亮的故事`
    },
    {
      id: "song-joey", cat: "music",
      zh: "講一首容祖兒嘅歌", q: "Name a song by Joey Yung 容祖兒", hint: "中文歌名 Chinese title",
      gem: "跟珍芳達做健身操",
      t1: `我的驕傲; 揮著翅膀的女孩; 痛愛; 小小; 心淡`,
      t2: `逃避你; 搜神記; 黃色大門; 抱抱; 世上只有; 習慣失戀; 花千樹`,
      t3: `隆重登場; 16號愛人; 怯; 破相; 天窗; 東京人壽; 一拍兩散; 牆紙; 山口百惠; 越唱越強`,
      t4: `跟珍芳達做健身操; 借過; 去火星戀愛; 空港; 蜉蝣; 最後的茱麗葉; 心花怒放`
    },
    {
      id: "song-twins", cat: "music",
      zh: "講一首Twins嘅歌", q: "Name a song by Twins", hint: "中文歌名 Chinese title",
      gem: "冬令時間",
      t1: `戀愛大過天; 下一站天后; 明愛暗戀補習社; 女生宿舍`,
      t2: `我們的紀念冊; 士多啤梨蘋果橙; 眼紅紅; 死性不改; 莫斯科沒有眼淚`,
      t3: `風箏與風; 八十塊環遊世界; 星光遊樂園; 女人味; 飲歌; 幼稚園`,
      t4: `冬令時間; 傷心情歌; 你不是好情人; 救生圈; 飄零燕`
    },
    {
      id: "song-andylau", cat: "music",
      zh: "講一首劉德華嘅歌", q: "Name a song by Andy Lau 劉德華", hint: "中文歌名 Chinese title",
      gem: "開心的馬騮",
      t1: `忘情水; 中國人; 冰雨; 謝謝你的愛; 今天; 男人哭吧不是罪`,
      t2: `練習; 一起走過的日子; 笨小孩; 恭喜發財; 來生緣; 天意; 暗裡著迷; 真我的風采; 愛你一萬年`,
      t3: `世界第一等; 17歲|十七歲; 黃種人; 可不可以; 我和我追逐的夢`,
      t4: `開心的馬騮`
    },

    /* ============================== 影視 FILM & TV ============================== */
    {
      id: "screen-tvbdrama", cat: "screen",
      zh: "講一套TVB劇", q: "Name a TVB drama series",
      gem: "網中人",
      t1: `大時代|The Greed of Man; 衝上雲霄|Triumph in the Skies; 宮心計|Beyond the Realm of Conscience; 溏心風暴|Heart of Greed;
        金枝慾孽|War and Beauty; 射鵰英雄傳|射雕英雄傳|The Legend of the Condor Heroes; 尋秦記|A Step into the Past; 上海灘|The Bund;
        愛．回家|愛回家|Come Home Love; 新聞女王|The Queen of News`,
      t2: `天龍八部|Demi-Gods and Semi-Devils; 鹿鼎記|The Duke of Mount Deer; 神鵰俠侶|神雕俠侶|The Return of the Condor Heroes;
        倚天屠龍記|The Heaven Sword and Dragon Saber|The Heaven Sword and Dragon Sabre; 笑傲江湖|State of Divinity|The Smiling, Proud Wanderer;
        創世紀|At the Threshold of an Era; 妙手仁心|Healing Hands; 陀槍師姐|Armed Reaction; 刑事偵緝檔案|Detective Investigation Files;
        壹號皇庭|File of Justice; 法證先鋒|Forensic Heroes; 使徒行者|Line Walker; 巾幗梟雄|Rosy Business; 天與地|When Heaven Burns;
        公主嫁到|Can't Buy Me Love; 西遊記|Journey to the West; 包青天|Justice Pao; 鑑證實錄|Untraceable Evidence`,
      t3: `義不容情|Looking Back in Anger; 真情|A Kindred Spirit; 皆大歡喜|Virtues of Harmony; 學警雄心|The Academy;
        學警出更|On the First Beat; 名門暗戰|Silver Spoon, Sterling Shackles; 怒火街頭|Ghetto Justice; 潛行狙擊|Lives of Omission;
        大太監|The Confidant; 珠光寶氣|The Gem of Life; 家好月圓|溏心風暴之家好月圓|Moonlight Resonance; 回到三國|Three Kingdoms RPG;
        降魔的|The Exorcist's Meter; 白色強人|Big White Duel; 再創世紀|Another Era; 金宵大廈|Barrack O'Karma; 飛虎|Tiger Cubs;
        天地豪情|Secret of the Heart; 新紮師兄|Police Cadet '84|Police Cadet; 雪山飛狐|The Flying Fox of Snowy Mountain`,
      t4: `網中人|The Good, the Bad and the Ugly; 楚留香|Chor Lau-heung; 書劍恩仇錄|The Romance of the Book and Sword;
        碧血劍|The Sword Stained with Royal Blood; 流氓大亨; 天蠶變`
    },
    {
      id: "screen-tvbactor", cat: "screen",
      zh: "講一個TVB出身或者拍過好多TVB劇嘅演員", q: "Name a TVB actor or actress (past or present)",
      gem: "廖啟智",
      t1: `周潤發|發哥|Chow Yun-fat; 劉德華|華仔|Andy Lau; 梁朝偉|Tony Leung|Tony Leung Chiu-wai; 鄭少秋|秋官|Adam Cheng;
        汪明荃|阿姐|Liza Wang; 佘詩曼|Charmaine Sheh; 林峯|Raymond Lam; 古天樂|Louis Koo; 黎耀祥|Wayne Lai; 黃日華|Felix Wong`,
      t2: `苗僑偉|Michael Miu; 湯鎮業|Kent Tong; 鄭裕玲|Carol Cheng|Do Do Cheng|Dodo Cheng; 劉嘉玲|Carina Lau; 翁美玲|Barbara Yung;
        米雪|Michelle Yim; 趙雅芝|Angie Chiu; 劉青雲|Lau Ching-wan|Sean Lau; 郭晉安|Roger Kwok; 陳豪|Moses Chan; 林保怡|Bowie Lam;
        歐陽震華|Bobby Au-yeung; 羅嘉良|Gallen Lo; 宣萱|Jessica Hsuan; 郭可盈|Kenix Kwok; 蔡少芬|Ada Choi; 黃宗澤|Bosco Wong;
        吳卓羲|Ron Ng; 馬國明|Kenneth Ma; 胡杏兒|Myolie Wu; 楊怡|Tavia Yeung; 鍾嘉欣|Linda Chung; 陳展鵬|Ruco Chan;
        張家輝|Nick Cheung; 周星馳|Stephen Chow; 吳孟達|Ng Man-tat; 張智霖|Julian Cheung; 鄧萃雯|Sheren Tang; 張衛健|Dicky Cheung`,
      t3: `呂良偉|Ray Lui; 萬梓良|Alex Man; 陳慧珊|Flora Chan; 張可頤|Maggie Cheung Ho-yee; 黎姿|Gigi Lai; 關詠荷|Esther Kwan;
        陳鍵鋒|Sammul Chan; 楊茜堯|Elaine Yiu; 唐詩詠|Natalie Tong; 黃浩然|Ben Wong; 王浩信|Vincent Wong; 蕭正楠|Edwin Siu;
        黃翠如|Priscilla Wong; 朱千雪|Sisley Choi; 譚俊彥|Shaun Tam; 林家棟|Gordon Lam; 馬德鐘|Joe Ma; 鄭嘉穎|Kevin Cheng;
        胡定欣|Nancy Wu; 陳法拉|Fala Chen; 徐子珊|Kate Tsui; 吳鎮宇|Francis Ng; 劉松仁|Damian Lau; 周海媚|Kathy Chow;
        陳小春|Jordan Chan; 江華|Kong Wah; 林文龍|Alex Lam; 黃智雯|Mandy Wong; 蔡思貝|Cilla Kung; 郭羨妮|Sonija Kwok;
        陳山聰|Joel Chan`,
      t4: `廖啟智|Liu Kai-chi; 薛家燕|Nancy Sit; 羅蘭|Law Lan; 夏雨|Ha Yu; 秦沛|Paul Chun; 劉丹|Lau Dan; 苑瓊丹|Yuen King-tan`
    },
    {
      id: "screen-film", cat: "screen",
      zh: "講一套香港電影", q: "Name a Hong Kong film",
      gem: "富貴逼人",
      t1: `無間道|Infernal Affairs; 少林足球|Shaolin Soccer; 功夫|Kung Fu Hustle; 英雄本色|A Better Tomorrow;
        喜劇之王|King of Comedy|The King of Comedy; 大話西遊|A Chinese Odyssey; 唐伯虎點秋香|Flirting Scholar;
        食神|The God of Cookery|God of Cookery; 賭神|God of Gamblers; 古惑仔|Young and Dangerous; 葉問|Ip Man;
        倩女幽魂|A Chinese Ghost Story`,
      t2: `賭聖|All for the Winner; 甜蜜蜜|Comrades: Almost a Love Story|Comrades Almost a Love Story; 花樣年華|In the Mood for Love;
        重慶森林|Chungking Express; 阿飛正傳|Days of Being Wild; 春光乍洩|Happy Together; 胭脂扣|Rouge; 警察故事|Police Story;
        黃飛鴻|Once Upon a Time in China; 精武門|Fist of Fury; 殭屍先生|Mr. Vampire|Mr Vampire; 喋血雙雄|The Killer;
        監獄風雲|Prison on Fire; 秋天的童話|An Autumn's Tale|An Autumn Tale; 麥兜故事|My Life as McDull|McDull;
        歲月神偷|Echoes of the Rainbow; 桃姐|A Simple Life; 逃學威龍|Fight Back to School; 九品芝麻官|Hail the Judge;
        國產凌凌漆|From Beijing with Love; 寒戰|Cold War; 一代宗師|The Grandmaster; 2046; 志明與春嬌|Love in a Puff`,
      t3: `醉拳|Drunken Master; A計劃|Project A; 東邪西毒|Ashes of Time; 墮落天使|Fallen Angels; 辣手神探|Hard Boiled;
        天若有情|A Moment of Romance; 阿郎的故事|All About Ah-Long; 新不了情|C'est la vie, mon chéri; 審死官|Justice, My Foot!;
        家有囍事|All's Well, Ends Well; 一念無明|Mad World; 十年|Ten Years; 狂舞派|The Way We Dance; 逆流大叔|Men on the Dragon;
        淪落人|Still Human; 毒舌大狀|A Guilty Conscience; 九龍城寨之圍城|Twilight of the Warriors: Walled In|Twilight of the Warriors;
        破．地獄|破地獄|The Last Dance; 黑社會|Election; 金雞|Golden Chicken; 拆彈專家|Shock Wave; 竊聽風雲|Overheard;
        殺破狼|SPL|Kill Zone; 新警察故事|New Police Story; 少林三十六房|The 36th Chamber of Shaolin; 青蛇|Green Snake;
        新龍門客棧|New Dragon Gate Inn; 笑傲江湖|Swordsman; 東方不敗|Swordsman II; 鹿鼎記|Royal Tramp; 整蠱專家|Tricky Brains;
        精裝追女仔|The Romancing Star; 半斤八兩|The Private Eyes; 最佳拍檔|Aces Go Places; 縱橫四海|Once a Thief;
        旺角卡門|As Tears Go By`,
      t4: `富貴逼人|It's a Mad, Mad, Mad World; 鬼馬雙星|Games Gamblers Play; 新難兄難弟|He Ain't Heavy, He's My Father;
        玻璃之城|City of Glass; 投奔怒海|Boat People; 女人四十|Summer Snow; 男人四十|July Rhapsody; 細路祥|Little Cheung;
        香港製造|Made in Hong Kong; 槍火|鎗火|The Mission; 放．逐|放逐|Exiled; 神探|Mad Detective; 暗花|The Longest Nite;
        非常突然|Expect the Unexpected; PTU; 導火綫|Flash Point; 十月圍城|Bodyguards and Assassins; 激戰|Unbeatable;
        低俗喜劇|Vulgaria; 春嬌與志明|Love in the Buff; 掃毒|The White Storm; 濁水漂流|Drifting; 正義迴廊|The Sparring Partner;
        窄路微塵|The Narrow Road; 白日之下|In Broad Daylight; 年少日記|Time Still Turns the Pages; 填詞L|Lyricist Wannabe;
        飯戲攻心|Table for Six; 明日戰記|Warriors of Future; 智齒|Limbo; 樹大招風|Trivisa; 踏血尋梅|Port of Call;
        打擂台|Gallants; 叔．叔|叔叔|Suk Suk; 麥路人|I'm Livin' It; 幻愛|Beyond the Dream; 點五步|Weeds on Fire;
        金都|My Prince Edward; 七十二家房客|The House of 72 Tenants; 獨臂刀|The One-Armed Swordsman; 大醉俠|Come Drink with Me;
        唐山大兄|The Big Boss; 猛龍過江|The Way of the Dragon`
    },
    {
      id: "screen-director", cat: "screen",
      zh: "講一個香港電影導演", q: "Name a Hong Kong film director",
      gem: "關錦鵬",
      t1: `王家衛|Wong Kar-wai|WKW; 周星馳|星爺|Stephen Chow; 吳宇森|John Woo; 徐克|Tsui Hark; 杜琪峯|Johnnie To|Johnny To;
        成龍|Jackie Chan`,
      t2: `許鞍華|Ann Hui; 陳可辛|Peter Chan|Peter Ho-sun Chan; 劉偉強|Andrew Lau; 麥兆輝|Alan Mak; 林嶺東|Ringo Lam; 王晶|Wong Jing;
        洪金寶|Sammo Hung; 陳果|Fruit Chan; 爾冬陞|Derek Yee; 彭浩翔|Pang Ho-cheung|Edmond Pang; 葉偉信|Wilson Yip;
        林超賢|Dante Lam; 陳木勝|Benny Chan; 許冠文|Michael Hui`,
      t3: `莊文強|Felix Chong; 張婉婷|Mabel Cheung; 羅啟銳|Alex Law; 劉家良|Lau Kar-leung; 張徹|Chang Cheh; 胡金銓|King Hu;
        楚原|Chor Yuen; 李翰祥|Li Han-hsiang; 邱禮濤|Herman Yau; 劉鎮偉|Jeffrey Lau; 李力持|Lee Lik-chi; 鄭保瑞|Soi Cheang;
        曾國祥|Derek Tsang; 袁和平|Yuen Woo-ping; 唐季禮|Stanley Tong; 陳嘉上|Gordon Chan; 黃精甫|Wong Ching-po;
        譚家明|Patrick Tam; 嚴浩|Yim Ho; 于仁泰|Ronny Yu; 程小東|Ching Siu-tung; 張之亮|Jacob Cheung; 谷德昭|Vincent Kok;
        葉念琛|Patrick Kong`,
      t4: `關錦鵬|Stanley Kwan; 方育平|Allen Fong; 黃進|Wong Chun; 陳小娟|Oliver Chan; 黃綺琳|Norris Wong; 李駿碩|Jun Li;
        陳茂賢|Anselm Chan; 卓亦謙|Nick Cheuk; 吳煒倫|Jack Ng; 黃修平|Adam Wong; 周冠威|Kiwi Chow; 歐文傑|Jevons Au;
        郭子健|Derek Kwok; 麥曦茵|Heiward Mak; 楊曜愷|Ray Yeung; 林森|Lam Sum; 梁樂民|Longman Leung`
    },
    {
      id: "screen-comedian", cat: "screen",
      zh: "講一個香港諧星或者棟篤笑演員", q: "Name a Hong Kong comedian or comedy actor",
      gem: "梁醒波",
      t1: `周星馳|星爺|Stephen Chow; 黃子華|子華神|Dayo Wong; 吳孟達|達叔|Ng Man-tat; 許冠文|Michael Hui; 吳君如|Sandra Ng;
        曾志偉|Eric Tsang`,
      t2: `鄭中基|Ronald Cheng; 張達明|Cheung Tat-ming; 林海峰|Jan Lamb; 葛民輝|Eric Kot; 詹瑞文|Jim Chim; 阮兆祥|Louis Yuen;
        王祖藍|Wong Cho-lam; 許冠英|Ricky Hui; 陳百祥|阿叻|Natalis Chan; 毛舜筠|Teresa Mo; 沈殿霞|肥肥|Lydia Shum;
        歐陽震華|Bobby Au-yeung; 林盛斌|Bob Lam; 苑瓊丹|Yuen King-tan`,
      t3: `鄭丹瑞|旦哥|Lawrence Cheng; 新馬師曾|新馬仔|Sun Ma Sze Tsang; 吳耀漢|Richard Ng; 馮淬帆|Fung Tsui-fan; 岑建勳|John Shum;
        黃百鳴|Raymond Wong; 劉以達|Tats Lau; 谷德昭|Vincent Kok; 森美|Sammy Leung|Sammy; 盧海鵬|Lo Hoi-pang;
        張衛健|Dicky Cheung; 林日曦|Lam Yat-hei`,
      t4: `梁醒波|波叔|Leung Sing-por; 鄧寄塵|Tang Kei-chan; 譚炳文|Tam Bing-man`
    },
    {
      id: "screen-martialarts", cat: "screen",
      zh: "講一個香港武打／功夫片明星", q: "Name a Hong Kong martial-arts film star",
      gem: "茅瑛",
      t1: `李小龍|Bruce Lee; 成龍|Jackie Chan; 李連杰|Jet Li; 甄子丹|Donnie Yen; 洪金寶|Sammo Hung`,
      t2: `元彪|Yuen Biao; 楊紫瓊|Michelle Yeoh; 劉家輝|Gordon Liu; 狄龍|Ti Lung; 姜大衛|David Chiang; 王羽|Jimmy Wang Yu|Jimmy Wang;
        林正英|Lam Ching-ying; 趙文卓|Vincent Zhao; 謝霆鋒|Nicholas Tse; 林青霞|Brigitte Lin`,
      t3: `惠英紅|Kara Hui|Kara Wai; 鄭佩佩|Cheng Pei-pei; 傅聲|Alexander Fu Sheng|Fu Sheng; 陳觀泰|Chen Kuan-tai; 羅烈|Lo Lieh;
        元華|Yuen Wah; 元秋|Yuen Qiu; 錢小豪|Chin Siu-ho; 梁小龍|Bruce Leung; 楊麗菁|Cynthia Khan; 劉家良|Lau Kar-leung;
        袁和平|Yuen Woo-ping; 李賽鳳|Moon Lee; 胡慧中|Sibelle Hu; 熊欣欣|Hung Yan-yan`,
      t4: `茅瑛|Angela Mao; 苗可秀|Nora Miao; 午馬|Wu Ma`
    }
  ]
};
