// 每条为一个可检索条目。部分常见商品名和产区名称也收作入口，正文注明其含义。
const references = {
  "polandGI": ["波兰农产品质量检验局 · 格鲁耶茨苹果","https://www.gov.pl/web/wijhars-warszawa/jablka-grojeckie---od-12-lat-z-unijnym-znakiem-chog"],
  "kentGarden": ["肯特郡旅游局 · 国家果树种质资源库","https://www.visitkent.co.uk/businesses/brogdale-collections"],
  "nzreg": ["Pinehaven · 格雷镇果园","https://www.pinehavenorchards.co.nz/index.html"],
  "jazzNZ": ["T&G · 爵士产区","https://tandg.global/new-season-new-look-for-jazz-apple/"],
  "gb1": ["英国国家果树种质资源库 · 埃格蒙特金锈","https://www.nationalfruitcollection.org.uk/full2.php?fruit=apple&id=1817"],
  "gb2": ["英国国家果树种质资源库 · 发现","https://nationalfruitcollection.org.uk/full2.php?fruit=apple&id=1584"],
  "gb3": ["英国国家果树种质资源库 · 伍斯特梨形苹","https://www.nationalfruitcollection.org.uk/full2.php?fruit=apple&id=6920"],
  "gb4": ["英国国家果树种质资源库 · 阿什米德籽苹","https://www.nationalfruitcollection.org.uk/full2.php?fruit=apple&id=230"],
  "gb5": ["英国国家果树种质资源库 · 布伦海姆橙苹","https://nationalfruitcollection.org.uk/full2.php?fruit=apple&varid=625"],
  "gb6": ["英国国家果树种质资源库 · 兰伯恩勋爵","https://www.nationalfruitcollection.org.uk/full2.php?fruit=apple&varid=3624"],
  "it1": ["南蒂罗尔苹果协会 · 品种表","https://www.suedtirolerapfel.com/media/5cd22dd1-a15c-476f-8207-f0a04950037d/poster-variety-south-tyrol-apples.pdf#page=1"],
  "au1": ["澳大利亚苹果协会 · 品种","https://www.aussieapples.com.au/varieties/"],
  "gunma": ["群马县 · 本地育成品种","https://aic.pref.gunma.jp/kajyuen/variety/"],
  "akibaeJA": ["日本全农长野 · 秋映","https://www.nn.zennoh.or.jp/products/fruits/apple/akibae"],
  "korea": ["韩国农村振兴厅 · 阿里水","https://www.rda.go.kr/board/board.do?boardId=farmprmninfo&currPage=66&dataNo=100000802928&mode=updateCnt&prgId=day_farmprmninfoEntry&searchEDate=&searchKey=&searchOrgDeptKey=org&searchOrgDeptVal=&searchSDate=&searchVal="],
  "kr4": ["礼山郡农业技术中心 · 试验园","https://www.yesan.go.kr/farm/sub01_02_03_10.do"],
  "us3": ["华盛顿苹果协会 · 卡梅奥","https://waapple.org/varieties/cameo/"],
  "usAmb": ["华盛顿苹果协会 · 安布罗西亚","https://waapple.org/varieties/ambrosia/"],
  "can5": ["不列颠哥伦比亚省 · 苹果","https://buybc.gov.bc.ca/commodities/apples/"],
  "can": ["安大略苹果种植者协会 · 用途表","https://www.onapples.com/images/Usage-Guide.pdf#page=1"],
  "can4": ["安大略省农业厅 · 苹果","https://www.ontario.ca/foodland/food/apples"],
  "au7": ["新西兰 Luv’ya 果园 · 心动","https://luvya.co.nz/our-fruit/smitten"],
  "nz5": ["新西兰 Luv’ya 果园 · 尼尔森","https://luvya.co.nz/our-region"],
  "au6": ["Bravo · 育种与果园","https://bravoapples.com.au/pride-of-australia/"],
  "au8": ["Bravo · 风味","https://bravoapples.com.au/home-2023/"],
  "waBreeding": ["西澳州初级产业与区域发展部 · 苹果育种","https://www.dpird.wa.gov.au/research/research-areas/horticulture-research/apple-breeding-program/"],
  "victoria": ["维多利亚州果农协会 · 苹果","https://www.fgv.com.au/about/fruit-varieties/apples"],
  "towns": ["高雄区农业改良场 · 苹果产地","https://www.kdais.gov.tw/ws.php?id=2974&print=Y"],
  "kr5": ["韩国学术期刊索引 · 军威品种试验","https://www.kci.go.kr/kciportal/landing/article.kci?arti_id=ART003133119"],
  "indiaa": ["印度国家园艺局 · 苹果品种","https://nhb.gov.in/bulletin_files/fruits/apple/app013.pdf#page=1"],
  "usaNY": ["纽约州农业厅 · 苹果名录","https://agriculture.ny.gov/system/files/documents/2024/11/newyorkproductsforinstitutionalbuyers.pdf#page=8"],
  "it2": ["Melinda · 诺恩谷金冠","https://melinda.it/en/apple/golden-delicious/"],
  "fr1": ["利穆赞苹果协会","https://www.pomme-limousin.org/grand-cru-pomme/histoire-territoire/"],
  "savoieFruit": ["萨瓦水果协会 · 地理标志苹果","https://www.pommespoiresdesavoie.fr/varietes-de-pomme-igp/"],
  "girona": ["赫罗纳苹果协会 · 品种","https://pomadegirona.cat/es/nuestras-manzanas/"],
  "bodensee": ["博登湖 · 埃夫纳果园","https://www.obsthof-effner.de/Obstsorten-in-unserem-Anbau/"],
  "ger2": ["老地果乡 · 品种","https://www.altes-land.de/das-alte-land/obst-obstanbau/apfel/apfelsorten-im-alten-land/"],
  "netherlands": ["伦森果园 · 贝蒂沃","https://www.fruitloonbedrijf-rensen.nl/appels/"],
  "fland": ["哈斯彭豪 · 果园记录","https://wijngaardhof.be/12-perenboom-in-het-binnenhof/"],
  "pl1": ["欧盟公报 · 格鲁耶茨苹果","https://eur-lex.europa.eu/LexUriServ/LexUriServ.do?uri=OJ%3AC%3A2010%3A322%3A0035%3A0040%3AEN%3APDF#page=2"],
  "at": ["施蒂利亚苹果 · 品种指南","https://frisch-saftig-steirisch.at/daten/downloads/Sortenfolder_web.pdf#page=2"],
  "nz4": ["新西兰 T&G · 采收产区","https://tandg.global/positive-global-demand-and-high-quality-crop-drive-strong-start-to-tgs-premium-apple-season/"],
  "batlow": ["首都地区农夫市场 · 巴特洛","https://capitalregionfarmersmarket.com.au/listing/tree-tops-batlow-malcolm-rhonda-skein-stall/"],
  "za": ["埃尔金谷 · 德内赫尔农场","https://www.dennegeur.co.za/"],
  "scguide": ["圣卡塔琳娜州农研机构 · 苹果","https://publicacoes.epagri.sc.gov.br/ba/article/download/2241/2000/17777#page=10"],
  "arg2": ["内格罗河省 · 果树统计","https://rionegro.gov.ar/download/archivos/00000253.pdf#page=17"],
  "chile": ["圣克莱门特 · 智利南部果园","https://sclem.cl/manzanas/"],
  "storeSM": ["三元区发改局","https://www.smsy.gov.cn/zwgk/jgysf/msjgxx/202612/t20261215_2343412.htm"],
  "storeYX": ["阳新县发改局","https://www.yx.gov.cn/zfxxgk/fdzdgknr/gysyjs/jcxx_11106/jgjcxx_11107/202612/t20261203_1378528.html"],
  "coldStore": ["中果网 · 东方财富转载","https://qhweb.eastmoney.com/news/202612253964225461.html"],
  "baojiPrice": ["宝鸡市果业蔬菜发展中心","https://nyncj.baoji.gov.cn/zzzb/scdt/202612/t20261207_1322235.html"],
  "yiyuanPrice": ["我的钢铁网 · 农产品","https://ncp.mysteel.com/a/26122512/EB08B397089D10DD.html"],
  "galaPrice": ["我的钢铁网 · 农产品","https://ncp.mysteel.com/a/26080510/235817F202AD1E7F.html"],
  "liquanPrice": ["我的钢铁网 · 农产品","https://ncp.mysteel.com/a/26093012/BDB960FAA2F2EB64.html"],
  "huaniuPrice": ["我的钢铁网 · 农产品","https://ncp.mysteel.com/a/26092212/C7BB51D19AF7B389.html"],
  "dalianPrice": ["我的钢铁网 · 农产品","https://ncp.mysteel.com/a/26121813/B91F4E0B17F1A2F1.html"],
  "jingchuanPrice": ["我的钢铁网 · 农产品","https://ncp.mysteel.com/a/26103012/74C6A5D558C256A5.html"],
  fuxian: ["陕西地方志 · 富县", "https://dfz.shaanxi.gov.cn/zslm/fzzlk/xbsxsxz/sxdelpdf/dyas_16203/202105/P020240923627201928074.pdf#page=135"],
  liuwang: ["青岛西海岸新区 · 六汪镇", "https://www.xihaian.gov.cn/ywdt/jzdt/202508/t20250821_10069708.shtml"],
  qingyang: ["中新网 · 庆阳宁县", "https://www.gs.chinanews.com.cn/news/2024/11-01/376193.shtml"],
  gaizhou: ["辽宁省政府 · 盖州苹果", "https://www.ln.gov.cn/web/ywdt/qsgd/ass_2_1/2026102309302128027/index.shtml"],
  xiangshui: ["响水县政府 · 运河镇", "https://www.xiangshui.gov.cn/art/2024/10/31/art_9590_4249790.html"],
  xiaojinGold: ["小金县政府 · 金冠采收", "https://xiaojin.gov.cn/xjxrmzf/c100052/202509/361b5c79322d43fe9966350259521d55.shtml"],
  luochuan: ["洛川苹果气象科技小院", "https://sn.people.com.cn/n2/2026/1119/c186331-41754943.html"],
  luochuanFruit: ["农业农村部 · 洛川苹果", "https://nmfsj.moa.gov.cn/xwzx_25646/ywjj/201809/t20180913_6157260.htm"],
  baota: ["陕西 · 宝塔山地果园", "https://dva.hlj.gov.cn/dva/c111601/202609/c00_31976786.shtml"],
  liquan: ["礼泉果业报道", "https://nync.ln.gov.cn/nync/index/nyyw/zsqgnyxxlb/2024110614244654719/index.shtml"],
  fengxian: ["宝鸡市农业农村局 · 凤县", "https://nyncj.baoji.gov.cn/zzzb/xqdt/202401/t20240129_811732.html"],
  qixia: ["烟台市政府 · 栖霞", "https://www.yantai.gov.cn/art/2025/11/4/art_43277_3295022.html"],
  wendeng: ["威海市政府 · 文登苹果", "https://www.weihai.gov.cn/art/2026/7/28/art_100244_6508885.html"],
  yiyuan: ["淄博市商务局 · 沂源红", "https://boftec.zibo.gov.cn/cec/charm/detail?charmid=921"],
  jingning: ["静宁县政府 · 余湾乡", "https://www.gsjn.gov.cn/xwzx/xzdt/art/2026/art_8c1aa17f4e1248b8ae693cf43341ca66.html"],
  jingchuan: ["平凉市 · 泾川采收", "https://lycy.pingliang.gov.cn/xwzx/xqkx/jc/art/2026/art_40ff0c2bc7834071a56483e835efba92.html"],
  qinan: ["甘肃政务服务网 · 王窑", "https://zwfw.gansu.gov.cn/qinan/tsfw/qwntcpszhzt/xzzt/wyz6687/art/2024/art_3468f7b3ca0448f7b684d4533908f1bb.html"],
  gongliu: ["伊犁州政府 · 巩留示范园", "https://www.xjyl.gov.cn/xjylz/c112426/202508/98399a344f384dda84b353a20d4de7db.shtml"],
  lingbaoFruit: ["灵宝市政府 · 故县镇果园", "https://www.lingbao.gov.cn/16019/2026/4/2249466.html"],
  yucheng: ["虞城 · 镇里固乡", "https://www.hnzwfw.gov.cn/zlgx/detail.html?region=zlgx"],
  neiqiu: ["河北富岗山庄种植报道", "https://lyj.hunan.gov.cn/tslm_71206/lysc/scxx/201512/t20151227_2690929.html"],
  shunping: ["中国雄安 · 顺平果园", "https://www.xiongan.gov.cn/2019-09/19/c_1210285424.htm"],
  changping: ["北京市园林绿化局 · 昌平", "https://yllhj.beijing.gov.cn/zwgk/zwxx/202610/t20261023_4915564.shtml"],
  shanhetun: ["国家林草局 · 山河屯林区", "https://www.forestry.gov.cn/c/www/stzszl/507859.jhtml"],
  zhaotong: ["云南日报 · 昭通", "https://www.ynxc.gov.cn/html/2024/jicengjichugongzuochuangxin_1104/3016693.html"],
  xiaojin: ["小金县政府 · 小金苹果", "https://www.xiaojin.gov.cn/xjxrmzf/c101899/202606/18e9478ede0842fc8bca0970f515afd5.shtml"],
  jiuzhai: ["九寨沟县政府 · 白河乡", "https://www.jzg.gov.cn/jzgrmzf/c100051/202510/4c120bcc4526498dac2dfc886d01b878.shtml"],
  dashahe: ["江苏省委新闻网 · 丰县", "https://www.zgjssw.gov.cn/jicengdangjian/nongcun/202612/t20261209_8600664.shtml"],
  minhe: ["青海新闻网 · 民和", "https://www.qhnews.com/newscenter/system/2024/10/20/030291591.shtml"],
  hualong: ["青海新闻网 · 化隆", "https://www.qhnews.com/newscenter/system/2026/10/14/030621661.shtml"],
  xinnong: ["沈阳市地方标准 · 新农寒富", "https://scj.shenyang.gov.cn/zwgk/fdzdgknr/bzhgz/202212/P020221206570162364902.pdf#page=6"],
  aksuArea: ["国家知识产权局 · 阿克苏苹果", "https://www.cnipa.gov.cn/module/download/downfile.jsp?classid=0&filename=51a1425dc0bf4b90a927d4f75ac631c0.pdf&showname=2.+%E5%8C%97%E6%99%AF%E6%9F%BF%E5%AD%90%E7%AD%8955%E4%B8%AA%E5%9C%B0%E7%90%86%E6%A0%87%E5%BF%97%E4%BA%A7%E5%93%81%E4%BF%9D%E6%8A%A4%E8%A6%81%E6%B1%82.pdf#page=160"],
  gi131: ["国家地理标志资料 · 第 131 页", "https://www.cnipa.gov.cn/attach/0/20250826010509.pdf#page=131"],
  gi161: ["国家地理标志资料 · 第 161 页", "https://www.cnipa.gov.cn/attach/0/20250826010509.pdf#page=161"],
  gi209: ["国家地理标志资料 · 第 209 页", "https://www.cnipa.gov.cn/attach/0/20250826010509.pdf#page=209"],
  gi283: ["国家地理标志资料 · 第 283 页", "https://www.cnipa.gov.cn/attach/0/20250826010509.pdf#page=283"],
  gi338: ["国家地理标志资料 · 第 338 页", "https://www.cnipa.gov.cn/attach/0/20250826010509.pdf#page=338"],
  gi3649: ["国家地理标志资料 · 第 3649 页", "https://www.cnipa.gov.cn/attach/0/20250826010509.pdf#page=3649"],
  gi3709: ["国家地理标志资料 · 第 3709 页", "https://www.cnipa.gov.cn/attach/0/20250826010509.pdf#page=3709"],
  gi3727: ["国家地理标志资料 · 第 3727 页", "https://www.cnipa.gov.cn/attach/0/20250826010509.pdf#page=3727"],
  gi3925: ["国家地理标志资料 · 第 3925 页", "https://www.cnipa.gov.cn/attach/0/20250826010509.pdf#page=3925"],
  gi3934: ["国家地理标志资料 · 第 3934 页", "https://www.cnipa.gov.cn/attach/0/20250826010509.pdf#page=3934"],
  gi3992: ["国家地理标志资料 · 第 3992 页", "https://www.cnipa.gov.cn/attach/0/20250826010509.pdf#page=3992"],
  gi4123: ["国家地理标志资料 · 第 4123 页", "https://www.cnipa.gov.cn/attach/0/20250826010509.pdf#page=4123"],
  gi4163: ["国家地理标志资料 · 第 4163 页", "https://www.cnipa.gov.cn/attach/0/20250826010509.pdf#page=4163"],
  gi13: ["地理标志保护要求 · 第 13 页", "https://www.hunan.gov.cn/zqt/zcsd/202504/33641786/files/1cb140306d134f4a9a80b1ff50ed35e5.pdf#page=13"],
  gi95: ["地理标志保护要求 · 第 95 页", "https://www.hunan.gov.cn/zqt/zcsd/202504/33641786/files/1cb140306d134f4a9a80b1ff50ed35e5.pdf#page=95"],
  gi98: ["地理标志保护要求 · 第 98 页", "https://www.hunan.gov.cn/zqt/zcsd/202504/33641786/files/1cb140306d134f4a9a80b1ff50ed35e5.pdf#page=98"],
  gi243: ["地理标志保护要求 · 第 243 页", "https://www.hunan.gov.cn/zqt/zcsd/202504/33641786/files/1cb140306d134f4a9a80b1ff50ed35e5.pdf#page=243"],
  qinxiu: ["陕西省林木良种名录 · 秦秀", "https://lyj.shaanxi.gov.cn/zfxxgk/fdzdgknr/zcwj/xzgfxwj/202303/P020230329547073912559.pdf#page=35"],
  huahong: ["中国农业科学院 · 华红", "https://cast.caas.cn/kj/pztj/242659.html"],
  huajin: ["中国农业科学院 · 华金", "https://caas.cn/xwzx/kyhd/18dc4e6a70d2450e9a8879fd843cb1a8.htm"],
  hongro: ["韩国茂朱郡 · 红露", "https://tour.muju.go.kr/apple/contents.do?key=693"],
  sansa: ["日本农研机构 · 珊夏", "https://www.naro.go.jp/laboratory/nifts/kih/apple_cat/post_6.html"],
  senshu: ["日本农林水产省 · 千秋", "https://www.hinshu2.maff.go.jp/vips/cmm/apCMM112.aspx?LANGUAGE=Japanese&TOUROKU_NO=42"],
  shinsekai: ["日本农林水产省 · 新世界", "https://www.hinshu2.maff.go.jp/vips/cmm/apCMM112.aspx?LANGUAGE=Japanese&TOUROKU_NO=1564"],
  gunma: ["日本群马县 · 育成品种", "https://www.pref.gunma.jp/page/9146.html"],
  huamei: ["中国农业科学院 · 华美", "https://caas.cn/kxyj/kjjl/sbjjcg/c7e473003b304bb0b19132b1b9c06f7f.htm"],
  yanqing: ["国家知识产权局 · 延庆国光", "https://www.cnipa.gov.cn/attach/0/20250826010509.pdf#page=1"],
  weining: ["人民网 · 贵州威宁", "https://gz.people.com.cn/n2/2026/1022/c399339-41729819.html"],
  tongliao: ["通辽市林业和草原局 · 塞外红", "https://lcj.tongliao.gov.cn/zwgk/zfxxgk/fdzdgknr/jytabl/202509/t20250908_984846.html"],
  kailu: ["通辽市人民政府 · 开鲁鸡心果", "https://www.tongliao.gov.cn/zjtl/fztl/cyjj/202301/t20230118_552295.html"],
  dongfeng: ["东丰县人民政府 · 大阳镇小苹果", "https://www.dongfeng.gov.cn/jrdf/xzdt/202609/t20260930_748831.html"],
  mudanjiang: ["国家知识产权局 · 牡丹江龙丰苹果", "https://www.cnipa.gov.cn/attach/0/20250826010509.pdf#page=727"],
  syau: ["沈阳农业大学 · 寒富", "https://yyxy.syau.edu.cn/info/1094/1908.htm"],
  tieling: ["辽宁省农业农村厅 · 铁岭寒富", "https://nync.ln.gov.cn/nync/index/nyyw/zsqsnyxxlb/96C725CFAA1F439A86B2E3004C7FD812/index.shtml"],
  chaoyang: ["朝阳市双塔区 · 寒富采摘", "https://www.lnst.gov.cn/html/CYSTQ/202510/0175976644537740.html"],
  huarui: ["郑州果树研究所 · 华瑞", "https://zfri.caas.cn/xpz/pgxpzjs/114209.htm"],
  forest: ["国家林木良种名录 · 华瑞", "https://www.gov.cn/zhengce/zhengceku/2018-12/31/5437535/files/a0664a57616844c0a1a24934359ebdd1.pdf#page=5"],
  summer: ["郑州果树研究所 · 新品种资料", "https://zfri.caas.cn/zzjg/szkt/gszzglyjzx/pgzzgl/xpzxjz/"],
  lingbao: ["郑州果树研究所 · 灵宝观摩会", "https://zfri.caas.cn/xwzx/snxw/bdedbcec237a4653b7d30c8529811939.htm"],
  qinyue: ["西北农林科技大学 · 秦月", "https://news.nwsuaf.edu.cn/mtwx/84514.htm"],
  bramley: ["英国国家果树种质资源库 · 布拉姆利", "https://nationalfruitcollection.org.uk/full2.php?fruit=apple&id=714"],
  cox: ["英国国家果树种质资源库 · 考克斯橙苹", "https://www.nationalfruitcollection.org.uk/full2.php?acc4=2000008"],
  rhs: ["英国皇家园艺学会 · 考克斯橙苹", "https://www.rhs.org.uk/plants/55628/malus-domestica-coxs-orange-pippin-d/details"],
  mn: ["明尼苏达大学 · 苹果品种与采收", "https://extension.umn.edu/garden-and-home/yard-and-garden/gardening-in-minnesota/growing-apples"],
  oregon: ["俄勒冈州立大学 · 采收期表", "https://extension.oregonstate.edu/sites/default/files/catalog/auto/FS147.pdf#page=3"],
  cau: ["中国农业大学 · 苹果消费提示", "https://news.cau.edu.cn/mtndnew/6d7b542d3096425c836490198e079e02.htm"],
  suizhong: ["辽宁省人民政府 · 绥中鲁丽", "https://www.ln.gov.cn/web/ywdt/qsgd/ass_2_1/2026091409074045934/index.shtml"],
  baishui: ["西北农林科技大学 · 白水采收", "https://news.nwsuaf.edu.cn/mtwx/648147562ed9486ba637a839d9628348.htm"],
  yichuan: ["全国政协 · 宜川苹果", "https://www.cppcc.gov.cn/zxxw/yw/tpyw/202607/t20260703_886916.html"],
  pinehaven: ["新西兰松园果园 · 采收日历", "https://www.pinehavenorchards.co.nz/harvest-calendar.html"],
  tg: ["新西兰 T&G · 苹果采收", "https://tandg.global/tg-celebrates-strong-start-to-2025-jazz-apple-harvest/"],
  envyReport: ["T&G · 爱妃首批采收", "https://tandg.global/wp-content/uploads/2024/02/FY23_TGG_AnnualReport_web.pdf#page=15"],
  rockit: ["乐淇 · 新西兰果园", "https://www.rockitapple.com/rocking-into-our-biggest-harvest-yet/"],
  opal: ["欧泊 · 种植地", "https://www.opalapples.com/growing-opal/"],
  aomori: ["青森县苹果对策协议会", "https://www.aomori-ringo.or.jp/variety/"],
  names: ["陕西师范大学 · 苹果别名表", "https://fvp.snnu.edu.cn/info/1975/1271.htm"],
  aksu: ["中国供销合作网 · 阿克苏苹果", "https://www.chinacoop.gov.cn/news.html?aid=1799681"],
  huaniu: ["甘肃政务服务网 · 天水花牛", "https://zwfw.gansu.gov.cn/qinan/tsfw/qwntcpszhzt/xzzt/gjz/art/2024/art_5276bc36176242ae8521e31bdd1bc0f0.html"],
  tianshui: ["甘肃一带一路网 · 陇原特产", "https://ydyl.gansu.gov.cn/gsydyl/spgs/tctj/202609/t20260924_40009.html"],
  guoguang: ["辽宁省人民政府 · 东马屯苹果", "https://www.ln.gov.cn/web/ywdt/zymtkln/2024111808550838196/index.shtml"],
  sanrui: ["西北农林科技大学 · 三瑞", "https://news.nwsuaf.edu.cn/mtwx/a70ebd7f13ab4a83a021aaafbbcb2768.htm"],
  ruixiang: ["西北农林科技大学 · 瑞雪与瑞香红", "https://yyxy.nwsuaf.edu.cn/xyxw/73301117e61349a4ad4a6fd2f3f7d482.htm"],
  ruiyang: ["西北农林科技大学 · 瑞阳", "https://news.nwsuaf.edu.cn/mtwx/90806.htm"],
  qincui: ["西北农林科技大学 · 秦脆", "https://sbft.nwsuaf.edu.cn/xwtgB/tddtB/e65735d9d76643f9a66212122a00d452.html"],
  huashuo: ["中国农科院郑州果树研究所 · 华硕", "https://zfri.caas.cn/xpz/pgxpzjs/114207.htm"],
  qinguan: ["中国农业科学院 · 秦冠", "https://cast.caas.cn/kj/cgtj/121865.html"],
  luli: ["威海市农业农村局 · 鲁丽", "https://nyj.weihai.gov.cn/art/2023/12/20/art_24524_4234925.html"],
  venus: ["威海市农业农村局 · 维纳斯黄金", "https://nyj.weihai.gov.cn/art/2024/2/1/art_164476_4886846.html"],
  weihai: ["威海市 · 威海金品种资料", "https://www.weihai.gov.cn/attach/0/a1d0710226334041bebfb55fa3377d40.pdf#page=9"],
  wa: ["华盛顿苹果协会", "https://waapple.org/zh-CN/varieties/all/"],
  ny: ["纽约苹果协会", "https://www.applesfromny.com/varieties/"]
};

