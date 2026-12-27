"use strict";

// Locations are separate from the atlas. One cultivar can appear in many orchards.
const provinces = [];
const regions = [];
const china = {id: "china", names: {"zh-CN":"中国", en:"China"}, aliases: ["中國","PRC"], areas: []};
const countries = [china];
let parentGroup;
function country(id, zh, en, aliases) {
  parentGroup = {id, country:id, names: {"zh-CN":zh, en}, aliases:aliases.split(" ").filter(Boolean), areas:[]};
  countries.push(parentGroup);
}
function province(id, zh, en) {
  parentGroup = {id, country:"china", names: {"zh-CN":zh, en}, areas:[]};
  provinces.push(parentGroup);
}
function area(id, zh, en, aliases, varieties, cnNote, enNote, sources) {
  const parent = parentGroup;
  const record = {
    id, country: parent.country, province: parent.country === "china" ? parent.id : "", names: {"zh-CN": zh, en},
    aliases: aliases.split(" ").filter(Boolean), varieties: varieties.split(" "),
    notes: {"zh-CN": cnNote, en: enNote}, sources: sources.split(" ")
  };
  parent.areas.push(record);
  if (record.province) china.areas.push(record);
  regions.push(record);
}

province("shaanxi", "陕西", "Shaanxi");
area("luochuan", "洛川", "Luochuan", "延安 Yanan", "fuji qincui ruixue",
  "渭北高原上，洛川苹果常带着淡淡的蜜香。芦白村的观测果园里，红富士、秦脆和黄绿色的瑞雪种在一起。",
  "Luochuan apples can have a light honey scent. At the Lubai research orchard on the Weibei Plateau, Fuji grows beside Qincui and yellow-green Ruixue.", "luochuan luochuanFruit");
area("fuxian", "富县", "Fu County", "延安 Yanan Fuxian FuCounty", "fuji jonagold ralls-janet",
  "富县地方志记录了当地的品种变迁。早年的红富士、乔纳金和小国光曾一同获评，后来果园以富士系为主。",
  "The county gazetteer traces a shift in local orchards. Fuji, Jonagold and Ralls Janet were recognized together in 1991, before Fuji became the main planting.", "fuxian");
area("baishui", "白水", "Baishui", "渭南 Weinan 三瑞", "ruiyang ruixue ruixianghong",
  "白水的秋天可以对照着尝“三瑞”。瑞阳和瑞香红都是红苹果，瑞雪则是浅黄带绿，三种都能在当地的十月采收季见到。",
  "In October, Baishui brings the three Rui apples together. Compare red Ruiyang and Ruixianghong with pale yellow-green Ruixue.", "baishui sanrui");
area("yichuan", "宜川", "Yichuan", "延安 Yanan", "qincui ruixue",
  "当地有果园按成熟时间搭配品种，九月摘秦脆，十月再摘瑞雪。同一片果园，隔一个月就换了颜色。",
  "Some Yichuan orchards stagger the harvest. Red Qincui comes off the trees in September, followed by pale Ruixue in October.", "yichuan");
area("baota", "宝塔", "Baota", "延安 Yanan 陈团沟", "saiwaihong fuji",
  "陈团沟村的山地果园把采摘季拉得很长，八月从小巧的鸡心果开始，十月底还有晚熟富士。",
  "One hillside orchard in Chentuangou stretches its season from tiny Saiwaihong in August to late Fuji in October.", "baota");
area("liquan", "礼泉", "Liquan", "咸阳 Xianyang", "ruixue ruixianghong gala fuji huashuo",
  "火烧寨村的合作社把老果树改接了瑞香红和瑞雪。一红一黄，能在同一处果园比较两种果香。",
  "Growers in Huoshaozhai grafted Ruixianghong and Ruixue onto older trees. Both colors now grow in the same orchard.", "liquan galaPrice liquanPrice");
area("baoji", "宝鸡产区", "Baoji", "宝鸡 Baoji", "fuji ruixue ruixianghong",
  "宝鸡市的果品月报把富士、瑞雪和瑞香红分开记录。看出库报价时，还要留意果径的差别。",
  "Baoji’s fruit bulletin tracks Fuji, Ruixue and Ruixianghong separately. Check the fruit size alongside each storage price.", "baojiPrice");
area("feng-county", "凤县", "Feng County, Baoji", "宝鸡 Baoji 唐藏 Fengxian FengCounty", "qincui ruixue fuji",
  "唐藏镇的果园里，烟富 8 号和秦脆、瑞雪一起种植。这里把烟富 8 号归在富士系中。",
  "Tangzang orchards grow Qincui and Ruixue alongside Yanfu No. 8, shown here under the Fuji family.", "fengxian gi283");
area("weibei", "渭北高原", "Weibei Plateau", "渭北 Weibei", "qinyue qinxiu",
  "渭北南部的秦月八月底就能成熟，中部通常要等到九月上中旬。同期还可以留意黄绿色的秦秀。",
  "Qinyue ripens in late August in the south and early to mid-September in the central plateau. Look for yellow-green Qinxiu in early September too.", "qinyue qinxiu");

province("shandong", "山东", "Shandong");
area("qixia", "烟台栖霞", "Qixia, Yantai", "烟台 栖霞 苏家店 Yantai Qixia", "fuji ruixue ruixianghong",
  "栖霞苏家店镇既有老树结出的条纹富士，也有瑞雪和瑞香红。看果皮，就能找出条红、黄绿和整片红色。",
  "In Sujiadian, old trees bear striped Fuji. Newer plantings include pale Ruixue and evenly red Ruixianghong.", "qixia");
area("wendeng", "威海文登", "Wendeng, Weihai", "文登 威海 Wendeng Weihai", "fuji gala jonagold golden-delicious venus-gold",
  "文登苹果以皮薄、肉脆、汁多见长。当地资料里的金帅就是金冠，威海金则是维纳斯黄金，两种黄苹果可以放在一起尝。",
  "Wendeng apples are known for thin skin, crunch and juice. Compare two yellow apples here, Jinshuai (Golden Delicious) and Weihaijin (Venus Gold).", "wendeng gi95");
