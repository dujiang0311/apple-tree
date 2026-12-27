"use strict";

// Click targets on a 1200 × 843 reference grid for GS(2021)5448.
// Each entry starts with its background color and the keyboard focus point.
// Extra points help disambiguate distant parts of the same province.
// These are UI targets, not geographic boundary data.
const chinaTargets = {
  beijing: [0,759,341], tianjin: [2,772,358], hebei: [1,742,383, 738,335, 768,305, 795,341, 730,406],
  shanxi: [2,696,396, 710,350, 684,434],
  "inner-mongolia": [0,671,299, 801,158, 816,94, 805,215, 757,258, 821,283, 633,356, 532,328],
  liaoning: [3,854,307, 819,318, 876,298, 841,341],
  jilin: [1,895,248, 854,227, 923,269, 949,255],
  heilongjiang: [2,909,170, 840,76, 870,133, 967,168, 938,220],
  shanghai: [4,859,514], jiangsu: [1,824,486, 846,502, 811,451],
  zhejiang: [0,833,557, 852,538, 838,581], anhui: [2,785,507, 759,468, 804,529],
  fujian: [4,808,622, 839,591, 789,647], jiangxi: [1,756,595, 794,566, 752,639],
  shandong: [0,791,415, 837,387, 760,434], henan: [4,720,469, 747,501, 730,430],
  hubei: [0,715,532, 749,544, 681,514], hunan: [4,689,596, 711,618, 662,604],
  guangdong: [0,736,669, 779,676, 680,709, 668,737], guangxi: [1,627,680, 659,657, 593,685],
  hainan: [4,656,773], chongqing: [3,619,542, 652,524, 594,565],
  sichuan: [4,554,525, 594,502, 552,580, 495,518, 505,602, 465,465],
  guizhou: [2,604,614, 570,621, 634,585], yunnan: [0,508,659, 458,633, 485,688, 501,612, 560,681],
  tibet: [1,251,463, 166,419, 222,506, 331,524, 398,555, 270,398],
  shaanxi: [1,645,450, 648,398, 623,469, 624,488], gansu: [2,464,336, 431,323, 535,376, 570,454, 619,432, 593,477],
  qinghai: [3,440,409, 373,379, 395,453, 516,423],
  ningxia: [4,603,402, 603,380, 604,419], xinjiang: [4,274,267, 342,179, 411,247, 158,290, 265,349],
  taiwan: [2,867,666, 861,685], hongkong: [1,742,708], macau: [2,729,710]
};
const refWidth = 1200, refHeight = 843;

