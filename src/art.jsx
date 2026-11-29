// Drawn artwork, one style throughout: flat fills from the app's colours,
// one espresso line weight, round joins. Bags for coffees without a photo,
// and a few spot illustrations for empty and waiting states.
import { bagShape } from "./bag.js";

const INK = "#2b2520";
const PAPER = "#fffaf3";
const line = { stroke: INK, strokeWidth: 2.4, strokeLinecap: "round", strokeLinejoin: "round" };
const shade = (c, amt = 22) => `color-mix(in srgb, ${c} ${100 - amt}%, #2b2520)`;

function monogram(c) {
  const src = (c?.roaster || c?.name || "").replace(/\b(coffee\s+)?roast(ers?|ery|ing)\b|\bkaffe(rosteri)?\b|\bco\.?$/gi, " ").trim();
  const words = src.split(/\s+/).filter((w) => /[a-z0-9]/i.test(w));
  if (words.length > 1) return (words[0][0] + words[1][0]).toUpperCase();
  const w = words[0] || "?";
  return (w.length <= 3 ? w : w.slice(0, 2)).toUpperCase();
}

// A coffee bag in the roaster's shape and colour, with a small label.
export function BagArt({ coffee, color, title }) {
  const shape = bagShape(coffee);
  const dark = shade(color);
  return (
    <svg viewBox="15 9 70 82" width="100%" height="100%" aria-hidden={title ? undefined : true} role={title ? "img" : undefined} aria-label={title}>
      {shape === "pouch" && <>
        <path d="M27 22H73V78Q73 86 65 86H35Q27 86 27 78Z" fill={color} {...line} />
        <path d="M27 22H73V30H27Z" fill={dark} {...line} />
        <path d="M32 82Q50 76 68 82" fill="none" {...line} strokeWidth="1.6" opacity=".55" />
      </>}
      {shape === "box" && <>
        <path d="M30 30H70L73 87H27Z" fill={color} {...line} />
        <path d="M36 31 34 86M64 31 66 86" fill="none" {...line} strokeWidth="1.6" opacity=".45" />
        <path d="M30 30 33 15H67L70 30Z" fill={dark} {...line} />
      </>}
      {shape === "tin" && <>
        <path d="M26 28H74V84Q74 87 71 87H29Q26 87 26 84Z" fill={color} {...line} />
        <path d="M27 17H73V28H27Z" fill={dark} {...line} />
        <rect x="19" y="20" width="62" height="5" rx="2.5" fill="#c9c1b6" {...line} strokeWidth="2" />
      </>}
      <rect x="36.5" y="43" width="27" height="27" rx="3" fill={PAPER} {...line} strokeWidth="1.8" />
      <text x="50" y="57.5" textAnchor="middle" fontFamily="Nunito, sans-serif" fontWeight="900" fontSize="11" fill={INK}>{monogram(coffee)}</text>
      <rect x="41" y="61.5" width="18" height="2.4" rx="1.2" fill={INK} opacity=".3" />
      <rect x="44" y="65.5" width="12" height="2.4" rx="1.2" fill={INK} opacity=".3" />
    </svg>
  );
}

// ── Spot illustrations (160 × 120) ────────────────────────────────────────
function Spot({ children, label, size = 160 }) {
  return (
    <svg viewBox="0 0 160 120" width={size} height={size * 0.75} role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true} style={{ display: "block", margin: "0 auto", overflow: "visible" }}>
      {children}
    </svg>
  );
}
const Saucer = ({ cx = 80, y = 101, rx = 34 }) => <ellipse cx={cx} cy={y} rx={rx} ry="6" fill="#e6ddd0" {...line} />;
function Cup({ x = 58, y = 66, w = 44, fill = "#fde9e1", coffee = true }) {
  const r = x + w;
  return (
    <>
      <path d={`M${r} ${y + 6}h5a8 8 0 0 1 0 16h-6`} fill="none" {...line} />
      <path d={`M${x} ${y}H${r}V${y + 18}Q${r} ${y + 33} ${r - 15} ${y + 33}H${x + 15}Q${x} ${y + 33} ${x} ${y + 18}Z`} fill={fill} {...line} />
      {coffee && <ellipse cx={x + w / 2} cy={y + 1} rx={w / 2 - 3} ry="3" fill="#6b4a35" />}
    </>
  );
}

