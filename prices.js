"use strict";

// Keep each date, grade and sales channel separate. A retail observation has
// no growing-area ID. It can never qualify as a local orchard quotation.
const prices = [];
function quote(apple, area, channel, date, unit, values, zh, en, source) {
  prices.push({apple, area, channel, date, unit, values, labels: {"zh-CN":zh, en}, source});
}
quote("fuji", null, "retail", "2026-12-15", "500g", [4.98,6.58,5.98],
  "福建三明三元区 · 3 家超市 · 一级红富士", "Sanyuan, Sanming, Fujian · 3 supermarkets · Grade 1 Fuji", "storeSM");
quote("fuji", null, "retail", "2026-12-03", "500g", [5.99,6.98,7.98],
  "湖北阳新 · 3 家超市 · 一级红富士", "Yangxin, Hubei · 3 supermarkets · Grade 1 Fuji", "storeYX");
quote("fuji", "luochuan", "storage", "2026-12-25", "jin", [2,2.5],
  "洛川 · 纸袋 70# 以上果农统货", "Luochuan · paper bags, 70# and up, mixed grade", "coldStore");
quote("fuji", "qixia", "storage", "2026-12-25", "jin", [2.5,3],
  "栖霞 · 纸袋晚富士 80# 起一二级，成交少", "Qixia · paper bags, late Fuji 80#+, grades 1–2, thin trade", "coldStore");
quote("fuji", "linyi", "storage", "2026-12-25", "jin", [0.9,1],
  "临猗 · 膜袋 75# 以上", "Linyi · film bags, 75# and up", "coldStore");
quote("fuji", "jingning", "storage", "2026-12-25", "jin", [2.5,3],
  "静宁 · 纸袋晚富士 75# 以上一般统货", "Jingning · paper bags, late Fuji 75#+, mixed grade", "coldStore");
quote("fuji", "yiyuan", "storage", "2026-12-25", "jin", [1.2,1.6],
  "沂源东里镇 · 晚富士 70# 果农统货", "Dongli, Yiyuan · late Fuji 70#, grower lots", "yiyuanPrice");
quote("fuji", "wafangdian", "origin", "2026-12-18", "jin", [1.3,2],
  "大连瓦房店 · 晚富士 70# 起果农统货", "Wafangdian, Dalian · late Fuji 70#+, grower lots", "dalianPrice");
quote("hanfu", "wafangdian", "origin", "2026-12-18", "jin", [0.8,1.1],
  "大连瓦房店 · 寒富统货", "Wafangdian, Dalian · Hanfu, mixed grade", "dalianPrice");
quote("fuji", "baoji", "storage", "2026-11", "jin", [1.5,3.2],
  "宝鸡全市月报 · 富士 70# 以上", "Baoji city bulletin · Fuji 70# and up", "baojiPrice");
quote("ruixue", "baoji", "storage", "2026-11", "jin", [3,6.2],
  "宝鸡全市月报 · 瑞雪 75# 以上", "Baoji city bulletin · Ruixue 75# and up", "baojiPrice");
quote("ruixue", "baoji", "storage", "2026-11", "jin", [2,5.3],
  "宝鸡全市月报 · 瑞雪 70#", "Baoji city bulletin · Ruixue 70#", "baojiPrice");
quote("ruixianghong", "baoji", "storage", "2026-11", "jin", [3.5,6],
  "宝鸡全市月报 · 瑞香红 65# 以上", "Baoji city bulletin · Ruixianghong 65# and up", "baojiPrice");
quote("fuji", "jingchuan", "origin", "2026-10-30", "jin", [2.5,2.8],
  "泾川 · 晚富士 70# 起统货", "Jingchuan · late Fuji 70#+, mixed grade", "jingchuanPrice");
quote("fuji", "liquan", "origin", "2026-09-30", "jin", [1.2,1.3],
  "礼泉 · 晚富士红果 70# 以上", "Liquan · late red Fuji 70# and up", "liquanPrice");
quote("huaniu", "tianshui", "origin", "2026-09-22", "jin", [3.2,3.5],
  "天水 · 拉长花牛 70# 以上统货", "Tianshui · elongated Huaniu 70#+, mixed grade", "huaniuPrice");
quote("gala", "liquan", "origin", "2026-08-05", "jin", [2.2,2.4],
  "礼泉 · 纸袋嘎啦", "Liquan · paper-bagged Gala", "galaPrice");

function priceRange(sample) {
  const factor = {kg: 0.5, jin: 1, "500g": 1}[sample.unit];
  const numbers = sample.values.map(n => n * factor);
  return [Math.min(...numbers), Math.max(...numbers)].map(n => n.toFixed(2)).join("–");
}
function priceSamples(appleId, areas = null) {
  return prices.filter(p => p.apple === appleId &&
    (!areas || (p.area && areas.some(a => a.id === p.area))));
}
if (typeof module !== "undefined") module.exports = {prices, priceRange, priceSamples};
