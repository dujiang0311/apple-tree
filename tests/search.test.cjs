const test = require("node:test");
const assert = require("node:assert/strict");
const { apples, references } = require("../orchard.js");
const find = require("../search.js")(apples);

test("图鉴编号、插图和页面标识一一对应，每项均有来源和说明", () => {
  for (const key of ["number", "id", "name", "paint"]) {
    assert.equal(new Set(apples.map(a => a[key])).size, apples.length);
  }
  for (const item of apples) {
    assert.match(item.id, /^[a-z0-9-]+$/);
    assert.ok(item.paint >= 0 && item.paint < 36);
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
