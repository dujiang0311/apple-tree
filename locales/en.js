"use strict";

const referenceNames = {
  "polandGI": "Polish quality inspectorate · Grójec apples",
  "kentGarden": "Visit Kent · National Fruit Collection",
  "nzreg": "Pinehaven · Greytown",
  "jazzNZ": "T&G · Jazz growing regions",
  "gb1": "National Fruit Collection · Egremont Russet",
  "gb2": "National Fruit Collection · Discovery",
  "gb3": "National Fruit Collection · Worcester Pearmain",
  "gb4": "National Fruit Collection · Ashmead’s Kernel",
  "gb5": "National Fruit Collection · Blenheim Orange",
  "gb6": "National Fruit Collection · Lord Lambourne",
  "it1": "South Tyrol Apple Consortium · varieties",
  "au1": "Aussie Apples · varieties",
  "gunma": "Gunma · local cultivars",
  "akibaeJA": "JA Nagano · Akibae",
  "korea": "Korea RDA · Arisoo",
  "kr4": "Yesan Agricultural Technology Center",
  "us3": "Washington Apple Commission · Cameo",
  "usAmb": "Washington Apple Commission · Ambrosia",
  "can5": "Buy BC · Apples",
  "can": "Ontario Apple Growers · usage guide",
  "can4": "Foodland Ontario · apples",
  "au7": "Luv’ya · Smitten",
  "nz5": "Luv’ya · Nelson Tasman",
  "au6": "Bravo · breeding and orchards",
  "au8": "Bravo · apple profile",
  "waBreeding": "Western Australia DPIRD · apple breeding",
  "victoria": "Fruit Growers Victoria · apples",
  "towns": "Kaohsiung DARES · highland apples",
  "kr5": "Korea Citation Index · Gunwi trial",
  "indiaa": "National Horticulture Board of India",
  "usaNY": "New York State agriculture department",
  "it2": "Melinda · Val di Non",
  "fr1": "Pomme du Limousin",
  "savoieFruit": "Syndicat des Fruits de Savoie · PGI apples",
  "girona": "Poma de Girona · varieties",
  "bodensee": "Obsthof Effner · Lake Constance",
  "ger2": "Altes Land · apples",
  "netherlands": "Rensen orchard · Betuwe",
  "fland": "Wijngaardhof · Haspengouw",
  "pl1": "EU Official Journal · Grójec apples",
  "at": "Steirische Äpfel · variety guide",
  "nz4": "T&G · New Zealand harvest regions",
  "batlow": "Capital Region Farmers Market · Batlow",
  "za": "Dennegeur Farms · Elgin Valley",
  "scguide": "Epagri · Santa Catarina",
  "arg2": "Río Negro · production report",
  "chile": "San Clemente · southern Chile",
  "storeSM": "Sanyuan DRC",
  "storeYX": "Yangxin DRC",
  "coldStore": "Zhongguo Wang via Eastmoney",
  "baojiPrice": "Baoji Fruit and Vegetable Center",
  "yiyuanPrice": "Mysteel Agri",
  "galaPrice": "Mysteel Agri",
  "liquanPrice": "Mysteel Agri",
  "huaniuPrice": "Mysteel Agri",
  "dalianPrice": "Mysteel Agri",
  "jingchuanPrice": "Mysteel Agri",
  fuxian: "Shaanxi · Fu County gazetteer (PDF)",
  liuwang: "Qingdao West Coast · Liuwang",
  qingyang: "China News Service · Ning County",
  gaizhou: "Liaoning · Gaizhou apples",
  xiangshui: "Xiangshui County · Yunhe",
  xiaojinGold: "Xiaojin County · Golden Delicious",
  luochuan: "Luochuan research orchard",
  luochuanFruit: "Ministry of Agriculture · Luochuan",
  baota: "Shaanxi · Baota orchards",
  liquan: "Liquan orchard report",
  fengxian: "Baoji Agriculture Bureau · Feng County",
  qixia: "Yantai · Qixia orchards",
  wendeng: "Weihai · Wendeng apples",
  yiyuan: "Zibo · Yiyuan Red",
  jingning: "Jingning · Yuwan orchards",
  jingchuan: "Pingliang · Jingchuan harvest",
  qinan: "Gansu · Wangyao orchards",
  gongliu: "Ili · Gongliu demonstration orchard",
  lingbaoFruit: "Lingbao · Guxian orchards",
  yucheng: "Yucheng · Zhenligu",
  neiqiu: "Fugang orchard report",
  shunping: "Xiongan · Shunping",
  changping: "Beijing Forestry and Parks · Changping",
  shanhetun: "National Forestry Administration · Shanhetun",
  zhaotong: "Yunnan Daily · Zhaotong",
  xiaojin: "Xiaojin County · Apples",
  jiuzhai: "Jiuzhaigou · Baihe",
  dashahe: "Jiangsu · Feng County",
  minhe: "Qinghai News · Minhe",
  hualong: "Qinghai News · Hualong",
  xinnong: "Shenyang · Xinnong Hanfu standard (PDF)",
  aksuArea: "CNIPA · Aksu apples (PDF)",
  gi131: "CNIPA · GI register, p. 131 (PDF)",
  gi161: "CNIPA · GI register, p. 161 (PDF)",
  gi209: "CNIPA · GI register, p. 209 (PDF)",
  gi283: "CNIPA · GI register, p. 283 (PDF)",
  gi338: "CNIPA · GI register, p. 338 (PDF)",
  gi3649: "CNIPA · GI register, p. 3649 (PDF)",
  gi3709: "CNIPA · GI register, p. 3709 (PDF)",
  gi3727: "CNIPA · GI register, p. 3727 (PDF)",
  gi3925: "CNIPA · GI register, p. 3925 (PDF)",
  gi3934: "CNIPA · GI register, p. 3934 (PDF)",
  gi3992: "CNIPA · GI register, p. 3992 (PDF)",
  gi4123: "CNIPA · GI register, p. 4123 (PDF)",
  gi4163: "CNIPA · GI register, p. 4163 (PDF)",
  gi13: "GI specifications, p. 13 (PDF)",
  gi95: "GI specifications, p. 95 (PDF)",
  gi98: "GI specifications, p. 98 (PDF)",
  gi243: "GI specifications, p. 243 (PDF)",
  weining: "People’s Daily Online · Weining",
  yanqing: "CNIPA · Yanqing Ralls Janet (PDF)",
  qinxiu: "Shaanxi forestry register · Qinxiu (PDF)",
  huahong: "Chinese Academy of Agricultural Sciences · Huahong",
  huajin: "Chinese Academy of Agricultural Sciences · Huajin",
  hongro: "Muju County · Hongro",
  sansa: "NARO · Sansa",
  senshu: "Japan MAFF · Senshu",
  shinsekai: "Japan MAFF · Shinsekai",
  gunma: "Gunma Prefecture · Apple cultivars",
  huamei: "Chinese Academy of Agricultural Sciences · Huamei",
  tongliao: "Tongliao Forestry and Grassland Bureau",
  kailu: "Tongliao · Kailu apples",
  dongfeng: "Dongfeng County · Dayang orchards",
  mudanjiang: "CNIPA · Mudanjiang Longfeng (PDF)",
  syau: "Shenyang Agricultural University · Hanfu",
  tieling: "Liaoning Department of Agriculture · Hanfu",
  chaoyang: "Shuangta District · Hanfu harvest",
  huarui: "Zhengzhou Fruit Research Institute · Huarui",
  forest: "National tree variety register · Huarui (PDF)",
  summer: "Zhengzhou Fruit Research Institute · Cultivars",
  lingbao: "Zhengzhou Fruit Research Institute · Lingbao",
  qinyue: "Northwest A&F University · Qinyue",
  bramley: "National Fruit Collection · Bramley",
  cox: "National Fruit Collection · Cox’s Orange Pippin",
  rhs: "Royal Horticultural Society · Cox’s Orange Pippin",
  mn: "University of Minnesota Extension",
  oregon: "Oregon State University · Harvest calendar (PDF)",
  cau: "China Agricultural University · Apple guide",
  suizhong: "Liaoning · Luli in Suizhong",
  baishui: "Northwest A&F University · Baishui harvest",
  yichuan: "CPPCC · Yichuan orchards",
  pinehaven: "Pinehaven Orchards · Harvest calendar",
  tg: "T&G Global · New Zealand harvest",
  envyReport: "T&G Global · Envy harvest (PDF)",
  rockit: "Rockit · New Zealand orchards",
  opal: "Opal · Where it grows",
  aomori: "Aomori Apple Association",
  names: "Shaanxi Normal University · Apple names",
  aksu: "China Co-op · Aksu apples",
  huaniu: "Gansu Government Services · Huaniu",
  tianshui: "Gansu · Regional specialties",
  guoguang: "Liaoning · Dongmatun orchards",
  sanrui: "Northwest A&F University · The three Rui apples",
  ruixiang: "Northwest A&F University · Ruixue and Ruixianghong",
  ruiyang: "Northwest A&F University · Ruiyang",
  qincui: "Northwest A&F University · Qincui",
  huashuo: "Zhengzhou Fruit Research Institute · Huashuo",
  qinguan: "Chinese Academy of Agricultural Sciences · Qinguan",
  luli: "Weihai Agriculture Bureau · Luli",
  venus: "Weihai Agriculture Bureau · Venus Gold",
  weihai: "Weihai · Weihaijin (PDF)",
  wa: "Washington Apple Commission",
  ny: "New York Apple Association"
};