const apples = [];
// 配图编号对应八张水彩画各自的十二个格子。展示顺序单独排列。
function variety(paint, id, name, english, aliases, colors, traits, intro, taste, sources, keywords = "") {
  apples.push({
    paint: paint - 1, id, name, english, aliases, colors, tags: traits.split(" "),
    intro, taste, sources: sources.split(" "), keywords,
    number: String(apples.length + 1).padStart(2, "0")
  });
}

variety(1, "fuji", "红富士", "Fuji", "富士、红富士苹果", "红色", "脆甜 多汁",
  "红色果皮上常有细密的浅色条纹。富士由国光和元帅杂交而来，红富士是其中上色较红的一类。本图鉴把红将军、沂源红等富士系苹果归在这里。阿克苏常说的“冰糖心”，也常见于红富士。",
  "第一口先听到清脆的断裂声，接着是满口果汁。甜味很足，末尾有一点清淡的酸。", "wa:fuji aomori aksu gi243 yiyuan", "阿克苏冰糖心 糖心 冰糖芯 hongfushi 烟富 烟富8号 烟富6号 长富2号 红将军 弘前富士 沂源红 盐源丑苹果");
variety(2, "golden-delicious", "金冠", "Golden Delicious", "黄元帅、金帅、黄香蕉、黄蕉", "黄色", "香甜 细腻",
  "从浅绿黄到金黄，薄薄的果皮上散着小点。黄元帅和黄香蕉都是它的老名字，许多品种的家谱里也能找到金冠。",
  "新鲜时轻脆，熟透后肉质更柔和。蜜一样的甜味里藏着淡淡的香料气息，烤熟后香气更加明显。", "wa:golden-delicious names", "黄金帅 金帅 黄苹果 金苹");
