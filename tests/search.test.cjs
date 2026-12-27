const test = require("node:test");
const assert = require("node:assert/strict");
const { apples, references } = require("../orchard.js");
const en = require("../locales/en.js");
const zh = require("../locales/zh-CN.js");
const {provinces, regions, countries, china, placeGroups} = require("../regions.js");
const find = require("../search.js")(apples, [zh,en], placeGroups);

test("图鉴编号、插图和页面标识一一对应，每项均有来源和说明", () => {
  for (const key of ["number", "id", "name", "paint"]) {
    assert.equal(new Set(apples.map(a => a[key])).size, apples.length);
  }
  for (const item of apples) {
    assert.match(item.id, /^[a-z0-9-]+$/);
    assert.ok(item.paint >= 0 && item.paint < apples.length);
    assert.ok(item.intro && item.taste && item.tags.length === 2);
    for (const source of item.sources) assert.ok(references[source.split(":")[0]]);
    for (const term of [item.name, item.english, ...item.aliases.split("、")]) {
      assert.ok(find(term).includes(item), term);
    }
  }
});

test("名字与别名优先，支持中英文、全角字符和产区叫法", () => {
  for (const [term, expected] of Object.entries({
    "富士": "红富士", "FＵＪI": "红富士", "黄元帅": "金冠", "金帅苹果": "金冠",
    "  granny  SMITH ": "澳洲青苹", "粉红女士": "粉红佳人", "阿克苏冰糖心": "红富士",
    "蛇果": "红蛇果", "花牛": "花牛", "威海金": "维纳斯黄金"
  })) assert.equal(find(term)[0]?.name, expected, term);
});

test("多词和风味同义词可叠加，低酸不应被当成偏酸", () => {
  assert.deepEqual(find("脆甜多汁"), find("脆甜 多汁"));
  assert.deepEqual(find("富士 多汁").map(x => x.name), ["红富士"]);
  assert.ok(find("又甜又脆").some(x => x.name === "蜜脆"));
  assert.ok(find("粉糯").some(x => x.name === "花牛"));
  assert.ok(!find("酸").some(x => x.name === "王林"));
  assert.ok(!find("甜").some(x => x.name === "澳洲青苹"));
  for (const tag of ["脆甜", "绵软", "酸甜", "浓香", "多汁"]) {
    assert.ok(find("", tag).length);
    assert.deepEqual(new Set(find(tag)), new Set(find("", tag)));
  }
});