const places = {
  "意大利南蒂罗尔": "South Tyrol, Italy",
  "日本长野": "Nagano, Japan",
  "韩国农村振兴厅资料": "Rural Development Administration, South Korea",
  "加拿大安大略省": "Ontario, Canada",
  "澳大利亚维多利亚州": "Victoria, Australia",
  "澳大利亚西澳州曼吉马普": "Manjimup, Western Australia",
  "北京延庆": "Yanqing, Beijing, China",
  "辽宁兴城": "Xingcheng, Liaoning, China",
  "韩国水原": "Suwon, South Korea",
  "日本岩手县盛冈": "Morioka, Iwate, Japan",
  "日本秋田": "Akita, Japan",
  "日本群马": "Gunma, Japan",
  "日本青森": "Aomori, Japan",
  "美国俄勒冈州胡德河谷下游": "Lower Hood River Valley, Oregon, USA",
  "美国明尼苏达州": "Minnesota, USA",
  "英国肯特郡布罗格代尔": "Brogdale, Kent, UK",
  "甘肃天水": "Tianshui, Gansu, China",
  "陕西白水": "Baishui, Shaanxi, China",
  "陕西宜川": "Yichuan, Shaanxi, China",
  "陕西渭北高原": "Weibei Plateau, Shaanxi, China",
  "山东威海": "Weihai, Shandong, China",
  "辽宁绥中": "Suizhong, Liaoning, China",
  "中国农科院品种资料": "Chinese Academy of Agricultural Sciences",
  "河南 · 郑州果树研究所资料": "Henan, China · Zhengzhou Fruit Research Institute",
  "河南郑州": "Zhengzhou, Henan, China",
  "河南灵宝 · 郑州果树研究所资料": "Lingbao, Henan, China · Zhengzhou Fruit Research Institute",
  "内蒙古开鲁": "Kailu, Inner Mongolia, China",
  "吉林东丰": "Dongfeng, Jilin, China",
  "辽宁铁岭": "Tieling, Liaoning, China",
  "新西兰": "New Zealand",
  "新西兰黑斯廷斯和吉斯伯恩": "Hastings and Gisborne, New Zealand",
  "新西兰 Pinehaven 果园": "Pinehaven Orchards, New Zealand",
  "美国华盛顿州东南部": "Southeastern Washington, USA"
};

