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