area("liuwang", "青岛六汪", "Liuwang, Qingdao", "青岛 西海岸 六汪 Qingdao Liuwang", "luli",
  "青岛西海岸的六汪镇有一片林下养鸡鹅的鲁丽果园。八月枝头已经泛红，果肉细而硬脆，汁水饱满。",
  "In one Liuwang orchard, chickens and geese forage beneath the Luli trees. By August, the apples are red with fine, firm and juicy flesh.", "liuwang luli");
area("yishui", "沂水", "Yishui", "临沂 Linyi", "fuji gala jonagold sansa senshu shinsekai granny-smith ralls-janet",
  "沂水的地理标志资料里，除了富士系和乔纳金，还能找到珊夏、千秋、新世界和国光。当地苹果以果肉紧密、果色鲜艳为特点。",
  "Yishui’s regional specification describes colorful apples with dense flesh. Its list includes Sansa, Senshu and Shinsekai alongside Fuji and Jonagold.", "gi98");
area("yiyuan", "沂源", "Yiyuan", "淄博 Zibo 沂源红 Yiyuanred", "fuji",
  "西里镇果园发现的沂源红来自红富士的芽变，果肉细嫩，果皮带红色条纹。这里把它列在富士系中。",
  "Yiyuan Red is a striped sport of Fuji found in an orchard in Xili. It has tender flesh and appears here under Fuji.", "yiyuan");

province("gansu", "甘肃", "Gansu");
area("tianshui", "天水花牛产区", "Tianshui", "天水", "huaniu",
  "花牛是天水元帅系苹果的产区名称。看果底的五道棱，再尝一尝新鲜时的脆和放熟后的绵软。",
  "Huaniu is a regional name for Delicious apples grown in Tianshui. Look for the five ridges at the base and compare the texture as the fruit ripens.", "huaniu tianshui");
area("qinan", "秦安", "Qin’an", "天水 Tianshui 王窑", "fuji golden-delicious huaniu",
  "王窑镇能见到黄金帅、花牛和红富士。当地的富士系苹果皮薄、核小，黄白色果肉细脆多汁。",
  "Wangyao grows Golden Delicious, Huaniu and Fuji. Local Fuji strains have thin skin, a small core and crisp, juicy cream-colored flesh.", "qinan gi3727");
area("jingning", "静宁", "Jingning", "平凉 Pingliang 余湾", "fuji qinguan",
  "余湾乡果园有水红秦冠，也有烟富 6 号。前者是当地果农常说的秦冠，后者归入富士系。",
  "At Yuwan, growers tend Shuihong Qinguan alongside Yanfu No. 6. The atlas groups these under Qinguan and Fuji respectively.", "jingning gi3934");
area("qingyang", "庆阳宁县", "Ning County, Qingyang", "庆阳 宁县 Qingyang Ningxian NingCounty", "ruixue ruiyang fuji",
  "宁县有大片矮化苹果园。当地一家种植基地以瑞雪、瑞阳为主，也种红富士，可以比较三种苹果的颜色和脆度。",
  "At a large dwarf-tree orchard in Ning County, Ruixue and Ruiyang are the main plantings, with Fuji grown alongside them.", "qingyang");
area("jingchuan", "泾川", "Jingchuan", "平凉 Pingliang 窑店", "gala fuji qinguan",
  "窑店镇果农把早熟的嘎啦和富士、秦冠搭配栽种。想比较夏末和深秋的苹果，可以从这三种尝起。",
  "Growers in Yaodian pair early Gala with Fuji and Qinguan. Try all three for a taste of successive harvests.", "jingchuan");
area("lingtai", "灵台", "Lingtai", "平凉 Pingliang", "fuji",
  "灵台苹果的保护要求列出烟富 3 号、礼泉短富、红将军等富士系优选。果皮有红纹或红晕，果肉乳黄，脆而多汁。",
  "Lingtai lists several Fuji selections, including Yanfu No. 3 and Hongjiangjun. Red streaks or a blush cover crisp, juicy cream-colored flesh.", "gi243");
area("longwan", "景泰龙湾", "Longwan, Jingtai", "白银 景泰 龙湾 Baiyin Jingtai Longwan", "fuji ruixue ruixianghong",
  "龙湾苹果的主栽类型是红富士。当地名录里还有瑞雪和瑞香红，采收从九月底陆续延续到十月。",
  "Red Fuji leads the local plantings. Longwan also lists Ruixue and Ruixianghong, with picking spread from late September into October.", "gi3925");
area("pingchuan", "平川", "Pingchuan", "白银 Baiyin 水泉", "fuji",
  "水泉镇种有长富 2 号和烟富系列。当地苹果近圆，果面光洁，表面有一层较厚的天然蜡质。",
  "Nagafu No. 2 and Yanfu strains grow in Shuiquan. The round apples have smooth skin and a substantial natural wax layer.", "gi3934");
area("tongwei", "通渭", "Tongwei", "定西 Dingxi", "fuji red-delicious",
  "通渭把早中熟的红元帅系列与晚熟的富士搭配栽培。果皮有的覆着鲜红色条纹，有的晕成一片红。",
  "Tongwei combines earlier Red Delicious strains with late Fuji. Look for bright stripes or a more even red wash.", "gi3992");

province("shanxi", "山西", "Shanxi");
area("linyi", "临猗", "Linyi", "运城 Yuncheng", "fuji qinguan",
  "临猗的红富士和秦冠多是圆润的高桩果，果肉脆，汁水多，甜味里带着清爽的酸。",
  "Fuji and Qinguan from Linyi tend to be round with high shoulders. Look for juicy crunch and a refreshing tang behind the sweetness.", "gi209");
area("jixian", "吉县", "Ji County", "临汾 Linfen Jixian", "fuji gala qincui",
  "吉县苹果生长在海拔约 800 至 1200 米的产区。果园里既有嘎啦和富士，也能找到秦脆。",
  "Ji County’s designated orchards lie at about 800 to 1,200 meters. Gala and Fuji grow here alongside Qincui.", "gi13");
area("pinglu", "平陆", "Pinglu", "运城 Yuncheng", "fuji",
  "平陆以红富士为主，烟富 8 号、9 号和 10 号都在当地品种名单中。当地果实的特点是色泽鲜亮、甜而酥脆。",
  "Fuji dominates Pinglu, including Yanfu Nos. 8, 9 and 10. Local fruit is brightly colored and sweet with a light crunch.", "gi283");