const seasons = {
  "8 月下旬至 9 月上旬": "Late August to early September",
  "9 月底至 10 月上旬": "End of September to early October",
  "9 月下旬至 10 月中旬": "Late September to mid-October",
  "8 月中旬": "Mid-August",
  "3 月": "March",
  "10 月 20 日后": "After October 20",
  "9 月初": "Early September",
  "9 月底": "Late September",
  "7 月底": "Late July",
  "7 月初": "Early July",
  "7 月中旬": "Mid-July",
  "10 月下旬至 11 月上旬": "Late October to early November",
  "9 月上中旬": "Early to mid-September",
  "10 月上中旬": "Early to mid-October",
  "10 月中旬": "Mid-October",
  "10 月中下旬": "Mid to late October",
  "10 月中旬至 11 月上旬": "Mid-October to early November",
  "11 月上中旬": "Early to mid-November",
  "9 月中旬": "Mid-September",
  "10 月下旬": "Late October",
  "8 至 9 月": "August to September",
  "9 至 10 月": "September to October",
  "9 月下旬": "Late September",
  "9 月下旬至 10 月上旬": "Late September to early October",
  "10 月上旬": "Early October",
  "9 月中下旬": "Mid to late September",
  "10 月": "October",
  "9 月": "September",
  "南部 8 月底，中部 9 月上中旬": "Late August in the south, early to mid-September on the central plateau",
  "10 月下旬至 11 月上中旬": "Late October to early or mid-November",
  "8 月下旬起": "From late August",
  "8 月初": "Early August",
  "7 月下旬": "Late July",
  "7 月中下旬": "Mid to late July",
  "9 月可采摘": "Picked in September",
  "3 月底首批采收": "First picks in late March",
  "4 月上旬": "Early April"
};

const tagNames = {
  脆甜: "Crisp & sweet", 多汁: "Juicy", 香甜: "Sweet", 细腻: "Fine-grained",
  酸爽: "Tart", 清脆: "Crisp", 绵软: "Soft", 浓香: "Aromatic", 清甜: "Mildly sweet",
  果香: "Fruity", 酸甜: "Sweet-tart", 爽脆: "Crunchy", 松脆: "Light crunch",
  细脆: "Delicate", 蜜甜: "Honeyed", 低酸: "Low acid", 小巧: "Petite",
  清香: "Fragrant", 细嫩: "Tender", 紧实: "Firm"
};

function note(intro, taste, aliases = "") {
  return {intro, taste, aliases};
}

