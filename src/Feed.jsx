import { useState, useEffect, useMemo } from "react";
import { useMediaQuery } from "./useMediaQuery.js";
import { useAuth } from "./auth.jsx";
import { useNav } from "./nav.jsx";
import { Thumb, Tag, ScorePill, Empty, Icon, Slip } from "./components.jsx";
import { useBagColor } from "./bag.js";
import { PourOverArt } from "./art.jsx";
import { listTastingsExpanded, coffeeImageUrl } from "./data.js";
import { timelineEntries, topCoffeeId, spread, SPLIT_AT, firstName, fmtDate, tastingDate } from "./marks.js";

const FRESH_MS = 90 * 1000;
const PAGE = 6; // headings shown before "Show older"

// Whose scores show: the household, or — before there is one — everyone
// whose scores are visible, me first.
function usePeople(crew, tastings, me) {
  return useMemo(() => {
    if (crew?.members?.length > 1) return crew.members;
    const seen = new Map();
    if (me) seen.set(me.id, me);
    (tastings || []).forEach((t) => { const u = t.expand?.user; if (u && !seen.has(u.id)) seen.set(u.id, u); });
    return [...seen.values()];
  }, [crew, tastings, me]);
}

function SkeletonRows() {
  return (
    <div aria-busy="true" aria-label="Loading" style={{ padding: "18px var(--gut)" }}>
      {[0, 1, 2].map((i) => (
        <div key={i} style={{ display: "flex", gap: 14, alignItems: "center", marginBottom: 22 }}>
          <div className="sk" style={{ width: 84, height: 84, borderRadius: 22 }} />
          <div style={{ flex: 1 }}>
            <div className="sk" style={{ height: 16, width: "55%", marginBottom: 8 }} />
            <div className="sk" style={{ height: 12, width: "35%" }} />
          </div>
        </div>
      ))}
    </div>
  );
}

function noteFor(entry, uid) {
  return entry.notes.find((n) => n.user === uid)?.text || "";
}

// Short enough to sit beside a score; cut at a word with a visible ellipsis.
export function clip(text, max = 64) {
  const t = String(text || "").replace(/\s+/g, " ").trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max);
  return `${cut.slice(0, Math.max(cut.lastIndexOf(" "), max - 12)).replace(/[\s,.;:–-]+$/, "")}…`;
}

// One coffee in a span: the bag photo leads, then the crew's scores as pills,
// each with that person's note under it. Someone who scored it earlier shows
// their earlier score muted; someone who hasn't, an empty pill.
function Card({ entry, people, me, top, onOpen, history, clipAt }) {
  const c = entry.coffee;
  const scored = people.filter((p) => entry.scores[p.id] != null);
  const values = scored.map((p) => entry.scores[p.id]);
  const split = values.length > 1 && spread(values) >= SPLIT_AT;
  const fresh = Date.now() - entry.latest.getTime() < FRESH_MS;
  const many = people.length > 2;
  // Big crews show who scored it; pairs always show both sides.
  const shown = many ? scored : people;
  const meta = [c.roaster, c.origin].filter(Boolean).join(" · ");
  const bag = useBagColor(c, c.image ? coffeeImageUrl(c, "100x100") : "");
  const label = `${c.name}${c.roaster ? ` by ${c.roaster}` : ""}. ${scored.map((p) => `${firstName(p)} ${entry.scores[p.id].toFixed(1)}`).join(", ") || "No scores in this span"}${split ? ". You split on this one" : ""}${top ? ". Top cup" : ""}`;
  return (
    <button type="button" className="tc" style={{ "--bag": bag }} onClick={() => onOpen(c)} aria-label={label}>
      <span className="tc-top">
        <Thumb coffee={c} size={84} img={coffeeImageUrl(c, "300x300")} />
        <span className="tc-body">
          <span className="tc-title"><span className="tl-name">{c.name}</span>{split && <Tag>Split</Tag>}{top && <Tag tone="top">Top cup</Tag>}</span>
          {meta && <span className="tl-sub" style={{ display: "block" }}>{meta}</span>}
        </span>
      </span>
      <span className={`tc-scores${many ? " many" : ""}`} style={{ "--n": Math.max(1, shown.length) }}>
        {shown.map((p) => {
          const s = entry.scores[p.id];
          const name = p.id === me && people.length > 1 ? "You" : firstName(p);
          if (s == null) {
            const mine = history?.[c.id]?.[p.id] || [];
            const before = mine.find((x) => x.date < entry.latest);
            return <span key={p.id} className="tc-col"><ScorePill person={p} name={name} value={before ? before.score : null} earlier={before ? fmtDate(before.date) : null} /></span>;
          }
          const note = noteFor(entry, p.id);
          return (
            <span key={p.id} className="tc-col">
              <ScorePill person={p} name={name} value={s} count={entry.counts[p.id]} fresh={fresh} />
              {note && <span className="tc-note">“{clip(note, clipAt)}{"\u2060"}”</span>}
            </span>
          );
        })}
      </span>
    </button>
  );
}

