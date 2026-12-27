"use strict";

const synonyms = [
  ["脆甜", "甜脆", "香脆甜", "又脆又甜", "又甜又脆"],
  ["酸甜", "甜酸", "酸酸甜甜", "甜中带酸"],
  ["绵软", "粉糯", "粉粉的", "绵密", "松软", "软糯", "面甜", "粉面", "软绵", "绵甜", "面苹果", "面口"],
  ["浓香", "香浓", "香气浓郁", "果香浓郁", "芳香"],
  ["多汁", "汁多", "水分足", "爆汁", "汁水足", "汁水多"],
  ["酸脆", "脆酸", "酸爽"], ["清脆", "爽脆", "脆爽"],
  ["低酸", "不酸", "少酸", "微酸"], ["蜜甜", "高甜", "很甜", "偏甜"]
];

// 让“脆甜多汁”和“脆甜 多汁”走同一条查询路径。
const tastePair = /(脆甜|清脆|香甜|酸甜|低酸|多汁|浓香|绵软|爽脆)(?=脆甜|清脆|香甜|酸甜|低酸|多汁|浓香|绵软|爽脆)/g;
function normalize(value) {
  return value.normalize("NFKC").toLowerCase().replace(/[\s·™®._'’‘‑–-]/g, "")
    .replaceAll("蘋", "苹").replaceAll("紅", "红").replaceAll("綠", "绿").replaceAll("黃", "黄")
    .replaceAll("蘭", "兰").replaceAll("蘇", "苏").replaceAll("軟", "软").replaceAll("綿", "绵")
    .replaceAll("苹果", "");
}
function flavorWords(apple) {
  const values = [...apple.tags, ...apple.keywords.split(" ")];
  const base = [...values, apple.taste].join(" ");
  for (const group of synonyms) {
    if (group.some(word => base.includes(word))) values.push(...group);
  }
  return [...new Set(values.map(normalize).filter(Boolean))];
}

// Search one shared index, even while the description is in another language.
const tasteTerms = {
  juicy: "多汁", succulent: "多汁", aromatic: "浓香", fragrant: "香", fruity: "果香",
  crisp: "脆", crispy: "脆", crunchy: "脆", crunch: "脆", crispsweet: "脆甜", sweetcrisp: "脆甜",
  sweet: "甜", tart: "酸", tangy: "酸", sour: "酸", sharp: "酸爽",
  sweettart: "酸甜", tartsweet: "酸甜", sweetandsour: "酸甜", soft: "绵软",
  firm: "紧实", lowacid: "低酸", tender: "细嫩", honeyed: "蜜甜", petite: "小巧",
  small: "小", mini: "小", finegrained: "细腻", delicate: "细脆", lightcrunch: "松脆",
  mildlysweet: "清甜", red: "红色", yellow: "黄色", green: "绿色", pink: "粉色",
  baking: "烘焙", pie: "烘焙", salad: "沙拉"
};
function tokens(query) {
  return query.replace(tastePair, "$1 ")
    .replace(/\b(crisp|sweet|tart)\s*(?:&|and)\s*(sweet|crisp|tart)\b/gi, "$1$2")
    .replace(/\b(low acid|light crunch|mildly sweet|fine grained|feng county|ji county|ning county|fu county|inner mongolia|hong kong)\b/gi, match => normalize(match))
    .split(/[\s,，、+&]+/).map(normalize)
    .filter(term => term && !/^apples?$/.test(term));
}

// Recognize a place before searching for flavors. The same fruit can occur in
// several places, but every location term must match the same place record.
function indexRegions(provinces) {
  const entries = provinces.flatMap(province => province.areas.map(area => {
    const aliases = [area.id, ...Object.values(area.names), ...area.aliases];
    const keys = [...aliases, ...Object.values(province.names),
      ...aliases.map(alias => province.names["zh-CN"] + alias)];
    return {area, keys: new Set(keys.map(normalize))};
  }));
  const known = new Set(entries.flatMap(item => [...item.keys]));
  for (const parent of provinces) {
    for (const name of Object.values(parent.names)) known.add(normalize(name));
  }
  const cnPrefixes = [...known].filter(word => /^[\u4e00-\u9fff]{2,}$/.test(word)).sort((a,b) => b.length - a.length);
  function parse(query) {
    const placeWords = [], terms = [];
    for (const term of tokens(query)) {
      if (known.has(term)) { placeWords.push(term); continue; }
      const plain = term.replace(/特别行政区|维吾尔自治区|回族自治区|自治区|[省市县区]/g, "");
      if (known.has(plain)) { placeWords.push(plain); continue; }
      const first = cnPrefixes.find(name => plain.startsWith(name));
      if (!first) { terms.push(term); continue; }
      placeWords.push(first);
      if (plain.length > first.length) terms.push(plain.slice(first.length));
    }
    const places = placeWords.length
      ? entries.filter(({keys}) => placeWords.every(name => keys.has(name))).map(item => item.area)
      : null;
    return {places, terms};
  }
  return parse;
}

function buildSearch(apples, locales = [], provinces = []) {
  const parsePlaces = indexRegions(provinces);
  const index = apples.map(apple => ({
    apple,
    names: [apple.name, apple.english, ...apple.aliases.split("、"),
      ...locales.flatMap(locale => locale.entry(apple).aliases.split(/[,、]/))].map(normalize).filter(Boolean),
    places: locales.map(locale => normalize(locale.place(apple.region))),
    words: flavorWords(apple)
  }));

  // A name like 威海金 starts with a place name but refers to a specific apple.
  const knownNames = new Set(index.flatMap(item => item.names));
  function parse(query) {
    if (knownNames.has(normalize(query))) return {places: null, terms: [normalize(query)]};
    return parsePlaces(query);
  }

  function matches({names, words, places, apple}, term) {
    if (names.includes(term)) return 4;
    if (names.some(name => name.includes(term))) return 3;
    if (places.some(place => place.includes(term))) return 1;
    if (words.includes(term)) return 2;
    if (Object.hasOwn(tasteTerms, term)) term = tasteTerms[term];
    if (apple.tags.includes(term) || apple.colors.includes(term)) return 2;
    if (term === "酸") return words.some(word => ["酸甜","酸爽","酸脆"].includes(word)) ? 1 : 0;
    if (term === "甜") return words.some(word => /^(清|蜜|香|脆|酸|高)甜$|^低酸$/.test(word)) ? 1 : 0;
    if (term === "脆") return apple.tags.some(tag => tag.includes("脆")) || /脆/.test(apple.taste) ? 1 : 0;
    if (term === "紧实") return /紧实|坚实|扎实|结实|硬脆/.test(apple.taste) ? 1 : 0;
    if (words.some(word => word.includes(term))) return 1;
    return 0;
  }
  function findApples(query = "", flavor = "", color = "", selection = null) {
    const {terms, places} = parse(query);
    const areas = selection && places ? places.filter(place => selection.includes(place)) : selection || places;
    const allowed = areas && new Set(areas.flatMap(area => area.varieties));
    const phrase = normalize(query);
    const results = [];
    for (const item of index) {
      if (allowed && !allowed.has(item.apple.id)) continue;
      if (color && !item.apple.colors.includes(color)) continue;
      if (flavor && !item.words.includes(flavor)) continue;
      const exact = phrase && item.names.includes(phrase);
      const scores = terms.map(term => matches(item, term));
      if (!exact && scores.includes(0)) continue;
      results.push({apple: item.apple, rank: exact ? 100 : scores.reduce((a,b) => a+b, 0)});
    }
    return results.sort((a,b) => b.rank - a.rank).map(result => result.apple);
  }
  findApples.locations = query => parse(query).places;
  return findApples;
}

if (typeof module !== "undefined") module.exports = buildSearch;