area("ruicheng", "芮城", "Ruicheng", "运城 Yuncheng", "fuji",
  "芮城以富士为主。果园分布在北有山、南有河的狭长坡地上，昼夜温差明显。",
  "Fuji is the main apple on the slopes between mountains and river in Ruicheng, where days are much warmer than nights.", "gi131");
area("huozhou", "霍州", "Huozhou", "临汾 Linfen", "gala fuji",
  "霍州种植嘎啦、红将军和红富士等早中晚熟苹果。地方资料把果肉描述为乳黄色、细脆多汁。",
  "Huozhou grows Gala, Hongjiangjun and Fuji across the season. Local descriptions highlight creamy flesh with a fine, juicy crunch.", "gi161");
area("yuncheng", "运城", "Yuncheng", "盐湖 Yanhu", "fuji gala",
  "运城苹果的地方名录列有红富士和嘎啦。果形多偏圆，可以从红色条纹的深浅和分布比较这两种。",
  "Yuncheng lists Fuji and Gala among its round apples. Compare the color and pattern of the stripes on their skins.", "gi338");

province("xinjiang", "新疆", "Xinjiang");
area("aksu", "阿克苏", "Aksu", "温宿 Wensu 新疆阿克苏 阿克苏冰糖心 冰糖心", "fuji",
  "阿克苏苹果的地理标志资料列的是红富士系。常说的“冰糖心”指部分果心附近出现的半透明果肉，同一产地也会因果而异。",
  "The Aksu geographical indication covers Fuji strains. The local ‘ice sugar heart’ describes translucent flesh near the core, which varies from fruit to fruit.", "aksu aksuArea");
area("gongliu", "伊犁巩留", "Gongliu, Ili", "伊犁 巩留 Ili Yili Gongliu", "gala hanfu fuji",
  "巩留的示范园用矮树密植，八月就能看到嘎啦着色成熟。园里还种着寒富和富士。",
  "Gala ripens in August at Gongliu’s demonstration orchard. Closely spaced dwarf trees also bear Hanfu and Fuji.", "gongliu");
province("liaoning", "辽宁", "Liaoning");
area("wafangdian", "瓦房店", "Wafangdian", "大连 瓦房店 东马屯 许屯 Dalian Dongmatun Wafangdian", "ralls-janet fuji venus-gold hanfu",
  "东马屯村种苹果已有百余年。国光脆而带酸，红富士汁多，黄金维纳斯则以细腻的果肉和香气见长。",
  "Dongmatun has grown apples for over a century. Compare tart Ralls Janet, juicy Fuji and fragrant, fine-textured Venus Gold.", "guoguang dalianPrice");
area("xinmin", "新民新农", "Xinnong, Xinmin", "沈阳 新民 新农 Shenyang Xinmin Xinnong", "hanfu",
  "新农寒富的地方标准覆盖新民的几个乡镇，果皮从鲜红到深红。寒富由沈阳农业大学选育，能适应冷凉气候。",
  "The Xinnong Hanfu standard spans several towns in Xinmin. This cold-hardy apple bred in Shenyang ranges from bright to deep red.", "xinnong syau");
area("tieling", "铁岭", "Tieling", "大甸子 湾岭子", "hanfu",
  "大甸子镇湾岭子村每到十月便迎来寒富采摘季。当地果园里的红果个头大，能闻到清甜的果香。",
  "October brings the Hanfu harvest to Wanlingzi. Its large red apples have a delicate, sweet fragrance.", "tieling");
area("chaoyang", "朝阳双塔", "Shuangta, Chaoyang", "朝阳 双塔 Chaoyang Shuangta", "hanfu saiwaihong",
  "长宝营子乡果园里的鸡心果小巧红亮，寒富则饱满多汁。两种苹果在国庆前后都能见到。",
  "Around early October, orchards in Changbaoyingzi carry small, shiny Saiwaihong and plump, juicy Hanfu side by side.", "chaoyang tongliao");
area("suizhong", "绥中", "Suizhong", "葫芦岛 大台山 Huludao", "luli",
  "大台山的果园从山东引入鲁丽。当地八月下旬就开始采摘，果皮红亮，果肉细脆。",
  "Growers in Dataishan brought in Luli from Shandong. The bright red, delicately crisp apples are picked from late August.", "suizhong luli");
area("gaizhou", "营口盖州", "Gaizhou, Yingkou", "营口 盖州 Yingkou Gaizhou", "fuji hanfu orin venus-gold",
  "盖州果园的主角是红富士和寒富。近年还引进了黄绿色的王林和金黄色的维纳斯黄金。",
  "Fuji and Hanfu are Gaizhou’s main apples. Growers have also introduced yellow-green Orin and golden Venus Gold.", "gaizhou");
area("xingcheng", "兴城", "Xingcheng", "葫芦岛 Huludao", "huajin huahong",
  "兴城的品种资料记录了两次相邻的采收。九月底是黄绿色的华金，十月上旬则轮到红色的华红。",
  "Xingcheng records two successive harvests, greenish yellow Huajin in late September and red Huahong in early October.", "huajin huahong");

province("henan", "河南", "Henan");
area("lingbao", "灵宝", "Lingbao", "三门峡 Sanmenxia 故县", "fuji huashuo ruixue venus-gold envy jinyu",
  "故县镇的种植基地里有富士、爱妃和几种黄苹果。在灵宝的早熟苹果观摩会上，还能看到细长的金玉小苹果。",
  "Guxian growers tend Fuji and Envy alongside yellow apples. Lingbao has also showcased the slender miniature Jinyu in early-season trials.", "lingbaoFruit lingbao");
area("zhengzhou", "郑州", "Zhengzhou", "郑果所", "huashuo huarui huaxing jinyu miyu hongcuibao hongzhenzhu huamei",
  "这里列的是郑州果树研究所的育种和试验记录。七月可以对照两种小苹果，红脆宝先熟，果香浓的红珍珠稍晚。",
  "These are breeding and trial records from the Zhengzhou Fruit Research Institute. Hongcuibao ripens in mid-July, followed by the aromatic Hongzhenzhu.", "summer huarui huamei");