function mapHitTest(img) {
  // Browsers decode this JPEG with different color profiles. Sample the
  // dominant fill in five known interiors instead of hard-coding RGB values.
  const swatches = ["inner-mongolia", "tibet", "heilongjiang", "qinghai", "xinjiang"];
  let pixels, palette;
  function sampleFill(id) {
    const [,x,y] = chinaTargets[id];
    let best = 0, rgb;
    const counts = new Map();
    for (let v = y-10; v <= y+10; v++) {
      for (let u = x-10; u <= x+10; u++) {
        const i = (v*refWidth+u)*4;
        const key = pixels[i]*65536 + pixels[i+1]*256 + pixels[i+2];
        const n = (counts.get(key) || 0) + 1;
        counts.set(key, n);
        if (n > best) {
          best = n;
          rgb = [pixels[i],pixels[i+1],pixels[i+2]];
        }
      }
    }
    return rgb;
  }
  // Only sample the image for hit testing. Reading all 75 MP at once would
  // exceed canvas limits on some tablets. The displayed file is the original.
  function pixelValues() {
    if (pixels !== undefined) return pixels;
    try {
      const canvas = document.createElement("canvas");
      canvas.width = refWidth;
      canvas.height = refHeight;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, refWidth, refHeight);
      pixels = ctx.getImageData(0, 0, refWidth, refHeight).data;
      palette = swatches.map(sampleFill);
      if (new Set(palette.map(String)).size < swatches.length) pixels = undefined;
    } catch { pixels = null; } // file: origins may block pixel reads.
    return pixels;
  }
  return function hit(event) {
    const r = img.getBoundingClientRect();
    const x = Math.round((event.clientX - r.left) * refWidth / r.width);
    const y = Math.round((event.clientY - r.top) * refHeight / r.height);
    if (x >= 990 && y >= 563 || x < 90 || x > 1010 || y < 45 || y > 795 || !img.naturalWidth) return "";
    const small = {hongkong:6, macau:5, beijing:11, tianjin:9, shanghai:9};
    for (const [id,radius] of Object.entries(small)) {
      const [,u,v] = chinaTargets[id];
      if (Math.hypot(x-u, y-v) <= radius) return id;
    }
    const data = pixelValues();
    const votes = swatches.map(() => 0);
    if (data) {
      for (let u = x-5; u <= x+5; u++) {
        for (let v = y-5; v <= y+5; v++) {
          const i = (v*refWidth+u)*4;
          let nearest = -1, distance = 28;
          palette.forEach(([red,green,blue], j) => {
            const d = Math.hypot(data[i]-red, data[i+1]-green, data[i+2]-blue);
            if (d < distance) { nearest = j; distance = d; }
          });
          if (nearest >= 0) votes[nearest] += 1/(1+Math.hypot(u-x,v-y));
        }
      }
    }
    const strength = Math.max(...votes);
    if (data && strength < 2) return "";
    const hue = votes.indexOf(strength);
    let best = "", score = Infinity;
    for (const [id,points] of Object.entries(chinaTargets)) {
      for (let i = 1; i < points.length; i += 2) {
        const distance = Math.hypot(points[i]-x, points[i+1]-y);
        if (small[id] && distance > small[id]*1.85) continue;
        const penalty = data && points[0] !== hue ? Math.min(90, strength*5) : 0;
        if (distance + penalty < score) { best = id; score = distance + penalty; }
      }
    }
    return score < 143 ? best : "";
  };
}

