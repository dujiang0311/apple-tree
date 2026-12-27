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
  return value.normalize("NFKC").toLowerCase().replace(/[\s·™®._'-]/g, "")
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

function buildSearch(apples) {
  const index = apples.map(apple => ({
    apple,
    names: [apple.name, apple.english, ...apple.aliases.split("、")].map(normalize),
    words: flavorWords(apple)
  }));

  function matches({names, words, apple}, term) {
    if (names.includes(term)) return 4;
    if (names.some(name => name.includes(term))) return 3;
    if (apple.tags.includes(term) || apple.colors.includes(term)) return 2;
    if (term === "酸") return words.some(word => ["酸甜","酸爽","酸脆"].includes(word)) ? 1 : 0;
    if (term === "甜") return words.some(word => /^(清|蜜|香|脆|酸|高)甜$|^低酸$/.test(word)) ? 1 : 0;
    if (words.some(word => word.includes(term))) return 1;
    return 0;
  }
  return function findApples(query = "", flavor = "", color = "") {
    const terms = query.replace(tastePair, "$1 ").trim().split(/[\s,，、+]+/).map(normalize).filter(Boolean);
    const phrase = normalize(query);
    const results = [];
    for (const item of index) {
      if (color && !item.apple.colors.includes(color)) continue;
      if (flavor && !item.words.includes(flavor)) continue;
      const exact = phrase && item.names.includes(phrase);
      const scores = terms.map(term => matches(item, term));
      if (!exact && scores.includes(0)) continue;
      results.push({apple: item.apple, rank: exact ? 100 : scores.reduce((a,b) => a+b, 0)});
    }
    return results.sort((a,b) => b.rank - a.rank).map(result => result.apple);
  };
}

if (typeof module !== "undefined") module.exports = buildSearch;
