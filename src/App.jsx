import React, { useState, useMemo } from "react";

/**
 * Fox PNR Re-Ranker Studio
 *
 * Built as a portfolio piece for an SPM application to Fox Corp's
 * Personalization & Recommendations team.
 *
 * SELF-CONTAINED: all styles are inline or in the <style> block below.
 * Drop into any React project (Vite/CRA/Next), no Tailwind, no CSS vars
 * required. Just `import RerankerStudio from "./RerankerStudio"` and
 * render <RerankerStudio />.
 *
 * All data is simulated. Assumptions are in the Methodology tab.
 */

// ---------- design tokens ---------------------------------------------------

const T = {
  bg: "#FAFAF7",
  surface: "#FFFFFF",
  surface2: "#F1EFE8",
  border: "rgba(0,0,0,0.10)",
  border2: "rgba(0,0,0,0.18)",
  text: "#1A1A1A",
  textMuted: "#5F5E5A",
  textDim: "#888780",
  info: "#185FA5",
  infoBg: "#E6F1FB",
  success: "#0F6E56",
  danger: "#A32D2D",
  dangerBg: "#FCEBEB",
  radiusMd: 8,
  radiusLg: 12,
  fontSans: '-apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, "Helvetica Neue", Arial, sans-serif',
  fontMono: '"SF Mono", "JetBrains Mono", Menlo, Monaco, Consolas, "Courier New", monospace',
};

// ---------- catalog ---------------------------------------------------------

const TUBI_USER = {
  id: "u_8412",
  label: "Returning Tubi user · CTV · evening",
  recent: ["The Fast and the Furious", "John Wick", "Jack Reacher"],
  segments: ["Action-leaning", "AVOD-tolerant", "M 25-44"],
};

const FOXONE_USER = {
  id: "u_2207",
  label: "FOX One subscriber · mobile · Sat afternoon",
  recent: ["NFL: Cowboys vs Eagles", "The Five", "MLB Game of the Week"],
  segments: ["Sports-dominant", "News-secondary", "M 35-54"],
};

const TUBI_CATALOG = [
  { id: "t1", title: "The Fugitive", type: "movie", genre: "Thriller", year: 1993, owner: "Licensed", live: false, original: false, watched: false, cf: 0.91 },
  { id: "t2", title: "Speed", type: "movie", genre: "Action", year: 1994, owner: "Licensed", live: false, original: false, watched: false, cf: 0.88 },
  { id: "t3", title: "The Masked Singer S10", type: "series", genre: "Reality", year: 2024, owner: "FOX Ent", live: false, original: false, watched: false, cf: 0.84 },
  { id: "t4", title: "MasterChef Junior", type: "series", genre: "Reality", year: 2023, owner: "FOX Ent", live: false, original: false, watched: true, cf: 0.83 },
  { id: "t5", title: "Tubi Original: Corrective Measures", type: "movie", genre: "Action", year: 2022, owner: "Tubi Original", live: false, original: true, watched: false, cf: 0.79 },
  { id: "t6", title: "Cops: Live PD-style marathon", type: "series", genre: "Reality", year: 2024, owner: "Licensed", live: false, original: false, watched: false, cf: 0.77 },
  { id: "t7", title: "FOX 11 LA News", type: "news", genre: "News", year: 2026, owner: "FOX TV Stations", live: true, original: false, watched: false, cf: 0.42 },
  { id: "t8", title: "Tubi Original: The Freak Brothers", type: "series", genre: "Animation", year: 2023, owner: "Tubi Original", live: false, original: true, watched: false, cf: 0.71 },
  { id: "t9", title: "The Bachelor S28", type: "series", genre: "Reality", year: 2024, owner: "Licensed", live: false, original: false, watched: false, cf: 0.68 },
  { id: "t10", title: "Hell's Kitchen S22", type: "series", genre: "Reality", year: 2024, owner: "FOX Ent", live: false, original: false, watched: false, cf: 0.74 },
  { id: "t11", title: "Tubi Sports: USFL replay", type: "sports", genre: "Sports", year: 2025, owner: "FOX Sports", live: false, original: false, watched: false, cf: 0.54 },
  { id: "t12", title: "Spider-Man (2002)", type: "movie", genre: "Action", year: 2002, owner: "Licensed", live: false, original: false, watched: true, cf: 0.86 },
];