function setupMap(onSelect, nameOf, translateKey) {
  const img = document.querySelector("#map-image");
  const frame = document.querySelector("#map-frame");
  const surface = document.querySelector("#map-surface");
  const figure = document.querySelector("#map-figure");
  const ring = document.querySelector("#map-ring");
  const live = document.querySelector("#map-focus");
  const scale = document.querySelector("#map-scale");
  const zoomIn = document.querySelector("#map-plus");
  const zoomOut = document.querySelector("#map-minus");
  const reset = document.querySelector("#map-reset");
  const expand = document.querySelector("#map-expand");
  const done = document.querySelector("#map-done");
  const status = document.querySelector("#map-status");
  const targets = Object.keys(chinaTargets);
  const hit = mapHitTest(img);
  const levels = [1,2,4,6,8,12,16,24,32];
  let cursor = "", active = "", step = 0, dialog = null;

  function center() {
    return [(frame.scrollLeft + frame.clientWidth/2)/surface.offsetWidth,
      (frame.scrollTop + frame.clientHeight/2)/surface.offsetHeight];
  }
  function point(id) {
    const [,x,y] = chinaTargets[id];
    return [x/refWidth, y/refHeight];
  }
  function pan([u,v]) {
    frame.scrollLeft = u*surface.offsetWidth - frame.clientWidth/2;
    frame.scrollTop = v*surface.offsetHeight - frame.clientHeight/2;
  }
  function zoom(next, anchor) {
    const focus = anchor || (step ? center() : active ? point(active) : [0.56,0.5]);
    step = Math.min(levels.length-1, Math.max(0,next));
    const ratio = levels[step];
    surface.style.width = ratio*100 + "%";
    surface.classList.toggle("zoomed", step > 0);
    scale.textContent = ratio + "×";
    zoomOut.disabled = reset.disabled = !step;
    zoomIn.disabled = step === levels.length-1 || surface.offsetWidth >= 10336;
    pan(focus);
  }
  zoomIn.onclick = () => zoom(step+1);
  zoomOut.onclick = () => zoom(step-1);
  reset.onclick = () => zoom(0);
  function setExpanded(open) {
    const label = translateKey(open ? "collapseMap" : "expandMap");
    expand.querySelector("[data-text]").textContent = label;
    expand.setAttribute("aria-label", label);
    expand.setAttribute("aria-expanded", String(open));
    done.hidden = !open;
  }
  expand.onclick = () => {
    if (dialog) { dialog.close(); return; }
    const anchor = step ? center() : active ? point(active) : [0.56,0.5];
    dialog = document.createElement("dialog");
    dialog.id = "map-dialog";
    dialog.setAttribute("aria-label", translateKey("mapAlt"));
    document.body.append(dialog);
    dialog.append(figure);
    setExpanded(true);
    dialog.showModal();
    // Open at a scale where the province names are legible in one tap.
    const reading = levels.findIndex(n => n * figure.clientWidth >= 4000);
    zoom(Math.max(step, 1, reading), anchor);
    frame.focus({preventScroll:true});
    dialog.onclose = () => {
      document.querySelector("#china-map").prepend(figure);
      dialog.remove();
      dialog = null;
      setExpanded(false);
      zoom(0);
      expand.focus({preventScroll:true});
    };
  };
  done.onclick = () => dialog?.close();
  function mark(id) {
    cursor = id;
    ring.hidden = !id;
    live.textContent = id ? nameOf(id) : "";
    if (!id) return;
    const [u,v] = point(id);
    ring.style.left = u*100 + "%";
    ring.style.top = v*100 + "%";
  }
  // Native overflow handles touch panning. Mouse users can grab the map too.
  let drag = null, moved = false;
  surface.addEventListener("pointerdown", event => {
    moved = false;
    if (!step || event.pointerType !== "mouse" || event.button !== 0) return;
    drag = [event.clientX, event.clientY, frame.scrollLeft, frame.scrollTop];
    surface.setPointerCapture(event.pointerId);
  });
  surface.addEventListener("lostpointercapture", () => { drag = null; });
  surface.addEventListener("pointermove", event => {
    if (drag) {
      const dx = drag[0] - event.clientX, dy = drag[1] - event.clientY;
      if (Math.hypot(dx,dy) > 4) moved = true;
      if (moved) { frame.scrollLeft = drag[2]+dx; frame.scrollTop = drag[3]+dy; }
    } else if (event.pointerType === "mouse") {
      const over = hit(event);
      if (active) live.textContent = nameOf(over || active);
      else mark(over);
    }
  });
  surface.addEventListener("pointerleave", () => mark(active));
  surface.addEventListener("click", event => {
    if (moved) return;
    const id = hit(event);
    if (id) onSelect(id);
  });
  frame.addEventListener("blur", () => mark(active));
  frame.addEventListener("keydown", event => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      if (cursor) onSelect(cursor);
    } else if (["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(event.key)) {
      event.preventDefault();
      const delta = ["ArrowLeft","ArrowUp"].includes(event.key) ? -1 : 1;
      mark(targets[(targets.indexOf(cursor) + delta + targets.length) % targets.length]);
      if (step) pan(point(cursor));
    } else if (["+", "=", "-", "0"].includes(event.key)) {
      event.preventDefault();
      if (event.key === "-" || event.key === "0" || !zoomIn.disabled) zoom(event.key === "0" ? 0 : step + (event.key === "-" ? -1 : 1));
    }
  });
  img.onload = () => { status.hidden = true; };
  img.onerror = () => {
    status.dataset.text = "mapFailed";
    status.textContent = translateKey("mapFailed");
  };
  // Rotation and split-screen resizing must keep the chosen region in view.
  let lastWidth = 0;
  const resize = new ResizeObserver(() => {
    const width = frame.clientWidth;
    if (width && width !== lastWidth && step) zoom(step, active ? point(active) : [0.56,0.5]);
    lastWidth = width;
  });
  resize.observe(frame);
  // Defer the high-resolution file until the China tab is first opened.
  return id => {
    if (!img.hasAttribute("src")) img.src = img.dataset.src;
    const changed = id !== active;
    active = id;
    mark(id);
    if (changed && step) {
      if (id) pan(point(id));
      else zoom(0);
    }
  };
}
if (typeof module !== "undefined") module.exports = chinaTargets;