area("yucheng", "虞城", "Yucheng", "商丘 Shangqiu 镇里固", "fuji",
  "在豫皖交界的镇里固乡，红富士是当地的主要农产品之一，果园与粮田、菜棚相邻。",
  "At Zhenligu on the Henan–Anhui border, Fuji is a major local crop alongside grain and greenhouse vegetables.", "yucheng");

province("hebei", "河北", "Hebei");
area("neiqiu", "内丘富岗", "Fugang, Neiqiu", "内丘 富岗 岗底 邢台 Xingtai Neiqiu Fugang", "fuji",
  "太行山里的富岗山庄种植了大片富士。“富岗”是当地苹果的名称，读品种时可以从富士系看起。",
  "Fugang in the Taihang Mountains has extensive Fuji orchards. The local name points to a place, and Fuji is the cultivar family shown here.", "neiqiu");
area("shunping", "顺平", "Shunping", "保定 Baoding", "fuji",
  "顺平的太行山果园有高校团队参与品种和栽培管理。当地示范园成片种植红富士，园里还种着核桃和樱桃。",
  "In Shunping, university specialists work with local growers. One Taihang orchard grows Fuji alongside walnuts and cherries.", "shunping");

province("beijing", "北京", "Beijing");
area("changping", "昌平", "Changping", "崔村 真顺", "fuji orin golden-delicious ruixianghong shinano-gold venus-gold",
  "昌平果园里，除了传统的富士、王林和金冠，近年还引进了瑞香红、信浓金和维纳斯黄金。黄苹果在这里就有好几种。",
  "Changping grows Fuji, Orin and Golden Delicious. Recent arrivals include Ruixianghong and two more yellow apples, Shinano Gold and Venus Gold.", "changping");
area("yanqing", "延庆", "Yanqing", "张山营", "ralls-janet",
  "延庆国光多为扁圆形，黄绿底上有红条纹，有些整颗变红。当地保护要求明确采收时间在十月二十日以后。",
  "Yanqing Ralls Janet is usually flattened, with red stripes or an all-red blush over greenish yellow. Local rules specify picking after October 20.", "yanqing");

province("ningxia", "宁夏", "Ningxia");
area("shapotou", "中卫沙坡头", "Shapotou, Zhongwei", "沙坡头 中卫 Zhongwei Shapotou", "fuji",
  "沙坡头以富士系为主，通常在十月下旬采收。当地苹果果形圆或略长，肉质紧密，咬起来脆而多汁。",
  "Shapotou grows mostly Fuji, picked in late October. Round or slightly elongated fruit has dense, crisp, juicy flesh.", "gi4163");
area("biandangou", "吴忠扁担沟", "Biandangou, Wuzhong", "吴忠 扁担沟 利通 Wuzhong Biandangou", "fuji gala",
  "扁担沟的红富士和嘎啦果面光亮，果肉紧密，汁液足。地方资料也特别提到甜酸协调、香气浓。",
  "Local descriptions of Biandangou’s Fuji and Gala highlight glossy skin, firm juicy flesh, a rich aroma and balanced acidity.", "gi4123");

province("inner-mongolia", "内蒙古", "Inner Mongolia");
area("kailu", "通辽开鲁", "Kailu, Tongliao", "内蒙 通辽 开鲁 Tongliao Kailu Neimenggu", "saiwaihong",
  "开鲁的鸡心果九月采收，小巧、皮薄，果肉细嫩。锦绣海棠和塞外红也是这颗苹果的名字。",
  "Kailu harvests small, thin-skinned Saiwaihong in September. Jixinguo and Jin Xiu Haitang are other names for the same apple.", "tongliao kailu");

province("heilongjiang", "黑龙江", "Heilongjiang");
area("mudanjiang", "牡丹江", "Mudanjiang", "", "longfeng",
  "当地的龙丰九月下旬采收。紫红色的果皮上能看见白色果点，个头小，口感酸甜。",
  "Mudanjiang Longfeng is picked in late September. Look for white dots on the purplish red skin of this small sweet-tart apple.", "mudanjiang");
area("shanhetun", "山河屯林区", "Shanhetun", "山河屯", "longfeng saiwaihong",
  "山河屯把闲置的贮木场改成了果树示范基地，鸡心果和龙丰果都在这里扎了根。",
  "A former timber yard in Shanhetun now serves as a demonstration orchard for Saiwaihong and Longfeng.", "shanhetun");

province("jilin", "吉林", "Jilin");
area("dongfeng", "东丰", "Dongfeng", "辽源 Liaoyuan 大阳", "saiwaihong longfeng",
  "大阳镇的鸡心果、龙丰果在九月进入采摘季。两种小苹果都红亮紧实，咬起来脆甜多汁。",
  "September is picking time in Dayang for Saiwaihong and Longfeng. Both little red apples have a firm, juicy crunch.", "dongfeng");

province("yunnan", "云南", "Yunnan");
area("zhaotong", "昭通", "Zhaotong", "昭阳 昭通丑苹果 Zhaoyang", "fuji",
  "低纬度、高海拔的昭通，七月下旬已有早熟苹果上市。到深秋，部分晚熟红富士的果心附近会出现半透明的“冰糖心”。",
  "At high elevation in Zhaotong, early apples arrive in late July. By late autumn some Fuji show translucent flesh near the core.", "zhaotong");

province("sichuan", "四川", "Sichuan");
area("yanyuan", "凉山盐源", "Yanyuan, Liangshan", "凉山 盐源 丑苹果 盐源丑苹果 Liangshan Yanyuan", "fuji",
  "市面上常说的盐源丑苹果，是当地红富士的一种叫法。看果皮时也别忘了尝尝里面紧实、脆甜的果肉。",
  "Yanyuan’s ‘ugly apple’ is a local market name for Fuji. Beneath the skin, the flesh is firm, crisp and sweet.", "cau");
area("xiaojin", "阿坝小金", "Xiaojin, Aba", "阿坝 小金 Aba Xiaojin", "fuji golden-delicious",
  "小金河谷里有红富士，也有金冠。两者一红一黄，当地还单独迎来香气浓郁的金冠采摘季。",
  "Both red Fuji and Golden Delicious grow in Xiaojin. The harvest of fragrant Golden Delicious is a local occasion in its own right.", "xiaojin xiaojinGold");