const FOXONE_CATALOG = [
  { id: "f1", title: "NFL: Lions at 49ers", type: "sports", genre: "Sports", year: 2026, owner: "FOX Sports", live: true, original: false, watched: false, cf: 0.81 },
  { id: "f2", title: "MLB: Yankees at Red Sox", type: "sports", genre: "Sports", year: 2026, owner: "FOX Sports", live: true, original: false, watched: false, cf: 0.72 },
  { id: "f3", title: "FOX News: The Five", type: "news", genre: "News", year: 2026, owner: "FOX News", live: true, original: false, watched: false, cf: 0.63 },
  { id: "f4", title: "NFL Sunday: Cowboys vs Eagles (replay)", type: "sports", genre: "Sports", year: 2026, owner: "FOX Sports", live: false, original: false, watched: true, cf: 0.92 },
  { id: "f5", title: "FOX One Original: Coaches", type: "series", genre: "Documentary", year: 2026, owner: "FOX One Original", live: false, original: true, watched: false, cf: 0.59 },
  { id: "f6", title: "Hannity (replay)", type: "news", genre: "News", year: 2026, owner: "FOX News", live: false, original: false, watched: false, cf: 0.66 },
  { id: "f7", title: "MLB Game of the Week (replay)", type: "sports", genre: "Sports", year: 2026, owner: "FOX Sports", live: false, original: false, watched: true, cf: 0.87 },
  { id: "f8", title: "USFL: Stallions vs Generals", type: "sports", genre: "Sports", year: 2025, owner: "FOX Sports", live: false, original: false, watched: false, cf: 0.51 },
  { id: "f9", title: "FOX Weather: Hurricane tracker", type: "news", genre: "News", year: 2026, owner: "FOX Weather", live: true, original: false, watched: false, cf: 0.38 },
  { id: "f10", title: "FOX Sports 1: First Things First", type: "series", genre: "Sports talk", year: 2026, owner: "FOX Sports", live: false, original: false, watched: false, cf: 0.61 },
  { id: "f11", title: "FOX One Original: The Last Champion", type: "movie", genre: "Drama", year: 2026, owner: "FOX One Original", live: false, original: true, watched: false, cf: 0.44 },
  { id: "f12", title: "Tucker on FOX Nation (replay)", type: "news", genre: "News", year: 2025, owner: "FOX News", live: false, original: false, watched: false, cf: 0.55 },
];

// ---------- re-ranker -------------------------------------------------------
// Linear additive boosts on top of cf_score. Diversity is a post-hoc
// penalty on consecutive same-genre items (simplified MMR).

function rerank(items, levers, opts) {
  const { surface } = opts;

  const adjusted = items.map((it) => {
    let s = it.cf;
    if (it.live) s += (levers.boostLive / 100) * 0.5;
    if (it.genre === "News" && surface === "foxone") s += (levers.boostNews / 100) * 0.4;
    if (it.original && surface === "foxone") s += (levers.boostFoxOneOriginals / 100) * 0.5;
    if (it.original && surface === "tubi") s += (levers.boostTubiOriginals / 100) * 0.5;
    if (it.watched) s -= (levers.demoteWatched / 100) * 0.6;
    if (it.owner.indexOf("FOX Sports") === 0 && surface === "foxone") s += (levers.boostSports / 100) * 0.4;
    return { ...it, score: s };
  });

  // Stable sort: score desc, then raw cf desc, then id asc — prevents flicker on ties.
  const sortStable = (arr) => arr.sort((a, b) =>
    (b.score - a.score) || (b.cf - a.cf) || a.id.localeCompare(b.id)
  );

  sortStable(adjusted);

  if (levers.diversity > 0) {
    const penalty = (levers.diversity / 100) * 0.3;
    const penalized = adjusted.map((it, i, list) => {
      if (i > 0 && list[i - 1].genre === it.genre) {
        return { ...it, score: it.score - penalty };
      }
      return it;
    });
    sortStable(penalized);
    return penalized;
  }

  return adjusted;
}

// ---------- atoms -----------------------------------------------------------

const Lever = ({ label, value, onChange, hint }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 4, padding: "10px 0", borderBottom: `0.5px solid ${T.border}` }}>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
      <span style={{ fontSize: 13, fontWeight: 500 }}>{label}</span>
      <span style={{ fontSize: 12, color: T.textMuted, fontFamily: T.fontMono }}>{value}</span>
    </div>
    <input
      type="range"
      min="0"
      max="100"
      step="1"
      value={value}
      onChange={(e) => onChange(parseInt(e.target.value, 10))}
      className="rrs-slider"
      aria-label={label}
    />
    <span style={{ fontSize: 11, color: T.textDim, lineHeight: 1.4 }}>{hint}</span>
  </div>
);