export default function Timeline() {
  const { user } = useAuth();
  const { openCoffee, openScan, addCoffee, dataVersion, crew } = useNav();
  const [tastings, setTastings] = useState(null);
  const [error, setError] = useState(false);
  const [shown, setShown] = useState(PAGE);
  const clipAt = useMediaQuery("(min-width: 640px)") ? 140 : 70;

  useEffect(() => {
    listTastingsExpanded().then((t) => { setTastings(t); setError(false); }).catch(() => { setTastings([]); setError(true); });
  }, [dataVersion]);

  const people = usePeople(crew, tastings, user);
  const ids = useMemo(() => new Set(people.map((p) => p.id)), [people]);
  const mine = useMemo(() => (tastings || []).filter((t) => ids.has(t.user)), [tastings, ids]);
  const groups = useMemo(() => timelineEntries(mine), [mine]);
  const top = useMemo(() => topCoffeeId(mine), [mine]);
  // Every member's scores per coffee, newest first, for "scored earlier" lanes.
  const history = useMemo(() => {
    const h = {};
    mine.forEach((t) => { ((h[t.coffee] ||= {})[t.user] ||= []).push({ date: tastingDate(t), score: Number(t.score) }); });
    Object.values(h).forEach((byU) => Object.values(byU).forEach((l) => l.sort((x, y) => y.date - x.date)));
    return h;
  }, [mine]);

  if (tastings === null) return <SkeletonRows />;
  if (error) return <div style={{ padding: "24px var(--gut)" }}><Slip>Couldn't load your coffees. Check your connection and reload the page.</Slip></div>;
  if (!groups.length) {
    return (
      <Empty art={<PourOverArt />} title="Nothing here yet" body={people.length > 1 ? "Scan a bag in a café or add one you're brewing, then score it. Everyone's scores land here, side by side." : "Scan a bag in a café or add one you're brewing, then score it."}>
        <button type="button" className="btn btn-red" onClick={openScan}><Icon name="camera" />Scan a bag</button>
        <button type="button" className="btn btn-line" onClick={addCoffee}><Icon name="plus" />Add a coffee</button>
      </Empty>
    );
  }

  const visible = groups.slice(0, shown);

  return (
    <div className="tl">
      {visible.map((g) => (
        <section key={g.key} aria-label={g.label}>
          <h2 className="tl-wk">{g.label}</h2>
          <div className="tl-list">
            {g.entries.map((e) => <Card key={e.coffee.id} entry={e} people={people} me={user?.id} top={e.coffee.id === top} onOpen={openCoffee} history={history} clipAt={clipAt} />)}
          </div>
        </section>
      ))}
      {groups.length > shown && (
        <div className="tl-more"><button type="button" className="btn btn-line" onClick={() => setShown((n) => n + PAGE)}>Show older</button></div>
      )}
      {people.length === 1 && (
        <p className="tl-solo">It's just you for now. When someone joins your household, their scores sit beside yours.</p>
      )}
    </div>
  );
}

