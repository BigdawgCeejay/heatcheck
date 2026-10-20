(() => {
"use strict";

/* ---------- Sample library (demo data; BPM/key approximate) ---------- */
// [title, artist, genre, bpm, camelot, year, length, explicit, instrumental, remixer, service]
const RAW = [
  ["Not Like Us","Kendrick Lamar","Hip-Hop",101,"4A",2024,"4:34",1,0,"","TIDAL"],
  ["Not Like Us (Instrumental)","Kendrick Lamar","Hip-Hop",101,"4A",2024,"4:34",0,1,"","Beatsource"],
  ["Nice For What","Drake","Hip-Hop",93,"1A",2018,"3:30",1,0,"","TIDAL"],
  ["Hey Ya!","OutKast","Hip-Hop",80,"3B",2003,"3:55",0,0,"","Beatsource"],
  ["Ms. Jackson","OutKast","Hip-Hop",95,"6A",2000,"4:30",1,0,"","TIDAL"],
  ["Get Ur Freak On","Missy Elliott","Hip-Hop",89,"9A",2001,"3:31",1,0,"","Beatsource"],
  ["Get Ur Freak On (Remix)","Missy Elliott","Hip-Hop",89,"9A",2001,"3:52",1,0,"Nelly Furtado","SoundCloud"],
  ["Hot in Herre","Nelly","Hip-Hop",107,"11A",2002,"3:48",0,0,"","TIDAL"],
  ["Stand Up","Ludacris","Hip-Hop",99,"8A",2003,"3:33",1,0,"","Beatsource"],
  ["Gold Digger","Kanye West","Hip-Hop",93,"4A",2005,"3:28",1,0,"","TIDAL"],
  ["Get Low","Lil Jon & The East Side Boyz","Hip-Hop",101,"9A",2003,"5:34",1,0,"","Beatsource"],
  ["Dirt Off Your Shoulder","JAY-Z","Hip-Hop",81,"1A",2003,"4:05",1,0,"","TIDAL"],
  ["In Da Club","50 Cent","Hip-Hop",90,"6A",2003,"3:13",1,0,"","Beatsource"],
  ["Crazy in Love","Beyoncé","R&B",99,"7A",2003,"3:56",0,0,"","TIDAL"],
  ["Yeah!","Usher","R&B",105,"7A",2004,"4:10",0,0,"","Beatsource"],
  ["Yeah! (Instrumental)","Usher","R&B",105,"7A",2004,"4:10",0,1,"","Beatsource"],
  ["Family Affair","Mary J. Blige","R&B",93,"10A",2001,"4:26",0,0,"","TIDAL"],
  ["Try Again","Aaliyah","R&B",93,"8A",2000,"4:44",0,0,"","Beatsource"],
  ["Bootylicious","Destiny's Child","R&B",104,"8A",2001,"3:28",0,0,"","TIDAL"],
  ["The Boy Is Mine","Brandy & Monica","R&B",93,"3A",1998,"4:54",0,0,"","Beatsource"],
  ["Pony","Ginuwine","R&B",70,"2A",1996,"5:25",0,0,"","TIDAL"],
  ["Where the Party At","Jagged Edge","R&B",96,"9A",2001,"4:00",0,0,"","Beatsource"],
  ["Leave the Door Open","Silk Sonic","R&B",74,"7B",2021,"4:02",0,0,"","TIDAL"],
  ["Snooze","SZA","R&B",143,"3B",2022,"3:21",1,0,"","TIDAL"],
  ["CUFF IT","Beyoncé","R&B",115,"9B",2022,"3:45",1,0,"","Beatsource"],
  ["Uptown Funk","Mark Ronson ft. Bruno Mars","Pop",115,"7A",2014,"4:30",0,0,"","TIDAL"],
  ["Levitating","Dua Lipa","Pop",103,"6A",2020,"3:23",0,0,"","TIDAL"],
  ["Levitating (The Blessed Madonna Remix)","Dua Lipa","Pop",122,"6A",2020,"6:31",0,0,"The Blessed Madonna","SoundCloud"],
  ["Rock Your Body","Justin Timberlake","Pop",101,"9A",2002,"4:27",0,0,"","TIDAL"],
  ["Say So","Doja Cat","Pop",111,"4A",2019,"3:57",0,0,"","TIDAL"],
  ["Say So (Remix)","Doja Cat","Pop",111,"4A",2020,"3:57",1,0,"Nicki Minaj","SoundCloud"],
  ["Espresso","Sabrina Carpenter","Pop",104,"1B",2024,"2:55",0,0,"","TIDAL"],
  ["Blinding Lights","The Weeknd","Pop",171,"4A",2019,"3:20",0,0,"","TIDAL"],
  ["As It Was","Harry Styles","Pop",174,"6B",2022,"2:47",0,0,"","TIDAL"],
  ["Latch","Disclosure ft. Sam Smith","House",122,"4B",2012,"4:15",0,0,"","Beatport"],
  ["Losing It","FISHER","House",125,"10A",2018,"6:45",0,0,"","Beatport"],
  ["Turn Off The Lights","Chris Lake & Alexis Roberts","House",126,"8A",2019,"6:00",0,0,"","Beatport"],
  ["Where You Are","John Summit & Hayla","House",126,"11A",2023,"3:43",0,0,"","Beatport"],
  ["One More Time","Daft Punk","House",123,"2B",2000,"5:20",0,0,"","Beatport"],
  ["Show Me Love (StoneBridge Mix)","Robin S","House",120,"2A",1993,"4:22",0,0,"StoneBridge","Beatport"],
  ["Ready For Your Love","Gorgon City ft. MNEK","House",122,"9A",2014,"3:43",0,0,"","Beatport"],
  ["(It Goes Like) Nanana","Peggy Gou","House",130,"6A",2023,"3:44",0,0,"","Beatport"],
  ["Saving Up","Dom Dolla","House",126,"10A",2023,"3:20",0,0,"","Beatport"],
  ["Strobe (Radio Edit)","deadmau5","House",128,"3B",2009,"3:37",0,1,"","Beatport"],
  ["Last Last","Burna Boy","Afrobeats",85,"5A",2022,"2:52",1,0,"","TIDAL"],
  ["Essence","Wizkid ft. Tems","Afrobeats",104,"11A",2020,"4:08",0,0,"","Beatsource"],
  ["Calm Down","Rema","Afrobeats",107,"11B",2022,"3:39",0,0,"","TIDAL"],
  ["Calm Down (Remix)","Rema","Afrobeats",107,"11B",2022,"3:59",0,0,"Selena Gomez","SoundCloud"],
  ["Water","Tyla","Afrobeats",117,"1A",2023,"3:20",0,0,"","TIDAL"],
  ["Fall","Davido","Afrobeats",106,"4A",2017,"4:00",0,0,"","Beatsource"],
  ["Love Nwantiti (ah ah ah)","CKay","Afrobeats",93,"8A",2019,"2:25",0,0,"","TIDAL"],
];
const toSec = s => { const [m, x] = s.split(":").map(Number); return m * 60 + x; };
const TRACKS = RAW.map((r, i) => ({
  id: "t" + (i + 1), title: r[0], artist: r[1], genre: r[2], bpm: r[3], key: r[4], year: r[5],
  dur: toSec(r[6]), explicit: !!r[7], instrumental: !!r[8], remixer: r[9], remix: !!r[9], source: r[10]
}));
const BY_ID = Object.fromEntries(TRACKS.map(t => [t.id, t]));
const GENRES = ["Hip-Hop", "R&B", "Pop", "House", "Afrobeats"];
const SERVICES = ["TIDAL", "Beatport", "Beatsource", "SoundCloud"];
const DECADES = [1990, 2000, 2010, 2020];
const STD = { "1A":"A♭m","1B":"B","2A":"E♭m","2B":"F♯","3A":"B♭m","3B":"D♭","4A":"Fm","4B":"A♭","5A":"Cm","5B":"E♭","6A":"Gm","6B":"B♭","7A":"Dm","7B":"F","8A":"Am","8B":"C","9A":"Em","9B":"G","10A":"Bm","10B":"D","11A":"F♯m","11B":"A","12A":"D♭m","12B":"E" };
const STD_LONG = { "1A":"Ab minor","1B":"B major","2A":"Eb minor","2B":"F# major","3A":"Bb minor","3B":"Db major","4A":"F minor","4B":"Ab major","5A":"C minor","5B":"Eb major","6A":"G minor","6B":"Bb major","7A":"D minor","7B":"F major","8A":"A minor","8B":"C major","9A":"E minor","9B":"G major","10A":"B minor","10B":"D major","11A":"F# minor","11B":"A major","12A":"Db minor","12B":"E major" };
// Traktor musical-key numbers (0=C ... 11=B major, 12=Cm ... 23=Bm)
const TRAKTOR_KEY = { "8B":0,"3B":1,"10B":2,"5B":3,"12B":4,"7B":5,"2B":6,"9B":7,"4B":8,"11B":9,"6B":10,"1B":11,"5A":12,"12A":13,"7A":14,"2A":15,"9A":16,"4A":17,"11A":18,"6A":19,"1A":20,"8A":21,"3A":22,"10A":23 };

/* ---------- Music logic ---------- */
const keyParts = k => ({ n: parseInt(k, 10), l: k.slice(-1) });
function keyCompat(a, b) {
  const x = keyParts(a), y = keyParts(b);
  if (x.n === y.n) return true;
  if (x.l !== y.l) return false;
  const d = Math.abs(x.n - y.n);
  return d === 1 || d === 11;
}
function bpmDist(a, b) { return Math.min(Math.abs(a - b), Math.abs(a * 2 - b), Math.abs(a - b * 2)); }
function transition(a, b) {
  const d = bpmDist(a.bpm, b.bpm), k = keyCompat(a.key, b.key);
  const hot = d <= 6 && k;
  let why;
  if (hot) why = `${d === 0 ? "same BPM" : "±" + d + " BPM"} · ${a.key}→${b.key}`;
  else if (!k && d > 6) why = `${d} BPM jump and ${a.key}→${b.key} clash`;
  else if (!k) why = `keys clash ${a.key}→${b.key}`;
  else why = `${d} BPM jump`;
  return { hot, why };
}
function cost(a, b) {
  const d = bpmDist(a.bpm, b.bpm);
  return d + (keyCompat(a.key, b.key) ? 0 : 9) + (d > 6 ? 6 : 0) + (b.bpm < a.bpm && d === Math.abs(a.bpm - b.bpm) ? 1.5 : 0);
}
function orderFlow(ids) {
  if (ids.length < 3) return ids.slice().sort((a, b) => BY_ID[a].bpm - BY_ID[b].bpm);
  const rest = ids.slice();
  rest.sort((a, b) => BY_ID[a].bpm - BY_ID[b].bpm);
  let best = null, bestScore = Infinity;
  // try a few starting points, keep the smoothest chain
  const starts = rest.slice(0, Math.min(4, rest.length));
  for (const s of starts) {
    const pool = rest.filter(x => x !== s), out = [s];
    let score = 0;
    while (pool.length) {
      const cur = BY_ID[out[out.length - 1]];
      let bi = 0, bc = Infinity;
      pool.forEach((id, i) => { const c = cost(cur, BY_ID[id]); if (c < bc) { bc = c; bi = i; } });
      score += bc; out.push(pool.splice(bi, 1)[0]);
    }
    if (score < bestScore) { bestScore = score; best = out; }
  }
  return best;
}

/* ---------- State ---------- */
const DEFAULT_FILTERS = () => ({ bpmMin: 60, bpmMax: 180, genres: [], keys: [], vocal: "any", explicit: "any", version: "any", decades: [], artist: "", remixer: "", sources: [] });
const state = {
  filters: DEFAULT_FILTERS(), search: "", sort: "bpm", clean: false,
  set: [], must: new Set(), dnp: new Set(), saved: [], presets: []
};
const store = {
  get(k, d) { try { const v = localStorage.getItem("heatcheck:" + k); return v ? JSON.parse(v) : d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem("heatcheck:" + k, JSON.stringify(v)); } catch {} }
};
state.saved = store.get("saved", []);
state.presets = store.get("presets", [
  { name: "Wedding Cocktail Hour", f: { ...DEFAULT_FILTERS(), bpmMin: 88, bpmMax: 110, genres: ["R&B", "Pop"], explicit: "clean" } },
  { name: "Peak-Time House", f: { ...DEFAULT_FILTERS(), bpmMin: 120, bpmMax: 130, genres: ["House"] } }
]);
state.clean = store.get("clean", false);

/* ---------- Helpers ---------- */
const $ = s => document.querySelector(s);
const el = (tag, attrs = {}, kids = []) => {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === "class") n.className = v; else if (k === "text") n.textContent = v;
    else if (k.startsWith("on")) n.addEventListener(k.slice(2), v);
    else if (v !== false && v != null) n.setAttribute(k, v === true ? "" : v);
  }
  (Array.isArray(kids) ? kids : [kids]).forEach(c => c != null && n.append(c));
  return n;
};
const fmt = s => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, "0")}`;
const keyColor = k => { const { n, l } = keyParts(k); const h = Math.round((n - 1) * 30 + 10) % 360; return `hsl(${h} ${l === "A" ? 70 : 85}% ${l === "A" ? 58 : 68}% / 1)`; };
function toast(msg) { const t = $("#toast"); t.textContent = msg; t.hidden = false; clearTimeout(toast._t); toast._t = setTimeout(() => (t.hidden = true), 2400); }

function matches(t, f) {
  if (state.clean && t.explicit) return false;
  if (t.bpm < f.bpmMin || t.bpm > f.bpmMax) return false;
  if (f.genres.length && !f.genres.includes(t.genre)) return false;
  if (f.keys.length && !f.keys.includes(t.key)) return false;
  if (f.vocal === "vocal" && t.instrumental) return false;
  if (f.vocal === "instrumental" && !t.instrumental) return false;
  if (f.explicit === "clean" && t.explicit) return false;
  if (f.explicit === "explicit" && !t.explicit) return false;
  if (f.version === "original" && t.remix) return false;
  if (f.version === "remix" && !t.remix) return false;
  if (f.decades.length && !f.decades.includes(Math.floor(t.year / 10) * 10)) return false;
  if (f.artist && !t.artist.toLowerCase().includes(f.artist.toLowerCase())) return false;
  if (f.remixer && !t.remixer.toLowerCase().includes(f.remixer.toLowerCase())) return false;
  if (f.sources.length && !f.sources.includes(t.source)) return false;
  return true;
}
function visibleTracks() {
  const q = state.search.trim().toLowerCase();
  let list = TRACKS.filter(t => matches(t, state.filters) && (!q || (t.title + " " + t.artist + " " + t.remixer).toLowerCase().includes(q)));
  const s = state.sort;
  list.sort((a, b) => s === "bpm" ? a.bpm - b.bpm : s === "year" ? a.year - b.year :
    s === "key" ? (parseInt(a.key) - parseInt(b.key)) || a.key.localeCompare(b.key) : a[s].localeCompare(b[s]));
  return list;
}

/* ---------- Render: services, examples ---------- */
function renderServices() {
  const box = $("#services");
  SERVICES.forEach(s => box.append(el("button", { class: "svc", type: "button", onclick: () => openModal(`Connect ${s}`, [
    el("p", { text: `Connecting ${s} uses its official sign-in, so HeatCheck never sees your password. Once connected, HeatCheck searches your ${s} library and saves finished sets straight to your account, where Rekordbox, Serato, Traktor, djay Pro and VirtualDJ pick them up.` }),
    el("p", { class: "note", text: s === "TIDAL" ? "TIDAL has a public developer program, so it is the first live connection planned." : `${s} gives API access to approved partners. This demo uses the sample library until access is granted.` })
  ]) }, [el("span", { text: s }), el("small", { text: "Demo" })])));
}
const EXAMPLES = [
  "2000s R&B and hip-hop, 90–105 BPM, clean only, 45 minutes",
  "Peak-time house, 120–128 BPM, 1 hour",
  "Afrobeats warm-up, clean, 30 min",
  "Wedding dance floor: pop and R&B, no explicit, 1 hour",
  "Instrumentals only for a cocktail hour"
];
function renderExamples() {
  const box = $("#examples");
  EXAMPLES.forEach(x => box.append(el("button", { class: "chip", type: "button", text: x, onclick: () => { $("#shotInput").value = x; callShot(); } })));
}

/* ---------- Render: filters ---------- */
function toggleBtn(label, pressed, onclick) { return el("button", { class: "tog", type: "button", "aria-pressed": String(pressed), text: label, onclick }); }
function segBtns(id, key, opts) {
  const box = $(id); box.innerHTML = "";
  opts.forEach(([v, label]) => box.append(el("button", { type: "button", "aria-pressed": String(state.filters[key] === v), text: label, onclick: () => { state.filters[key] = v; refresh(); } })));
}
function flip(arr, v) { const i = arr.indexOf(v); i >= 0 ? arr.splice(i, 1) : arr.push(v); }
function renderFilters() {
  const f = state.filters;
  ["bpmMin", "bpmMinR"].forEach(i => ($("#" + i).value = f.bpmMin));
  ["bpmMax", "bpmMaxR"].forEach(i => ($("#" + i).value = f.bpmMax));
  $("#bpmLabel").textContent = `${f.bpmMin}–${f.bpmMax}`;
  const g = $("#genreToggles"); g.innerHTML = "";
  GENRES.forEach(x => g.append(toggleBtn(x, f.genres.includes(x), () => { flip(f.genres, x); refresh(); })));
  const c = $("#camelot"); c.innerHTML = "";
  ["B", "A"].forEach(L => { for (let n = 1; n <= 12; n++) { const k = n + L; c.append(el("button", { type: "button", "aria-pressed": String(f.keys.includes(k)), title: STD_LONG[k], text: k, onclick: () => { flip(f.keys, k); refresh(); } })); } });
  segBtns("#segVocal", "vocal", [["any", "Both"], ["vocal", "Vocal"], ["instrumental", "Instrumental"]]);
  segBtns("#segExplicit", "explicit", [["any", "Both"], ["clean", "Clean"], ["explicit", "Explicit"]]);
  segBtns("#segVersion", "version", [["any", "Both"], ["original", "Originals"], ["remix", "Remixes"]]);
  const d = $("#decadeToggles"); d.innerHTML = "";
  DECADES.forEach(x => d.append(toggleBtn(`${String(x).slice(2)}s`, f.decades.includes(x), () => { flip(f.decades, x); refresh(); })));
  const s = $("#sourceToggles"); s.innerHTML = "";
  SERVICES.forEach(x => s.append(toggleBtn(x, f.sources.includes(x), () => { flip(f.sources, x); refresh(); })));
  $("#artistIn").value = f.artist; $("#remixerIn").value = f.remixer;
  const p = $("#presetRow"); p.innerHTML = "";
  state.presets.forEach((pr, i) => p.append(el("span", { class: "toggles" }, [
    el("button", { class: "tog", type: "button", text: pr.name, onclick: () => { state.filters = JSON.parse(JSON.stringify(pr.f)); refresh(); toast(`Loaded "${pr.name}"`); } }),
    el("button", { class: "tog", type: "button", "aria-label": `Delete preset ${pr.name}`, text: "✕", onclick: () => { state.presets.splice(i, 1); store.set("presets", state.presets); renderFilters(); } })
  ])));
  p.append(el("button", { class: "btn small", type: "button", text: "+ Save current filters", onclick: savePreset }));
  const active = [f.genres.length && f.genres.join("/"), (f.bpmMin > 60 || f.bpmMax < 180) && `${f.bpmMin}–${f.bpmMax} BPM`, f.keys.length && f.keys.join(" "), f.vocal !== "any" && f.vocal, f.explicit !== "any" && f.explicit, f.version !== "any" && f.version + "s", f.decades.length && f.decades.map(x => String(x).slice(2) + "s").join("/"), f.artist, f.remixer && "rmx: " + f.remixer, f.sources.length && f.sources.join("/")].filter(Boolean);
  $("#filterSummary").textContent = active.length ? active.join(" · ") : "none set";
}
function savePreset() {
  openModal("Save filter preset", [
    el("label", { class: "flabel", for: "presetName", text: "Preset name" }),
    el("input", { class: "text-in", id: "presetName", placeholder: "e.g. Sweet 16 opener" }),
    el("div", {}, el("button", { class: "btn fire", type: "button", text: "Save preset", onclick: () => {
      const name = $("#presetName").value.trim() || `Preset ${state.presets.length + 1}`;
      state.presets.push({ name, f: JSON.parse(JSON.stringify(state.filters)) }); store.set("presets", state.presets);
      closeModal(); renderFilters(); toast(`Saved "${name}"`);
    } }))
  ]);
  setTimeout(() => $("#presetName")?.focus(), 30);
}

/* ---------- Render: library ---------- */
function trackTags(t) {
  const tags = [];
  if (t.explicit) tags.push(el("span", { class: "tag e", title: "Explicit", text: "E" }));
  if (t.instrumental) tags.push(el("span", { class: "tag i", title: "Instrumental", text: "INST" }));
  if (t.remix) tags.push(el("span", { class: "tag r", title: "Remix by " + t.remixer, text: "RMX · " + t.remixer }));
  if (state.must.has(t.id)) tags.push(el("span", { class: "tag must", text: "MUST" }));
  if (state.dnp.has(t.id)) tags.push(el("span", { class: "tag dnp", text: "DO NOT PLAY" }));
  return tags;
}
function keyBadge(k) { const c = keyColor(k); return el("div", { class: "key", style: `color:${c};background:color-mix(in srgb, ${c} 14%, transparent)` }, [document.createTextNode(k), el("small", { text: STD[k] })]); }
function renderLibrary() {
  const list = visibleTracks(), box = $("#lib"); box.innerHTML = "";
  $("#libCount").innerHTML = `<b>${list.length}</b> of ${TRACKS.length} tracks match`;
  if (!list.length) { box.append(el("div", { class: "empty", text: "No tracks match. Try widening your BPM range or clearing a filter." })); return; }
  list.forEach(t => {
    const inSet = state.set.includes(t.id);
    box.append(el("div", { class: "row", role: "listitem" }, [
      el("div", {}, [
        el("div", { class: "t-title", text: t.title }),
        el("div", { class: "t-meta" }, [el("span", { text: t.artist }), el("span", { text: `${t.genre} · ${t.year} · ${fmt(t.dur)} · ${t.source}` }), ...trackTags(t)])
      ]),
      el("div", { class: "bpm" }, [document.createTextNode(t.bpm), el("small", { text: "BPM" })]),
      keyBadge(t.key),
      el("div", { class: "acts" }, [
        el("button", { class: "ico add" + (inSet ? " added" : ""), type: "button", title: inSet ? "Already in set" : "Add to set", "aria-label": `Add ${t.title} to set`, text: inSet ? "✓" : "+", onclick: () => { if (!inSet) { state.set.push(t.id); refresh(); } } }),
        el("button", { class: "ico", type: "button", title: "Mixes well with this", "aria-label": `Tracks that mix well with ${t.title}`, text: "⇄", onclick: () => showMixes(t) }),
        el("button", { class: "ico" + (state.must.has(t.id) ? " on" : ""), type: "button", title: "Must-play", "aria-label": `Must-play ${t.title}`, "aria-pressed": String(state.must.has(t.id)), text: "★", onclick: () => { state.dnp.delete(t.id); state.must.has(t.id) ? state.must.delete(t.id) : state.must.add(t.id); refresh(); } }),
        el("button", { class: "ico" + (state.dnp.has(t.id) ? " on" : ""), type: "button", title: "Do-not-play", "aria-label": `Do-not-play ${t.title}`, "aria-pressed": String(state.dnp.has(t.id)), text: "⦸", onclick: () => { state.must.delete(t.id); if (state.dnp.has(t.id)) state.dnp.delete(t.id); else { state.dnp.add(t.id); state.set = state.set.filter(x => x !== t.id); } refresh(); } })
      ])
    ]));
  });
}

/* ---------- Render: set ---------- */
let dragFrom = null;
function renderSet() {
  const ul = $("#setList"); ul.innerHTML = "";
  if (state.clean) state.set = state.set.filter(id => !BY_ID[id].explicit);
  const total = state.set.reduce((s, id) => s + BY_ID[id].dur, 0), target = +$("#setTarget").value * 60;
  $("#lenNow").textContent = fmt(total); $("#lenTarget").textContent = fmt(target);
  $("#lenBar").style.width = Math.min(100, (total / target) * 100) + "%";
  $("#setCount").textContent = `${state.set.length} track${state.set.length === 1 ? "" : "s"}`;
  let hot = 0, drop = 0;
  if (!state.set.length) {
    ul.append(el("li", { class: "set-empty" }, [el("strong", { text: "Nothing on deck yet" }), document.createTextNode("Call your shot above, or tap + on any track in the crate.")]));
  }
  state.set.forEach((id, i) => {
    const t = BY_ID[id];
    if (i > 0) {
      const tr = transition(BY_ID[state.set[i - 1]], t); tr.hot ? hot++ : drop++;
      ul.append(el("li", { class: "trans " + (tr.hot ? "hot" : "drop"), "aria-label": tr.hot ? "Still hot" : "Heat drop" }, [
        el("span", { class: "badge", text: tr.hot ? "🔥 Still Hot" : "❄ Heat Drop" }), el("span", { class: "why", text: tr.why })
      ]));
    }
    const li = el("li", { class: "slot", draggable: "true" }, [
      el("span", { class: "num", title: "Drag to reorder", text: String(i + 1).padStart(2, "0") }),
      el("div", { class: "s-main" }, [
        el("div", { class: "t-title", text: t.title }),
        el("div", { class: "s-line" }, [el("span", { text: t.artist }), el("span", { class: "mono", text: `${t.bpm} BPM` }), el("span", { class: "mono", style: `color:${keyColor(t.key)}`, text: `${t.key} · ${STD[t.key]}` }), el("span", { text: t.source }), ...trackTags(t).filter(x => !x.classList.contains("dnp"))])
      ]),
      el("div", { class: "s-acts" }, [
        el("button", { class: "ico", type: "button", "aria-label": "Move up", title: "Move up", text: "↑", disabled: i === 0, onclick: () => move(i, i - 1) }),
        el("button", { class: "ico", type: "button", "aria-label": "Move down", title: "Move down", text: "↓", disabled: i === state.set.length - 1, onclick: () => move(i, i + 1) }),
        el("button", { class: "ico", type: "button", "aria-label": `Swap ${t.title}`, title: "Swap for a better fit", text: "⟲", onclick: () => showSwap(i) }),
        el("button", { class: "ico", type: "button", "aria-label": `Remove ${t.title}`, title: "Remove", text: "✕", onclick: () => { state.set.splice(i, 1); refresh(); } })
      ])
    ]);
    li.addEventListener("dragstart", e => { dragFrom = i; li.classList.add("dragging"); e.dataTransfer.effectAllowed = "move"; try { e.dataTransfer.setData("text/plain", String(i)); } catch {} });
    li.addEventListener("dragend", () => { li.classList.remove("dragging"); dragFrom = null; });
    li.addEventListener("dragover", e => { e.preventDefault(); li.classList.add("over"); });
    li.addEventListener("dragleave", () => li.classList.remove("over"));
    li.addEventListener("drop", e => { e.preventDefault(); li.classList.remove("over"); if (dragFrom != null && dragFrom !== i) move(dragFrom, i); });
    ul.append(li);
  });
  $("#heatScore").innerHTML = "";
  if (state.set.length > 1) {
    $("#heatScore").append(el("span", { style: "color:var(--ok)", text: `🔥 ${hot} still hot` }), el("span", { style: "color:var(--ice)", text: `❄ ${drop} heat drop${drop === 1 ? "" : "s"}` }));
  }
  const mk = (box, set) => { const b = $(box); b.innerHTML = ""; if (!set.size) b.append(el("span", { class: "count", text: "None yet. Use ★ or ⦸ in the crate." })); set.forEach(id => b.append(el("span", { class: "tog", text: `${BY_ID[id].title} — ${BY_ID[id].artist}` }))); };
  mk("#mustList", state.must); mk("#dnpList", state.dnp);
  renderSaved();
}
function move(a, b) { const [x] = state.set.splice(a, 1); state.set.splice(b, 0, x); refresh(); }

function renderSaved() {
  const box = $("#savedList"); box.innerHTML = "";
  if (!state.saved.length) { box.append(el("span", { class: "count", text: "Saved sets stay in this browser." })); return; }
  state.saved.forEach((s, i) => box.append(el("div", { class: "saved-item" }, [
    el("div", {}, [el("div", { class: "nm", text: s.name }), el("div", { class: "sm", text: `${s.tag} · ${s.ids.length} tracks · saved ${new Date(s.at).toLocaleDateString()}` })]),
    el("div", { class: "acts" }, [
      el("button", { class: "btn small", type: "button", text: "Load", onclick: () => { state.set = s.ids.filter(id => BY_ID[id]); $("#setName").value = s.name; $("#setTag").value = s.tag; refresh(); toast(`Loaded "${s.name}"`); } }),
      el("button", { class: "btn small", type: "button", text: "Duplicate", onclick: () => { state.set = s.ids.filter(id => BY_ID[id]); $("#setName").value = s.name + " (copy)"; $("#setTag").value = s.tag; refresh(); } }),
      el("button", { class: "btn small ghost", type: "button", text: "Delete", onclick: () => { state.saved.splice(i, 1); store.set("saved", state.saved); renderSaved(); } })
    ])
  ])));
}

/* ---------- Modals ---------- */
let lastFocus = null;
function openModal(title, kids) {
  lastFocus = document.activeElement;
  $("#modalTitle").textContent = title; const b = $("#modalBody"); b.innerHTML = ""; kids.forEach(k => b.append(k));
  $("#modal").hidden = false; $("#modalClose").focus();
}
function closeModal() { $("#modal").hidden = true; lastFocus?.focus?.(); }
$("#modalClose").addEventListener("click", closeModal);
$("#modal").addEventListener("click", e => { if (e.target.id === "modal") closeModal(); });
document.addEventListener("keydown", e => { if (e.key === "Escape" && !$("#modal").hidden) closeModal(); });

function suggestionRow(t, label, onPick, extra) {
  return el("div", { class: "row" }, [
    el("div", {}, [el("div", { class: "t-title", text: t.title }), el("div", { class: "t-meta" }, [el("span", { text: t.artist }), extra ? el("span", { text: extra }) : null, ...trackTags(t)])]),
    el("div", { class: "bpm" }, [document.createTextNode(t.bpm), el("small", { text: "BPM" })]),
    keyBadge(t.key),
    el("div", { class: "acts" }, [el("button", { class: "btn small", type: "button", text: label, onclick: onPick })])
  ]);
}
function showMixes(t) {
  const list = TRACKS.filter(x => x.id !== t.id && !state.dnp.has(x.id) && !(state.clean && x.explicit) && transition(t, x).hot)
    .sort((a, b) => cost(t, a) - cost(t, b));
  openModal(`Mixes with ${t.title}`, [
    el("p", { class: "note", text: `${t.bpm} BPM · ${t.key} (${STD_LONG[t.key]}). These blend in without a heat drop.` }),
    ...(list.length ? list.map(x => suggestionRow(x, state.set.includes(x.id) ? "In set" : "Add", () => { if (!state.set.includes(x.id)) { state.set.push(x.id); refresh(); toast(`Added ${x.title}`); } }, transition(t, x).why)) : [el("p", { class: "empty", text: "Nothing in the crate blends cleanly with this one." })])
  ]);
}
function showSwap(i) {
  const cur = BY_ID[state.set[i]], prev = BY_ID[state.set[i - 1]], next = BY_ID[state.set[i + 1]];
  const pool = TRACKS.filter(x => !state.set.includes(x.id) && !state.dnp.has(x.id) && !(state.clean && x.explicit));
  const score = x => (prev ? cost(prev, x) : 0) + (next ? cost(x, next) : 0) + (x.genre === cur.genre ? 0 : 3);
  const picks = pool.sort((a, b) => score(a) - score(b)).slice(0, 3);
  openModal(`Swap out ${cur.title}`, [
    el("p", { class: "note", text: "Best fits for this spot, based on the songs before and after it." }),
    ...picks.map(x => suggestionRow(x, "Swap in", () => { state.set[i] = x.id; closeModal(); refresh(); toast(`Swapped in ${x.title}`); }))
  ]);
}

/* ---------- Call Your Shot ---------- */
function parseRequest(text) {
  const s = text.toLowerCase(), c = { genres: [], keys: [], decades: [] };
  const range = s.match(/(\d{2,3})\s*(?:-|–|—|to)\s*(\d{2,3})\s*(?:bpm)?/);
  if (range) { c.bpmMin = +range[1]; c.bpmMax = +range[2]; }
  else { const one = s.match(/(\d{2,3})\s*bpm/); if (one) { c.bpmMin = +one[1] - 4; c.bpmMax = +one[1] + 4; } }
  const gmap = { "Hip-Hop": /hip[\s-]?hop|rap\b/, "R&B": /r&b|r ?n ?b|rnb|soul/, "Pop": /\bpop\b/, "House": /house|edm|dance music|techno/, "Afrobeats": /afro/ };
  for (const [g, re] of Object.entries(gmap)) if (re.test(s)) c.genres.push(g);
  if (/clean|no explicit|radio|family|kid|school|wedding|corporate/.test(s)) c.explicit = "clean";
  else if (/explicit|dirty|uncut/.test(s)) c.explicit = "explicit";
  if (/instrumental/.test(s)) c.vocal = "instrumental"; else if (/vocal/.test(s)) c.vocal = "vocal";
  if (/remix/.test(s)) c.version = /no remix|without remix|originals? only/.test(s) ? "original" : "remix";
  else if (/originals? only/.test(s)) c.version = "original";
  const dec = s.matchAll(/(?:(19|20)?([0-9])0)'?s\b/g);
  for (const m of dec) { const d = m[1] ? +(m[1] + m[2] + "0") : (+m[2] >= 5 ? 1900 + +m[2] * 10 : 2000 + +m[2] * 10); if (DECADES.includes(d) && !c.decades.includes(d)) c.decades.push(d); }
  const hr = s.match(/(\d+(?:\.\d+)?)\s*(?:hours?|hrs?|hr)\b/), mn = s.match(/(\d+)\s*(?:minutes?|mins?|min)\b/);
  c.minutes = hr ? Math.round(+hr[1] * 60) : mn ? +mn[1] : /an hour|one hour/.test(s) ? 60 : undefined;
  if (/warm[\s-]?up|opener|cocktail/.test(s) && c.bpmMax == null) { c.bpmMin = 80; c.bpmMax = 112; }
  if (/peak|banger|turn up|hype/.test(s) && c.bpmMin == null) { c.bpmMin = 100; c.bpmMax = 130; }
  TRACKS.forEach(t => { if (s.includes(t.artist.toLowerCase().split(/ ft\.| &/)[0])) c.artist = t.artist.split(/ ft\.| &/)[0]; });
  return c;
}
function applyCriteria(c) {
  const f = DEFAULT_FILTERS();
  if (c.bpmMin != null) f.bpmMin = Math.max(60, Math.min(180, Math.round(c.bpmMin)));
  if (c.bpmMax != null) f.bpmMax = Math.max(60, Math.min(180, Math.round(c.bpmMax)));
  if (f.bpmMin > f.bpmMax) [f.bpmMin, f.bpmMax] = [f.bpmMax, f.bpmMin];
  f.genres = (c.genres || []).filter(g => GENRES.includes(g));
  f.keys = (c.keys || []).filter(k => STD[k]);
  f.decades = (c.decades || []).map(Number).filter(d => DECADES.includes(d));
  if (["vocal", "instrumental"].includes(c.vocal)) f.vocal = c.vocal;
  if (["clean", "explicit"].includes(c.explicit)) f.explicit = c.explicit;
  if (["original", "remix"].includes(c.version)) f.version = c.version;
  if (c.artist) f.artist = String(c.artist);
  if (c.remixer) f.remixer = String(c.remixer);
  return f;
}
function buildSet(f, minutes) {
  const target = (minutes || +$("#setTarget").value) * 60;
  const must = [...state.must].filter(id => !(state.clean && BY_ID[id].explicit));
  const pool = TRACKS.filter(t => matches(t, f) && !state.dnp.has(t.id) && !must.includes(t.id)).map(t => t.id);
  for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
  const pick = must.slice(); let total = pick.reduce((s, id) => s + BY_ID[id].dur, 0);
  for (const id of pool) { if (total >= target) break; pick.push(id); total += BY_ID[id].dur; }
  return { ids: orderFlow(pick), poolSize: pool.length, total, target };
}
const CLAUDE_PROMPT = req => `You turn a DJ's plain-English request into JSON filters for a music library.
Library facts: genres = ${JSON.stringify(GENRES)}; BPM spans 70–174; decades available = [1990,2000,2010,2020]; keys use Camelot notation like "8A".
Artists in the library: ${JSON.stringify([...new Set(TRACKS.map(t => t.artist))])}.
Return ONLY a JSON object with these optional fields:
{"bpmMin":number,"bpmMax":number,"genres":string[],"keys":string[],"decades":number[],"vocal":"vocal"|"instrumental","explicit":"clean"|"explicit","version":"original"|"remix","artist":string,"remixer":string,"minutes":number,"summary":string}
Rules: leave a field out when the request doesn't constrain it. Weddings, school and corporate events imply "explicit":"clean". "Warm-up" suggests lower BPMs, "peak time" higher. Map moods or eras to the closest genres, BPM range and decades. "summary" is one short sentence describing the set you'd build.
Request: ${JSON.stringify(req)}`;

let sampleFn; // undefined = unknown, null = unavailable
async function getSample() {
  if (sampleFn !== undefined) return sampleFn;
  if (!window.claude?.use) return (sampleFn = null);
  try { sampleFn = await window.claude.use("sample"); } catch { sampleFn = null; }
  return sampleFn;
}
async function callShot() {
  const text = $("#shotInput").value.trim(), status = $("#shotStatus");
  if (!text) { toast("Type what the night needs first."); $("#shotInput").focus(); return; }
  const btn = $("#shotBtn"); btn.disabled = true;
  status.innerHTML = ""; status.append(el("span", { class: "spark" }), document.createTextNode(" Warming up the decks…"));
  let c = null, via = "quick match", summary = "";
  const sample = await getSample();
  if (sample) {
    try { status.lastChild.textContent = " Asking Claude to read the room…"; c = await sample.json(CLAUDE_PROMPT(text), { modelTier: "quick" }); via = "Claude"; summary = c?.summary || ""; }
    catch (e) { c = null; if (e?.code === "not_granted") sampleFn = null; }
  }
  if (!c || typeof c !== "object") c = parseRequest(text);
  const f = applyCriteria(c);
  if (c.minutes) { const opts = [...$("#setTarget").options].map(o => +o.value); const near = opts.reduce((a, b) => Math.abs(b - c.minutes) < Math.abs(a - c.minutes) ? b : a); $("#setTarget").value = near; }
  state.filters = f;
  const res = buildSet(f, c.minutes);
  state.set = res.ids;
  if (/wedding/i.test(text)) $("#setTag").value = "Wedding"; else if (/corporate/i.test(text)) $("#setTag").value = "Corporate"; else if (/school/i.test(text)) $("#setTag").value = "School"; else if (/party|birthday/i.test(text)) $("#setTag").value = "Party"; else if (/club|peak/i.test(text)) $("#setTag").value = "Club";
  btn.disabled = false; refresh();
  status.innerHTML = "";
  const used = [f.genres.length && f.genres.join(" / "), (f.bpmMin > 60 || f.bpmMax < 180) && `${f.bpmMin}–${f.bpmMax} BPM`, f.decades.length && f.decades.map(d => String(d).slice(2) + "s").join(", "), f.explicit !== "any" && f.explicit, f.vocal !== "any" && f.vocal, f.version !== "any" && f.version + "s", f.artist && f.artist, f.keys.length && f.keys.join(" "), `${$("#setTarget").selectedOptions[0].text} target`].filter(Boolean);
  status.append(el("span", { text: res.ids.length ? `Built ${res.ids.length} tracks (${fmt(res.total)}) with ${via}.` : "Nothing matched that call. Try a wider BPM range or fewer genres." }));
  used.forEach(u => status.append(el("span", { class: "used", text: u })));
  if (summary) status.append(el("span", { text: summary }));
  if (res.ids.length && res.total < res.target * 0.8) status.append(el("span", { text: `The crate only had ${fmt(res.total)} that fit. Loosen a filter to fill the time.` }));
}
$("#shotBtn").addEventListener("click", callShot);
$("#shotInput").addEventListener("keydown", e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); callShot(); } });

/* ---------- Export ---------- */
const xmlEsc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const fileName = t => `${t.artist} - ${t.title}.mp3`.replace(/[\\/:*?"<>|]/g, "");
const MUSIC_DIR = "Music/HeatCheck";
const setTracks = () => state.set.map(id => BY_ID[id]);
const safeName = () => ($("#setName").value.trim() || "HeatCheck Set").replace(/[\\/:*?"<>|]/g, "");
function toM3U() {
  return ["#EXTM3U", `#PLAYLIST:${safeName()}`, ...setTracks().flatMap(t => [`#EXTINF:${t.dur},${t.artist} - ${t.title}`, `${MUSIC_DIR}/${fileName(t)}`])].join("\n") + "\n";
}
function toRekordbox() {
  const ts = setTracks();
  const tracks = ts.map((t, i) => `    <TRACK TrackID="${i + 1}" Name="${xmlEsc(t.title)}" Artist="${xmlEsc(t.artist)}" Genre="${xmlEsc(t.genre)}" Year="${t.year}" TotalTime="${t.dur}" AverageBpm="${t.bpm.toFixed(2)}" Tonality="${xmlEsc(STD[t.key].replace("♭", "b").replace("♯", "#"))}" Remixer="${xmlEsc(t.remixer)}" Comments="${xmlEsc((t.explicit ? "Explicit" : "Clean") + (t.instrumental ? " · Instrumental" : "") + " · " + t.source)}" Location="file://localhost/${encodeURI(MUSIC_DIR + "/" + fileName(t))}"/>`).join("\n");
  const refs = ts.map((t, i) => `        <TRACK Key="${i + 1}"/>`).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>
<DJ_PLAYLISTS Version="1.0.0">
  <PRODUCT Name="HeatCheck" Version="0.1" Company="HeatCheck"/>
  <COLLECTION Entries="${ts.length}">
${tracks}
  </COLLECTION>
  <PLAYLISTS>
    <NODE Type="0" Name="ROOT" Count="1">
      <NODE Name="${xmlEsc(safeName())}" Type="1" KeyType="0" Entries="${ts.length}">
${refs}
      </NODE>
    </NODE>
  </PLAYLISTS>
</DJ_PLAYLISTS>
`;
}
function toNML() {
  const ts = setTracks();
  const loc = t => `VOLUME="" DIR="/:${MUSIC_DIR.split("/").join("/:")}/:" FILE="${xmlEsc(fileName(t))}"`;
  const entries = ts.map(t => `<ENTRY TITLE="${xmlEsc(t.title)}" ARTIST="${xmlEsc(t.artist)}"><LOCATION ${loc(t)}></LOCATION><INFO GENRE="${xmlEsc(t.genre)}" PLAYTIME="${t.dur}" KEY="${xmlEsc(STD_LONG[t.key])}" REMIXER="${xmlEsc(t.remixer)}"></INFO><TEMPO BPM="${t.bpm.toFixed(6)}" BPM_QUALITY="100.000000"></TEMPO><MUSICAL_KEY VALUE="${TRAKTOR_KEY[t.key]}"></MUSICAL_KEY></ENTRY>`).join("\n");
  const pl = ts.map(t => `<ENTRY><PRIMARYKEY TYPE="TRACK" KEY="/:${xmlEsc(MUSIC_DIR.split("/").join("/:"))}/:${xmlEsc(fileName(t))}"></PRIMARYKEY></ENTRY>`).join("\n");
  return `<?xml version="1.0" encoding="UTF-8" standalone="no" ?>
<NML VERSION="19"><HEAD COMPANY="www.native-instruments.com" PROGRAM="Traktor"></HEAD>
<COLLECTION ENTRIES="${ts.length}">
${entries}
</COLLECTION>
<PLAYLISTS><NODE TYPE="FOLDER" NAME="$ROOT"><SUBNODES COUNT="1">
<NODE TYPE="PLAYLIST" NAME="${xmlEsc(safeName())}"><PLAYLIST ENTRIES="${ts.length}" TYPE="LIST">
${pl}
</PLAYLIST></NODE>
</SUBNODES></NODE></PLAYLISTS>
</NML>
`;
}
function toCSV() {
  const q = v => `"${String(v).replace(/"/g, '""')}"`;
  return ["#,Title,Artist,Genre,BPM,Camelot,Key,Year,Length,Lyrics,Vocals,Version,Remixer,Service",
    ...setTracks().map((t, i) => [i + 1, t.title, t.artist, t.genre, t.bpm, t.key, STD_LONG[t.key], t.year, fmt(t.dur), t.explicit ? "Explicit" : "Clean", t.instrumental ? "Instrumental" : "Vocal", t.remix ? "Remix" : "Original", t.remixer, t.source].map(q).join(","))].join("\n") + "\n";
}
function toTracklist() {
  const ts = setTracks(); let clock = 0;
  const lines = ts.map((t, i) => { const line = `${String(i + 1).padStart(2, "0")}. [${fmt(clock)}] ${t.artist} – ${t.title}  (${t.bpm} BPM, ${t.key})`; clock += t.dur; return line; });
  return `${safeName()}\n${$("#setTag").value} · ${ts.length} tracks · ${fmt(clock)}\n\n${lines.join("\n")}\n\nBuilt with HeatCheck — set the vibe, keep the heat.\n`;
}
const FORMATS = [
  { id: "rekordbox", label: "Rekordbox", sub: "Rekordbox XML", ext: "xml", mime: "application/xml", make: toRekordbox, how: "In Rekordbox: Preferences → View → turn on rekordbox xml, then pick this file under Advanced → Database → Imported Library. The playlist appears in the rekordbox xml tree." },
  { id: "serato", label: "Serato DJ", sub: "M3U playlist", ext: "m3u", mime: "audio/x-mpegurl", make: toM3U, how: "Drag the .m3u file onto the Crates panel in Serato DJ to make a new crate." },
  { id: "traktor", label: "Traktor Pro", sub: "NML playlist", ext: "nml", mime: "application/xml", make: toNML, how: "In Traktor's browser, right-click Playlists → Import Playlist and choose the .nml file." },
  { id: "djay", label: "djay Pro", sub: "M3U playlist", ext: "m3u", mime: "audio/x-mpegurl", make: toM3U, how: "Open the .m3u file with djay Pro, or drag it into djay's library sidebar." },
  { id: "virtualdj", label: "VirtualDJ", sub: "M3U playlist", ext: "m3u", mime: "audio/x-mpegurl", make: toM3U, how: "Drag the .m3u file into a VirtualDJ playlist folder in the browser." },
  { id: "csv", label: "Spreadsheet", sub: "CSV", ext: "csv", mime: "text/csv", make: toCSV, how: "Opens in Excel, Google Sheets or Numbers." },
  { id: "txt", label: "Tracklist", sub: "Text with cue times", ext: "txt", mime: "text/plain", make: toTracklist, how: "Paste into a mix description, a client email or a set note." }
];
let downloadsCap;
async function getDownloads() {
  if (downloadsCap !== undefined) return downloadsCap;
  if (!window.claude?.use) return (downloadsCap = null);
  try { downloadsCap = await window.claude.use("downloads"); } catch { downloadsCap = null; }
  return downloadsCap;
}
async function saveFile(fmtDef, text) {
  const name = `${safeName()}.${fmtDef.ext}`;
  if (window.claude?.use) {
    const dl = await getDownloads();
    if (dl && ["csv", "txt"].includes(fmtDef.ext)) {
      try { await dl.save({ filename: name, data: text }); toast(`Saved ${name}`); } catch (e) { if (e?.code !== "declined") toast("Couldn't save the file here. Use Copy instead."); }
      return;
    }
    toast(`Copy the text and save it as ${name}. Direct ${fmtDef.ext.toUpperCase()} downloads work in the GitHub version.`);
    return;
  }
  const url = URL.createObjectURL(new Blob([text], { type: fmtDef.mime + ";charset=utf-8" }));
  const a = el("a", { href: url, download: name }); document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000); toast(`Downloaded ${name}`);
}
function showExport() {
  if (!state.set.length) { toast("Add some tracks to the set first."); return; }
  const send = el("div", { class: "export-grid" }, SERVICES.map(s => el("button", { class: "btn", type: "button", onclick: () => toast(`Connect ${s} to send sets straight to your account. Demo mode uses file export for now.`) }, [el("span", { text: `Send to ${s}` }), el("small", { text: "Needs a connected account" })])));
  const grid = el("div", { class: "export-grid" }, FORMATS.map(fd => el("button", { class: "btn", type: "button", onclick: () => showFormat(fd) }, [el("span", { text: fd.label }), el("small", { text: fd.sub })])));
  openModal("Send / Export", [
    el("h4", { class: "flabel", text: "Straight to your streaming account" }), send,
    el("p", { class: "note", text: "Sets saved to TIDAL, Beatport, Beatsource or SoundCloud show up inside Rekordbox, Serato, Traktor, djay Pro and VirtualDJ through their built-in streaming support." }),
    el("h4", { class: "flabel", text: "Export a playlist file" }), grid
  ]);
}
function showFormat(fd) {
  const text = fd.make();
  const pre = el("pre", { tabindex: "0", text });
  openModal(`${fd.label} · ${fd.sub}`, [
    el("p", { class: "note", text: fd.how }),
    el("p", { class: "note", text: `Demo tracks point to ${MUSIC_DIR}/Artist - Title.mp3. With your own library, HeatCheck keeps your real file locations.` }),
    pre,
    el("div", { class: "preset-row" }, [
      el("button", { class: "btn fire", type: "button", text: "Download", onclick: () => saveFile(fd, text) }),
      el("button", { class: "btn", type: "button", text: "Copy", onclick: async () => {
        try { await navigator.clipboard.writeText(text); toast("Copied"); }
        catch { const r = document.createRange(); r.selectNodeContents(pre); const s = getSelection(); s.removeAllRanges(); s.addRange(r); toast("Selected. Press Ctrl/Cmd + C to copy."); }
      } }),
      el("button", { class: "btn ghost", type: "button", text: "Back", onclick: showExport })
    ])
  ]);
}