variety(4, "granny-smith", "澳洲青苹", "Granny Smith", "青苹果、史密斯奶奶、青蛇果", "绿色", "酸爽 清脆",
  "一身鲜亮的绿色，散布着针尖大小的白点。它来自澳大利亚，用发现它的史密斯奶奶的名字命名。",
  "紧实的果肉咬起来咔嚓作响。酸味像柠檬一样鲜明，咽下后才尝到一丝甜，切薄片拌沙拉特别清爽。", "wa:granny-smith", "澳洲青苹果 绿苹果 酸脆 低甜");
variety(13, "huaniu", "花牛", "Huaniu", "天水花牛、花牛苹果", "红色", "绵软 浓香",
  "花牛是甘肃天水产的元帅系苹果的地域名称，包含多个品种。常见的花牛果形高，果底有五道突起的棱。",
  "刚摘下来的花牛也能很脆。部分品种放熟后会变得松软粉糯，轻轻一抿就能尝到浓郁的甜香。", "huaniu tianshui", "甘肃天水 粉面 面苹果 蛇果系");
variety(5, "gala", "嘎啦", "Gala", "嘎拉、加力果、姬娜果", "红色", "清甜 果香",
  "奶黄色的底色上有一条条橙红色的纹路，圆润的果肩向下收窄。皇家嘎啦是常见的嘎啦系苹果。",
  "酸味很轻，果肉细脆，甜味温和。慢慢嚼，能闻到一点像香草的气息。", "wa:gala", "嘉啦 皇家嘎啦 皇家嘎拉 Royal Gala 脆甜");
