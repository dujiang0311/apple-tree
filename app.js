"use strict";

const $ = selector => document.querySelector(selector);
const paths = {
  expand: '<path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5"/>',
  search: '<circle cx="10.6" cy="10.6" r="7.5"/><path d="m16.2 16.2 5 5"/>',
  map: '<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/>',
  globe: '<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4" ry="9.5"/><path d="M2.5 12h19"/>',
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

const languages = [chinese, english];
const preferenceKey = "apple-tree.language";
function languageFor(code) {
  return languages.find(language => language.code === code || language.code.split("-")[0] === code);
}
function getPreference() {
  try { return languageFor(localStorage.getItem(preferenceKey)); }
  catch { return undefined; }
}
const linkedLanguage = languageFor(new URL(location.href).searchParams.get("lang"));
let lang = linkedLanguage || getPreference() || chinese;
let explicitLanguage = Boolean(linkedLanguage);
const findApples = buildSearch(apples, languages, placeGroups);
const field = $("#query");
const colorSelect = $("#color");
const modal = $("#modal");
let selected = "";
let visibleApples = apples;
let resultAreas = null;
let previousFocus = null;
let openedHere = false;
let lastRandom = "";

const byCountry = new Map(countries.map(c => [c.id, c]));
const byProvince = new Map(provinces.map(province => [province.id, province]));
const byArea = new Map(regions.map(area => [area.id, area]));
const placeName = record => record.names[lang.code];
const groupOf = area => byProvince.get(area.province) || byCountry.get(area.country);
let countryId = "", provinceId = "", areaId = "", compareId = "";

function readRegions(params = new URL(location.href).searchParams) {
  const place = params.get("region");
  const area = byArea.get(place);
  provinceId = area?.province || byProvince.get(place)?.id || "";
  areaId = area?.id || "";
  const other = byArea.get(params.get("compare"));
  compareId = area && other && area !== other ? other.id : "";
  countryId = area?.country || (provinceId ? "china" : byCountry.get(place)?.id || "");
}
function selectedAreas() {
  if (!countryId) return null;
  if (areaId) return [byArea.get(areaId), byArea.get(compareId)].filter(Boolean);
  return byProvince.get(provinceId)?.areas || byCountry.get(countryId).areas;
}
function changeRegions(place = "", compare = "", focusArea = false) {
  const url = new URL(location.href);
  if (place) url.searchParams.set("region", place);
  else url.searchParams.delete("region");
  if (compare && place !== compare) url.searchParams.set("compare", compare);
  else url.searchParams.delete("compare");
  if (location.protocol !== "file:") history.replaceState(history.state, "", url);
  readRegions(url.searchParams);
  showRegions();
  render();
  if (focusArea) $(".origins").scrollIntoView({block:"start"});
}
function placeButton(record) {
  return '<button data-place="' + record.id + '">' + placeName(record) + '</button>';
}
function placeOptions(items) {
  return items.map(item => '<option value="' + item.id + '">' + placeName(item) + '</option>').join("");
}
function regionNote(area) {
  const list = area.varieties.map(id => apples.find(apple => apple.id === id));
  return '<section class="region-note"><h3>' + placeName(area) + '<small>' +
    placeName(groupOf(area)) + '</small></h3><p>' + area.notes[lang.code] +
    '</p><div class="local-apples">' + list.map(apple =>
      '<a href="#apple/' + apple.id + '">' + lang.entry(apple).name + '</a>').join("") +
    '</div><div class="sources">' + area.sources.map(reference).join("") + '</div></section>';
}
function pickProvince(id) {
  if (findApples.locations(field.value)) field.value = "";
  changeRegions(id || "china");
}
const markMap = setupMap(pickProvince, id => placeName(byProvince.get(id)), key => lang[key]);
function showMap(current) {
  markMap(provinceId);
  const buttons = $("#province-links");
  if (buttons.lang !== lang.code) {
    buttons.lang = lang.code;
    buttons.innerHTML = provinces.map(placeButton).join("");
  }
  for (const button of buttons.children) {
    const province = byProvince.get(button.dataset.place);
    button.classList.toggle("unlisted", !province.areas.length);
    button.setAttribute("aria-pressed", String(province.id === provinceId));
    button.title = province.areas.length ? placeName(province) : lang.noArea;
  }
  const primary = byArea.get(areaId);
  const areas = primary ? [primary] : current?.areas || china.areas;
  const ids = new Set(areas.flatMap(a => a.varieties));
  const heading = '<h3>' + (current ? placeName(current) : lang.mapAll) +
    (primary ? ' · ' + placeName(primary) : '') + '</h3>';
  $("#map-result").innerHTML = heading + (ids.size
    ? '<p>' + lang.mapSummary(areas.length, ids.size) + '</p>' +
      (current ? '<div class="local-apples">' + apples.filter(a => ids.has(a.id)).map(a =>
        '<a href="#apple/' + a.id + '">' + lang.entry(a).name + '</a>').join("") + '</div>' : '') +
      '<button data-action="results">' + lang.results + icon("arrow") + '</button>'
    : '<p>' + lang.noArea + '</p><small>' + lang.noAreaHelp + '</small>');
}
function showRegions() {
  const domestic = countryId === "china";
  const country = byCountry.get(countryId);
  const current = domestic ? byProvince.get(provinceId) : country;
  $(".origin-toggle").setAttribute("aria-expanded", String(domestic));
  $("#regional").hidden = !country;
  $("#all-world").hidden = !country;
  $("#country").innerHTML = '<option value="">' + lang.allCountries + '</option>' + placeOptions(countries);
  $("#country").value = countryId;
  $("#coverage").textContent = domestic
    ? lang.chinaCoverage(provinces.filter(p => p.areas.length).length, china.areas.length)
    : lang.coverage(countries.length, regions.length);
  $("#popular").innerHTML = [byProvince.get("shaanxi"), ...["japan","usa","new-zealand","italy"].map(id => byCountry.get(id))].map(placeButton).join("");
  $("#popular").hidden = Boolean(country);
  if (!country) return;
  $("#china-map").hidden = !domestic;
  $("#province-label").hidden = !domestic;
  $("#foreign-summary").hidden = domestic;
  if (domestic) {
    showMap(current);
    $("#province").innerHTML = '<option value="">' + lang.allProvinces + '</option>' + placeOptions(provinces);
    $("#province").value = provinceId;
  } else {
    const total = new Set(country.areas.flatMap(a => a.varieties)).size;
    $("#foreign-summary").innerHTML = '<h3>' + placeName(country) + '</h3><span>' +
      lang.mapSummary(country.areas.length, total) + '</span>';
  }
  $("#area").innerHTML = '<option value="">' + (current ? (current.areas.length ? lang.allAreas : lang.noArea) : lang.selectProvince) + '</option>' +
    (current ? placeOptions(current.areas) : "");
  $("#area").disabled = !current?.areas.length;
  $("#area").value = areaId;
  $("#compare-label").hidden = !areaId;
  if (areaId) {
    $("#compare").innerHTML = '<option value="">' + (compareId ? lang.noCompare : lang.chooseCompare) +
      '</option>' + placeGroups.map(group => {
        const items = group.areas.filter(item => item.id !== areaId);
        if (!items.length) return "";
        const label = (group.country === "china" ? lang.mapAll + " · " : "") + placeName(group);
        return '<optgroup label="' + label + '">' + placeOptions(items) + '</optgroup>';
      }).join("");
    $("#compare").value = compareId;
    $("#regional-notes").innerHTML = '<div class="place-notes">' + selectedAreas().map(regionNote).join("") + '</div>';
  } else {
    const list = current?.areas || provinces.filter(p => p.areas.length);
    $("#regional-notes").innerHTML = list.length ? '<p>' + (domestic ? lang.regionGuide : lang.countryGuide) +
      '</p><div class="place-links">' + list.map(placeButton).join("") + '</div>' : "";
  }
}
function showPlaceMatches(query) {
  const matches = findApples.locations(query);
  const box = $("#found-places");
  box.hidden = !matches?.length || Boolean(countryId);
  if (box.hidden) return;
  const parent = groupOf(matches[0]);
  const items = matches.length === china.areas.length && matches.every(a => a.province)
    ? [china, ...provinces.filter(p => p.areas.length)]
    : matches.length === parent.areas.length && matches.every(place => groupOf(place) === parent)
    ? [parent, ...matches] : matches;
  box.innerHTML = '<span>' + lang.examples + '</span>' + items.map(placeButton).join("");
}
$("#country").onchange = event => {
  if (findApples.locations(field.value)) field.value = "";
  changeRegions(event.target.value);
};
$("#province").onchange = event => pickProvince(event.target.value);
$("#area").onchange = event => changeRegions(event.target.value || provinceId || countryId, compareId);
$("#compare").onchange = event => changeRegions(areaId, event.target.value);

function locationLabel(apple) {
  if (!resultAreas) return "";
  const places = resultAreas.filter(area => area.varieties.includes(apple.id));
  const labels = places.slice(0, 2).map(placeName);
  if (places.length > 2) labels.push(lang.more(places.length - 2));
  return '<span class="where">' + icon("map") + labels.join(" · ") + '</span>';
}

function localRecords(apple) {
  const records = regions.filter(record => record.varieties.includes(apple.id));
  if (!records.length) return "";
  return '<details class="growing-areas"><summary>' + lang.growingAreas + ' (' + records.length +
    ')</summary>' + countries.map(country => {
      const list = records.filter(record => record.country === country.id);
      if (!list.length) return "";
      return '<h4>' + placeName(country) + '</h4><div class="place-links">' + list.map(record => {
        const url = '?lang=' + lang.code + '&amp;region=' + record.id + '#guide';
        return '<a href="' + url + '">' + placeName(record) + '</a>';
      }).join("") + '</div>';
    }).join("") + '</details>';
}

function nextLanguage() { return languages[(languages.indexOf(lang) + 1) % languages.length]; }
function languageButton() {
  const next = nextLanguage();
  return '<button class="language" data-action="language" aria-label="' + lang.switchTo(next.label) + '">' +
    icon("globe") + '<span lang="' + next.code + '">' + next.label + '</span></button>';
}

function translate() {
  document.documentElement.lang = lang.code;
  $('meta[name="description"]').content = lang.description;
  document.querySelectorAll("[data-text]").forEach(el => { el.textContent = lang[el.dataset.text]; });
  document.querySelectorAll("[data-aria]").forEach(el => el.setAttribute("aria-label", lang[el.dataset.aria]));
  $(".tools .language").outerHTML = languageButton();
  showRegions();
  document.querySelectorAll('a[href^="./index.html"]').forEach(link => {
    link.href = "./index.html" + (explicitLanguage ? "?lang=" + lang.code : "");
  });
  field.placeholder = lang.placeholder;
  for (const option of colorSelect.options) {
    option.textContent = option.value ? lang.colors[option.value] : lang.allColors;
  }
  $("#filters").innerHTML = ["", ...Object.keys(lang.flavors)].map(key =>
    '<button data-filter="' + key + '">' + (key ? lang.tag(key) : lang.all) + '</button>').join("");
  $(".options").innerHTML = lang.suggestions.map(word =>
    '<button data-query="' + word + '">' + word + '</button>').join("");
}

// Keep old #apple/... links valid. Changing languages replaces only the query parameter.
function syncLanguageLink() {
  const url = new URL(location.href);
  if (location.protocol === "file:" || !explicitLanguage || url.searchParams.get("lang") === lang.code) return;
  url.searchParams.set("lang", lang.code);
  history.replaceState(history.state, "", url);
}
function switchLanguage() {
  const inDialog = modal.open;
  const scroll = modal.scrollTop;
  const recordsOpen = Boolean($(".growing-areas")?.open);
  const focusedCard = previousFocus?.closest(".card")?.hash;
  lang = nextLanguage();
  explicitLanguage = true;
  try { localStorage.setItem(preferenceKey, lang.code); } catch { /* The URL still records the selection. */ }
  syncLanguageLink();
  translate();
  render();
  if (focusedCard) previousFocus = $('.card[href="' + focusedCard + '"]');
  route();
  if (recordsOpen && $(".growing-areas")) $(".growing-areas").open = true;
  if (inDialog) modal.scrollTop = scroll;
  $(inDialog ? "#modal .language" : ".tools .language").focus({preventScroll:true});
}

function painting(apple) {
  const sheet = ["apples", "garden", "world", "harvest", "parks", "north", "europe", "pacific"][Math.floor(apple.paint / 12)];
  const x = apple.paint % 4 * (100 / 3);
  const y = Math.floor((apple.paint % 12) / 4) * 50;
  return '<span class="fruit ' + sheet + '" role="img" aria-label="' + lang.picture(lang.entry(apple).name) + '" style="background-position:' + x + '% ' + y + '%"></span>';
}
function tags(apple) {
  return '<span class="tags">' + apple.tags.map(tag => {
    const tone = /甜/.test(tag) ? "rose" : /香|蜜|软|细|小/.test(tag) ? "gold" : "green";
    return '<span class="' + tone + '">' + lang.tag(tag) + '</span>';
  }).join("") + '</span>';
}
function names(copy, dialog = false) {
  return (dialog ? '<h2 id="dialog-title">' : '<h2>') + copy.name + '</h2><i lang="' +
    copy.subtitleLang + '">' + copy.subtitle + '</i>';
}
// Retail observations lack a growing origin. Only show them in the
// unscoped atlas. Search and the area selectors must use the very same scope.
function updatePriceGuide() {
  const any = resultAreas && visibleApples.some(a => priceSamples(a.id, resultAreas).length);
  $("#price-guide").hidden = !any;
  const panel = $("#map-result");
  panel.querySelector(".map-quote")?.remove();
  const button = panel.querySelector("button");
  if (!button) return;
  button.innerHTML = (any ? lang.jump : lang.results) + icon("arrow");
  if (!any || !provinceId) return;
  const sample = prices.find(p => resultAreas.some(a => a.id === p.area &&
    (areaId ? a.id === areaId : a.province === provinceId)) && visibleApples.some(a => a.id === p.apple));
  if (!sample) return;
  button.insertAdjacentHTML("beforebegin", '<div class="map-quote"><b>' +
    lang.entry(apples.find(a => a.id === sample.apple)).name + ' · ' + priceRange(sample) + lang.priceUnits +
    '</b><span>' + lang.channels[sample.channel] + ' · ' + sample.date + '</span><span>' +
    sample.labels[lang.code] + '</span>' + reference(sample.source) + '</div>');
}
function priceCard(apple) {
  if (!resultAreas) return "";
  const local = priceSamples(apple.id, resultAreas);
  const p = local[0];
  if (!p) return "";
  return '<span class="price compact"><strong>' + priceRange(p) + lang.priceUnits + '</strong><span>' +
    lang.channels[p.channel] + ' · ' + p.date + '</span><span>' + p.labels[lang.code] + '</span>' +
    (local.length > 1 ? '<span>' + lang.priceMore(local.length - 1) + '</span>' : "") + '</span>';
}
function priceDetails(apple) {
  const matches = priceSamples(apple.id, resultAreas);
  if (!matches.length) return "";
  const local = matches.filter(p => p.area);
  const stores = matches.filter(p => p.channel === "retail");
  function rows(samples) {
    return samples.map(p => '<div class="price"><strong>' + priceRange(p) + lang.priceUnits +
      '</strong><span>' + lang.channels[p.channel] + ' · ' + p.date + '</span><span>' + p.labels[lang.code] +
      '</span><span class="sources">' + reference(p.source) + '</span></div>').join("");
  }
  return '<section class="prices"><h3>' + lang.priceTitle + '</h3><p>' + lang.priceGuide + '</p>' +
    (stores.length ? '<h4>' + lang.retailInfo + '</h4>' + rows(stores) : '') +
    (local.length ? '<h4>' + lang.originPrice + '</h4>' + rows(local) : '') + '</section>';
}
function card(apple) {
  const copy = lang.entry(apple);
  return '<a href="#apple/' + apple.id + '" class="card" aria-label="' + lang.view(copy.name) + '">' +
    '<span class="number">No. ' + apple.number + '</span>' + painting(apple) +
    names(copy) + tags(apple) + locationLabel(apple) + priceCard(apple) + '</a>';
}
function render() {
  const query = field.value.trim();
  const color = colorSelect.value;
  showPlaceMatches(query);
  resultAreas = findApples.scope(query, selectedAreas());
  visibleApples = findApples(query, selected, color, selectedAreas());
  updatePriceGuide();
  $("#clear").hidden = !field.value;
  $("#color-name").textContent = lang.colors[color] || lang.color;
  $(".color-select").classList.toggle("chosen", Boolean(color));
  document.querySelectorAll("[data-filter]").forEach(button => {
    button.setAttribute("aria-pressed", String(button.dataset.filter === selected));
  });
  const location = areaId ? selectedAreas().map(placeName).join(" + ") : provinceId ? placeName(byProvince.get(provinceId)) : countryId ? placeName(byCountry.get(countryId)) : "";
  const criteria = [location, query && "“" + query + "”", selected && lang.tag(selected), lang.colors[color]].filter(Boolean);
  $("#active").hidden = !criteria.length;
  $("#active span").textContent = criteria.join("  ·  ");
  $("#count").innerHTML = lang.count(visibleApples.length);
  $("#cards").innerHTML = visibleApples.map(card).join("");
  $("#empty").hidden = visibleApples.length > 0;
  const missing = Boolean(provinceId && !byProvince.get(provinceId).areas.length);
  $("#empty h2").textContent = missing ? lang.noArea : lang.empty;
  $("#empty p").textContent = missing ? lang.noAreaHelp : lang.hint;
  $(".options").hidden = missing;
}
function searchFor(query = "", flavor = "") {
  field.value = query;
  selected = flavor;
  colorSelect.value = "";
  if (countryId) changeRegions();
  else render();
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
  return '<a target="_blank" rel="noopener noreferrer" href="' + link + '">' + lang.reference(source, label) + ' ↗</a>';
}
function harvestNote(apple) {
  if (!apple.region) return "";
  const period = apple.period ? '<div><dt>' + lang.harvest + '</dt><dd>' +
    lang.season(apple.period) + '</dd></div>' : "";
  return '<aside class="harvest-note"><dl><div><dt>' + (apple.id === "qinguan" ? lang.sources : lang.region) + '</dt><dd>' +
    lang.place(apple.region) + '</dd></div>' + period + '</dl>' +
    (period ? '<small>' + lang.seasonNote + '</small>' : "") + '</aside>';
}

function detail(apple) {
  const pool = visibleApples.includes(apple) ? visibleApples : apples;
  const position = pool.indexOf(apple);
  const copy = lang.entry(apple);
  const category = apple.id === "huaniu" ? lang.areaName : apple.id === "fuji" ? lang.family :
    ["pink-lady","jazz","envy","rockit","cosmic-crisp","opal","hoshi-no-kinka","kanzi","rubens","snowsweet","frostbite","zestar","smitten","bravo","sundowner"].includes(apple.id) ? lang.trade : lang.variety;
  const typeRow = '<p class="alias"><b>' + lang.type + '</b>' + category + '</p>';
  const aliasRow = copy.aliases ? '<p class="alias"><b>' + lang.aliases + '</b>' + copy.aliases + '</p>' : "";
  function neighbor(delta) {
    const near = pool[(position + delta + pool.length) % pool.length];
    return '<a href="#apple/' + near.id + '" data-step="' + delta + '">' + icon("arrow") + lang.entry(near).name + '</a>';
  }
  return '<article><div class="detail-top"><div class="illustration">' + painting(apple) +
    '</div><div class="detail-name"><span class="number">No. ' + apple.number + '</span>' +
    names(copy, true) + tags(apple) + '</div></div><div class="body-text">' + typeRow + aliasRow +
    '<h3>' + lang.features + '</h3><p>' + copy.intro + '</p><h3>' + lang.flavor + '</h3><p>' + copy.taste +
    '</p>' + harvestNote(apple) + priceDetails(apple) + localRecords(apple) +
    '<div class="sources">' + lang.sources + ' ' + apple.sources.map(reference).join(" ") + '</div></div>' +
    (pool.length > 1 ? '<div class="pager">' + neighbor(-1) + '<span>' + (position + 1) + ' / ' + pool.length + '</span>' + neighbor(1) + '</div>' : "") +
    '</article>';
}

function guide() {
  return '<article class="info"><div class="kicker">' + icon("sprig") + lang.tasteKicker +
    '</div><h2 id="dialog-title">' + lang.guide + '</h2><p>' + lang.guideIntro + '</p>' +
    Object.entries(lang.flavors).map(([key, text]) => '<button class="flavor-row" data-taste="' + key +
      '"><strong>' + lang.tag(key) + '</strong><span><b>' + text[0] + '</b>' + text[1] +
      '</span>' + icon("arrow") + '</button>').join("") + '</article>';
}

function about() {
  return '<article class="info"><div class="kicker">' + icon("sprig") + lang.kicker +
    '</div><h2 id="dialog-title">' + lang.about + '</h2><p>' + lang.aboutIntro + '</p>' +
    lang.aboutSections(apples.length).map(([title, body]) => '<h3>' + title + '</h3><p>' + body + '</p>').join("") +
    '<div class="sources">' + ["names","aomori","sanrui","wa","ny","mn","cox"].map(reference).join(" ") +
    '</div><a class="source-code" href="https://github.com/dujiang0311/apple-tree" target="_blank" rel="noopener noreferrer">' +
    lang.codeLink + '</a></article>';
}

function route() {
  const page = location.hash.slice(1);
  const apple = apples.find(item => "apple/" + item.id === page);
  $(".menu").setAttribute("aria-expanded", "false");
  $("#navigation").classList.remove("open");
  if (apple || page === "flavors" || page === "about") {
    const title = apple ? lang.entry(apple).name : page === "about" ? lang.about : lang.guide;
    document.title = title + " · " + lang.brand;
    if (!modal.open) previousFocus = document.activeElement;
    modal.innerHTML = '<div class="dialog-tools">' + languageButton() +
      '<button autofocus class="close square" data-action="close" aria-label="' + lang.close + '">' +
      icon("close") + '</button></div>' + (apple ? detail(apple) : page === "flavors" ? guide() : about());
    if (!modal.open) modal.showModal();
    modal.scrollTop = 0;
    $(".close").focus({preventScroll:true});
  } else {
    document.title = lang.title;
    if (modal.open) {
      modal.close();
      modal.replaceChildren();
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
    const url = new URL(location.href);
    url.hash = "";
    history.replaceState(null, "", url);
    route();
  }
}
window.addEventListener("popstate", () => {
  syncLanguageLink();
  const oldSelection = [countryId, provinceId, areaId, compareId].join("/");
  if (location.protocol !== "file:") readRegions();
  if (oldSelection !== [countryId, provinceId, areaId, compareId].join("/")) {
    showRegions();
    render();
  }
  route();
});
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
  if (action.action === "language") switchLanguage();
  else if (action.action === "results") {
    $(".toolbar").scrollIntoView({block:"start"});
    $("#cards").focus({preventScroll:true});
  } else if (action.place && button.closest("#province-links")) pickProvince(action.place);
  else if (action.place) {
    if (findApples.locations(field.value)) field.value = "";
    changeRegions(action.place, "", true);
  } else if (action.action === "origins") changeRegions(countryId === "china" ? "" : "china", "", countryId !== "china");
  else if (action.action === "world") searchFor();
  else if (action.filter !== undefined) {
    selected = selected === action.filter ? "" : action.filter;
    render();
  } else if (action.taste) {
    selected = action.taste;
    field.value = "";
    colorSelect.value = "";
    render();
    modal.addEventListener("close", showResults, {once:true});
    dismiss();
  } else if (action.query) {
    searchFor(action.query);
    showResults();
  } else if (action.action === "random") {
    const group = visibleApples.length ? visibleApples : apples;
    const pool = group.filter(apple => group.length === 1 || apple.id !== lastRandom);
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
readRegions();
translate();
render();
route();