/* ---------- Wiring ---------- */
function refresh() { renderFilters(); renderLibrary(); renderSet(); }
const clampBpm = v => Math.max(60, Math.min(180, +v || 60));
[["bpmMin", "bpmMin"], ["bpmMinR", "bpmMin"], ["bpmMax", "bpmMax"], ["bpmMaxR", "bpmMax"]].forEach(([id, key]) => {
  $("#" + id).addEventListener(id.endsWith("R") ? "input" : "change", e => {
    state.filters[key] = clampBpm(e.target.value);
    if (state.filters.bpmMin > state.filters.bpmMax) { if (key === "bpmMin") state.filters.bpmMax = state.filters.bpmMin; else state.filters.bpmMin = state.filters.bpmMax; }
    refresh();
  });
});
$("#artistIn").addEventListener("change", e => { state.filters.artist = e.target.value.trim(); refresh(); });
$("#remixerIn").addEventListener("change", e => { state.filters.remixer = e.target.value.trim(); refresh(); });
$("#keyClear").addEventListener("click", () => { state.filters.keys = []; refresh(); });
$("#search").addEventListener("input", e => { state.search = e.target.value; renderLibrary(); });
$("#sortBy").addEventListener("change", e => { state.sort = e.target.value; renderLibrary(); });
$("#resetFilters").addEventListener("click", () => { state.filters = DEFAULT_FILTERS(); state.search = ""; $("#search").value = ""; refresh(); });
$("#addAll").addEventListener("click", () => { const add = visibleTracks().filter(t => !state.set.includes(t.id) && !state.dnp.has(t.id)).map(t => t.id); state.set.push(...add); refresh(); toast(`Added ${add.length} tracks`); });
$("#cleanMode").checked = state.clean;
$("#cleanMode").addEventListener("change", e => { state.clean = e.target.checked; store.set("clean", state.clean); refresh(); toast(state.clean ? "Clean Mode on: explicit tracks hidden everywhere" : "Clean Mode off"); });
$("#setTarget").addEventListener("change", renderSet);
$("#fixFlow").addEventListener("click", () => {
  if (state.set.length < 2) { toast("Add at least two tracks first."); return; }
  const before = state.set.slice(1).filter((id, i) => !transition(BY_ID[state.set[i]], BY_ID[id]).hot).length;
  state.set = orderFlow(state.set); refresh();
  const after = state.set.slice(1).filter((id, i) => !transition(BY_ID[state.set[i]], BY_ID[id]).hot).length;
  toast(after < before ? `Heat drops: ${before} → ${after}` : after === 0 ? "Every blend is still hot" : `Smoothest order found. ${after} heat drop${after === 1 ? "" : "s"} left; try Swap on those.`);
});
$("#clearSet").addEventListener("click", () => { state.set = []; refresh(); });
$("#saveSet").addEventListener("click", () => {
  if (!state.set.length) { toast("Add some tracks to the set first."); return; }
  const name = $("#setName").value.trim() || "Untitled set";
  const i = state.saved.findIndex(s => s.name === name);
  const rec = { name, tag: $("#setTag").value, ids: state.set.slice(), at: Date.now() };
  i >= 0 ? (state.saved[i] = rec) : state.saved.unshift(rec);
  store.set("saved", state.saved); renderSaved(); toast(`Saved "${name}"`);
});
$("#exportBtn").addEventListener("click", showExport);
$("#artistList").append(...[...new Set(TRACKS.map(t => t.artist))].sort().map(a => el("option", { value: a })));
$("#remixerList").append(...[...new Set(TRACKS.map(t => t.remixer).filter(Boolean))].sort().map(a => el("option", { value: a })));

/* ---------- Start in a working state ---------- */
renderServices(); renderExamples();
$("#shotInput").value = EXAMPLES[0];
state.filters = applyCriteria(parseRequest(EXAMPLES[0]));
$("#setTarget").value = "45";
state.set = orderFlow(["t15", "t14", "t19", "t8", "t22", "t17", "t18", "t29", "t4"].filter(id => BY_ID[id]));
state.set = state.set.filter(id => !BY_ID[id].explicit);
refresh();
$("#shotStatus").append(el("span", { text: "Sample set loaded. Call your own shot or edit the set below." }));

// test hook for Node checks
if (typeof window !== "undefined") window.__heatcheck = { keyCompat, bpmDist, transition, orderFlow, parseRequest, applyCriteria, TRACKS, BY_ID };
})();