variety(6, "orin", "王林", "Orin", "王林青苹果、王林苹果", "绿色 黄色", "香甜 多汁",
  "黄绿色的外衣上布满浅褐色果点，果形略长。虽然长得青，王林却是偏甜的一类。",
  "果肉细密，汁水足，几乎尝不到尖锐的酸。还没咬开就能闻到清香，适合配一勺原味酸奶。", "aomori", "青苹 绿苹果 低酸 浓香");
variety(7, "pink-lady", "粉红佳人", "Pink Lady", "粉红女士、Cripps Pink", "粉色", "酸甜 爽脆",
  "一侧像刷上了玫瑰粉色，另一侧还能看到浅黄的底色。Pink Lady 是商品名，常见的对应品种是 Cripps Pink。",
  "果肉结实，酸和甜都很有存在感。先尝到明亮的酸，嚼到最后又有清甜的回味。", "wa:cripps-pink-cv", "粉红淑女 粉苹果 酸脆");
variety(8, "honeycrisp", "蜜脆", "Honeycrisp", "蜜脆苹果、Honey Crisp", "红色 黄色", "脆甜 多汁",
  "宽圆的果身上，红晕和浅黄底色交织在一起。它也是中国品种秦脆的亲本之一。",
  "果肉轻轻一咬就裂开，汁水一下子涌出来。甜味清楚，带一点活泼的酸，最有辨识度的是这股爽脆劲。", "wa:honeycrisp qincui", "蜂蜜脆 爆汁");
variety(3, "red-delicious", "红蛇果", "Red Delicious", "蛇果、红元帅、红地厘蛇果", "红色", "清甜 松脆",
  "深红色的果身上宽下窄，底部五个凸起像一顶小皇冠。这个经典的苹果轮廓常常出现在水果插画里。",
  "入口的甜味温和，酸味很淡。新鲜时松脆，放熟后果肉会逐渐变得绵软。", "wa:red-delicious names", "美国蛇果 红香蕉 低酸 元帅");
variety(14, "ruixue", "瑞雪", "Ruixue", "瑞雪苹果", "绿色 黄色", "酸甜 清脆",
  "果皮浅黄带绿，光滑而匀净。陕西选育的晚熟品种，和瑞阳、瑞香红一起被称作“三瑞”。",
  "果肉细密，咬下去有很清楚的脆感。甜味和果酸相互衬托，吃完还有一缕清香。", "sanrui ruixiang", "陕西 黄绿");
variety(15, "qincui", "秦脆", "Qincui", "秦脆苹果", "红色", "脆甜 多汁",
  "在陕西选育，长富 2 号和蜜脆是它的双亲。红色条纹下面，是淡黄色的果肉。",
  "咬开时脆得干净利落，果汁充沛，甜里有酸。和蜜脆放在一起尝，可以比较两者果肉断开的感觉。", "qincui", "陕西 酸甜 爆汁");
variety(20, "venus-gold", "维纳斯黄金", "Venus Gold", "黄金维纳斯、威海金、Weihai Gold", "黄色", "脆甜 浓香",
  "这个金黄色的长圆苹果也叫威海金。果顶常有浅浅的棱，切开后果肉也是淡黄色的。",
  "甜香很突出，果酸轻。咬上一口，细脆的果肉里满是汁水，咽下去还能闻到香味。", "venus weihai", "山东 低酸 多汁 黄金苹果");
variety(16, "ruixianghong", "瑞香红", "Ruixianghong", "瑞香红苹果", "红色", "浓香 酸甜",
  "来自陕西的晚熟红苹果。果形修长，果皮容易着色，整颗常常红得很均匀。",
  "切开时先闻到明显的苹果香，入口后是细脆的口感。甜味里留着一股舒展的酸。", "ruixiang sanrui", "陕西");
variety(17, "ruiyang", "瑞阳", "Ruiyang", "瑞阳苹果", "红色", "脆甜 果香",
  "秦冠与富士杂交育成的晚熟品种。个头大，果肩宽，向底部收成圆锥形，果面光洁红亮。",
  "肉质细脆，咬开有一股香甜。喜欢富士的甜、又想试试不同果肉质地时，可以从它尝起。", "ruiyang", "陕西");
variety(18, "huashuo", "华硕", "Huashuo", "华硕苹果", "红色", "酸甜 多汁",
  "由郑州果树研究所选育的大果型苹果。近圆的果面上，鲜红色从黄绿底色上逐渐晕开。",
  "黄白色的果肉松脆，汁液多。酸和甜都能尝到，香气也很饱满。", "huashuo", "河南 郑州 浓香");
variety(19, "luli", "鲁丽", "Luli", "鲁丽苹果", "红色", "香甜 细脆",
  "山东选育的中早熟苹果。不套袋也能长出鲜艳的红色，比许多晚秋采收的品种更早见到。",
  "咬起来细而脆，果香和甜味会一起冒出来。喜欢清爽口感的话，值得在夏末留意。", "luli", "山东 脆甜");
variety(36, "qinguan", "秦冠", "Qinguan", "秦冠苹果", "红色", "酸甜 细腻",
  "金冠和鸡冠杂交育成的中国晚熟苹果。果肩较宽，靠近果底渐渐收窄，向阳面常有暗红色。",
  "适当存放后，甜和酸会变得协调，果肉细脆。把它和后代瑞阳切开放在一起，能尝出两代苹果的区别。", "qinguan ruiyang", "陕西");
variety(12, "ralls-janet", "国光", "Ralls Janet", "小国光、国光苹果", "红色 绿色", "酸甜 清脆",
  "个头常常不大，形状偏扁，青黄的底色上有暗红色条纹。它是富士的亲本之一。",
  "果肉紧实，清脆里有一股很鲜活的酸，细嚼能吃出藏在酸味后面的甜。", "guoguang wa:fuji", "老国光 酸脆");
variety(9, "sekai-ichi", "世界一", "Sekai Ichi", "世界一号、世界一苹果", "红色", "香甜 多汁",
  "这个大块头来自日本青森。名字来自亮相时对个头的宣传，今天也能找到比它更大的苹果。",
  "果肉扎实细密，汁水丰富，甜味明显而酸味轻。切成厚厚的几瓣，更能感受它的分量。", "aomori", "日本 大苹果 低酸");
variety(10, "jonathan", "红玉", "Jonathan", "红玉苹果、乔纳森", "红色", "酸爽 细腻",
  "果形小巧圆润，成熟后颜色鲜红。它和国光曾经是日本青森果园里的两张熟面孔。",
  "细密的果肉带着鲜明的酸甜，烤进苹果派里也能尝出果酸。喜欢酸味的人，可以试着直接咬上一口。", "aomori", "烘焙 酸甜");
variety(11, "kinsei", "金星", "Kinsei", "金星苹果", "黄色", "浓香 蜜甜",
  "金星套袋生长时，果皮会呈现柔和的奶油黄色。有些向阳的果面上，能看到一点淡淡的红晕。",
  "甜味饱满，薄皮下的果肉散发着花朵般的香气。切开后先闻一闻，再慢慢尝。", "aomori", "日本 花香 奶黄色 香甜");
variety(21, "tsugaru", "津轻", "Tsugaru", "津轻苹果、つがる", "红色", "清甜 多汁",
  "来自日本青森的早熟苹果。果皮有明快的红色条纹，夏末就开始采收。",
  "果肉细密，咬开时流出很多果汁。甜味很轻快，几乎没有明显的酸，是一颗适合凉着吃的苹果。", "aomori", "日本 低酸 脆甜 津轻苹果");