const englishNotes = {
  "miki-life": note(
    "A striped apple bred in Hirosaki from Senshu and Tsugaru. It comes in just before Tsugaru.",
    "A firm bite releases plenty of juice, with sweetness and acidity in easy balance."),
  "kiou": note(
    "This glossy yellow cross of Orin and Senshu was bred in Iwate. It ripens early in the Aomori autumn.",
    "Firm and juicy with a sweet-tart balance. Its crunch reminds some tasters of Asian pears.", "Kio"),
  "toki": note(
    "Look for a faint coral blush on yellow skin. This cross of Orin and Fuji comes from Goshogawara.",
    "A fragrant apple that takes after Orin, with a crisp bite and plenty of sweet juice."),
  "hoshi-no-kinka": note(
    "Aori 15 is sold under this Aomori trademark. The fruit is golden, with an unusually thin skin.",
    "Try a bite with the peel on. The delicate skin gives way to a pronounced sweetness.", "Aori 15"),
  "chestnut-crab": note(
    "A large crabapple with a coat of russet. The University of Minnesota released it in 1949.",
    "Rich and nutty, with a concentrated flavor that comes through in applesauce too.", "Chestnut"),
  "freedom": note(
    "A September pick in Minnesota, valued for its resistance to apple scab and for its versatility in the kitchen.",
    "Sweet from the first bite, with a crisp break and lots of juice."),
  "frostbite": note(
    "A small apple that grows even in very cold parts of Minnesota. Used fresh and pressed for cider.",
    "Firm, juicy flesh with an intense sweetness, even in a small slice."),
  "liberty": note(
    "A red apple with strong resistance to apple scab. It comes off the tree in early October in Minnesota.",
    "Its balanced flavor recalls McIntosh, with a noticeably firmer bite."),
  "regent": note(
    "Look for red stripes. This 1964 Minnesota release works both fresh and cooked.",
    "A crisp, juicy slice with sweetness and acidity in balance."),
  "snowsweet": note(
    "A large apple with a bronze-red blush. The flesh browns slowly after slicing, handy for a fruit salad.",
    "The low acidity lets a mellow sweetness come through clearly."),
  "triumph": note(
    "Released by Minnesota in 2021, Triumph keeps well and has excellent tolerance to apple scab.",
    "A lively tart edge balanced by sweetness, especially pleasant eaten fresh."),
  "zestar": note(
    "A large red apple picked at the end of summer in Minnesota. Try it alongside the later Honeycrisp.",
    "A crunchy, juicy bite with a clear tang balancing the sweetness.", "Zestar"),
  "egremont-russet": note(
    "A classic English russet with a rough golden coat. Records go back to 1872.",
    "Firm, fine-grained flesh with little juice and a rich, nutty flavor.", "Egremont"),
  "discovery": note(
    "Raised on a fruit farm in Essex and once called Thurston August. It ripens in August in Kent.",
    "Firm, fine-textured and juicy, with an easy sweetness.", "Thurston August"),
  "worcester-pearmain": note(
    "This English dessert apple was introduced in 1874 near Worcester. Beneath the red skin the flesh is white.",
    "Firm with a little juice and a pleasant sweetness.", "Worcester"),
  "ashmeads-kernel": note(
    "Raised around 1700 by Dr Ashmead in Gloucester. A fine russet often covers the skin.",
    "Firm flesh gives way to a rush of juice and a rich perfume."),
  "blenheim-orange": note(
    "Discovered in Oxfordshire around 1740. A large, creamy-fleshed apple for both the table and the kitchen.",
    "A slightly coarse, dry bite gives way to a distinctive, full aroma.", "Blenheim"),
  "lord-lambourne": note(
    "Raised by the Laxton brothers in Bedford in 1907. A medium-sized dessert apple.",
    "Slightly coarse flesh, plenty of juice and a sweet, fragrant finish.", "Lambourne"),
  "elstar": note(
    "This Dutch cross of Golden Delicious and Ingrid Marie also grows in South Tyrol.",
    "Highly aromatic, with lots of juice and a vivid balance of sweet and tart."),
  "topaz": note(
    "A Czech cross of Rubín and Vanda, also found among the apples of South Tyrol.",
    "Juicy and fragrant, with a tangy streak running through the sweetness."),
  "idared": note(
    "An American apple with Jonathan in its family tree. It also grows in northern Italy.",
    "Juice comes first, followed by a touch of acidity.", "Ida Red"),
  "pinova": note(
    "A German cross of Clivia and Golden Delicious. Look for a red flush over yellow skin.",
    "A firm, crisp break and a particularly strong aroma."),
  "kanzi": note(
    "A brand for a Belgian cross of Gala and Braeburn, also grown in South Tyrol.",
    "A juicy snap, combining Gala sweetness with a Braeburn tang."),
  "rubens": note(
    "An Italian cross of Gala and Elstar marketed under the Rubens name.",
    "Fresh and sweet-tart, with a light spicy note."),
  "oze-no-kurenai": note(
    "A large, shapely apple from Gunma that colors well and ripens at the end of summer.",
    "Its fragrance stands out against a well-balanced mix of sweet and tart."),
  "benitsuru": note(
    "A red apple bred in Gunma. Its local season falls between Oze no Kurenai and Gunma Meigetsu.",
    "A crisp snap and full flavor with just enough tang to give it an edge.", "Benizuru"),
  "slim-red": note(
    "The narrow barrel shape is a giveaway. Its Gunma season overlaps that of Gunma Meigetsu.",
    "A tender skin makes this a good apple to eat whole. The juicy flesh has a clean bite and smooth finish."),
  "akibae": note(
    "One of Nagano’s trio with Shinano Sweet and Shinano Gold. A cross of Senshu and Tsugaru, it ripens to a very dark red.",
    "A firm bite, a full aroma and enough acidity to hold its own against the sweetness."),
  "arisoo": note(
    "A neatly shaped Korean apple that develops a fine red color. It also grows in the Yesan trial orchard.",
    "A pronounced sweetness tempered by moderate acidity, even from the first bite.", "Arisu"),
  "cameo": note(
    "Heart-shaped, with vivid stripes over a creamy orange ground. Oregon’s harvest chart also lists it as Carousel.",
    "Sweet and tangy, with a hint of honey and citrus.", "Carousel"),
  "ambrosia": note(
    "A chance discovery at Cawston in British Columbia. Look for a soft pink wash over orange-yellow skin.",
    "Honeyed and low in acid, with a crisp but gentle bite."),
  "spartan": note(
    "Dark red skin helps identify this apple in Ontario’s grower guide.",
    "Crisp with a light tang. Compare it with low-acid Ambrosia to taste the difference."),
  "northern-spy": note(
    "A familiar pie apple in Ontario. Try a few fresh slices before baking the rest.",
    "Sweet and crisp when fresh. A good choice for comparing raw and baked textures."),
  "smitten": note(
    "Developed in New Zealand during the 1990s. Its red and apricot mottling gives way to pale yellow flesh.",
    "A firm crunch with hints of freshly cut grass and rose water, followed by a clean finish."),
  "bravo": note(
    "Dark-skinned ANABP 01 comes from Cripps Red and Royal Gala. Selected fruit is marketed as Bravo in Australia.",
    "Juicy white flesh with a crisp bite. Slices are slow to brown.", "ANABP 01, Soluna"),
  "sundowner": note(
    "Cripps Red came from the Western Australian breeding program. The same cultivar is marketed as Sundowner and Joya.",
    "A crisp bite with a sweet-tart balance that suits both eating and baking.", "Cripps Red, Joya"),
  qinxiu: note(
    "Like Qincui, Qinxiu comes from Honeycrisp and Nagafu No. 2. Its large cylindrical fruit has smooth yellow-green skin with tiny dots when grown without bags.",
    "Pale yellow flesh gives a crisp, juicy bite. A delicate fragrance follows the balanced sweetness and acidity."),
  huahong: note(
    "Bred from Golden Delicious and Megumi, Huahong grows tall. Some fruits show a red blush over yellow-green skin while others turn red all over.",
    "The pale yellow flesh is light, crisp and juicy. A gentle tang and a little fragrance come through as you chew."),
  huajin: note(
    "Huajin has broad shoulders that taper to a narrow base. Compare its smooth yellow-green skin with a Golden Delicious and look for differences in russeting.",
    "A fine crunch releases juice on the first bite. A little tang makes the sweetness refreshing."),
  hongro: note(
    "This Korean apple is elongated, with dark red stripes and white flesh. It also grows in orchards in Weining, Guizhou, China.",
    "The dense flesh is full of juice. A little acidity brightens the pronounced sweetness.", "Honglu"),
  sansa: note(
    "Named after a summer dance in Morioka, Japan, Sansa is a small red cone of an apple. It ripens a little ahead of Tsugaru in the region.",
    "The white flesh is fine-grained and moderately firm. Try it alongside Tsugaru to pick out Sansa’s tang.", "Shanxia"),
  senshu: note(
    "A round apple bred in Akita, Japan. A little green often remains around the stem long after the rest of the skin has turned red.",
    "The creamy flesh is dense, crisp and juicy, with moderate sweetness and acidity.", "Qianqiu"),
  shinsekai: note(
    "Fuji and Akagi are the parents of this plump, dark red apple from Gunma, Japan. Translucent patches sometimes appear around the core.",
    "Firm white flesh releases plenty of juice. Mild acidity lets the gentle sweetness come through.", "Xin Shijie"),
  huaxing: note(
    "This summer apple comes from a cross between Tengmu No. 1 and Gala. Bright red covers much of the round fruit, with a little greenish yellow showing through.",
    "The skin is slightly thick and the flesh has a firm snap. Look for a strong aroma and a balance of sweetness and tartness."),
  miyu: note(
    "Like Jinyu, this early apple comes from Huamei and Hongro. The long, tapered fruit has smooth skin with streaks or patches of pink and red.",
    "The pale yellow flesh has a light crunch. It is juicy and sweet-tart, with a delicate fragrance."),
  hongcuibao: note(
    "Deep red covers most of the yellow-green skin of this little oval apple. It shares both parents, Tengmu No. 1 and Gala, with Hongzhenzhu.",
    "A light crunch releases plenty of juice. The sweet-tart flesh keeps its texture well in storage."),
  hongzhenzhu: note(
    "This small oval apple blushes red on one side and stays yellow-green on the other. Look for a little russet around the stem.",
    "It is crisp and juicy. Taste it beside the equally petite Hongcuibao and notice the particularly sweet aroma."),
  huamei: note(
    "The Zhengzhou Fruit Research Institute crossed Gala with Huashuai to produce this early apple. A bright red blush covers most of its smooth, pale yellow skin.",
    "The creamy flesh is delicate, crisp and juicy. A light fruit fragrance lingers after the sweet-tart bite."),
  fuji: note(
    "Look closely for pale streaks on the red skin. Fuji is a cross between Ralls Janet and Delicious. Redder strains are called Hong Fuji in China. The atlas groups selections such as Hongjiangjun and Yiyuan Red here. In Aksu, translucent patches of flesh near the core are known as an ‘ice sugar heart’.",
    "The first bite cracks cleanly and releases a rush of juice. A faint tang follows the long, sweet finish.", "Red Fuji, Hong Fuji"),
  "golden-delicious": note(
    "Tiny dots freckle the thin skin as it turns from pale green to gold. This apple has several old names in China and appears in the family trees of many modern varieties.",
    "Lightly crisp when fresh, it grows more tender as it ripens. Baking brings out the hint of spice behind its honeyed sweetness.", "Huang Yuanshuai, Jinshuai, Huang Xiangjiao, Huangjiao"),
  "granny-smith": note(
    "Look for pinpricks of white on bright green skin. This Australian apple takes its name from the woman who discovered it, Granny Smith.",
    "Firm flesh gives a loud crunch. A lemony tang comes first, then a trace of sweetness. Thin slices brighten a salad.", "Qing Pingguo, Qing Sheguo"),
  huaniu: note(
    "Huaniu is a regional name for several Delicious cultivars grown in Tianshui, Gansu. Many are tall, with five little ridges at the base.",
    "A freshly picked Huaniu can be quite crisp. Some soften as they ripen until the sweet, fragrant flesh all but melts on the tongue.", "Tianshui Huaniu"),
  gala: note(
    "Orange-red stripes cross a creamy yellow background. The round shoulders taper gently towards the base. Royal Gala is a familiar strain.",
    "Sweetness comes through gently, with fine, crisp flesh and very little acidity. Chew slowly for a hint of vanilla.", "Royal Gala, Jiali Guo, Jina Guo"),
  orin: note(
    "Light brown dots cover the yellow-green skin of this slightly elongated apple. Beneath the green lies a surprisingly sweet bite.",
    "The fine-grained flesh is full of juice with very little sharpness. You can smell the fruit even before the first bite. Try it with plain yogurt."),
  "pink-lady": note(
    "One cheek is brushed with rose pink, while the other can show the pale yellow underneath. Pink Lady is a trade name often associated with the cultivar Cripps Pink.",
    "Firm flesh carries plenty of both sugar and acidity. A bright tang leads into a gently sweet finish.", "Cripps Pink"),
  honeycrisp: note(
    "A wash of red breaks across the pale yellow skin of this broad, round apple. Honeycrisp is one of the parents of China’s Qincui.",
    "The flesh snaps under light pressure, releasing a burst of juice. A lively touch of tartness balances the sweetness. That distinctive crunch is hard to miss.", "Honey Crisp"),
  "red-delicious": note(
    "The dark red fruit narrows towards a crown of five bumps at its base. Its familiar silhouette often turns up in illustrations of apples.",
    "The sweetness is gentle, with barely a trace of acidity. A light crunch when fresh gives way to softer flesh as the fruit ripens.", "Hong Yuanshuai, Sheguo"),
  ruixue: note(
    "Its smooth, pale yellow skin has a green tint. This late-season apple from Shaanxi is one of the three Rui varieties, alongside Ruiyang and Ruixianghong.",
    "The fine-grained flesh breaks with a distinct snap. Sweetness and acidity balance each other, leaving a delicate fragrance."),
  qincui: note(
    "Bred in Shaanxi from Nagafu No. 2 and Honeycrisp, Qincui has pale yellow flesh beneath red stripes.",
    "Each bite is crisp, juicy and sweet with a little tang. Taste it beside Honeycrisp and notice how differently the flesh of each apple breaks."),
  "venus-gold": note(
    "Also known as Weihaijin, this golden apple is longer than it is wide. Look for slight ribs at the blossom end and pale yellow flesh inside.",
    "A sweet perfume stands out over very mild acidity. The fine, crisp flesh releases plenty of juice and the scent lingers after each bite.", "Weihaijin, Weihai Gold"),
  ruixianghong: note(
    "This late-season apple from Shaanxi is slender and often develops an even red coat from stem to base.",
    "Cut it open for a pronounced apple aroma. The first bite is delicately crisp, with a bright vein of acidity running through the sweetness."),
  ruiyang: note(
    "Qinguan and Fuji are the parents of this large, late-season apple. It has glossy red skin and broad shoulders that taper towards the base.",
    "The fine flesh snaps easily, releasing a sweet scent. If you like Fuji, try a slice of each to compare their textures."),
  huashuo: note(
    "The Zhengzhou Fruit Research Institute bred this large, nearly round apple. A bright red blush spreads over its yellow-green skin.",
    "The creamy flesh has a light crunch and plenty of juice. Sweet and tart notes come through clearly, alongside a full fruity aroma."),
  luli: note(
    "Bred in Shandong, Luli turns a vivid red even when grown without protective fruit bags. It is ready well before many late autumn varieties.",
    "A delicate snap releases sweetness and a fruity scent together. Look for it in late summer if you enjoy a refreshing bite."),
  qinguan: note(
    "This late-season Chinese apple is a cross between Golden Delicious and Jiguan. Its broad shoulders narrow towards the base, and the sunny side often turns dark red.",
    "After some time in storage, the sweet and tart notes come into balance. Compare its fine crunch with that of its offspring, Ruiyang."),
  "ralls-janet": note(
    "This small, slightly flattened apple wears dark red stripes over a yellow-green base. It is one of Fuji’s parents.",
    "Firm, crisp flesh delivers a lively tang. A few more chews bring out the sweetness underneath.", "Guoguang, Xiao Guoguang"),
  "sekai-ichi": note(
    "A big apple from Aomori, Japan. Its name, meaning ‘world number one’, once advertised its size. Even larger apples can be found today.",
    "The flesh is firm, fine-grained and juicy, with pronounced sweetness and little acidity. Cut thick wedges to appreciate its size."),
  jonathan: note(
    "Small and round, Jonathan turns bright red when ripe. It once shared the orchards of Aomori with another familiar apple, Ralls Janet.",
    "A bright tang runs through the fine flesh and holds up even in a baked pie. Fans of tart apples may enjoy it straight from the tree.", "Hongyu"),
  kinsei: note(
    "When grown in protective bags, Kinsei develops a soft, creamy yellow skin. A faint blush sometimes appears on the sunny side.",
    "There is a floral fragrance beneath its thin skin and a rich sweetness in the flesh. Smell a freshly cut slice before tasting it."),
  tsugaru: note(
    "Bright red stripes mark this early apple from Aomori, Japan. Picking begins as summer draws to a close.",
    "Fine flesh releases plenty of juice, with a light sweetness and hardly any sharpness. Try it chilled."),
  mutsu: note(
    "This large apple can be a little lopsided. Unbagged fruit is often yellow-green, while fruit grown in protective bags can take on a pink blush.",
    "The flesh is firm and fragrant with a tang behind the sweetness. It works well cut into chunks for baking or eaten fresh.", "Crispin"),
  "gunma-meigetsu": note(
    "The sunny cheek of this yellow apple from Gunma, Japan, takes on a delicate pink blush. You may find translucent patches around the core.",
    "It is distinctly sweet with abundant juice. Slice through the core to see the center, then try the flesh just under the skin.", "Meigetsu"),
  "shinano-gold": note(
    "This golden yellow apple from Nagano, Japan, hides a surprisingly lively tang beneath its gentle color.",
    "Sweetness meets a clean edge of acidity. Each bite is crisp and juicy, leaving a light fruit fragrance."),
  "cosmic-crisp": note(
    "Bright dots on dark red skin look like stars against a night sky. The fruit is large and full-bodied.",
    "An audible crack gives way to a sudden burst of juice. Sweetness takes the lead, with a gentle tang as you chew.", "WA 38"),
  envy: note(
    "Look for flecks of gold across red skin. The flesh browns slowly after cutting, which makes the slices a good choice for a fruit platter.",
    "The firm flesh tastes distinctly sweet with mild acidity. Chew slowly and the sweet aroma lingers."),
  jazz: note(
    "Bright red patches deepen to maroon over a greenish or orange-yellow background. Look for a floral note in the fruit’s aroma.",
    "The bite is firm and crunchy, the flavor concentrated and sweet with some tang. Chewing slowly brings out the floral scent."),
  rockit: note(
    "A naturally miniature apple with pale yellow peeking through its red stripes. The whole fruit fits easily in one hand.",
    "Each bite has a surprisingly big crunch and a clear, sweet flavor. A few bites are enough to finish one."),
  jonagold: note(
    "A cross between Jonathan and Golden Delicious, Jonagold shows the colors of both parents in a red blush over bright gold.",
    "The fine flesh combines the sweetness of Golden Delicious with Jonathan’s tang. Baking brings out a particularly rich fragrance."),
  "pacific-rose": note(
    "Look closely for pale dots on the rosy pink skin. Its flavor is quite different from that of another pink apple, Pink Lady.",
    "Crisp flesh gives a light sweetness followed by a trace of acidity. A good starting point for anyone who likes sweeter pink apples."),
  opal: note(
    "A ring of brown russet often surrounds the stem on this golden apple. Slices keep their pale color for quite a while.",
    "The crisp, juicy flesh has a light, sweet scent. Even small cubes stand out in a mixed fruit salad."),
  braeburn: note(
    "Vertical stripes from pink to deep red run across yellow skin. The two sides of a single fruit can look surprisingly different.",
    "Firm flesh balances sweetness and acidity. Enjoy the crunch fresh or bake it for a fuller aroma."),
  mcintosh: note(
    "Dark red skin gives way to green around the shoulders of this slightly flattened apple. It softens readily when cooked, making a smooth applesauce.",
    "Expect tender, juicy flesh and a refreshing tang behind the sweetness. For an even softer texture, cook it down to a purée.", "Macintosh, Xu Pingguo"),
  empire: note(
    "Red Delicious and McIntosh are the parents of Empire. Its deep red skin can be almost burgundy, with a little yellow-green around the stem.",
    "Crisp, juicy flesh offers both sweetness and acidity. Try it beside a McIntosh to feel the difference in firmness."),
  cortland: note(
    "This broad, round apple has snowy white flesh beneath its red skin. Cut slices are slow to brown and work well in fruit salads.",
    "The flesh is tender and juicy with a touch of tartness. Pair a slice with a firmer apple for an interesting change in texture."),
  saiwaihong: note(
    "A cold-hardy, pocket-sized apple bred in Tongliao. Growers in Kailu, Inner Mongolia, often call it Jixinguo. Jin Xiu Haitang is another name for the same fruit.",
    "Thin skin gives way to delicate, juicy flesh. A hint of tartness brings out the sweetness behind its inviting scent.", "Jixinguo, Jin Xiu Haitang"),
  jinyu: note(
    "The Zhengzhou Fruit Research Institute crossed Huamei with Hongro to produce this small summer apple. It has a long, tapered shape, smooth golden skin and creamy flesh.",
    "This little apple has a firm crunch. The sweet and tart flavors leave a light fragrance behind."),
  longfeng: note(
    "A small, round red apple grown in northeast China, including Mudanjiang in Heilongjiang. In Dongfeng, Jilin, it shares the orchard with Saiwaihong.",
    "Even a small bite of the firm flesh releases plenty of juice. A refreshing tang rounds out its crisp sweetness.", "Longfeng Guo"),
  hanfu: note(
    "Shenyang Agricultural University crossed Dongguang and Fuji to develop this cold-hardy apple for northern China. Its large red fruit fills orchards in Tieling, Liaoning.",
    "Each bite is juicy and gently sweet. Pause between bites to catch the delicate aroma."),
  huarui: note(
    "In Zhengzhou, Huarui ripens at the height of summer. The round to slightly flattened fruit has a broad red blush, often with a patch of greenish yellow at the shoulder.",
    "A light crunch releases a rush of juice and fragrance. Both sweetness and acidity come through clearly in the fine flesh."),
  qinyue: note(
    "A vivid red apple from Shaanxi, about the size of Gala. Some are round and others taper towards the base. The southern part of the Weibei Plateau gets the first ripe fruit.",
    "The fine, creamy flesh breaks with a clear snap. There is plenty of juice and a pleasing balance of sweet and tart."),
  bramley: note(
    "This English cooking apple comes from Southwell, Nottinghamshire. Large, slightly flattened and often uneven, it sometimes develops a red blush on greenish yellow skin.",
    "Its flesh is firm and decidedly sharp. When making a pie filling, taste it before and after sweetening to find the balance you like.", "Bramley"),
  "cox-orange-pippin": note(
    "An old English apple named after its breeder, Richard Cox. Look beneath the red stripes and orange blush for a glimpse of yellow-green skin.",
    "Juicy, sweet flesh carries a rich fragrance. Take your time and you may notice a distinctly nutty note.", "Cox, Cox Orange, Cox Orange Pippin"),
  "shinano-sweet": note(
    "Bred in Nagano, Japan, from Fuji and Tsugaru, this red apple also grows in Aomori. It has alternating light and dark red stripes.",
    "A light crunch releases enough juice to drip from the fruit. The sweetness stands out, with a fresh scent rising from a newly cut slice."),
  honeygold: note(
    "A medium-sized apple grown in Minnesota, with skin ranging from yellow-green to gold. It is equally at home in a lunchbox or a dessert.",
    "The crisp flesh releases plenty of juice. Try a slice alongside a Granny Smith to bring out Honeygold’s sweetness."),
  hokuto: note(
    "Bred in Aomori, Japan, this large red-striped apple has Fuji as its seed parent. You may see translucent patches of flesh around the core.",
    "The flesh is dense and juicy, with a fine balance of sweetness and acidity. Cut a thick slice to appreciate the texture."),
  "sweet-sixteen": note(
    "A medium to large apple from Minnesota. Some fruits have distinct red stripes, while others are covered in a wash of rosy red.",
    "Very sweet, crisp and juicy. Its distinctive aroma brings to mind cherry candy and a touch of warm spice.")
};
const english = {
  code: "en", label: "English",
  title: "Apple Tree · The Apple Atlas", brand: "Apple Tree", home: "Apple Tree home",
  description: "Explore a watercolor guide to apples. Search by name, alias or taste in either language or compare growing areas worldwide.",
  skip: "Skip to content", nav: "Main navigation", menu: "Navigation menu", catalog: "Apple atlas",
  guide: "Flavor guide", about: "About Apple Tree", random: "Surprise me",
  switchTo: name => "Switch to " + name, close: "Close", top: "Back to top",
  kicker: "A watercolor field guide", headline: "The Apple Atlas",
  subtitle: "Find your favorite crunch, sweetness or tang.",
  input: "Search by name, alias, place or taste", placeholder: "Name, region or taste",
  mapHint: "Select a region", mapKeys: "Zoom in and drag, or use the list. With a keyboard, use the arrow keys and Enter.",
  mapAlt: "Map of China with South China Sea islands inset", mapCredit: "MFA map ↗ · GS(2021)5448 · Ministry of Natural Resources", original: "Original map ↗",
  zoomIn: "Zoom in", zoomOut: "Zoom out", fitMap: "Fit", expandMap: "Expand", collapseMap: "Close",
  mapDone: "Back to growing areas", mapLoading: "Loading the high-resolution map…", mapFailed: "Map unavailable. Use the region list below.",
  mapSummary: (places,count) => places + (places === 1 ? " growing area · " : " growing areas · ") + count + (count === 1 ? " entry" : " entries"),
  mapAll: "China", noArea: "No records here yet", noAreaHelp: "The atlas has no verified records for this region yet. Apples may still grow here. Try another region.",
  results: "See results", jump: "See results and prices", priceGuide: "CNY per jin (500 g), for the date, location and grade shown. Grower and retail prices are separate historical samples. They do not represent a whole province.",
  priceTitle: "Price guide",
  retailInfo: "Retail samples · origin unspecified", priceUnits: " CNY / 500 g",
  channels: {retail: "Supermarket", origin: "At origin", storage: "Cold store at origin"},
  priceMore: n => n + " more " + (n === 1 ? "quote" : "quotes"), originPrice: "At origin", priceSource: "View price source",
  origins: "China map", province: "Province or region", locality: "Growing area", compare: "Compare with",
  world: "All apples worldwide", allProvinces: "All regions", allAreas: "All areas", chooseCompare: "＋ Another area",
  selectProvince: "Choose a region first", provinceList: "All regions, including those without records", growingAreas: "Where it grows",
  examples: "Explore", regionGuide: "Pick a region and a growing area, then choose a second area to compare.",
  country: "Choose a country", allCountries: "All countries", countryGuide: "Pick a growing area to explore its apples or compare it with another region worldwide.",
  coverage: (p, n) => p + " countries · " + n + " areas",
  chinaCoverage: (p, n) => p + " regions · " + n + " areas",
  boundary: "Selected growing areas, orchards and trials with published records. Apples grown in both places count once.",
  noCompare: "Clear comparison", variety: "Cultivar", family: "Cultivar family", trade: "Trade name", areaName: "Regional name",
  type: "Name type", localNames: "Local records", more: n => n + " more",
  clear: "Clear search", search: "Search", all: "All flavors", filter: "Filter by flavor",
  count: n => "<b>" + n + "</b> " + (n === 1 ? "entry" : "entries"),
  color: "Skin color", allColors: "All colors", filterColor: "Filter by skin color", reset: "Clear filters",
  colors: { 红色: "Red", 黄色: "Yellow", 绿色: "Green", 粉色: "Pink" },
  empty: "No matching apples", hint: "Try a different name or remove a filter.",
  suggestions: ["Fuji", "Juicy", "Huaniu"], seeAll: "Show all apples",
  footer: "Watercolors are illustrative. Flavor varies with growing conditions, ripeness and storage.",
  credits: "Sources", sources: "Sources", codeLink: "View source on GitHub ↗",
  view: name => "Explore " + name, picture: name => "Watercolor of " + name,
  aliases: "Related names", features: "How to spot it", flavor: "Taste and texture",
  region: "Grown in", harvest: "Harvest guide", place: key => places[key], season: key => seasons[key],
  seasonNote: "Ripening varies by region and weather each year.",
  tasteKicker: "Tasting notes", guideIntro: "Choose a flavor or texture to explore apples you might enjoy.",
  flavors: {
    脆甜: ["A crisp bite with sweetness up front.", "Try Fuji and Honeycrisp. Listen for the snap and notice how much juice comes out."],
    酸甜: ["Sweetness with a bright tang.", "Taste Pink Lady, then Ralls Janet. Which flavor comes first in each one?"],
    绵软: ["Tender flesh that gives way easily.", "Look for a well-ripened Huaniu or a tender McIntosh."],
    浓香: ["A rich scent as soon as you slice it.", "Start with Ruixianghong or Kinsei. Smell a fresh slice, then chew slowly."],
    多汁: ["Juice bursts out with every bite.", "Compare the loud crunch of Honeycrisp with the fine, sweet flesh of Orin."]
  },
  aboutIntro: "Apple Tree is a searchable watercolor guide in English and Chinese. Look up an unfamiliar apple or find one with just the right crunch.",
  aboutSections: count => [
    ["One apple, many names", "The " + count + " entries cover cultivars, families of apples, trade names and regional names. Golden Delicious has several names in Chinese, while Huaniu covers several Delicious cultivars grown in Tianshui. Some names are translated or transliterated for this guide."],
    ["Finding an apple", "Search in English or Chinese. Combine terms with spaces, like “Fuji juicy” or “富士 多汁”. Mix flavor and skin color filters. Searches run on your device, and changing languages keeps your results."],
    ["Exploring growing areas", "Choose a country or use the China map. Pick a growing area, then compare it with any other area. Records include orchards, geographical indications and breeding trials. Coverage is selective. Each harvest date applies only to the place or source shown."],
    ["Sources and watercolors", "Each entry links to its sources. Harvest times come from local or breeder records. Where reliable dates are unavailable, only a growing area is listed. Ripeness and storage affect flavor. The AI-generated watercolors are for illustration."]
  ],
  tag: key => tagNames[key],
  reference: key => referenceNames[key],
  entry: apple => ({
    name: apple.english, subtitle: apple.name, subtitleLang: "zh-CN",
    ...englishNotes[apple.id]
  })
};

if (typeof module !== "undefined") module.exports = english;
