import { navigate } from "./router.js";
import { Thumb, Tag, ScorePill } from "./components.jsx";
import { fallbackBagColor } from "./bag.js";

// The front door for friends who got the link: what this is, a look at the
// real thing, and the way in. Sample entries are illustrative and labelled.
const SAMPLE = [
  { name: "Kieni AA", roaster: "Coffee Collective · Kenya", roast: "Light", a: 9.0, b: 9.2, qa: "So much cassis", qb: "Like a young Chianti", top: true },
  { name: "Guji Hambela", roaster: "La Cabra · Ethiopia", roast: "Light", a: 8.4, b: 6.6, qa: "Blueberry jam", qb: "Too funky for me" },
];
const IDA = { id: "ida", name: "Ida", color: "#2e6b52" };
const JONAS = { id: "jonas", name: "Jonas", color: "#3f5fc4" };

function SampleCard({ s }) {
  const coffee = { name: s.name, roaster: s.roaster.split(" · ")[0], roast_level: s.roast };
  const split = s.b != null && Math.abs(s.a - s.b) >= 1.5;
  return (
    <div className="tc" aria-hidden="true" style={{ "--bag": fallbackBagColor(coffee) }}>
      <span className="tc-top">
        <Thumb coffee={coffee} size={76} />
        <span className="tc-body">
          <span className="tc-title"><span className="tl-name">{s.name}</span>{split && <Tag>Split</Tag>}{s.top && <Tag tone="top">Top cup</Tag>}</span>
          <span className="tl-sub" style={{ display: "block" }}>{s.roaster}</span>
        </span>
      </span>
      <span className="tc-scores" style={{ "--n": 2 }}>
        <span className="tc-col"><ScorePill person={IDA} name="Ida" value={s.a} /><span className="tc-note">“{s.qa}”</span></span>
        <span className="tc-col"><ScorePill person={JONAS} name="Jonas" value={s.b} /><span className="tc-note">“{s.qb}”</span></span>
      </span>
    </div>
  );
}

function SampleTable() {
  return (
    <figure className="lp-sheet" aria-label="A sample: two friends' scores side by side on each coffee">
      {SAMPLE.map((s) => <SampleCard key={s.name} s={s} />)}
      <figcaption className="lp-cap">Sample entries. Yours will be your crew's own.</figcaption>
    </figure>
  );
}

export default function LandingPage() {
  const go = (path) => (e) => { e.preventDefault(); navigate(path); };
  return (
    <div className="ct lp">
      <header className="lp-top">
        <span className="ct-word">Koffeinkartellet</span>
        <a href="/login" className="lp-signin" onClick={go("/login")}>Sign in</a>
      </header>

      <main className="lp-main">
        <section className="lp-copy">
          <h1>A coffee journal for a few friends.</h1>
          <p className="lp-lede">We log the coffees we brew, put our scores side by side, and settle arguments about natural Ethiopians with actual numbers.</p>
          <div className="lp-cta">
            <a href="/login?invite" className="btn btn-primary lp-btn-main" onClick={go("/login?invite")}>I have an invite</a>
          </div>
        </section>
        <div className="lp-table"><SampleTable /></div>
        <section className="lp-more" aria-label="What it does">
          <dl className="lp-points">
            <div><dt>Score it together</dt><dd>Everyone's score sits next to everyone else's, so you see at a glance where you agree and where you split.</dd></div>
            <div><dt>Check a bag in the café</dt><dd>Snap the label. You see what the crew thought of that roaster, then whether it suits your palate.</dd></div>
            <div><dt>Private by default</dt><dd>Only people with an invite get in. No public reviews, no feed of strangers.</dd></div>
          </dl>
        </section>
      </main>

      <footer className="lp-foot">No invite? Ask whoever sent you the link.</footer>
    </div>
  );
}
