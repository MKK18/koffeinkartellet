// A coffee's own colour: sampled from its bag photo when there is one, else a
// stable pick per roaster, so one roaster's bags always look alike.
import { useEffect, useState } from "react";

// Bag stock colours: kraft, sage, blush, butter, sky, terracotta, forest,
// plum, charcoal, chalk. What specialty bags are actually printed on.
export const BAG_COLORS = ["#c9a47a", "#9db8a0", "#e6b0a0", "#ecd07a", "#a9c4dd", "#d98a5f", "#4f7a62", "#8a5a7c", "#3b3531", "#ece6dc"];
export const BAG_SHAPES = ["pouch", "box", "tin"];

function hash(s) {
  let h = 0;
  for (const ch of String(s || "")) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return h;
}
const roasterKey = (c) => (c?.roaster || c?.name || "").trim().toLowerCase();
export const bagShape = (c) => BAG_SHAPES[hash(roasterKey(c)) % BAG_SHAPES.length];
export const fallbackBagColor = (c) => BAG_COLORS[hash(roasterKey(c) + "·") % BAG_COLORS.length];

// ── Sampling ──────────────────────────────────────────────────────────────
const toHex = (r, g, b) => "#" + [r, g, b].map((v) => Math.round(v).toString(16).padStart(2, "0")).join("");
function hsl(r, g, b) {
  r /= 255; g /= 255; b /= 255;
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2;
  const s = mx === mn ? 0 : l > 0.5 ? (mx - mn) / (2 - mx - mn) : (mx - mn) / (mx + mn);
  return { s, l };
}
// The bag's dominant colour: bucket the pixels, favour saturated buckets,
// ignore glare and deep shadow unless that is all there is.
function dominant(data) {
  const buckets = new Map();
  for (let i = 0; i < data.length; i += 4) {
    if (data[i + 3] < 200) continue;
    const r = data[i], g = data[i + 1], b = data[i + 2];
    const key = ((r >> 4) << 8) | ((g >> 4) << 4) | (b >> 4);
    const e = buckets.get(key) || { n: 0, r: 0, g: 0, b: 0 };
    e.n++; e.r += r; e.g += g; e.b += b;
    buckets.set(key, e);
  }
  let best = null, bestScore = -1, all = null;
  for (const e of buckets.values()) {
    const r = e.r / e.n, g = e.g / e.n, b = e.b / e.n;
    const { s, l } = hsl(r, g, b);
    if (!all || e.n > all.n) all = { n: e.n, r, g, b };
    if (l > 0.93 || l < 0.08) continue;
    const score = e.n * (0.25 + s);
    if (score > bestScore) { bestScore = score; best = { r, g, b }; }
  }
  const c = best || all;
  return c ? toHex(c.r, c.g, c.b) : null;
}

const KEY = "kk.bagcolor.v1";
let cache;
function load() {
  if (cache) return cache;
  try { cache = JSON.parse(localStorage.getItem(KEY) || "{}"); } catch { cache = {}; }
  return cache;
}
function save(k, v) {
  load()[k] = v;
  try { localStorage.setItem(KEY, JSON.stringify(cache)); } catch { /* private mode */ }
}
const pending = new Map();

function sample(url) {
  if (pending.has(url)) return pending.get(url);
  const p = new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.decoding = "async";
    img.onload = () => {
      try {
        const cv = document.createElement("canvas");
        cv.width = 40; cv.height = 40;
        const ctx = cv.getContext("2d", { willReadFrequently: true });
        // The middle of the frame: the bag, not the counter it stands on.
        const w = img.naturalWidth, h = img.naturalHeight;
        ctx.drawImage(img, w * 0.2, h * 0.15, w * 0.6, h * 0.7, 0, 0, 40, 40);
        resolve(dominant(ctx.getImageData(0, 0, 40, 40).data));
      } catch { resolve(null); }
    };
    img.onerror = () => resolve(null);
    img.src = url;
  });
  pending.set(url, p);
  return p;
}

// `url` is a small thumb of the bag photo (or "" when there is none).
export function useBagColor(coffee, url) {
  const key = url ? `${coffee?.id}:${coffee?.image}` : null;
  const [color, setColor] = useState(() => (key && load()[key]) || null);
  useEffect(() => {
    if (!key) { setColor(null); return; }
    const hit = load()[key];
    if (hit) { setColor(hit); return; }
    let alive = true;
    sample(url).then((c) => { if (c) save(key, c); if (alive) setColor(c); });
    return () => { alive = false; };
  }, [key, url]);
  return color || fallbackBagColor(coffee);
}