area("jiuzhaigou", "九寨沟", "Jiuzhaigou", "阿坝 Aba 白河", "ruixue",
  "白河乡的果园种着瑞雪。参评的当地果实果形高而端正，果面光洁，是一颗浅黄带绿的苹果。",
  "Baihe orchards grow Ruixue. Locally exhibited fruit has a tall, regular outline and smooth, pale yellow-green skin.", "jiuzhai");

province("guizhou", "贵州", "Guizhou");
area("weining", "威宁", "Weining", "毕节 Bijie", "huashuo gala hongro fuji venus-gold envy ruixue",
  "威宁果园从华硕、嘎啦和红露开始，接着迎来晚熟的富士、维纳斯黄金、爱妃和瑞雪，能尝到一季又一季不同的苹果。",
  "Weining starts with Huashuo, Gala and Hongro. Later picks include Fuji, Venus Gold, Envy and Ruixue.", "weining");

province("tibet", "西藏", "Tibet");
area("nyingchi", "林芝", "Nyingchi", "八一 Linzhi Xizang", "fuji red-delicious golden-delicious",
  "林芝的保护品种包括红富士、红元帅和黄元帅。当地苹果以香气足、口感酥脆见长，部分富士还会出现糖心。",
  "Nyingchi lists Fuji, Red Delicious and Golden Delicious. The apples are aromatic and crisp, and some Fuji have translucent centers.", "gi3649");
area("chaya", "昌都察雅", "Chaya, Qamdo", "昌都 察雅 Qamdo Changdu Chaya Xizang", "golden-delicious",
  "察雅苹果选用金冠。成熟后果皮金黄，向阳的一面会泛红。果肉细密松脆，汁水和香气都很足。",
  "Chaya grows Golden Delicious. The golden skin can blush on the sunny side. The fine flesh has a light crunch, abundant juice and a rich aroma.", "gi3709");

province("jiangsu", "江苏", "Jiangsu");
area("fengxian", "丰县大沙河", "Dashahe, Feng County", "丰县 徐州 大沙河 Xuzhou Fengxian Dashahe FengCounty", "fuji",
  "徐州丰县的果园沿黄河故道铺开。大沙河镇的红富士，是当地连片果园里的代表。",
  "Fuji grows in Dashahe among the extensive orchards along the former course of the Yellow River in Feng County.", "dashahe");

area("xiangshui", "响水运河", "Yunhe, Xiangshui", "响水 盐城 运河 Xiangshui Yancheng Yunhe", "fuji",
  "运河镇的苹果园沿着黄河故道分布，跨了三个村。十月的采摘季，红富士果形饱满，脆甜多汁。",
  "Along the old Yellow River course, a Yunhe orchard spans three villages. Its plump Fuji apples have a sweet crunch in the October picking season.", "xiangshui");

province("qinghai", "青海", "Qinghai");
area("minhe", "民和隆治", "Longzhi, Minhe", "海东 民和 隆治 Haidong Longzhi Minhe", "fuji",
  "十月的隆治乡，红富士和金黄色的软儿梨一起挂满枝头。这里也是青海能采摘到红富士的地方。",
  "In October, growers in Longzhi pick red Fuji in orchards where the local golden pears are ripening too.", "minhe");
area("hualong", "化隆群科", "Qunke, Hualong", "海东 化隆 群科 Hualong Qunke Haidong", "fuji",
  "群科镇木哈村的果园在黄河岸边，果农改良坡地土壤、引水上山，深秋可以看到成片的红富士。",
  "At Muha by the Yellow River, growers improved the hillside soil and brought in irrigation. Fuji hangs on the trees into late autumn.", "hualong");

// Keep every provincial-level choice accessible, including those without records.
province("tianjin", "天津", "Tianjin");
province("shanghai", "上海", "Shanghai");
province("zhejiang", "浙江", "Zhejiang");
province("anhui", "安徽", "Anhui");
province("fujian", "福建", "Fujian");
province("jiangxi", "江西", "Jiangxi");
province("hubei", "湖北", "Hubei");
province("hunan", "湖南", "Hunan");
province("guangdong", "广东", "Guangdong");
province("guangxi", "广西", "Guangxi");
province("hainan", "海南", "Hainan");
province("chongqing", "重庆", "Chongqing");
province("taiwan", "台湾", "Taiwan");
area("lishan", "台中梨山与环山", "Lishan and Huanshan, Taichung", "台中 梨山 环山 臺中 台灣 Taichung Lishan Huanshan", "fuji mutsu golden-delicious",
  "当地高海拔果园的苹果品种资料里，金冠九月中旬成熟，富士和陆奥在十月中下旬采收。",
  "A highland orchard guide places Golden Delicious in mid-September, followed by Fuji and Mutsu in mid to late October.", "towns");
province("hongkong", "香港", "Hong Kong");
province("macau", "澳门", "Macao");

// Outside China the second level is a growing region, orchard, or documented trial.

country("japan", "日本", "Japan", "日本国 にほん にっぽん");
area("aomori", "青森", "Aomori", "青森县 弘前 AomoriPrefecture Hirosaki", "fuji tsugaru orin kinsei mutsu shinano-gold shinano-sweet jonathan jonagold hokuto sekai-ichi gunma-meigetsu miki-life kiou toki hoshi-no-kinka",
  "从八月底的未希到十一月的金星，青森的采收季横跨三个月。喜欢黄苹果，可以按黄王、土岐、星之金币的顺序尝。",
  "Aomori’s calendar runs from Miki Life in late August to Kinsei in November. Follow the yellow apples from Kiou through Toki to Hoshi no Kinka.", "aomori");
area("nagano", "长野", "Nagano", "长野县 長野 信州", "akibae shinano-sweet shinano-gold",
  "长野的“苹果三兄弟”很容易从颜色分辨。先见到深红的秋映，再是红色的信浓甜和黄色的信浓金。",
  "Nagano’s three signature apples are easy to tell apart. Look for dark Akibae, red Shinano Sweet and yellow Shinano Gold.", "akibaeJA");
