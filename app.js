"use strict";

const $ = selector => document.querySelector(selector);
const paths = {
  search: '<circle cx="10.6" cy="10.6" r="7.5"/><path d="m16.2 16.2 5 5"/>',
  arrow: '<path d="M4 12h16m-6-6 6 6-6 6"/>',
  shuffle: '<path d="M3 6h2c6 0 7 12 13 12h3m-3-3 3 3-3 3M3 18h2c2 0 3-1 4.5-3.5M14.4 9C16 6.5 17 6 19 6h2m-3-3 3 3-3 3"/>',
  sliders: '<path d="M3 7h3m5 0h10M3 17h10m5 0h3"/><circle cx="8.5" cy="7" r="2.4"/><circle cx="15.5" cy="17" r="2.4"/>',
  up: '<path d="M12 20V4m-7 7 7-7 7 7"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
  sprig: '<path fill="currentColor" stroke="none" d="M1 21Q8 10 22 7Q11 10 1 23ZM6 15Q3 10 5 4Q11 8 6 15M10 12Q8 6 15 1Q16 7 10 12M14 9Q16 4 24 6Q21 10 14 9M12 12Q19 9 22 13Q18 16 12 12M6 17Q12 13 16 19Q9 20 6 17"/>'
};
function icon(key) {
  return '<svg viewBox="0 0 24 24" class="icon" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + paths[key] + '</svg>';
}
document.querySelectorAll("[data-icon]").forEach(el => { el.innerHTML = icon(el.dataset.icon); });

const flavors = {
  "脆甜": ["清脆的咬感，甜味更突出。", "试试红富士和蜜脆，留意第一口咬开时的声音和果汁。"],
  "酸甜": ["甜味里有一股明显的酸。", "先尝粉红佳人，再尝国光，感受甜和酸出现的先后。"],
  "绵软": ["果肉松软，轻轻一抿就能散开。", "偏爱这样的质地，可以看看放熟的花牛，或果肉柔嫩的麦金托什。"],
  "浓香": ["切开就能闻到明显的香气。", "从瑞香红或金星开始，闻一闻刚切开的果面，再慢慢咀嚼。"],
  "多汁": ["果肉咬开，汁水涌出来。", "蜜脆和王林都很多汁，前者脆得响亮，后者香甜细密。"]
};

const findApples = buildSearch(apples);
const field = $("#query");
const colorSelect = $("#color");
const modal = $("#modal");
let selected = "";
let visibleApples = apples;
let previousFocus = null;
let openedHere = false;
let lastRandom = "";
const filters = ["", ...Object.keys(flavors)];
$("#filters").innerHTML = filters.map(value => '<button data-filter="' + value + '">' + (value || "全部品种") + '</button>').join("");

function painting(apple) {
  const sheet = ["apples", "garden", "world"][Math.floor(apple.paint / 12)];
  const x = apple.paint % 4 * (100 / 3);
  const y = Math.floor((apple.paint % 12) / 4) * 50;
  return '<span class="fruit ' + sheet + '" role="img" aria-label="' + apple.name + '水彩插图" style="background-position:' + x + '% ' + y + '%"></span>';
}
function tags(apple) {
  return '<span class="tags">' + apple.tags.map(tag => {
    const tone = /甜/.test(tag) ? "rose" : /香|蜜|软|细|小/.test(tag) ? "gold" : "green";
    return '<span class="' + tone + '">' + tag + '</span>';
  }).join("") + '</span>';
}
function card(apple) {
  return '<a href="#apple/' + apple.id + '" class="card" aria-label="查看' + apple.name + '详情">' +
    '<span class="number">No. ' + apple.number + '</span>' + painting(apple) +
    '<h2>' + apple.name + '</h2><i lang="en">' + apple.english + '</i>' + tags(apple) + '</a>';
}
function render() {
  const query = field.value.trim();
  const color = colorSelect.value;
  visibleApples = findApples(query, selected, color);
  $("#clear").hidden = !field.value;
  $("#color-name").textContent = color || "果皮颜色";
  $(".color-select").classList.toggle("chosen", Boolean(color));
  document.querySelectorAll("[data-filter]").forEach(button => {
    button.setAttribute("aria-pressed", String(button.dataset.filter === selected));
  });
  const criteria = [query && "“" + query + "”", selected, color].filter(Boolean);
  $("#active").hidden = !criteria.length;
  $("#active span").textContent = criteria.join("  ·  ");
  $("#count").innerHTML = "共 <b>" + visibleApples.length + "</b> 种";
  $("#cards").innerHTML = visibleApples.map(card).join("");
  $("#empty").hidden = visibleApples.length > 0;
}
function searchFor(query = "", flavor = "") {
  field.value = query;
  selected = flavor;
  colorSelect.value = "";
  render();
}
function showResults() {
  field.blur();
  $("#guide").scrollIntoView({block:"start"});
}
field.addEventListener("input", render);
colorSelect.addEventListener("change", render);
$("#clear").onclick = () => { field.value = ""; render(); field.focus(); };
$("#search").onsubmit = event => { event.preventDefault(); render(); showResults(); };