variety(22, "mutsu", "陆奥", "Mutsu", "陆奥苹果、Crispin、陸奥", "绿色 黄色 粉色", "爽脆 浓香",
  "个头大，果身有时不太对称。不套袋的陆奥常呈黄绿色，套袋栽培的果实还能呈现粉红色。",
  "果肉结实，果香充足，甜里透酸。除了直接吃，也适合切块烘烤。", "aomori ny:crispin", "日本 酸甜 烘焙 绿苹果");
variety(23, "gunma-meigetsu", "群马名月", "Gunma Meigetsu", "名月、群馬名月", "黄色 粉色", "蜜甜 多汁",
  "来自日本群马县的黄苹果，朝向阳光的一面像抹了一层浅浅的胭脂。果心附近有时能看到半透明的蜜状区域。",
  "果汁很足，有明显的甜味。切开时可以先看看果心，再尝一尝靠近果皮的部分。", "aomori", "日本 蜜心 糖心 香甜");
variety(24, "shinano-gold", "信浓金", "Shinano Gold", "信浓黄金、信濃金", "黄色", "酸甜 爽脆",
  "来自日本长野的黄色苹果。通体金黄，看上去温和，藏着的酸味却很有个性。",
  "有甜度，也有利落的果酸。果肉脆、汁水多，吃完后嘴里还会留下一点清香。", "aomori", "日本 多汁 酸脆");
variety(25, "cosmic-crisp", "宇宙脆", "Cosmic Crisp", "宇宙脆苹果、WA 38", "红色", "脆甜 多汁",
  "深红色的果皮上散落着亮色的小点，像夜空里的一颗颗星星。果身饱满，个头也很可观。",
  "咬开时声音特别清楚，果肉瞬间迸出汁水。甜味充足，细嚼又能尝到一点酸。", "wa:cosmic-crisp", "宇宙蜜脆 爆汁");
variety(26, "envy", "爱妃", "Envy", "爱妃苹果、愛妃", "红色", "脆甜 低酸",
  "红色果皮上有细细的金黄斑点。果肉切开后变褐较慢，常被切成薄片摆在水果拼盘里。",
  "果肉紧实，甜味很突出，果酸温和。慢慢嚼，能感觉到绵长的甜香。", "wa:envy", "香甜 高甜");
variety(27, "jazz", "爵士", "Jazz", "爵士苹果", "红色 黄色", "爽脆 浓香",
  "绿黄或橙黄的底色上有大片鲜红，深的地方接近栗色。它的果香里带着一点花香。",
  "入口较硬脆，果味集中，甜中有酸。把一片苹果含在嘴里慢慢咀嚼，花香就更容易察觉。", "wa:jazz", "花香 酸甜");
variety(28, "rockit", "乐淇", "Rockit", "乐淇苹果、乐奇苹果", "红色", "脆甜 小巧",
  "天生就长得小的迷你苹果，红色条纹间透着浅黄色。一只手就能轻松握住整颗。",
  "个头小，咬开却很脆。甜味清楚，几口就能吃完一颗。", "wa:rockit", "小苹果 迷你苹果 迷你 乐琪");
variety(29, "jonagold", "乔纳金", "Jonagold", "乔纳金苹果、乔那金", "红色 黄色", "酸甜 浓香",
  "红玉和金冠杂交而来，红色的果晕下透着明亮的金黄。能在它身上同时看到两位亲本的颜色。",
  "果肉细密，金冠的甜里带着红玉的酸，烘烤时香气格外明显。", "ny:jonagold aomori", "烘焙");
variety(30, "pacific-rose", "太平洋玫瑰", "Pacific Rose", "太平洋玫瑰苹果", "粉色", "脆甜 清香",
  "果皮呈柔和的玫瑰粉色，细看还能看见浅色的小果点。它和同样粉红的粉红佳人有着不同的风味。",
  "入口清脆，甜味轻快，酸味靠后。想试试粉色系里的甜口苹果，可以从它开始。", "wa:pacific-rose", "粉苹果 低酸");
variety(31, "opal", "欧泊", "Opal", "欧珀、欧泊苹果", "黄色", "清脆 多汁",
  "金黄的果皮在果梗附近常有一圈褐色果锈。切片后果肉能较长时间保持浅色。",
  "果肉很脆，水分充足，咀嚼时有清甜的果香。切成丁和其他水果一起拌，口感也很鲜明。", "wa:opal", "脆甜 沙拉");
variety(32, "braeburn", "布瑞本", "Braeburn", "布雷本、布瑞本苹果", "红色 黄色", "酸甜 爽脆",
  "黄色的底色上有粉红至深红的纵向条纹，一颗果实的两面往往能看到截然不同的颜色。",
  "果肉坚实，甜味和果酸相互平衡。直接吃能感受到脆劲，烤过后香味更明显。", "wa:braeburn", "烘焙 酸脆");
variety(33, "mcintosh", "麦金托什", "McIntosh", "旭苹果、麦金塔、Macintosh", "红色", "酸甜 绵软",
  "深红外衣下有明显的绿色果肩，形状略扁。果肉遇热容易煮散，常用来熬苹果酱。",
  "甜中带着清爽的酸，果汁丰富，肉质柔嫩。喜欢软一点的口感，可以把它煮成果泥。", "ny:mcintosh", "软糯 多汁 果酱");
variety(34, "empire", "帝国", "Empire", "帝国苹果", "红色", "酸甜 清脆",
  "由红蛇果和麦金托什杂交而来。深红的果皮接近酒红色，果梗附近有时留着一点黄绿。",
  "甜和酸都能尝到，果肉脆而多汁。和麦金托什放在一起吃，更容易体会两者的软硬差别。", "ny:empire", "多汁");
variety(35, "cortland", "科特兰", "Cortland", "考特兰、科特兰苹果", "红色", "多汁 细嫩",
  "宽圆的苹果，红皮下藏着雪白的果肉。切开后颜色变化比较慢，很适合做水果沙拉。",
  "肉质柔嫩多汁，甜味里藏着一点酸。切片后和偏硬的苹果放在一起，口感的反差很有意思。", "ny:cortland", "酸甜 沙拉");
variety(37, "saiwaihong", "塞外红", "Saiwaihong", "鸡心果、锦绣海棠", "红色", "酸甜 小巧",
  "通辽选育的耐寒小苹果，个头小到能放进口袋。在内蒙古开鲁，果农也常叫它鸡心果。锦绣海棠是它的另一个名字。",
  "果皮很薄，咬开就能尝到细嫩多汁的果肉。闻起来香甜，入口有一点酸，把甜味衬得更清楚。", "tongliao kailu dongfeng", "内蒙古 通辽 开鲁 小苹果 脆甜 多汁 鸡心苹果 jixinguo jinxiuhaitang");
variety(38, "jinyu", "金玉", "Jinyu", "金玉苹果", "黄色", "酸甜 小巧",
  "郑州果树研究所用华美和红露育成的夏苹果。小小一颗，果身修长，果皮光滑金黄，切开能看见黄白色的果肉。",
  "个头小，咬起来却很有劲。果肉脆，甜里透着酸，嚼完还有一缕清香。", "summer lingbao", "河南 灵宝 早熟 迷你 小苹果 清脆 夏苹果");
variety(39, "longfeng", "龙丰", "Longfeng", "龙丰果、龙丰苹果", "红色", "脆甜 多汁",
  "东北果园里常见的红色小苹果，果身圆润。除了黑龙江牡丹江，在吉林东丰的果园里也能看到它和鸡心果一起挂满枝头。",
  "果肉紧实，脆生生的。小小的一口就有不少汁水，甜味里还带着一点清爽的酸。", "dongfeng mudanjiang", "东北 吉林 牡丹江 黑龙江 小苹果 东丰 酸甜");
variety(40, "hanfu", "寒富", "Hanfu", "寒富苹果", "红色", "清甜 多汁",
  "沈阳农业大学用东光和富士杂交选育的耐寒苹果。它能适应北方冷凉的气候，在辽宁铁岭能看到大颗红果缀满枝头。",
  "果肉饱含汁水，入口是清爽的甜。咬一口后先别急着吃下一口，还能闻到淡淡的果香。", "syau tieling chaoyang", "辽宁 铁岭 沈阳 东北 耐寒 大苹果");
variety(41, "huarui", "华瑞", "Huarui", "华瑞苹果", "红色 黄色", "酸甜 浓香",
  "在郑州，暑气正盛时就能采收华瑞。它的果形从扁圆到近圆，绿黄底色上晕着大片鲜红，有时还能看到一小块浅色的果肩。",
  "先是松脆的咬感，接着果汁和香气一起涌出来。果肉细，甜味和酸味都很鲜明。", "huarui forest", "河南 郑州 早熟 夏苹果 多汁 松脆");
variety(42, "qinyue", "秦月", "Qinyue", "秦月苹果", "红色", "酸甜 多汁",
  "陕西选育的鲜红苹果，大小和嘎啦相近。有的近圆，有的向果底渐渐收窄。在渭北，南部的果子通常先熟。",
  "黄白色的果肉细而脆，咬开时能听到利落的一声响。汁水很足，酸和甜在嘴里慢慢融在一起。", "qinyue", "陕西 渭北 清脆 细脆");