area("gunma", "群马", "Gunma", "群馬 群马县", "gunma-meigetsu shinsekai oze-no-kurenai benitsuru slim-red",
  "夏末有尾濑红，十月上旬轮到红鹤。到了晚秋，细长的纤红与黄色的群马名月可以一起尝。",
  "The season moves from Oze no Kurenai in late summer to Benitsuru in October. Slender Slim Red and yellow Gunma Meigetsu ripen together later in autumn.", "gunma shinsekai");
area("morioka", "岩手盛冈", "Morioka, Iwate", "岩手 盛冈 盛岡 Morioka Iwate", "sansa",
  "珊夏在盛冈的成熟时间略早于津轻，名字取自当地的传统舞蹈。",
  "Sansa is named after a local dance. In Morioka it ripens just ahead of Tsugaru.", "sansa");
area("akita", "秋田", "Akita", "秋田县", "senshu",
  "日本的品种登记资料记录了千秋在秋田的表现，成熟期落在九月下旬。",
  "Japan’s cultivar register places Senshu’s local ripening window in late September.", "senshu");

country("south-korea", "韩国", "South Korea", "韓國 Korea");
area("yesan", "礼山郡", "Yesan", "礼山 예산 忠清南道", "arisoo envy fuji",
  "礼山郡农业技术中心的试验园既有本地育成的阿里水，也种了爱妃和富士系的三岛富士。",
  "The county trial orchard includes Korea’s Arisoo alongside Envy and Mishima Fuji, a Fuji strain.", "kr4 korea");
area("gunwi", "军威郡", "Gunwi", "军威 大邱 Daegu 군위", "arisoo",
  "大邱军威地区的研究比较了六种韩国苹果的果实性状和耐储性，阿里水是其中之一。",
  "In Gunwi, Daegu, a research team compared fruit and storage traits across six Korean cultivars, including Arisoo.", "kr5");
area("suwon", "水原", "Suwon", "京畿道 수원", "hongro",
  "韩国红露的品种资料以水原为例，采收期在九月中旬。",
  "The Hongro cultivar profile gives mid-September as the reference harvest window for Suwon.", "hongro");

country("india", "印度", "India", "");
area("himachal-pradesh", "喜马偕尔邦", "Himachal Pradesh", "喜马偕尔 Himachal", "red-delicious golden-delicious",
  "印度国家园艺局把当地的元帅列作中熟，金冠列作晚熟。两者名字里都有 Delicious，却有不同的果色和采收季。",
  "India’s National Horticulture Board lists Red Delicious as a mid-season apple here and Golden Delicious as a late one.", "indiaa");

country("usa", "美国", "United States", "美國 美利坚 USA US America UnitedStatesOfAmerica");
area("minnesota", "明尼苏达州", "Minnesota", "明尼苏达 明州", "honeycrisp honeygold sweet-sixteen cortland chestnut-crab freedom frostbite liberty regent snowsweet triumph zestar",
  "这份明尼苏达大学的耐寒品种表里，早星夏末可摘，蜜脆到九月下旬成熟，十月还能尝到低酸的雪甜。",
  "Minnesota’s cold-climate calendar opens with Zestar in late summer. Honeycrisp follows in late September and low-acid SnowSweet in October.", "mn");
area("hood-river", "俄勒冈州胡德河谷", "Hood River Valley, Oregon", "俄勒冈 俄勒冈州 胡德河谷 Oregon HoodRiver HoodRiverValley", "gala zestar liberty ambrosia golden-delicious honeycrisp mcintosh cameo cosmic-crisp empire fuji jonagold red-delicious braeburn pink-lady granny-smith",
  "俄勒冈州立大学用胡德河谷下游举例。黄元帅比粉红佳人早熟约一个月，酸脆的澳洲青苹还要再等一阵。",
  "In Oregon State University’s mid-season example, Golden Delicious comes about a month before Pink Lady. Granny Smith waits until late October.", "oregon");
area("new-york", "纽约州", "New York", "纽约 NewYorkState", "cortland empire golden-delicious fuji honeycrisp mcintosh gala zestar",
  "纽约州农业厅的常见苹果名单里有帝国和科特兰。两种都可以用来做派，也能鲜吃。",
  "Empire and Cortland appear together in the state’s guide to common New York apples. Both make good pies.", "usaNY");
area("washington", "华盛顿州", "Washington State", "华盛顿 Washington", "opal ambrosia cameo",
  "华盛顿州东南部有种植欧泊的果园。州苹果协会的品种名录还介绍了柔粉色的安布罗西亚和带条纹的卡梅奥。",
  "Southeastern Washington is home to Opal orchards. The state apple commission also features blush-pink Ambrosia and striped Cameo.", "opal us3 usAmb");

country("canada", "加拿大", "Canada", "");
area("ontario", "安大略省", "Ontario", "安大略", "ambrosia cortland mutsu empire fuji gala golden-delicious honeycrisp idared jonagold mcintosh northern-spy red-delicious spartan",
  "安大略果农按吃法列出苹果。鲜吃可以从微酸的斯巴达和低酸的安布罗西亚尝起，做派时试试北方侦探。",
  "Ontario growers group apples by kitchen use. Try tangy Spartan and mild Ambrosia fresh, then bake a pie with Northern Spy.", "can can4");
area("cawston", "不列颠哥伦比亚省考斯顿", "Cawston, British Columbia", "卑诗省 不列颠哥伦比亚 不列颠哥伦比亚省 考斯顿 Cawston BritishColumbia BC", "ambrosia",
  "安布罗西亚最早是在考斯顿偶然发现的。省里的农产品指南还特别介绍了那棵最早的母树。",
  "Ambrosia began as a chance seedling in Cawston. The provincial guide even tells the story of the original mother tree.", "can5");

country("uk", "英国", "United Kingdom", "英國 UK England 英格兰 Britain GreatBritain");
area("brogdale", "肯特郡布罗格代尔", "Brogdale, Kent", "肯特郡 肯特 布罗格代尔 Kent Brogdale", "bramley cox-orange-pippin egremont-russet discovery worcester-pearmain ashmeads-kernel blenheim-orange lord-lambourne",
  "英国国家果树种质资源库留有采摘记录。八月中旬有发现，九月下旬有带坚果香的埃格蒙特金锈，阿什米德籽苹要等到十月。",
  "The National Fruit Collection records Discovery in mid-August, nutty Egremont Russet in late September and Ashmead’s Kernel in October.", "gb1 gb2 gb3 gb4 gb5 gb6 bramley cox kentGarden");