const TypeBadge = ({ type, live }) => {
  if (live) {
    return (
      <span style={{
        fontSize: 10, padding: "2px 6px", borderRadius: T.radiusMd,
        background: T.dangerBg, color: T.danger, fontWeight: 500,
        letterSpacing: "0.04em", display: "inline-flex", alignItems: "center", gap: 4,
        flexShrink: 0,
      }}>
        <span style={{ width: 6, height: 6, borderRadius: "50%", background: T.danger, display: "inline-block" }} />
        LIVE
      </span>
    );
  }
  const labels = { movie: "MOVIE", series: "SERIES", sports: "SPORTS", news: "NEWS" };
  return (
    <span style={{
      fontSize: 10, padding: "2px 6px", borderRadius: T.radiusMd,
      background: T.surface2, color: T.textMuted, fontWeight: 500,
      letterSpacing: "0.04em", flexShrink: 0,
    }}>{labels[type] || type.toUpperCase()}</span>
  );
};

const Stat = ({ label, value, hint, intent }) => {
  const valColor = intent === "warn" ? T.danger : intent === "good" ? T.success : T.text;
  return (
    <div style={{ background: T.surface2, borderRadius: T.radiusMd, padding: "10px 12px" }}>
      <div style={{ fontSize: 10, color: T.textDim, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 4 }}>{label}</div>
      <div style={{ fontSize: 20, fontWeight: 500, fontFamily: T.fontMono, marginBottom: 2, color: valColor, lineHeight: 1.1 }}>{value}</div>
      <div style={{ fontSize: 11, color: T.textDim, lineHeight: 1.4 }}>{hint}</div>
    </div>
  );
};

// ---------- main ------------------------------------------------------------