// Empty Home: a pour-over dripping into a cup.
export function PourOverArt(props) {
  return (
    <Spot {...props}>
      <Saucer />
      <Cup />
      <path d="M80 60v4" {...line} stroke="#6b4a35" strokeWidth="3" />
      <path d="M50 28H110L92 56H68Z" fill="#fff" {...line} />
      <path d="M46 24H114" {...line} strokeWidth="3" />
      <path d="M68 33 74 50M80 33v18M92 33 86 50" fill="none" {...line} strokeWidth="1.6" opacity=".4" />
      <path d="M68 56H92V61H68Z" fill="#e6ddd0" {...line} />
      <path d="M124 18c-4 5 4 8 0 13M134 26c-4 5 4 8 0 13" fill="none" {...line} strokeWidth="2" opacity=".35" />
    </Spot>
  );
}

// Empty want-to-try: a bag with a heart tag.
export function WantArt(props) {
  return (
    <Spot {...props}>
      <ellipse cx="80" cy="106" rx="40" ry="5" fill="#e6ddd0" />
      <g transform="translate(30 4)"><svg width="100" height="100" viewBox="0 0 100 100" overflow="visible">
        <path d="M27 22H73V78Q73 86 65 86H35Q27 86 27 78Z" fill="#9db8a0" {...line} />
        <path d="M27 22H73V30H27Z" fill={shade("#9db8a0")} {...line} />
        <rect x="36.5" y="43" width="27" height="27" rx="3" fill={PAPER} {...line} strokeWidth="1.8" />
        <rect x="41" y="52" width="18" height="2.4" rx="1.2" fill={INK} opacity=".3" />
        <rect x="44" y="57" width="12" height="2.4" rx="1.2" fill={INK} opacity=".3" />
      </svg></g>
      <path d="M103 34q10 6 14 16" fill="none" {...line} strokeWidth="1.8" />
      <path d="M118 66s-15-8.6-15-19a7.6 7.6 0 0 1 15-2.6 7.6 7.6 0 0 1 15 2.6c0 10.4-15 19-15 19z" fill="#d1411a" {...line} />
    </Spot>
  );
}

// Scan, while reading: a phone held over a bag, a scan line across it.
export function ScanArt(props) {
  return (
    <Spot {...props}>
      <path d="M44 46H82V104H44Z" fill="#c9a47a" {...line} />
      <path d="M44 46 47 34H79L82 46Z" fill={shade("#c9a47a")} {...line} />
      <rect x="53" y="62" width="20" height="18" rx="2" fill={PAPER} {...line} strokeWidth="1.8" />
      <rect x="74" y="14" width="50" height="92" rx="9" fill="#fff" {...line} transform="rotate(10 99 60)" />
      <g transform="rotate(10 99 60)">
        <rect x="80" y="24" width="38" height="66" rx="3" fill="#f4efe8" />
        <path d="M80 54H118" stroke="#d1411a" strokeWidth="3" strokeLinecap="round" />
        <circle cx="99" cy="97" r="3" fill={INK} opacity=".25" />
      </g>
    </Spot>
  );
}

// Nothing here: an empty cup on its saucer.
export function EmptyCupArt(props) {
  return (
    <Spot {...props}>
      <Saucer />
      <Cup coffee={false} fill="#fff" />
      <ellipse cx="80" cy="67" rx="19" ry="3" fill="#f0e9df" />
      <path d="M72 40c-4 5 4 8 0 13M86 34c-4 5 4 8 0 13" fill="none" {...line} strokeWidth="2" opacity=".25" />
    </Spot>
  );
}