test("筛选取交集，空条件显示全部，未知输入返回空列表", () => {
  assert.deepEqual(find("   "), apples);
  assert.deepEqual(find("苹果"), apples);
  assert.deepEqual(find("富士", "脆甜", "红色").map(x => x.name), ["红富士"]);
  assert.equal(find("富士", "脆甜", "绿色").length, 0);
  assert.equal(find("不存在的品种").length, 0);
});
test("中英文条目、风味和产区资料均已翻译，原有分享链接可用", () => {
  assert.equal(apples.length, 96);
  assert.equal(apples[0].id, "fuji");
  assert.equal(apples[35].id, "cortland");
  assert.equal(apples[47].id, "sweet-sixteen");
  assert.equal(new Set(apples.map(item => item.english)).size, apples.length);
  assert.deepEqual(Object.keys(en).sort(), Object.keys(zh).sort());
  assert.deepEqual(Object.keys(en.flavors), Object.keys(zh.flavors));
  for (const item of apples) {
    const english = en.entry(item);
    assert.equal(english.subtitle, item.name);
    assert.equal(zh.entry(item).subtitle, item.english);
    for (const text of [english.name, english.intro, english.taste, en.place(item.region),
      ...item.tags.map(en.tag), ...item.colors.split(" ").map(key => en.colors[key])]) {
      assert.ok(text && !/[\u4e00-\u9fff]/.test(text), item.id);
    }
    if (item.period) assert.ok(en.season(item.period), item.id);
    if (item.number >= 37 && item.number <= 48) assert.ok(item.period, item.id);
    for (const term of [item.name, item.english, ...item.aliases.split("、"), ...english.aliases.split(", ").filter(Boolean)]) {
      assert.equal(find(term)[0], item, term);
    }
  }
  for (const [key, [label, url]] of Object.entries(references)) {
    assert.ok(label && en.reference(key), key);
    assert.match(url, /^https:\/\//);
  }
});

test("地区和别名不会重复计数，国家、省区、产地、叠加筛选和换区", () => {
  assert.equal(provinces.length, 34);
  assert.equal(regions.length, 104);
  assert.equal(new Set([...regions, ...provinces, ...countries].map(a => a.id)).size, regions.length + provinces.length + countries.length);
  const ids = list => list.map(a => a.id).sort();
  for (const province of [...provinces, ...countries]) {
    const expected = ids(find("", "", "", province.areas));
    for (const query of Object.values(province.names)) assert.deepEqual(ids(find(query)), expected, query);
  }
  for (const area of regions) {
    assert.ok(area.notes.en && area.notes["zh-CN"] && area.sources.length);
    for (const key of area.sources) assert.ok(references[key], key);
    assert.deepEqual(ids(find("", "", "", [area])), [...area.varieties].sort(), area.id);
    for (const term of Object.values(area.names)) {
      assert.ok(find.locations(term)?.includes(area), term);
      assert.deepEqual(ids(find(term, "", "", [area])), [...area.varieties].sort(), term);
    }
  }
  assert.equal(find("", "", "", china.areas).length, 38);
  const pair = regions.filter(a => ["luochuan", "qixia"].includes(a.id));
  assert.deepEqual(ids(find("", "", "", pair)), ["fuji", "qincui", "ruixianghong", "ruixue"]);
  assert.deepEqual(ids(find("", "脆甜", "红色", pair)), ["fuji", "qincui"]);
  assert.equal(find("阿克苏", "", "", pair).length, 0);
  assert.deepEqual(ids(find("陕西省洛川县苹果")), ["fuji", "qincui", "ruixue"]);
  assert.deepEqual(ids(find("山东 烟台 Fuji")), ["fuji"]);
  assert.deepEqual(ids(find("阿克苏冰糖心")), ["fuji"]);
  assert.deepEqual(ids(find("盐源丑苹果")), ["fuji"]);
  assert.deepEqual(ids(find("洛川脆甜")), ["fuji", "qincui"]);
  assert.deepEqual(ids(find("洛川苹果")), ids(find("Luochuan")));
  assert.deepEqual(ids(find("威海金")), ["venus-gold"]);
  assert.deepEqual(ids(find("鸡心果")), ids(find("锦绣海棠")));
  assert.deepEqual(ids(find("鸡心果")), ["saiwaihong"]);
});

test("英文、中文与混合风味词检索", () => {
  for (const [cn,english] of Object.entries(zh.flavors)) {
    assert.ok(english.length);
    assert.deepEqual(new Set(find(en.tag(cn))), new Set(find("", cn)), cn);
  }
  for (const [query, id] of Object.entries({
    "Fuji juicy": "fuji", "honeycrisp 脆甜": "honeycrisp", "Aksu 多汁": "fuji",
    "Hongro 威宁": "hongro", "Cox's Orange Pippin": "cox-orange-pippin",
    "Bramley": "bramley", "Green Granny Smith": "granny-smith",
    "Weihai Gold": "venus-gold", "内蒙古 鸡心果": "saiwaihong"
  })) assert.equal(find(query)[0]?.id, id, query);
  assert.deepEqual(find("no-such-apple"), []);
});
test("国家到产地支持双语、多个单词、重音、别名及口感叠加", () => {
  assert.equal(countries.length,21);
  assert.equal(china.areas.length,63);
  assert.equal(new Set(regions.flatMap(a=>a.varieties)).size,apples.length);
  for (const country of countries) {
    const ids = country.areas.map(a => a.id);
    assert.ok(ids.length > 0);
    assert.equal(ids.length,new Set(ids).size);
    for (const a of country.areas) assert.equal(a.country,country.id);
    for (const name of [...Object.values(country.names),...country.aliases]) {
      assert.deepEqual(find.locations(name).map(a=>a.id),ids,name);
    }
  }
  for (const [query, id] of Object.entries({
    "日本青森黄王":"kiou", "日本 青森 脆甜 土岐":"toki", "USA New York Fuji":"fuji",
    "青森县 星の金貨":"hoshi-no-kinka", "意大利南蒂罗尔 皮诺娃":"pinova", "South Tyrol Kanzi":"kanzi",
    "New Zealand Hawkes Bay Jazz":"jazz", "美国明尼苏达 早星":"zestar", "澳大利亚 Bravo":"bravo",
    "South Korea Arisu":"arisoo", "Brazil Sao Joaquim Gala":"gala", "Grójec Idared":"idared",
    "South Africa Fuji":"fuji", "United Kingdom Discovery":"discovery", "加拿大 安大略省 Spartan":"spartan",
    "Hood River Valley Oregon Cameo":"cameo", "中国台湾梨山富士":"fuji"
  })) assert.equal(find(query)[0]?.id,id,query);
  assert.deepEqual(find("Japan 洛川"),[]);
  assert.deepEqual(find("France Aomori"),[]);
  assert.deepEqual(find("上海"),[]);
  const pair = regions.filter(a=>["aomori","luochuan"].includes(a.id));
  assert.equal(find("", "", "", pair).length,18);
  assert.deepEqual(find("Fuji", "", "", pair).map(a=>a.id),["fuji"]);
  assert.deepEqual(find("Aomori", "", "", china.areas),[]);
});
