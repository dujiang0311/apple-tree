"use strict";

// Interaction coordinates on the original 800 × 604 standard map (GS(2016)2923).
// These are click targets, not geographic boundaries. The visible JPEG is untouched.
// The leading coordinate also positions the keyboard focus ring.
const chinaTargets = {
  beijing: [0,507,249], tianjin: [2,516,261], hebei: [1,492,278, 489,239, 517,224, 531,245, 482,300],
  shanxi: [2,456,300, 465,261, 448,321],
  "inner-mongolia": [0,442,224, 548,104, 549,55, 554,157, 546,196, 504,195, 414,258, 355,245, 311,223],
  liaoning: [3,572,228, 553,219, 592,217, 583,245],
  jilin: [1,608,183, 571,165, 620,196, 646,183],
  heilongjiang: [2,620,115, 576,47, 596,94, 659,133, 639,157],
  shanghai: [0,575,385], jiangsu: [1,546,357, 573,375, 537,341],
  zhejiang: [0,556,419, 578,401, 554,439], anhui: [2,518,379, 504,353, 532,397],
  fujian: [4,541,474, 558,453, 535,495], jiangxi: [1,506,454, 525,428, 505,482],
  shandong: [0,531,311, 563,290, 501,329], henan: [4,472,353, 496,381, 485,325],
  hubei: [0,467,394, 493,407, 433,383], hunan: [4,455,449, 475,465, 436,455],
  guangdong: [0,491,511, 521,510, 450,539, 432,553], guangxi: [1,403,519, 430,493, 382,511],
  hainan: [4,423,583], chongqing: [3,399,405, 418,395, 389,424],
  sichuan: [4,361,397, 388,382, 360,428, 314,391, 328,445, 281,353],
  guizhou: [2,391,465, 365,465, 409,447], yunnan: [0,322,498, 275,483, 306,520, 310,460, 363,509],
  tibet: [1,135,350, 65,316, 203,408, 250,401, 163,302],
  shaanxi: [1,418,345, 424,292, 403,350, 409,365], gansu: [2,309,254, 260,230, 350,278, 369,340, 402,319, 382,361],
  qinghai: [3,261,301, 214,275, 233,341, 314,316],
  ningxia: [4,381,301, 385,285, 381,316], xinjiang: [4,142,210, 187,121, 234,180, 62,220, 140,263],
  taiwan: [2,588,498, 585,517], hongkong: [2,483,531], macau: [2,474,533]
};

function setupMap(onSelect, nameOf) {
  const img = document.querySelector("#map-image");
  const surface = document.querySelector("#map-surface");
  const ring = document.querySelector("#map-ring");
  const live = document.querySelector("#map-focus");
  const targets = Object.keys(chinaTargets);
  const palette = [[255,254,216],[249,200,222],[198,228,212],[199,205,231],[251,225,192]];
  let cursor = "", active = "", pixels;

  // Read the background tint under the pointer to distinguish the two sides
  // of a border, even on a label. No map tiles, edited images or remote API.
  function pixelValues() {
    if (pixels !== undefined) return pixels;
    try {
      const canvas = document.createElement("canvas");
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0);
      pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    } catch { pixels = null; } // file: can forbid reading pixels. Use the tap targets.
    return pixels;
  }
  function hit(event) {
    const r = img.getBoundingClientRect();
    const x = Math.round((event.clientX - r.left) * 800 / r.width);
    const y = Math.round((event.clientY - r.top) * 604 / r.height);
    if (x >= 680 && y >= 423 || !img.naturalWidth) return "";
    const small = {hongkong:5, macau:5, beijing:8, tianjin:7, shanghai:7};
    for (const [id,radius] of Object.entries(small)) {
      const [,u,v] = chinaTargets[id];
      if (Math.hypot(x-u, y-v) <= radius) return id;
    }
    const data = pixelValues();
    const votes = palette.map(() => 0);
    if (data) {
      for (let u = Math.max(0,x-5); u <= Math.min(799,x+5); u++) {
        for (let v = Math.max(0,y-5); v <= Math.min(603,y+5); v++) {
          const i = (v*800+u)*4;
          let nearest = -1, distance = 29;
          palette.forEach(([red,green,blue], j) => {
            const d = Math.hypot(data[i]-red, data[i+1]-green, data[i+2]-blue);
            if (d < distance) { nearest = j; distance = d; }
          });
          if (nearest >= 0) votes[nearest] += 1/(1+Math.hypot(u-x,v-y));
        }
      }
    }
    const strength = Math.max(...votes);
    if (data && strength < 1.5) return "";
    const hue = votes.indexOf(strength);
    let best = "", score = Infinity;
    for (const [id,points] of Object.entries(chinaTargets)) {
      if (small[id]) continue;
      for (let i = 1; i < points.length; i += 2) {
        const distance = Math.hypot(points[i]-x, points[i+1]-y);
        const penalty = data && points[0] !== hue ? Math.min(65, strength*4) : 0;
        if (distance + penalty < score) { best = id; score = distance + penalty; }
      }
    }
    return score < 90 ? best : "";
  }

  function mark(id) {
    cursor = id;
    ring.hidden = !id;
    live.textContent = id ? nameOf(id) : "";
    if (!id) return;
    const [,x,y] = chinaTargets[id];
    ring.style.left = x/8 + "%";
    ring.style.top = y/6.04 + "%";
  }
  surface.addEventListener("click", event => {
    const id = hit(event);
    if (id) onSelect(id);
  });
  surface.addEventListener("pointermove", event => {
    if (event.pointerType === "mouse") mark(hit(event) || active);
  });
  surface.addEventListener("pointerleave", () => mark(active));
  surface.addEventListener("blur", () => mark(active));
  surface.addEventListener("keydown", event => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      if (cursor) onSelect(cursor);
    } else if (["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(event.key)) {
      event.preventDefault();
      const delta = ["ArrowLeft","ArrowUp"].includes(event.key) ? -1 : 1;
      mark(targets[(targets.indexOf(cursor) + delta + targets.length) % targets.length]);
    }
  });
  return id => { active = id; mark(id); };
}
if (typeof module !== "undefined") module.exports = chinaTargets;