variety(43, "bramley", "布拉姆利", "Bramley’s Seedling", "Bramley", "绿色 红色", "酸爽 紧实",
  "英国诺丁汉郡南威尔出名的烹饪苹果。大个头，略扁，果形常不太规整。黄绿色果皮上有时会浮出一抹红色。",
  "果肉紧实，酸味十分鲜明。做苹果馅时，可以尝一尝加糖前后的差别，看看自己喜欢保留多少果酸。", "bramley", "英国 烘焙 酸味 绿苹果 布拉姆利苹果");
variety(44, "cox-orange-pippin", "考克斯橙苹", "Cox’s Orange Pippin", "Cox、Cox Orange、Cox Orange Pippin", "红色 黄色", "浓香 多汁",
  "英国的老品种，名字里的 Cox 来自培育它的理查德·考克斯。仔细看，会发现黄绿色的底子上叠着橙红的晕和一道道红纹。",
  "甜味和果汁都很足。细嚼几下，浓郁的果香里还带着一股像坚果的香气。", "cox rhs", "英国 坚果 香甜 考克斯");
variety(45, "shinano-sweet", "信浓甜", "Shinano Sweet", "シナノスイート", "红色", "脆甜 多汁",
  "日本长野用富士和津轻杂交育成的红苹果，青森也有栽培。果皮上有深浅相间的红色条纹。",
  "咬开果肉轻脆，汁水多得几乎要滴下来。甜味很明显，靠近刚切好的果面，还能闻到清新的香气。", "aomori", "日本 长野 青森 信濃甜 香甜");
variety(46, "honeygold", "蜜金", "Honeygold", "蜜金苹果", "黄色 绿色", "脆甜 多汁",
  "在美国明尼苏达州种植的中等大小苹果，果皮从黄绿到金黄色都有。除了鲜吃，当地也用它来做甜点。",
  "果肉脆，咬下去有充沛的果汁。试着把它和一片澳洲青苹放在一起尝，会更容易察觉蜜金的甜。", "mn", "美国 明尼苏达 黄绿 蜜金 honey gold");
variety(47, "hokuto", "北斗", "Hokuto", "北斗苹果", "红色", "酸甜 多汁",
  "日本青森育成的大苹果，富士是它的母本。果皮带着红色条纹，切开时，果心附近有机会看到半透明的蜜状区域。",
  "果肉细密，汁水丰沛。甜味和果酸相互衬托，切成稍厚的片，更能尝出它扎实的质地。", "aomori", "日本 青森 蜜心 糖心 大苹果");
variety(48, "sweet-sixteen", "甜十六", "Sweet Sixteen", "甜十六苹果", "红色", "脆甜 浓香",
  "美国明尼苏达州的苹果，个头中等到偏大。果皮有的带着一条条红纹，有的像整片刷上了玫瑰红。",
  "咬开时脆而多汁，甜味很足。特别的是那股香气，让人想到樱桃糖和一点暖暖的香料味。", "mn", "美国 明尼苏达 樱桃 香料 多汁 高甜 Sweet16");

variety(49, "qinxiu", "秦秀", "Qinxiu", "秦秀苹果", "绿色 黄色", "酸甜 多汁",
  "和秦脆一样，双亲是蜜脆与长富 2 号。秦秀个头较大，果身近圆柱形，不套袋时果皮黄绿，果点小得不容易看清。",
  "浅黄色的果肉咬起来很脆，汁水多，酸甜匀称。最后留在口中的是一股清香。", "qinxiu qincui", "陕西 渭北 清脆 清香");
variety(50, "huahong", "华红", "Huahong", "华红苹果", "红色", "酸甜 多汁",
  "中国农科院果树研究所用金冠和惠育成的苹果。果形修长，黄绿底色上有时像铺着红霞，有时整颗都红了。",
  "浅黄色果肉松脆，咬开能尝到充足的果汁。果酸不抢味，细嚼还有一丝香气。", "huahong", "辽宁 兴城 松脆");
variety(51, "huajin", "华金", "Huajin", "华金苹果", "绿色 黄色", "清脆 多汁",
  "果肩宽，靠近底部收窄。华金的黄绿色果皮光滑，和同样是黄色系的金冠摆在一起，可以留意两者表面果锈的差别。",
  "果肉细脆，第一口就能尝到果汁。甜里带酸，味道清爽。", "huajin", "辽宁 兴城 酸甜");
variety(52, "hongro", "红露", "Hongro", "홍로", "红色", "香甜 多汁",
  "韩国育成的苹果，果身偏长，深红色的条纹下是白色果肉。贵州威宁的果园里也有种植。",
  "肉质紧密，咬开后果汁丰富。甜味明显，又有一点果酸，让口感更清爽。", "hongro weining", "韩国 威宁 贵州 紧实 honglu");
variety(53, "sansa", "珊夏", "Sansa", "さんさ", "红色", "酸甜 细腻",
  "略小的圆锥形苹果，颜色从红到鲜红不等。名字来自日本盛冈的夏日舞蹈。当地的珊夏比津轻略早成熟。",
  "白色果肉很细密，软硬适中。先尝一小块，再和津轻对比，能感受到珊夏里的那股果酸。", "sansa", "日本 盛冈 岩手 shanxia");
variety(54, "senshu", "千秋", "Senshu", "千秋苹果", "红色", "酸甜 多汁",
  "在日本秋田育成，果形近圆，即使大部分果皮已经变红，果梗周围仍可能留着一圈绿色。",
  "黄白色的果肉细密而脆，汁水充足，甜味和酸味都适中。", "senshu", "秋田 日本 清脆 千秋 sensyu qianqiu");
variety(55, "shinsekai", "新世界", "Shinsekai", "新世界苹果", "红色", "低酸 多汁",
  "富士和赤城的后代，来自日本群马县。个头饱满，果皮深红，切开有时可以看到半透明的蜜状区域。",
  "白色果肉紧实，汁水充盈。酸味轻，适中的甜味很容易尝出来。", "shinsekai gunma", "日本 群马 蜜心 糖心 紧实 xinshijie");
variety(56, "huaxing", "华星", "Huaxing", "华星苹果", "红色 黄色", "浓香 酸甜",
  "藤牧一号和嘎啦育出的夏苹果，果身近圆，鲜红色覆盖大半个果面，还能看到绿黄色的底子。",
  "果皮稍厚，果肉却有利落的脆劲。甜和酸都能尝到，果香也很浓。", "summer", "河南 郑州 清脆 夏苹果");
variety(57, "miyu", "蜜玉", "Miyu", "蜜玉苹果", "红色 粉色", "酸甜 多汁",
  "和金玉一样，双亲是华美和红露。蜜玉是长圆锥形的早熟苹果，光滑的果皮上有粉红或红色的条纹、色块。",
  "淡黄色果肉咬起来松脆，汁水充足，酸甜里带着一缕清香。", "summer", "河南 郑州 松脆 早熟 夏苹果");
variety(58, "hongcuibao", "红脆宝", "Hongcuibao", "红脆宝苹果", "红色", "小巧 多汁",
  "小巧的卵圆形苹果，黄绿底色上铺着一大片浓红。它和红珍珠的双亲都是藤牧一号与嘎啦。",
  "咬开时松脆，果汁多，酸和甜很协调。即使存放一段时间，也不容易变得粉沙。", "summer", "河南 郑州 酸甜 松脆 早熟 小苹果");
variety(59, "hongzhenzhu", "红珍珠", "Hongzhenzhu", "红珍珠苹果", "红色 黄色", "小巧 浓香",
  "卵圆形的小苹果，一面泛红，另一面还透着黄绿。果梗周围偶尔能看到一点像磨砂一样的果锈。",
  "入口脆，汁水多。和同样小巧的红脆宝相比，红珍珠的甜香尤其明显。", "summer", "河南 郑州 脆甜 酸甜 多汁 小苹果");
variety(60, "huamei", "华美", "Huamei", "华美苹果", "红色 黄色", "酸甜 多汁",
  "郑州果树研究所用嘎啦和华帅育成的早熟品种。果面光滑，大半是鲜红色，剩下的地方露出淡黄色。",
  "黄白色的果肉细而松脆，汁水丰盈。酸甜交织，咽下后还能闻到轻轻的果香。", "huamei", "河南 郑州 早熟 松脆");

variety(61, "miki-life", "未希", "Miki Life", "未希莱芙、未希ライフ", "红色", "酸甜 多汁",
  "比津轻更早登场。青森弘前的果农用千秋和津轻育成了这种带红色条纹的早苹果。",
  "咬开略硬，果汁随即涌出来。甜和酸都很清爽。", "aomori");
variety(62, "kiou", "黄王", "Kiou", "きおう、Kio", "黄色", "清脆 多汁",
  "一颗带光泽的黄苹果，亲本是王林和千秋。它在岩手育成，青森初秋就能采收。",
  "肉质硬脆，一口很多汁。有人会从均衡的甜酸里尝出一点日本梨的味道。", "aomori");
variety(63, "toki", "土岐", "Toki", "朱鹭、トキ", "黄色 粉色", "脆甜 浓香",
  "金黄色的果皮有时会染上一小片橘红。它在五所川原育成，双亲是王林和富士。",
  "甜味很足，咬开清脆多汁。先闻一闻，能找到王林那股浓郁果香。", "aomori");
variety(64, "hoshi-no-kinka", "星之金币", "Hoshi no Kinka", "星の金貨、青森15号、あおり15", "黄色", "蜜甜 香甜",
  "“星之金币”是青森为品种 Aori 15 注册的名字。果子金黄，大小适中，皮很薄。",
  "连皮咬一口更容易感到皮薄。果肉甜度高，是青森晚秋的黄苹果。", "aomori");
