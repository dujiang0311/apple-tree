"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const {provinces,regions} = require("../regions.js");
const {references} = require("../orchard.js");
const targets = require("../china-map.js");
const {prices,priceRange,priceSamples} = require("../prices.js");
test("地图、省区市列表和产地索引对应", () => {
  assert.equal(Object.keys(targets).length, 34);
  assert.deepEqual(Object.keys(targets).sort(), provinces.map(p => p.id).sort());
  assert.equal(provinces.filter(p => p.areas.length).length, 20);
});
test("计价按 500 克换算，每条样本保留规格、时间和来源", () => {
  assert.equal(priceRange({unit:"kg",values:[10.2,7.4,8]}), "3.70–5.10");
  assert.equal(priceRange(prices[0]), "4.98–6.58");
  for (const sample of prices) {
    assert.ok(references[sample.source] && sample.labels.en && sample.labels["zh-CN"]);
    assert.match(sample.date,/^2026-\d\d(-\d\d)?$/);
    assert.match(priceRange(sample),/^\d+\.\d\d–\d+\.\d\d$/);
    if (sample.channel === "retail") assert.equal(sample.area,null);
    else assert.ok(regions.find(a => a.id === sample.area)?.varieties.includes(sample.apple));
  }
});
test("销售地不混入种植地，跨产区和不同果径不合并", () => {
  const at = (...ids) => regions.filter(a => ids.includes(a.id));
  assert.deepEqual(priceSamples("fuji",at("luochuan","qixia")).map(priceRange),["2.00–2.50","2.50–3.00"]);
  assert.deepEqual(priceSamples("ruixue",at("baoji")).map(priceRange),["3.00–6.20","2.00–5.30"]);
  assert.deepEqual(priceSamples("fuji",at("fuxian")),[]);
  assert.equal(priceSamples("fuji").filter(p => !p.area).length,2);
});
test("报价覆盖按产地去重，地名搜索、选区和对照共用范围", () => {
  const {apples} = require("../orchard.js");
  const {placeGroups,china} = require("../regions.js");
  const find = require("../search.js")(apples, [require("../locales/zh-CN.js"),require("../locales/en.js")], placeGroups);
  const origins = prices.filter(p => p.area !== null);
  const supported = [...new Set(origins.map(p => p.area))].sort();
  assert.equal(origins.length,15);
  assert.deepEqual(supported,["baoji","jingchuan","jingning","linyi","liquan","luochuan","qixia","tianshui","wafangdian","yiyuan"]);
  for (const area of china.areas) {
    const matches = area.varieties.flatMap(id => priceSamples(id,[area]));
    assert.deepEqual(new Set(matches),new Set(origins.filter(p => p.area === area.id)),area.id);
  }
  const pair = china.areas.filter(a => ["luochuan","qixia"].includes(a.id));
  const sample = (name,area=null) => priceSamples("fuji",find.scope(name,area)).map(p => p.area);
  assert.deepEqual(sample("洛川红富士"),["luochuan"]);
  assert.deepEqual(sample("Luochuan Fuji"),["luochuan"]);
  assert.deepEqual(sample("山东 烟台",pair),["qixia"]);
  assert.deepEqual(sample("富县"),[]);
  assert.deepEqual(sample("Japan"),[]);
  assert.deepEqual(sample("Fuji",pair),["luochuan","qixia"]);
  assert.deepEqual(sample("New Zealand",pair),[]);
  assert.equal(find.scope("Fuji",null),null);
});