country("italy", "意大利", "Italy", "Italia");
area("south-tyrol", "南蒂罗尔", "South Tyrol", "南提洛尔 南蒂罗尔省 上阿迪杰 AltoAdige Südtirol Sudtirol", "topaz golden-delicious fuji kanzi gala granny-smith idared rubens jazz red-delicious elstar braeburn jonagold pinova pink-lady",
  "当地的品种图表把皮诺娃的浓香和硬脆、艾达红的一点酸都写得很清楚。表上的月份是销售期，采收时间另看各条目。",
  "The local chart contrasts firm, aromatic Pinova with lightly tangy Idared. Its dates are marketing windows. Each atlas entry gives a harvest example separately where available.", "it1");
area("val-di-non", "特伦蒂诺诺恩谷", "Val di Non, Trentino", "诺恩谷 特伦蒂诺 ValDiNon Trentino", "golden-delicious",
  "当地果农介绍金冠时，特别提到山谷的海拔和昼夜温差。金黄色果皮有时带一抹粉红。",
  "Growers in Val di Non point to elevation and cool nights when describing their Golden Delicious. Some fruit develops a pink cheek.", "it2");

country("france", "法国", "France", "法國");
area("limousin", "利穆赞", "Limousin", "利穆桑", "golden-delicious",
  "金冠在上世纪五十年代来到利穆赞。产地协会用清脆、多汁和细微的酸甜平衡来描述这里的苹果。",
  "Golden Delicious reached Limousin in the 1950s. Local growers describe crisp flesh, plenty of juice and a fine sweet-tart balance.", "fr1");
area("savoie", "萨瓦", "Savoie", "萨瓦省 Savoy", "golden-delicious idared opal jonagold elstar gala pinova fuji",
  "萨瓦水果协会的地理标志苹果名单里，从黄色的欧泊、金冠到红色的艾达红都有。这个名字涵盖多个品种。",
  "The growers’ list of Savoie PGI apples runs from yellow Opal and Golden Delicious to red Idared. Several cultivars share this regional name.", "savoieFruit");

country("spain", "西班牙", "Spain", "España Espana");
area("girona", "赫罗纳", "Girona", "赫罗纳省 加泰罗尼亚 Gerona Catalonia", "golden-delicious gala granny-smith red-delicious",
  "赫罗纳苹果协会介绍了四种代表苹果。除了红色和黄色，清酸的澳洲青苹还带来鲜亮的绿色。",
  "The local association presents four apple groups. Tart Granny Smith adds a bright green to the reds and yellows of the other three.", "girona");

country("germany", "德国", "Germany", "德國 Deutschland");
area("lake-constance", "博登湖", "Lake Constance", "康斯坦茨湖 Bodensee", "elstar gala jonagold braeburn idared",
  "博登湖边的埃夫纳果园先采艾尔斯塔，最后才采布瑞本。当地的皇家嘎啦偏小，乔纳金个头比较大。",
  "At Obsthof Effner on Lake Constance, Elstar is picked first and Braeburn last. Compare their small Royal Gala with large Jonagold.", "bodensee");
area("altes-land", "易北河老地", "Altes Land", "老地 易北河 Elbe", "elstar gala jonagold",
  "沿易北河的老地果乡把艾尔斯塔形容为微酸多汁。想试更明显的甜香，可以对照当地的嘎啦。",
  "Altes Land’s guide describes Elstar as juicy with a delicate tang. Try the sweeter, aromatic Gala alongside it.", "ger2");

country("netherlands", "荷兰", "Netherlands", "荷蘭 Holland Nederland");
area("betuwe", "贝蒂沃", "Betuwe", "贝图韦", "elstar jonagold",
  "贝蒂沃河谷的伦森果园主要种艾尔斯塔和乔纳金。前者有清新的微酸，后者的个头往往更大。",
  "Rensen’s orchards on the river clay of the Betuwe focus on two varieties, tangy Elstar and larger Jonagold.", "netherlands");

country("belgium", "比利时", "Belgium", "比利時 België");
area("haspengouw", "哈斯彭豪", "Haspengouw", "海斯拜 Hesbaye", "gala elstar kanzi jonagold idared braeburn",
  "当地的果园记录里，坎齐和它的两个亲本嘎啦、布瑞本都有种植，适合把三种苹果的酸甜放在一起比较。",
  "The local orchard list includes Kanzi and both its parents, Gala and Braeburn. Compare all three for the balance of sweet and tart.", "fland it1");

country("austria", "奥地利", "Austria", "奧地利 Österreich");
area("styria", "施蒂利亚州", "Styria", "施蒂利亚 施泰尔马克 Steiermark", "elstar idared gala braeburn jonagold",
  "当地苹果指南把嘎啦的甜与艾达红的微酸放在同一份名单里，也介绍了适合鲜尝的布瑞本和乔纳金。",
  "The Styrian guide ranges from sweet Gala to lightly tart Idared. It also features aromatic Braeburn and Jonagold.", "at");

country("poland", "波兰", "Poland", "波蘭 Polska");
area("grojec", "格鲁耶茨", "Grójec", "Grojec 格罗耶茨", "elstar empire gala idared jonagold golden-delicious mutsu pinova fuji",
  "格鲁耶茨苹果是产区名称。欧盟公报的规范表按品种列出果径和着色要求，嘎啦和乔纳金都在其中。",
  "Grójec is a regional name. The EU notice lists size and color specifications by cultivar, including Gala and Jonagold.", "pl1 polandGI");

country("australia", "澳大利亚", "Australia", "澳洲 澳大利亞");
area("manjimup", "西澳曼吉马普", "Manjimup, Western Australia", "曼吉马普 西澳 西澳州 WesternAustralia Manjimup", "bravo pink-lady sundowner",
  "这里的苹果育种计划选育了粉红佳人和夕阳背后的两个品种。此后又用 Cripps Red 和皇家嘎啦培育出布拉沃。",
  "The Manjimup program produced the cultivars behind Pink Lady and Sundowner. Crossing Cripps Red with Royal Gala later gave rise to Bravo.", "waBreeding au6");