export default function RerankerStudio() {
  const [surface, setSurface] = useState("foxone");
  const [tab, setTab] = useState("studio");
  const [levers, setLevers] = useState({
    boostLive: 60,
    boostNews: 30,
    boostSports: 40,
    boostFoxOneOriginals: 50,
    boostTubiOriginals: 30,
    demoteWatched: 70,
    diversity: 40,
  });

  const user = surface === "tubi" ? TUBI_USER : FOXONE_USER;
  const catalog = surface === "tubi" ? TUBI_CATALOG : FOXONE_CATALOG;

  const baseRanked = useMemo(
    () => [...catalog].sort((a, b) => (b.cf - a.cf) || a.id.localeCompare(b.id)),
    [catalog]
  );
  const reranked = useMemo(() => rerank(catalog, levers, { surface }), [catalog, levers, surface]);

  const movementMap = useMemo(() => {
    const baseIdx = new Map(baseRanked.map((it, i) => [it.id, i]));
    const m = new Map();
    reranked.forEach((it, i) => m.set(it.id, baseIdx.get(it.id) - i));
    return m;
  }, [baseRanked, reranked]);

  const health = useMemo(() => {
    const top5 = reranked.slice(0, 5);
    const liveCount = top5.filter((x) => x.live).length;
    const watchedCount = top5.filter((x) => x.watched).length;
    const genres = new Set(top5.map((x) => x.genre)).size;
    const baseTop5Cf = baseRanked.slice(0, 5).reduce((a, x) => a + x.cf, 0);
    const newTop5Cf = top5.reduce((a, x) => a + x.cf, 0);
    const avgRelevanceLost = (baseTop5Cf - newTop5Cf) / 5;
    return { liveCount, watchedCount, genres, avgRelevanceLost };
  }, [reranked, baseRanked]);

  const reset = () => setLevers({
    boostLive: 0, boostNews: 0, boostSports: 0,
    boostFoxOneOriginals: 0, boostTubiOriginals: 0,
    demoteWatched: 0, diversity: 0,
  });

  const tabs = [
    { id: "studio", label: "Studio" },
    { id: "annotations", label: "PM annotations" },
    { id: "memo", label: "90-day memo" },
    { id: "method", label: "Methodology" },
  ];

  return (
    <div className="rrs-root">
      <style>{`
        .rrs-root {
          font-family: ${T.fontSans};
          color: ${T.text};
          background: ${T.bg};
          padding: 24px;
          min-height: 100vh;
          box-sizing: border-box;
          line-height: 1.5;
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }
        .rrs-root *, .rrs-root *::before, .rrs-root *::after { box-sizing: border-box; }
        .rrs-shell { max-width: 960px; margin: 0 auto; }
        .rrs-h1 { font-size: 22px; font-weight: 500; margin: 0; line-height: 1.3; letter-spacing: -0.01em; }
        .rrs-h3 { font-size: 16px; font-weight: 500; margin: 0; line-height: 1.4; }
        .rrs-btn {
          font-family: inherit; font-size: 12px; padding: 6px 10px;
          background: transparent; color: ${T.text};
          border: 0.5px solid ${T.border2}; border-radius: ${T.radiusMd}px;
          cursor: pointer; transition: background 120ms;
        }
        .rrs-btn:hover { background: ${T.surface2}; }
        .rrs-btn:active { transform: scale(0.98); }
        .rrs-btn:focus-visible { outline: 2px solid ${T.info}; outline-offset: 2px; }
        .rrs-tab-btn {
          font-family: inherit; padding: 10px 14px; font-size: 13px; font-weight: 500;
          background: transparent; border: none; cursor: pointer;
          color: ${T.textMuted}; border-bottom: 2px solid transparent;
          margin-bottom: -1px; transition: color 120ms;
        }
        .rrs-tab-btn:hover { color: ${T.text}; }
        .rrs-tab-btn[aria-selected="true"] { color: ${T.text}; border-bottom-color: ${T.text}; }
        .rrs-tab-btn:focus-visible { outline: 2px solid ${T.info}; outline-offset: -2px; border-radius: 4px; }
        .rrs-toggle {
          display: inline-flex; gap: 2px; padding: 3px;
          background: ${T.surface2}; border-radius: ${T.radiusMd}px;
        }
        .rrs-toggle button {
          font-family: inherit; padding: 6px 14px; font-size: 13px; font-weight: 500;
          background: transparent; border: 0.5px solid transparent;
          border-radius: 6px; cursor: pointer; color: ${T.textMuted};
          transition: background 120ms;
        }
        .rrs-toggle button[aria-pressed="true"] {
          background: ${T.surface}; color: ${T.text}; border-color: ${T.border};
        }
        .rrs-slider {
          -webkit-appearance: none; appearance: none;
          width: 100%; height: 4px; background: ${T.border2};
          border-radius: 2px; outline: none; cursor: pointer; padding: 0; margin: 0;
        }
        .rrs-slider::-webkit-slider-thumb {
          -webkit-appearance: none; appearance: none;
          width: 16px; height: 16px; border-radius: 50%;
          background: ${T.text}; cursor: pointer; border: none;
        }
        .rrs-slider::-moz-range-thumb {
          width: 16px; height: 16px; border-radius: 50%;
          background: ${T.text}; cursor: pointer; border: none;
        }
        .rrs-slider:focus-visible { outline: 2px solid ${T.info}; outline-offset: 4px; border-radius: 4px; }
        .rrs-grid-main {
          display: grid; grid-template-columns: 240px minmax(0, 1fr); gap: 20px;
        }
        .rrs-grid-stats {
          display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px; margin-bottom: 16px;
        }
        .rrs-row {
          display: grid; grid-template-columns: 28px minmax(0, 1fr) 64px 56px;
          gap: 10px; padding: 10px 8px; border-bottom: 0.5px solid ${T.border};
          align-items: center;
        }
        .rrs-row-head {
          font-size: 10px; color: ${T.textDim}; text-transform: uppercase;
          letter-spacing: 0.06em; padding: 4px 8px; border-bottom: 0.5px solid ${T.border};
        }
        .rrs-title-cell { min-width: 0; overflow: hidden; }
        .rrs-title-text {
          font-size: 13px; font-weight: 500;
          overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
        }
        @media (max-width: 720px) {
          .rrs-root { padding: 16px; }
          .rrs-grid-main { grid-template-columns: 1fr; }
          .rrs-grid-stats { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .rrs-row { grid-template-columns: 24px minmax(0, 1fr) 56px 48px; gap: 8px; }
        }
      `}</style>

      <div className="rrs-shell">
        {/* header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20, gap: 16, flexWrap: "wrap" }}>
          <div style={{ minWidth: 0 }}>
            <div style={{ fontSize: 11, color: T.textDim, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 6 }}>
              PNR · re-ranker studio · build 0.3
            </div>
            <h1 className="rrs-h1">How a Tuesday afternoon looks in this seat</h1>
            <div style={{ fontSize: 13, color: T.textMuted, marginTop: 6 }}>
              Rahul Krishna · application prototype for Fox Corp SPM, PNR (R50031536)
            </div>
          </div>
          <div className="rrs-toggle" role="group" aria-label="Surface">
            {[["foxone", "FOX One"], ["tubi", "Tubi"]].map(([id, label]) => (
              <button key={id} onClick={() => setSurface(id)} aria-pressed={surface === id}>{label}</button>
            ))}
          </div>
        </div>

        {/* tabs */}
        <div role="tablist" style={{ display: "flex", gap: 0, borderBottom: `0.5px solid ${T.border}`, marginBottom: 20, overflowX: "auto" }}>
          {tabs.map((t) => (
            <button key={t.id} role="tab" aria-selected={tab === t.id} className="rrs-tab-btn" onClick={() => setTab(t.id)}>
              {t.label}
            </button>
          ))}
        </div>

        {tab === "studio" && (
          <Studio
            user={user}
            health={health}
            levers={levers}
            setLevers={setLevers}
            reset={reset}
            reranked={reranked}
            movementMap={movementMap}
            surface={surface}
            setTab={setTab}
          />
        )}
        {tab === "annotations" && <Annotations surface={surface} />}
        {tab === "memo" && <Memo surface={surface} />}
        {tab === "method" && <Method />}

        <div style={{ marginTop: 28, paddingTop: 14, borderTop: `0.5px solid ${T.border}`, fontSize: 11, color: T.textDim, lineHeight: 1.6 }}>
          Catalog and user data are simulated. Scores are illustrative — not output from a real Fox model. Built as a portfolio artifact, not Fox infrastructure.
        </div>
      </div>
    </div>
  );
}