variety(65, "chestnut-crab", "栗香海棠", "Chestnut Crab", "Chestnut、栗子海棠", "红色 黄色", "小巧 浓香",
  "在海棠果中算大个头，果皮有一层黄褐色果锈。明尼苏达大学在 1949 年推出了它。",
  "味道集中，带着烤坚果般的香气。适合鲜吃，也可以煮成果泥。", "mn");
variety(66, "freedom", "自由之风", "Freedom", "弗里登、Freedom苹果", "红色", "脆甜 多汁",
  "明尼苏达的九月采收名单里有它。耐苹果黑星病，鲜吃、入菜都合适。",
  "脆度和汁水都很突出，咬开先尝到清楚的甜味。", "mn");
variety(67, "frostbite", "霜吻", "Frostbite", "弗罗斯特拜特、Frostbite™", "红色 黄色", "蜜甜 紧实",
  "个子小，却能适应明尼苏达相当寒冷的地方。可以鲜食，也用来榨苹果汁。",
  "果肉结实多汁，甜味很集中。切一小片也能尝得清楚。", "mn");
variety(68, "liberty", "自由", "Liberty", "利伯蒂、自由苹果", "红色", "酸甜 紧实",
  "一款能抵抗苹果黑星病的红苹果。明尼苏达州一般在十月初采收。",
  "风味让人想到麦金托什，酸甜相衬，果肉咬起来更结实。", "mn oregon");
variety(69, "regent", "摄政", "Regent", "里金特、摄政苹果", "红色 黄色", "清脆 多汁",
  "红色条纹是辨认它的线索。明尼苏达大学在 1964 年推出，鲜吃或烹调都可以。",
  "清脆，汁水足，甜和酸彼此衬托，切片吃也很爽口。", "mn");
variety(70, "snowsweet", "雪甜", "SnowSweet", "SnowSweet®、雪甜苹果", "红色", "低酸 香甜",
  "大个头，果皮泛着古铜红。切开后褐变慢，拌水果沙拉时不容易很快变色。",
  "酸感轻，吃起来温和，果肉的甜味很容易辨认。", "mn");
variety(71, "triumph", "凯旋", "Triumph", "特里安芙、凯旋苹果", "红色", "酸甜 酸爽",
  "明尼苏达大学 2021 年推出的苹果，对黑星病有很好的耐受性，采后也耐储藏。",
  "鲜吃时先有一股明快的酸，随后甜味把酸味托住，适合喜欢微酸的人。", "mn");
variety(72, "zestar", "早星", "Zestar!", "Zestar、早星苹果", "红色 黄色", "酸甜 多汁",
  "红色大果，明尼苏达的夏天将尽时就能采。适合跟稍晚成熟的蜜脆放在一起尝。",
  "咬起来爽脆，果汁丰沛，甜味里有清楚的酸。", "mn oregon");
variety(73, "egremont-russet", "埃格蒙特金锈", "Egremont Russet", "埃格蒙特锈苹、Egremont", "黄色 绿色", "紧实 浓香",
  "表皮裹着黄褐色的果锈，摸上去有些粗。英国在 1872 年就有这种苹果的记录。",
  "果肉紧实细密，汁水偏少，慢慢嚼会有浓厚的坚果香。", "gb1");
variety(74, "discovery", "发现", "Discovery", "瑟斯顿八月、Thurston August", "红色 黄色", "细腻 多汁",
  "最初在英国埃塞克斯的一座果园育成，曾叫“瑟斯顿八月”。在肯特郡，八月中旬就能采。",
  "果肉细而结实，汁水充足，甜味柔和。", "gb2");
variety(75, "worcester-pearmain", "伍斯特梨形苹", "Worcester Pearmain", "伍斯特、Worcester", "红色", "清甜 紧实",
  "来自英国伍斯特附近的老品种，1874 年问世。红色果皮下是白色果肉。",
  "咬开有些硬度，甜味清楚，汁水适中。", "gb3");
variety(76, "ashmeads-kernel", "阿什米德籽苹", "Ashmead’s Kernel", "阿什米德、Ashmead's Kernel", "绿色 黄色", "多汁 浓香",
  "约在 1700 年由英国格洛斯特的阿什米德医生育成。外皮常带一层褐色果锈。",
  "果肉结实，咬开却有丰沛的汁水，果香饱满。", "gb4");
variety(77, "blenheim-orange", "布伦海姆橙苹", "Blenheim Orange", "布伦海姆、Blenheim", "黄色 红色", "浓香 果香",
  "约 1740 年发现于英国牛津郡。果个大，果肉呈奶白色，既能鲜吃也适合烹调。",
  "果肉略粗，汁水偏少，独特的浓香在咀嚼时尤其突出。", "gb5");
variety(78, "lord-lambourne", "兰伯恩勋爵", "Lord Lambourne", "兰伯恩、Lambourne", "红色 黄色", "多汁 香甜",
  "英国贝德福德的莱克斯顿兄弟在 1907 年育成，中等个头，适合鲜吃。",
  "果肉略带颗粒感，多汁又甜，嚼到最后还能闻到香气。", "gb6");
variety(79, "elstar", "艾尔斯塔", "Elstar", "埃尔斯塔、艾尔斯塔苹果", "红色 黄色", "浓香 酸甜",
  "在荷兰由金冠和英格丽玛丽杂交育成。南蒂罗尔的果园里也能找到这种带红晕的苹果。",
  "果香先到，接着是丰沛的汁水，酸味和甜味都很鲜明。", "it1");
variety(80, "topaz", "托帕兹", "Topaz", "黄玉、托帕斯", "红色 黄色", "酸甜 多汁",
  "来自捷克，亲本是 Rubín 和 Vanda。在南蒂罗尔的品种名录中，也能找到它。",
  "酸甜感鲜明，汁水多，咬开时能闻到明显的果香。", "it1");
variety(81, "idared", "艾达红", "Idared", "爱达红、艾达莱德、Ida Red", "红色", "多汁 低酸",
  "源自美国，亲本之一是红玉。它也在意大利南蒂罗尔种植，可以和红玉对照着尝。",
  "咬开汁水很足，带着一点柔和的酸。", "it1");
variety(82, "pinova", "皮诺娃", "Pinova", "皮诺瓦、皮诺娃苹果", "红色 黄色", "清脆 浓香",
  "德国育成，亲本是 Clivia 和金冠。红色在黄底上晕开，常见略尖的果形。",
  "果肉结实，咬开有脆响，香气浓郁。", "it1");
variety(83, "kanzi", "坎齐", "Kanzi", "坎兹、Kanzi®", "红色 黄色", "酸甜 爽脆",
  "这个商品名背后是来自比利时的嘎啦和布瑞本后代，意大利南蒂罗尔也有种植。",
  "脆度突出，汁水很足，一口里能尝到嘎啦的甜和布瑞本的酸。", "it1 au1");
variety(84, "rubens", "鲁本斯", "Rubens", "鲁宾斯、Rubens®", "红色 黄色", "酸甜 清香",
  "意大利育成，嘎啦和艾尔斯塔的后代。Rubens 是销售时使用的商品名。",
  "果味清新，酸甜之间有一丝香料般的气息。", "it1");
variety(85, "oze-no-kurenai", "尾濑红", "Oze no Kurenai", "尾濑之红、おぜの紅", "红色", "酸甜 浓香",
  "群马县的早熟苹果，果个大，外形整齐，上色也好。当地八月底就进入采收季。",
  "甜味和酸味很协调，香气在早熟苹果里很容易辨认。", "gunma");
variety(86, "benitsuru", "红鹤", "Benitsuru", "紅鶴、べにつる、Benizuru", "红色", "清脆 酸甜",
  "群马县培育的红苹果。当地的采收期在尾濑红之后、群马名月之前。",
  "果肉咬开有脆响，味道浓，适度的酸让果味更鲜明。", "gunma");
variety(87, "slim-red", "纤红", "Slim Red", "细长红、スリムレッド", "红色", "多汁 细嫩",
  "又细又长，像一只小圆筒。它和群马名月在群马的采收时间很接近。",
  "皮柔软，连皮吃也轻松。果肉多汁，咬起来爽利，嚼起来细滑。", "gunma");
variety(88, "akibae", "秋映", "Akibae", "あきばえ、秋映苹果", "红色", "紧实 浓香",
  "长野的“苹果三兄弟”之一，另外两位是信浓甜和信浓金。千秋与津轻的后代，果色深红近黑。",
  "果肉偏硬，香气丰厚，先尝到甜，再有一股较强的酸。", "akibaeJA");
variety(89, "arisoo", "阿里水", "Arisoo", "阿里秀、아리수、Arisu", "红色", "酸甜 清甜",
  "韩国的初秋苹果，果形端正，上色鲜红。礼山郡的果树试验园也收录了它。",
  "甜味充足，同时保留适度的酸，二者在入口时很平衡。", "korea kr4");
variety(90, "cameo", "卡梅奥", "Cameo", "卡米欧、Carousel", "红色 黄色", "酸甜 果香",
  "果形像一颗心，奶橘色的底子上有红条纹。俄勒冈州的采收表也将它列作 Carousel。",
  "甜里带酸，细尝有蜂蜜和柑橘的气息。", "us3 oregon");