area("batlow", "新南威尔士州巴特洛", "Batlow, New South Wales", "新南威尔士 巴特洛 Batlow NSW NewSouthWales", "pink-lady fuji granny-smith gala golden-delicious red-delicious braeburn sundowner bravo",
  "巴特洛的 Tree Tops 果园种有粉红佳人、夕阳和多种经典苹果。当地也有种植布拉沃的果园。",
  "Tree Tops in Batlow lists Pink Lady, Sundowner and several classics. The district is also home to Bravo growers.", "batlow au6");
area("victoria", "维多利亚州", "Victoria", "维州 维多利亚", "fuji pink-lady gala granny-smith sundowner jonagold jazz smitten",
  "维多利亚州果农协会把嘎啦的采收季放在二月至三月。三月有心动和夕阳，粉红佳人通常要等到四五月。",
  "Victoria’s growers place Gala in February and March. Smitten and Sundowner follow in March, with Pink Lady in April and May.", "victoria");
area("adelaide-hills", "阿德莱德山", "Adelaide Hills", "南澳 阿德莱德 SouthAustralia Adelaide", "bravo",
  "布拉沃在南澳的种植区域之一。暗红的果皮包着白色果肉，切开后不易变褐。",
  "These hills in South Australia are among the growing areas for Bravo. Its white flesh is slow to brown after cutting.", "au6 au8");

country("new-zealand", "新西兰", "New Zealand", "新西蘭 纽西兰 紐西蘭 NZ Aotearoa");
area("hawkes-bay", "霍克斯湾", "Hawke’s Bay", "霍克湾 霍克斯灣 黑斯廷斯 Hastings HawkeBay", "envy jazz rockit",
  "在霍克斯湾可以对照爵士、爱妃和小巧的乐淇。黑斯廷斯也是乐淇列出的采收地之一。",
  "Hawke’s Bay grows Jazz and Envy. Hastings is also one of the places where the little Rockit is picked.", "jazzNZ nz4 rockit");
area("gisborne", "吉斯伯恩", "Gisborne", "Tairāwhiti Tairawhiti", "envy rockit",
  "东海岸的吉斯伯恩在爱妃首批采收的产区名单里，也有果园种植小个头的乐淇。",
  "This East Coast region features in the first picks of Envy. It also has orchards growing snack-sized Rockit.", "nz4 rockit");
area("nelson", "尼尔森塔斯曼", "Nelson Tasman", "尼尔森 纳尔逊 塔斯曼 Nelson Tasman", "smitten jazz envy",
  "当地果农提到充足日照和凉爽的夜晚。试着比较心动的清香、爵士的脆感和爱妃的甜味。",
  "Local growers describe sunny days and cool nights. Compare Smitten’s fresh aroma with the crunch of Jazz and the sweetness of Envy.", "au7 nz5 jazzNZ nz4");
area("otago", "奥塔哥", "Otago", "奧塔哥", "jazz",
  "奥塔哥是新西兰南岛的爵士产区之一。爵士在当地进入采收季时，北半球果园正迎来春天。",
  "Otago is one of the South Island regions that grows Jazz. Its harvest coincides with the arrival of spring in the Northern Hemisphere.", "jazzNZ");
area("greytown", "格雷镇", "Greytown", "怀拉拉帕 Wairarapa", "pacific-rose",
  "格雷镇的 Pinehaven 家庭果园有自己的采收日历，太平洋玫瑰在四月上旬登场。",
  "Pinehaven, a family orchard in Greytown, lists Pacific Rose for early April on its picking calendar.", "nzreg pinehaven");

country("chile", "智利", "Chile", "");
area("maule-araucania", "马乌莱至阿劳卡尼亚", "Maule to Araucanía", "马乌莱 阿劳卡尼亚 Maule Araucanía Araucania", "envy jazz pink-lady ambrosia cosmic-crisp granny-smith gala fuji",
  "圣克莱门特的南部果园从马乌莱延伸到阿劳卡尼亚。这里列的是公司整个果园带的品种，每座果园的种植情况各不相同。",
  "San Clemente grows apples from Maule to Araucanía. These varieties come from its portfolio across that whole belt. Individual orchards vary.", "chile");

country("argentina", "阿根廷", "Argentina", "");
area("alto-valle", "内格罗河上谷", "Alto Valle, Río Negro", "内格罗河 上谷 AltoValle RioNegro RíoNegro", "red-delicious granny-smith",
  "内格罗河省的历史产量表里，上谷的红蛇果及其选系比澳洲青苹多。这里保留两种苹果便于对照。",
  "The provincial report records more Red Delicious and its strains than Granny Smith in Alto Valle. Both are shown here for comparison.", "arg2");
area("valle-medio", "内格罗河中谷", "Valle Medio, Río Negro", "内格罗河 中谷 ValleMedio RioNegro RíoNegro", "red-delicious granny-smith",
  "同一份果业统计把中谷单独列出，红蛇果和澳洲青苹也都有记录。",
  "The regional fruit report lists Valle Medio separately and records both Red Delicious and Granny Smith here too.", "arg2");

country("brazil", "巴西", "Brazil", "Brasil");
area("sao-joaquim", "圣若阿金", "São Joaquim", "圣卡塔琳娜 SantaCatarina SaoJoaquim", "fuji gala",
  "圣卡塔琳娜州的农业公报分开跟踪圣若阿金的富士和嘎啦。这两种苹果都能从当地的产销记录里找到。",
  "The Santa Catarina agricultural bulletin tracks Fuji and Gala separately in São Joaquim. Both appear in local market records.", "scguide");

country("south-africa", "南非", "South Africa", "");
area("elgin", "西开普省埃尔金谷", "Elgin Valley, Western Cape", "西开普 埃尔金 埃尔金谷 Elgin ElginValley WesternCape", "gala pink-lady granny-smith golden-delicious fuji",
  "埃尔金谷的家庭农场列出了皇家嘎啦、粉红佳人、澳洲青苹、金冠和富士。几种果皮颜色很容易分辨。",
  "Dennegeur, a family farm in Elgin Valley, grows Royal Gala, Pink Lady, Granny Smith, Golden Delicious and Fuji, a colorful range of apples.", "za");

const placeGroups = [...provinces, ...countries.slice(1)];
if (typeof module !== "undefined") module.exports = {provinces, regions, china, countries, placeGroups};