// ---------- studio tab ------------------------------------------------------

function Studio({ user, health, levers, setLevers, reset, reranked, movementMap, surface, setTab }) {
  const relevanceDisplay = (() => {
    const v = health.avgRelevanceLost;
    if (Math.abs(v) < 0.005) return "0.00";
    return (v > 0 ? "−" : "+") + Math.abs(v).toFixed(2);
  })();

  return (
    <div>
      {/* methodology disclaimer banner */}
      <div style={{ display: "flex", alignItems: "baseline", gap: 8, padding: "9px 14px", background: T.infoBg, borderRadius: T.radiusMd, marginBottom: 16, fontSize: 12, color: T.info, lineHeight: 1.5 }}>
        <span style={{ fontWeight: 600, flexShrink: 0 }}>Note —</span>
        <span>
          All catalog and scores are simulated. This is a reasoning artifact — built to show how I'd think, not to claim I've done the job.{" "}
          <button onClick={() => setTab("method")} style={{ background: "none", border: "none", padding: 0, color: T.info, fontFamily: "inherit", fontSize: 12, fontWeight: 500, cursor: "pointer", textDecoration: "underline" }}>
            Full assumptions →
          </button>
        </span>
      </div>

      {/* user context */}
      <div style={{ background: T.surface2, borderRadius: T.radiusMd, padding: "12px 14px", marginBottom: 16, display: "flex", gap: 24, flexWrap: "wrap", fontSize: 12 }}>
        <div>
          <div style={{ color: T.textDim, marginBottom: 2, fontSize: 10, textTransform: "uppercase", letterSpacing: "0.06em" }}>User</div>
          <div style={{ fontWeight: 500 }}>{user.id} · {user.label}</div>
        </div>
        <div>
          <div style={{ color: T.textDim, marginBottom: 2, fontSize: 10, textTransform: "uppercase", letterSpacing: "0.06em" }}>Recent watches</div>
          <div>{user.recent.join(" · ")}</div>
        </div>
        <div>
          <div style={{ color: T.textDim, marginBottom: 2, fontSize: 10, textTransform: "uppercase", letterSpacing: "0.06em" }}>Segments</div>
          <div>{user.segments.join(" · ")}</div>
        </div>
      </div>

      {/* health strip */}
      <div className="rrs-grid-stats">
        <Stat label="Top-5 LIVE items" value={health.liveCount} hint="live in user's homepage rail" intent={surface === "foxone" && health.liveCount === 0 ? "warn" : null} />
        <Stat label="Top-5 already-watched" value={health.watchedCount} hint="dedupe miss = bad UX signal" intent={health.watchedCount > 0 ? "warn" : "good"} />
        <Stat label="Top-5 genre diversity" value={health.genres} hint="distinct genres of 5 slots" />
        <Stat label="Avg relevance traded" value={relevanceDisplay} hint="cf points sacrificed vs base" />
      </div>

      <div className="rrs-grid-main">
        {/* levers */}
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
            <span style={{ fontSize: 10, fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.06em", color: T.textMuted }}>Business levers</span>
            <button onClick={reset} className="rrs-btn">Reset</button>
          </div>
          <Lever label="Boost LIVE" value={levers.boostLive} hint="surface live games & breaking news" onChange={(v) => setLevers({ ...levers, boostLive: v })} />
          {surface === "foxone" && (
            <>
              <Lever label="Boost FOX News" value={levers.boostNews} hint="news rail prominence" onChange={(v) => setLevers({ ...levers, boostNews: v })} />
              <Lever label="Boost FOX Sports" value={levers.boostSports} hint="sports library prominence" onChange={(v) => setLevers({ ...levers, boostSports: v })} />
              <Lever label="Boost FOX One Originals" value={levers.boostFoxOneOriginals} hint="DTC retention play" onChange={(v) => setLevers({ ...levers, boostFoxOneOriginals: v })} />
            </>
          )}
          {surface === "tubi" && (
            <Lever label="Boost Tubi Originals" value={levers.boostTubiOriginals} hint="margin-positive inventory" onChange={(v) => setLevers({ ...levers, boostTubiOriginals: v })} />
          )}
          <Lever label="Demote already-watched" value={levers.demoteWatched} hint="dedupe pressure" onChange={(v) => setLevers({ ...levers, demoteWatched: v })} />
          <Lever label="Genre diversity" value={levers.diversity} hint="MMR-style penalty on consecutive same-genre" onChange={(v) => setLevers({ ...levers, diversity: v })} />
        </div>

        {/* ranked list */}
        <div>
          <div className="rrs-row rrs-row-head">
            <span>#</span>
            <span>Title</span>
            <span style={{ textAlign: "right" }}>Score</span>
            <span style={{ textAlign: "right" }}>Δ rank</span>
          </div>
          {reranked.map((it, i) => {
            const delta = movementMap.get(it.id);
            const arrow = delta > 0 ? "▲" : delta < 0 ? "▼" : "—";
            const arrowColor = delta > 0 ? T.success : delta < 0 ? T.danger : T.textDim;
            return (
              <div key={it.id} className="rrs-row">
                <span style={{ fontFamily: T.fontMono, fontSize: 12, color: T.textDim }}>{i + 1}</span>
                <div className="rrs-title-cell">
                  <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 2 }}>
                    <TypeBadge type={it.type} live={it.live} />
                    <span className="rrs-title-text" title={it.title}>{it.title}</span>
                  </div>
                  <div style={{ fontSize: 11, color: T.textDim, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    {it.owner} · {it.genre} · {it.year}{it.watched ? " · watched" : ""}{it.original ? " · original" : ""}
                  </div>
                </div>
                <span style={{ textAlign: "right", fontFamily: T.fontMono, fontSize: 12 }}>{it.score.toFixed(2)}</span>
                <span style={{ textAlign: "right", fontFamily: T.fontMono, fontSize: 12, color: arrowColor }}>
                  {arrow}{delta !== 0 ? Math.abs(delta) : ""}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ---------- annotations -----------------------------------------------------

function Annotations({ surface }) {
  const items = surface === "foxone" ? [
    {
      title: "LIVE boost is the highest-leverage knob on FOX One",
      body: "FOX One's price-to-value story leans on live sports + breaking news. If a Cowboys game is starting in 12 minutes and our re-ranker is showing a Hannity replay above it, we're actively eroding subscriber LTV — every minute of the live window we miss is monetization we can't recover.",
      hypothesis: "Boosting live items by ≥40 in the last 30 min before kickoff lifts session-to-watch conversion ≥6% on game-day cohorts. Test: holdout 10% at flat boost, measure CTR + minutes-watched-of-live.",
    },
    {
      title: "Originals boost is a longer-term retention bet, not a CTR play",
      body: "FOX One Originals will look bad on raw cf_score — they're new, sparse, and don't have collaborative signal yet. The cold-start tax is real. The reason to boost them anyway is that subscribers who watch ≥1 original in their first 90 days churn at meaningfully lower rates (industry precedent from Netflix and HBO Max).",
      hypothesis: "A 30–50 boost on Originals trades ~0.05 cf relevance for a 15–20% lift in original-watcher rate, with downstream impact on D90 retention. Don't measure CTR alone — pair with cohort retention.",
    },
    {
      title: "Demote-watched should be near-max by default. It's a hygiene lever.",
      body: "Surfacing already-watched content in the top 5 is the single most common 'this rec sucks' complaint in DTC research. There's no commercial reason to dial this below 60. If Data Science wants to keep a knob, fine — but the default should be aggressive.",
      hypothesis: "Aggressive demote (≥70) reduces 'I've already seen this' negative feedback by >25% with negligible CTR loss, since cf already deprioritizes most rewatch candidates anyway.",
    },
    {
      title: "Diversity matters less on FOX One than on Tubi",
      body: "FOX One users self-select for sports + news. They want a sports-heavy rail. Diversity penalties that work on Tubi will hurt here — pushing a documentary into the #2 slot above a live game would be wrong, even though it 'looks' more diverse.",
      hypothesis: "Diversity penalty above 30 hurts engagement on FOX One sports cohorts. Test by segment, not in aggregate.",
    },
  ] : [
    {
      title: "Tubi's re-ranker problem is opposite to FOX One's",
      body: "FOX One needs to surface live + news. Tubi needs to keep users browsing long enough to hit an ad break. The objective function is closer to 'maximize session length × ad-load tolerance' than to 'maximize relevance to next click'.",
      hypothesis: "Re-ranking optimized for session length (not just CTR) lifts ad impressions per session by ≥8% without hurting D7 return rate. Worth a dedicated objective, not a knob.",
    },
    {
      title: "Tubi Originals are a margin lever, not a relevance lever",
      body: "Licensed catalog has revenue-share economics; Tubi Originals don't. A boost on Originals is effectively a margin trade — we're choosing to sacrifice a small bit of relevance for better unit economics. That's a legitimate PM decision, but it should be made explicitly, not buried in the re-ranker.",
      hypothesis: "A 20–30 Originals boost preserves ≥95% of CTR while shifting watch-minutes by 8–12% toward Originals. Net contribution margin per session improves measurably. Make the trade visible to Finance.",
    },
    {
      title: "Genre diversity is more important on Tubi than on FOX One",
      body: "Tubi users come in cold and browse — they don't always know what they want. A homepage that's 5 action movies feels narrow. Diversity is a discovery aid here, not a demotion.",
      hypothesis: "Diversity ≥40 on Tubi increases breadth-of-watch (number of distinct genres watched per user per week), which correlates with D30 retention.",
    },
    {
      title: "FOX-owned content on Tubi is a sourcing decision, not a ranking decision",
      body: "Tubi gets a steady supply of FOX Ent and FOX TV Stations content. The temptation is to boost it because it's 'ours' — but if cf says users don't want it, boosting it just makes the homepage feel less personalized. The better lever is upstream: decide what FOX content to license to Tubi in the first place.",
      hypothesis: "Owned-content boost has no measurable lift on engagement; it's a sourcing decision masquerading as a re-ranking decision.",
    },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <p style={{ fontSize: 13, color: T.textMuted, margin: 0, lineHeight: 1.6 }}>
        Each lever in the studio carries a real product trade-off. Below is how I'd think about them on {surface === "foxone" ? "FOX One" : "Tubi"} specifically. These are opinions, not conclusions — the point is to come to week one with hypotheses.
      </p>
      {items.map((it, i) => (
        <div key={i} style={{ background: T.surface, border: `0.5px solid ${T.border}`, borderRadius: T.radiusLg, padding: "16px 18px" }}>
          <div style={{ fontSize: 14, fontWeight: 500, marginBottom: 8 }}>{it.title}</div>
          <div style={{ fontSize: 13, color: T.textMuted, lineHeight: 1.65, marginBottom: 12 }}>{it.body}</div>
          <div style={{ fontSize: 12, padding: "10px 14px", background: T.infoBg, color: T.info, borderRadius: T.radiusMd, lineHeight: 1.55 }}>
            <span style={{ fontWeight: 500 }}>Hypothesis · </span>{it.hypothesis}
          </div>
        </div>
      ))}
    </div>
  );
}

// ---------- memo ------------------------------------------------------------

function Memo({ surface }) {
  return (
    <div style={{ fontSize: 13, lineHeight: 1.75, color: T.text, maxWidth: 680 }}>
      <div style={{ fontSize: 10, color: T.textDim, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 6 }}>Strategy memo · 1 page</div>
      <h3 className="rrs-h3" style={{ marginBottom: 16 }}>
        First 90 days on PNR: {surface === "foxone" ? "the FOX One cold-start problem" : "the Tubi session-length problem"}
      </h3>

      {surface === "foxone" ? (
        <>
          <p style={{ margin: "0 0 14px" }}>
            <span style={{ fontWeight: 500 }}>Frame.</span> FOX One is new. Most subscribers have weeks of history, not years. Collaborative filtering is structurally weak in the cold-start regime — the model is starved of the signal it's best at producing. The risk is that we ship a great recommender that performs well on offline metrics and badly on the actual subscriber base for the next 12 months.
          </p>
          <p style={{ margin: "0 0 8px" }}>
            <span style={{ fontWeight: 500 }}>Three bets I'd want to land in 90 days.</span>
          </p>
          <p style={{ margin: "0 0 10px" }}>
            <span style={{ fontWeight: 500 }}>1 · Make content metadata earn its keep.</span> When CF is weak, content-based signals (genre, talent, broadcast type, league, team affiliation) carry more weight. I'd audit the metadata pipeline in week 1. There's likely tagging inconsistency between FOX Sports broadcasts and FOX News programming that the model can't compensate for. Unsexy and high-leverage.
          </p>
          <p style={{ margin: "0 0 10px" }}>
            <span style={{ fontWeight: 500 }}>2 · Build a "signal of recency" rail before optimizing the model.</span> A subscriber who just watched 3 NFL games last weekend should see NFL-adjacent content surfaced obviously. This is a heuristic rail, not an ML problem. Ship it, instrument it, then let the model gradually take over the slot.
          </p>
          <p style={{ margin: "0 0 14px" }}>
            <span style={{ fontWeight: 500 }}>3 · Use LLMs for the discovery surface, not the ranker.</span> The "GenAI / Prompt Engineering" line in the JD is real. The sharpest near-term wins for an LLM on FOX One aren't ranking — they're conversational discovery ("what should I watch tonight if I have 90 minutes?") and synopsis re-writing for the lean-back audience. Both are evaluable, both shippable inside a quarter, both explainable to executives.
          </p>
          <p style={{ margin: "0 0 14px" }}>
            <span style={{ fontWeight: 500 }}>What I'd push back on.</span> Re-ranker tuning will feel productive because it produces visible movement in the studio. But on a cold catalog with a young subscriber base, the re-ranker is downstream of bigger problems. I'd want to spend week 1–2 in the data, not the levers.
          </p>
        </>
      ) : (
        <>
          <p style={{ margin: "0 0 14px" }}>
            <span style={{ fontWeight: 500 }}>Frame.</span> Tubi's economic model isn't subscriber LTV — it's session length × ad load × completion rate. That should change how the recommender's objective is framed. Most CMS- and SVOD-trained PMs default to optimizing CTR. On AVOD, CTR without session length is a vanity metric.
          </p>
          <p style={{ margin: "0 0 8px" }}>
            <span style={{ fontWeight: 500 }}>Three bets I'd want to land in 90 days.</span>
          </p>
          <p style={{ margin: "0 0 10px" }}>
            <span style={{ fontWeight: 500 }}>1 · Audit the objective.</span> Is the current re-ranker optimizing for click, watch start, or watch completion? On Tubi the right answer is closer to (watch_minutes × ad_impressions_served), but I'd want to see the actual loss function before recommending changes.
          </p>
          <p style={{ margin: "0 0 10px" }}>
            <span style={{ fontWeight: 500 }}>2 · Diversify the homepage explicitly.</span> Tubi users browse. A 5-action-movies rail is a dead-end. I'd push for a diversity penalty that's a first-class feature, not a knob — and instrument breadth-of-watch as a north-star alongside session length.
          </p>
          <p style={{ margin: "0 0 14px" }}>
            <span style={{ fontWeight: 500 }}>3 · Make Originals' margin economics visible to PNR.</span> A boost on Originals is a margin decision. Today that conversation probably lives in Finance or Programming. I'd build a dashboard showing, per session, the contribution-margin delta of the re-ranker's choices, so the trade-off becomes legible to the team making it.
          </p>
          <p style={{ margin: "0 0 14px" }}>
            <span style={{ fontWeight: 500 }}>What I'd push back on.</span> Anyone treating Tubi like a smaller Netflix. The economics, the user mental model, and the success criteria are all different — and the recommender architecture should reflect that.
          </p>
        </>
      )}
    </div>
  );
}

// ---------- methodology ----------------------------------------------------

function Method() {
  const rows = [
    ["Catalog", "12 hand-built items per surface — chosen to expose the trade-offs (live, watched, original, owner)."],
    ["cf_score", "Stand-in for what a CF or two-tower model would emit. Hand-tuned per item. Not from a real Fox model."],
    ["Re-ranker", "Linear additive boosts on top of cf_score. Each lever contributes (lever / 100) × weight. Diversity is a post-hoc penalty on consecutive same-genre items, simplified MMR."],
    ["Sort stability", "Ties broken by raw cf, then by item id, so the list doesn't flicker when scores collide."],
    ["User", "Two synthetic profiles per surface. Recent-watch and segments are hand-written for plausibility."],
    ["Health metrics", "Computed live from the top-5: live count, watched-leakage, distinct genres, and avg cf relevance traded vs the base CF ranking."],
    ["What this isn't", "A real model, a real catalog, or a real prototype of Fox infrastructure. It's a reasoning artifact — built to show how I'd think, not to claim I've already done the job."],
  ];
  return (
    <div style={{ maxWidth: 720 }}>
      <p style={{ fontSize: 13, color: T.textMuted, margin: "0 0 14px", lineHeight: 1.65 }}>
        Every assumption in one place. If something here is wrong, I'd want to know in the interview.
      </p>
      <div style={{ background: T.surface, border: `0.5px solid ${T.border}`, borderRadius: T.radiusLg, overflow: "hidden" }}>
        {rows.map(([k, v], i) => (
          <div key={i} style={{
            display: "grid", gridTemplateColumns: "140px minmax(0, 1fr)", gap: 16,
            padding: "13px 16px",
            borderBottom: i < rows.length - 1 ? `0.5px solid ${T.border}` : "none",
            fontSize: 13,
          }}>
            <div style={{ fontWeight: 500 }}>{k}</div>
            <div style={{ color: T.textMuted, lineHeight: 1.65 }}>{v}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