variety(91, "ambrosia", "安布罗西亚", "Ambrosia", "仙馔、安布洛西亚、神馔", "粉色 黄色", "低酸 脆甜",
  "加拿大不列颠哥伦比亚省考斯顿的果园里偶然发现了它。橘黄底色上透出一片柔粉色。",
  "酸度很低，甜味像蜜。果肉脆，咬下去又有一点柔和的弹性。", "can5 usAmb can oregon");
variety(92, "spartan", "斯巴达", "Spartan", "斯巴坦、斯巴达苹果", "红色", "清脆 酸甜",
  "深红色果皮是识别线索。加拿大安大略省的果农把它列入当地的鲜食苹果指南。",
  "果肉脆，咬开时有一点清楚的酸，适合和低酸的安布罗西亚对着尝。", "can can4");
variety(93, "northern-spy", "北方侦探", "Northern Spy", "北方间谍、北侦探", "红色 绿色", "脆甜 清脆",
  "在安大略省的烘焙苹果里很受欢迎。切几片鲜吃，再用剩下的果肉烤一个苹果派。",
  "新鲜果肉甜而脆，适合比较烤前和烤后的质地。", "can can4", "烘焙 苹果派");
variety(94, "smitten", "心动", "Smitten", "斯密滕、Smitten™", "红色 黄色", "爽脆 清香",
  "新西兰在上世纪九十年代培育的苹果。杏色和红色斑纹交织，剖开是淡黄果肉。",
  "非常脆，闻起来有些像新割的青草和淡淡的玫瑰水，余味干净。", "au7 nz5 au1 victoria");
variety(95, "bravo", "布拉沃", "Bravo", "布拉芙、ANABP 01、Bravo®、Soluna", "红色", "清脆 多汁",
  "暗红色的澳大利亚苹果。Cripps Red 和皇家嘎啦的后代，品种编号 ANABP 01，达到相应等级的果实以 Bravo 出售。",
  "果肉白，咬感清脆，汁水足，切片后也不容易迅速变褐。", "au6 au8 waBreeding");
variety(96, "sundowner", "夕阳", "Sundowner", "克里普斯红、Cripps Red、Joya", "红色 绿色", "酸甜 清脆",
  "Cripps Red 来自西澳州的育种计划。Sundowner 和 Joya 是同一品种不同的销售名称。",
  "咬开时很脆，甜味和酸味都尝得出，可以鲜吃也能烘焙。", "waBreeding au1 victoria");

// 同一品种在各地的采收时间不同。每条只举一地，找不到采收依据时只列产区。
function harvest(ids, region, period, source) {
  for (const id of ids.split(" ")) {
    const apple = apples.find(item => item.id === id);
    apple.region = region;
    apple.period = period;
    if (source && !apple.sources.includes(source)) apple.sources.push(source);
  }
}
harvest("fuji orin gunma-meigetsu shinano-gold hokuto", "日本青森", "10 月下旬至 11 月上旬");
harvest("tsugaru", "日本青森", "9 月上中旬");
harvest("shinano-sweet", "日本青森", "10 月上中旬");
harvest("jonathan sekai-ichi", "日本青森", "10 月中旬");
harvest("jonagold", "日本青森", "10 月中下旬");
harvest("mutsu", "日本青森", "10 月中旬至 11 月上旬");
harvest("kinsei", "日本青森", "11 月上中旬");
harvest("golden-delicious mcintosh", "美国俄勒冈州胡德河谷下游", "9 月中旬", "oregon");
harvest("granny-smith", "美国俄勒冈州胡德河谷下游", "10 月下旬", "oregon");
harvest("gala", "美国俄勒冈州胡德河谷下游", "8 至 9 月", "oregon");
harvest("red-delicious cosmic-crisp empire", "美国俄勒冈州胡德河谷下游", "9 至 10 月", "oregon");
harvest("pink-lady braeburn", "美国俄勒冈州胡德河谷下游", "10 月中旬", "oregon");
harvest("honeycrisp", "美国明尼苏达州", "9 月下旬", "mn");
harvest("cortland", "美国明尼苏达州", "9 月下旬至 10 月上旬", "mn");
harvest("honeygold", "美国明尼苏达州", "10 月上旬");
harvest("sweet-sixteen", "美国明尼苏达州", "9 月中下旬");
harvest("bramley", "英国肯特郡布罗格代尔", "10 月上旬");
harvest("cox-orange-pippin", "英国肯特郡布罗格代尔", "9 月下旬");
harvest("huaniu", "甘肃天水", "9 月下旬", "cau");
harvest("ruixue ruiyang ruixianghong", "陕西白水", "10 月", "baishui");
harvest("qincui", "陕西宜川", "9 月", "yichuan");
harvest("qinyue", "陕西渭北高原", "南部 8 月底，中部 9 月上中旬");
harvest("venus-gold", "山东威海", "10 月下旬至 11 月上中旬");
harvest("luli", "辽宁绥中", "8 月下旬起", "suizhong");
harvest("qinguan", "中国农科院品种资料", "10 月中下旬");
harvest("ralls-janet", "北京延庆", "10 月 20 日后", "yanqing");
harvest("huashuo", "河南 · 郑州果树研究所资料", "8 月初", "summer");
harvest("huarui", "河南郑州", "7 月下旬");
harvest("jinyu", "河南灵宝 · 郑州果树研究所资料", "7 月中下旬");
harvest("saiwaihong", "内蒙古开鲁", "9 月");
harvest("longfeng", "吉林东丰", "9 月可采摘");
harvest("hanfu", "辽宁铁岭", "10 月");
harvest("envy", "新西兰", "3 月底首批采收", "envyReport");
harvest("jazz", "新西兰", "", "tg");
harvest("rockit", "新西兰黑斯廷斯和吉斯伯恩", "", "rockit");
harvest("pacific-rose", "新西兰 Pinehaven 果园", "4 月上旬", "pinehaven");
harvest("opal", "美国华盛顿州东南部", "", "opal");

harvest("qinxiu", "陕西渭北高原", "9 月初");
harvest("huahong", "辽宁兴城", "10 月上旬");
harvest("huajin", "辽宁兴城", "9 月底");
harvest("hongro", "韩国水原", "9 月中旬");
harvest("sansa", "日本岩手县盛冈", "9 月初");
harvest("senshu", "日本秋田", "9 月下旬");
harvest("shinsekai", "日本群马", "10 月下旬至 11 月上旬");
harvest("huaxing", "河南 · 郑州果树研究所资料", "7 月底");
harvest("miyu", "河南 · 郑州果树研究所资料", "7 月初");
harvest("hongcuibao", "河南郑州", "7 月中旬");
harvest("hongzhenzhu", "河南郑州", "7 月底");
harvest("huamei", "河南 · 郑州果树研究所资料", "");

harvest("miki-life", "日本青森", "8 月下旬至 9 月上旬");
harvest("kiou", "日本青森", "9 月初");
harvest("toki", "日本青森", "9 月底至 10 月上旬");
harvest("hoshi-no-kinka", "日本青森", "10 月下旬至 11 月上旬");
harvest("chestnut-crab", "美国明尼苏达州", "9 月上中旬");
harvest("freedom", "美国明尼苏达州", "9 月");
harvest("frostbite", "美国明尼苏达州", "9 月下旬至 10 月中旬");
harvest("liberty", "美国明尼苏达州", "10 月上旬");
harvest("regent", "美国明尼苏达州", "10 月上中旬");
harvest("snowsweet", "美国明尼苏达州", "10 月中旬");
harvest("triumph", "美国明尼苏达州", "9 月下旬");
harvest("zestar", "美国明尼苏达州", "8 月下旬至 9 月上旬");
harvest("egremont-russet", "英国肯特郡布罗格代尔", "9 月下旬");
harvest("discovery", "英国肯特郡布罗格代尔", "8 月中旬");
harvest("worcester-pearmain", "英国肯特郡布罗格代尔", "9 月初");
harvest("ashmeads-kernel", "英国肯特郡布罗格代尔", "10 月上旬");
harvest("blenheim-orange", "英国肯特郡布罗格代尔", "9 月下旬");
harvest("lord-lambourne", "英国肯特郡布罗格代尔", "9 月中旬");
harvest("elstar", "意大利南蒂罗尔", "");
harvest("topaz", "意大利南蒂罗尔", "");
harvest("idared", "意大利南蒂罗尔", "");
harvest("pinova", "意大利南蒂罗尔", "");
harvest("kanzi", "意大利南蒂罗尔", "");
harvest("rubens", "意大利南蒂罗尔", "");
harvest("oze-no-kurenai", "日本群马", "8 月下旬至 9 月上旬");
harvest("benitsuru", "日本群马", "10 月上中旬");
harvest("slim-red", "日本群马", "10 月下旬至 11 月上旬");
harvest("akibae", "日本长野", "");
harvest("arisoo", "韩国农村振兴厅资料", "9 月初");
harvest("cameo", "美国俄勒冈州胡德河谷下游", "9 至 10 月");
harvest("ambrosia", "美国俄勒冈州胡德河谷下游", "9 月中旬");
harvest("spartan", "加拿大安大略省", "");
harvest("northern-spy", "加拿大安大略省", "");
harvest("smitten", "澳大利亚维多利亚州", "3 月");
harvest("bravo", "澳大利亚西澳州曼吉马普", "");
harvest("sundowner", "澳大利亚维多利亚州", "3 月");

if (typeof module !== "undefined") module.exports = {apples, references};