function reference(key) {
  const [source, entry] = key.split(":");
  const [label, url] = references[source];
  const link = entry ? new URL("/varieties/" + entry + "/", url).href : url;
  return '<a target="_blank" rel="noopener noreferrer" href="' + link + '">' + label + ' ↗</a>';
}
const closeButton = '<button autofocus class="close square" data-action="close" aria-label="关闭">' + icon("close") + '</button>';
function detail(apple) {
  const pool = visibleApples.includes(apple) ? visibleApples : apples;
  const position = pool.indexOf(apple);
  const aliases = apple.aliases.split("、").filter(name => name !== apple.name + "苹果");
  const aliasRow = aliases.length ? '<p class="alias"><b>相关名称</b>' + aliases.join("、") + '</p>' : "";
  function neighbor(delta) {
    const near = pool[(position + delta + pool.length) % pool.length];
    return '<a href="#apple/' + near.id + '" data-step="' + delta + '">' + icon("arrow") + near.name + '</a>';
  }
  return closeButton + '<article><div class="detail-top"><div class="illustration">' + painting(apple) +
    '</div><div class="detail-name"><span class="number">No. ' + apple.number +
    '</span><h2 id="dialog-title">' + apple.name + '</h2><i lang="en">' + apple.english + '</i>' +
    tags(apple) + '</div></div><div class="body-text">' + aliasRow +
    '<h3>品种特点</h3><p>' + apple.intro + '</p><h3>口感与风味</h3><p>' + apple.taste +
    '</p><div class="sources">参考资料 ' + apple.sources.map(reference).join(" ") + '</div></div>' +
    (pool.length > 1 ? '<div class="pager">' + neighbor(-1) + '<span>' + (position + 1) + ' / ' + pool.length + '</span>' + neighbor(1) + '</div>' : "") +
    '</article>';
}
function guide() {
  return closeButton + '<article class="info"><div class="kicker">' + icon("sprig") +
    'Taste Guide</div><h2 id="dialog-title">风味指南</h2><p>选一种你喜欢的口感，看看能找到哪些苹果。</p>' +
    Object.entries(flavors).map(([name, text]) => '<button class="flavor-row" data-taste="' + name + '"><strong>' + name +
      '</strong><span><b>' + text[0] + '</b>' + text[1] + '</span>' + icon("arrow") + '</button>').join("") + '</article>';
}
function about() {
  return closeButton + '<article class="info"><div class="kicker">' + icon("sprig") +
    'The Apple Atlas</div><h2 id="dialog-title">关于苹果树</h2><p>苹果树是一本可以搜索的中文水彩图鉴。遇到一个陌生的名字，或只是想找一颗脆甜的苹果，都可以从这里开始。</p>' +
    '<h3>一个苹果，几个名字？</h3><p>图鉴收录 ' + apples.length + ' 个条目，涵盖栽培品种、品种系和常见的商品名、产区名称。比如黄元帅和金冠指同一品种，天水花牛则包含多个元帅系品种。</p>' +
    '<h3>怎么查找</h3><p>可输入中英文名、别名或口感。多个词用空格分开，例如“富士 多汁”。风味和果皮颜色可以同时筛选。检索在浏览器内完成。</p>' +
    '<h3>资料与插图</h3><p>每个条目下方都列出参考资料。风味词是日常描述，实际口感会随成熟度和储存时间而变化。水彩插图由 AI 生成，仅供辨认外观时参考。</p>' +
    '<div class="sources">' + ["names","aomori","sanrui","wa","ny"].map(reference).join(" ") +
    '</div><a class="source-code" href="https://github.com/dujiang0311/apple-tree" target="_blank" rel="noopener noreferrer">在 GitHub 查看源码 ↗</a></article>';
}
function route() {
  const page = location.hash.slice(1);
  const apple = apples.find(item => "apple/" + item.id === page);
  $(".menu").setAttribute("aria-expanded", "false");
  $("#navigation").classList.remove("open");
  if (apple || page === "flavors" || page === "about") {
    const title = apple ? apple.name : page === "about" ? "关于苹果树" : "风味指南";
    document.title = title + " · 苹果树";
    if (!modal.open) previousFocus = document.activeElement;
    modal.innerHTML = apple ? detail(apple) : page === "flavors" ? guide() : about();
    if (!modal.open) modal.showModal();
    modal.scrollTop = 0;
    $(".close").focus({preventScroll:true});
  } else {
    document.title = "苹果树 · 苹果品种图鉴";
    if (modal.open) {
      modal.close();
      if (previousFocus?.isConnected) previousFocus.focus({preventScroll:true});
    }
    openedHere = false;
  }
}
function openPage(hash) {
  if (modal.open) {
    history.replaceState(null, "", hash);
  } else {
    openedHere = true;
    history.pushState(null, "", hash);
  }
  route();
}
function dismiss() {
  if (openedHere) history.back();
  else {
    history.replaceState(null, "", location.pathname + location.search);
    route();
  }
}
window.addEventListener("popstate", route);
modal.addEventListener("cancel", event => { event.preventDefault(); dismiss(); });
modal.addEventListener("click", event => {
  if (event.target !== modal) return;
  const r = modal.getBoundingClientRect();
  if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dismiss();
});
function toggleMenu(show) {
  $(".menu").setAttribute("aria-expanded", String(show));
  $("#navigation").classList.toggle("open", show);
}
document.addEventListener("click", event => {
  const button = event.target.closest("button, a");
  if (!event.target.closest(".menu")) toggleMenu(false);
  if (!button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  if (button.matches('a[href^="#"]:not(.skip)')) {
    event.preventDefault();
    openPage(button.hash);
    return;
  }
  const action = button.dataset;
  if (action.filter !== undefined) {
    selected = selected === action.filter ? "" : action.filter;
    if (!action.filter) colorSelect.value = "";
    render();
  } else if (action.taste) {
    searchFor("", action.taste);
    modal.addEventListener("close", showResults, {once:true});
    dismiss();
  } else if (action.query) {
    searchFor(action.query);
    showResults();
  } else if (action.action === "random") {
    const pool = apples.filter(apple => apple.id !== lastRandom);
    lastRandom = pool[Math.floor(Math.random() * pool.length)].id;
    openPage("#apple/" + lastRandom);
  } else if (action.action === "menu") toggleMenu(!$("#navigation").classList.contains("open"));
  else if (action.action === "reset") searchFor();
  else if (action.action === "close") dismiss();
  else if (action.action === "top") window.scrollTo({top:0});
});
document.addEventListener("keydown", event => {
  if (!modal.open && event.key === "Escape") toggleMenu(false);
  if (!modal.open || event.altKey || event.ctrlKey || event.metaKey) return;
  if (event.key === "ArrowRight") $('[data-step="1"]')?.click();
  if (event.key === "ArrowLeft") $('[data-step="-1"]')?.click();
});
function toggleBackToTop() { $(".to-top").hidden = window.scrollY < 650; }
window.addEventListener("scroll", toggleBackToTop, {passive:true});
toggleBackToTop();
render();
route();
