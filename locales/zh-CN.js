"use strict";

const chinese = {
  code: "zh-CN", label: "简体中文",
  title: "苹果树 · 苹果品种图鉴", brand: "苹果树", home: "苹果树首页",
  description: "翻开苹果树的水彩图鉴，按中英文名字、产地或口感，了解 96 个苹果条目，也可以对照世界各地果园里的苹果。",
  skip: "跳到正文", nav: "主导航", menu: "导航菜单", catalog: "品种图鉴",
  guide: "风味指南", about: "关于苹果树", random: "随机一颗",
  switchTo: name => "切换到" + name, close: "关闭", top: "回到顶部",
  kicker: "The Apple Atlas", headline: "苹果品种图鉴",
  subtitle: "从清脆到绵软，认识每一颗苹果的风味。",
  input: "搜索苹果品种、别名、产地或口感", placeholder: "搜品种、产地或口感，如「脆甜」",
  mapHint: "点地图选省", mapKeys: "也可以从省区市列表选择。键盘用方向键切换，回车确认。",
  mapAlt: "中国地图，含南海诸岛附图", mapCredit: "天地图·北京 ↗　GS(2016)2923 号 · 自然资源部监制", original: "查看原图 ↗",
  mapSummary: (places,count) => places + " 处产地 · " + count + " 个苹果条目",
  mapAll: "中国", noArea: "该地区暂无收录资料", noAreaHelp: "暂未找到可核实的种植记录，不代表当地没有苹果。请试试其他地区。",
  jump: "看筛选结果和价格", priceGuide: "参考价按每斤（500 克）计，仅限所列时间、地点和规格。产地与零售分开看，不能代表全省或当日行情。",
  priceTitle: "价格参考", noPrice: "暂无可核实的价格", noLocalPrice: "暂无所选产地报价",
  retailInfo: "销售地零售样本 · 未注明产地", priceUnits: " 元/斤",
  channels: {retail: "超市零售", origin: "产地价", storage: "产地冷库"},
  priceMore: n => "另有 " + n + " 条报价", originPrice: "产地样本", priceSource: "查看报价来源",
  origins: "中国地图", province: "省区市", locality: "代表产地", compare: "对照产地",
  world: "返回全部苹果", allProvinces: "全部省区市", allAreas: "全部产地", chooseCompare: "＋ 选另一产地",
  selectProvince: "先选省区市", provinceList: "省区市列表（含暂无资料的地区）", growingAreas: "各国种植记录",
  examples: "查看产地", regionGuide: "选择一个省区市，再选具体产地，可以对照两地的苹果。",
  country: "按国家查看产区", allCountries: "全球产区", countryGuide: "选一个产地看种植记录，或再选一处跨国对照。",
  coverage: (p, n) => p + " 个国家 · " + n + " 处产地",
  chinaCoverage: (p, n) => p + " 个省区市 · " + n + " 处产地",
  boundary: "只列有资料的代表产地、果园与育种试验记录。同一品种在多地出现只计一次。",
  noCompare: "取消对照", variety: "栽培品种", family: "品种系", trade: "商品名", areaName: "产区名称",
  type: "名称类型", localNames: "产地记录", more: n => "另有 " + n + " 处",
  clear: "清空搜索", search: "搜索", all: "全部风味", filter: "按风味筛选",
  count: n => "共 <b>" + n + "</b> 个条目",
  color: "果皮颜色", allColors: "全部颜色", filterColor: "按果皮颜色筛选", reset: "清除筛选",
  colors: { 红色: "红色", 黄色: "黄色", 绿色: "绿色", 粉色: "粉色" },
  empty: "没找到匹配的苹果", hint: "换个关键词试试，或者放宽筛选条件。",
  suggestions: ["富士", "脆甜", "花牛"], seeAll: "查看全部苹果",
  footer: "插图仅作示意。苹果的风味会随产地、成熟度和储存时间而变化。",
  credits: "资料来源", sources: "参考资料", codeLink: "在 GitHub 查看源码 ↗",
  view: name => "查看" + name + "详情", picture: name => name + "水彩插图",
  aliases: "相关名称", features: "品种特点", flavor: "口感与风味",
  region: "产区举例", harvest: "采收参考", place: key => key, season: key => key,
  seasonNote: "成熟时间会随地区和当年天气变化。",
  tasteKicker: "Taste Guide", guideIntro: "选一种你喜欢的口感，看看能找到哪些苹果。",
  flavors: {
    脆甜: ["清脆的咬感，甜味更突出。", "试试红富士和蜜脆，留意第一口咬开时的声音和果汁。"],
    酸甜: ["甜味里有一股明显的酸。", "先尝粉红佳人，再尝国光，感受甜和酸出现的先后。"],
    绵软: ["果肉松软，轻轻一抿就能散开。", "偏爱这样的质地，可以看看放熟的花牛，或果肉柔嫩的麦金托什。"],
    浓香: ["切开就能闻到明显的香气。", "从瑞香红或金星开始，闻一闻刚切开的果面，再慢慢咀嚼。"],
    多汁: ["果肉咬开，汁水涌出来。", "蜜脆和王林都很多汁，前者脆得响亮，后者香甜细密。"]
  },
  aboutIntro: "苹果树是一本可以搜索的中英双语水彩图鉴。遇到一个陌生的名字，或只是想找一颗脆甜的苹果，都可以从这里开始。",
  aboutSections: count => [
    ["一个苹果，几个名字？", "图鉴收录 " + count + " 个条目，涵盖栽培品种、品种系和常见的商品名、产区名称。比如黄元帅和金冠指同一品种，天水花牛则包含多个元帅系品种。部分外文名称采用音译或意译，原名一并列出。"],
    ["怎么查找", "可以搜品种、产地、别名或口感，例如“日本青森”“New Zealand”。多个词用空格分开，例如“富士 多汁”或“Fuji juicy”。风味和果皮颜色可以同时筛选。搜索在浏览器内完成，切换语言会保留当前结果。"],
    ["怎么按国家找苹果", "在全球产区选国家，或点中国地图选省。选具体产地后，可以跨国对照。列出的苹果来自当地种植、地理标志或试验资料，不能代表全部种植情况。详情中的采收时间仅针对标明地区或资料来源。"],
    ["资料与插图", "每个条目下方都列出参考资料。采收时间参考所列产区或育种单位的记录，仅供参考，缺少可靠时间的只列产区。实际口感会随成熟度和储存时间而变化。水彩插图由 AI 生成，仅供辨认外观时参考。"]
  ],
  tag: key => key,
  reference: (key, original) => original,
  entry: apple => ({
    name: apple.name, subtitle: apple.english, subtitleLang: "en",
    aliases: apple.aliases.split("、").filter(name => name !== apple.name + "苹果").join("、"),
    intro: apple.intro, taste: apple.taste
  })
};

if (typeof module !== "undefined") module.exports = chinese;
