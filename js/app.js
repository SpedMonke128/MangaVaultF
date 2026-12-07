(() => {
'use strict';
const $ = (s, el = document) => el.querySelector(s);
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clone = v => JSON.parse(JSON.stringify(v));
const PAGES = 8, KEY = 'mangaVault.v1';

/* ---------- state ---------- */
/* version 1.13: titles with no cover image were removed from the catalog */
const NO_COVER = new Set(["midnight-lessons", "i-got-stuck-in-a-poorly-made-game", "to-hell-with-this-mistress", "sweet-romance-spicy-roommates", "that-was-my-lucky-break", "echo-remains", "i-miss-your-blue-hair", "master-of-tides", "good-witch-bad-boy", "no-boys-no-band", "blue-moon", "babel", "frostbite", "innova-galactic-enterprises", "right-before-the-sun-sets", "running-red", "3-of-seven", "save-the-demon-king", "one-punch-man-2", "haikyu", "legend-of-the-northern-blade", "attack-on-titan", "blue-lock", "fruits-basket", "gantz", "pluto", "fairy-tail", "ranma-1-2", "yu-yu-hakusho", "mob-psycho-100", "chihayafuru", "uzumaki", "tokyo-revengers", "space-brothers", "horimiya", "soul-eater", "fire-force", "toriko", "parasyte", "ouran-high-school-host-club", "cardcaptor-sakura", "barakamon", "yotsuba", "inuyasha", "tomb-raider-king", "nano-machine", "the-beginning-after-the-end", "noblesse", "the-god-of-high-school", "the-gamer", "cheese-in-the-trap", "weak-hero", "battle-through-the-heavens", "soul-land", "tales-of-demons-and-gods", "perfect-world", "martial-universe", "swallowed-star", "heaven-official-s-blessing", "grandmaster-of-demonic-cultivation", "great-teacher-onizuka", "black-lagoon", "hellsing", "trigun", "kimi-ni-todoke", "skip-beat", "banana-fish", "maid-sama", "blame", "initial-d", "black-jack", "beastars", "gals", "monster-musume", "miss-kobayashi-s-dragon-maid", "salaryman-kintaro", "my-next-life-as-a-villainess-all-routes-lead-to-doom", "i-am-a-hero", "highschool-of-the-dead", "neon-genesis-evangelion", "mobile-suit-gundam-the-origin", "hana-kimi", "princess-jellyfish", "sword-art-online-aincrad", "hack-legend-of-the-twilight", "sailor-moon", "puella-magi-madoka-magica", "d-gray-man", "noragami", "ao-haru-ride", "orange", "your-lie-in-april", "march-comes-in-like-a-lion", "ghost-in-the-shell", "lone-wolf-and-cub", "pandora-hearts", "vampire-knight", "fushigi-yugi", "kamisama-kiss", "nodame-cantabile", "eyeshield-21", "the-prince-of-tennis", "medaka-box", "fist-of-the-north-star", "saint-seiya", "yu-gi-oh", "black-butler", "true-beauty", "annarasumanara", "dr-frost", "hellbound", "hardcore-leveling-warrior", "return-of-the-mount-hua-sect", "rebirth-of-the-urban-immortal-cultivator", "against-the-gods", "the-great-ruler", "throne-of-seal", "soul-land-ii", "stellar-transformation", "paradise-kiss", "rave-master"]);
const toCatalog = () => SEED.filter(r => !NO_COVER.has(r[0])).map(([id,title,type,status,year,chapters,genres,themes,rating,demo,author,summary]) =>
  ({id,title,type,status,year,chapters,genres,themes,formats:FORMAT_OF[id]||[],rating,demo,author,summary,
    langs: type==='Manga' ? ['English','Japanese','Spanish','French'] : type==='Manhwa' ? ['English','Korean','Portuguese'] : type==='Manhua' ? ['English','Chinese','Spanish'] : ['English']}));
const allOn = list => Object.fromEntries(list.map(x => [x, true]));
const defaultPrefs = () => ({rating:allOn(RATINGS),type:allOn(TYPES),demo:allOn(DEMOS),genre:allOn(GENRES),theme:allOn(THEMES)});
const defaultSettings = () => ({siteLang:'English',emailChapters:true,emailNews:true,textSize:'normal',contrast:false,theme:'light'});
const demoUser = () => ({username:'The_Rocktopus',email:'Example@wtv.com',admin:true,
  library:{
    'apotheosis':{ch:120,page:3,list:'Reading',fav:false,at:4},
    'mythic-item':{ch:120,page:5,list:'Reading',fav:true,at:3},
    'martial-peak':{ch:120,page:1,list:'Reading',fav:false,at:2},
    'naruto':{ch:245,page:2,list:'Reading',fav:true,at:1},
    'one-piece':{ch:1,page:1,list:'Wishlist',fav:false,at:0},
    'dandadan':{ch:1,page:1,list:'Wishlist',fav:false,at:0},
    'sakamoto-days':{ch:1,page:1,list:'Wishlist',fav:false,at:0}},
  notes:[], prefs:defaultPrefs(), settings:defaultSettings(),
  joined:new Date('2026-10-20T12:00:00').getTime(), bio:'Reads a little of everything, mostly manhwa and manhua.', favGenres:['Action','Fantasy','Adventure'],
  history:[{id:'apotheosis',ch:120,at:4},{id:'mythic-item',ch:120,at:3},{id:'martial-peak',ch:120,at:2},{id:'naruto',ch:245,at:1}]});
const fresh = () => ({current:null, users:{}, guest:{prefs:defaultPrefs(),settings:defaultSettings()}, catalog:toCatalog()});

let S = fresh();
try { const saved = JSON.parse(localStorage.getItem(KEY)); if (saved && saved.catalog) S = saved; } catch (e) {}
/* bring a saved catalog up to date, leaving anything an admin changed */
toCatalog().forEach(fresh => {
  const s = S.catalog.find(s => s.id === fresh.id);
  if (!s || s.summary !== OLD_SUMMARIES[s.id]) return;
  const untouched = s.id === 'extinctive' && s.type === 'Manhua';
  Object.assign(s, {summary:fresh.summary}, untouched ? {type:fresh.type, genres:fresh.genres, themes:fresh.themes, rating:fresh.rating, langs:fresh.langs} : {});
});
/* version 1.7: summaries that were saved inside the genre list go back to the summary field */
S.catalog.forEach(s => {
  const i = s.genres.findIndex(g => g.length > 30);
  if (i < 0) return;
  const text = s.genres.splice(i,1)[0];
  if (!s.summary || s.summary === LEGACY_SUMMARIES[s.id] || s.summary === OLD_SUMMARIES[s.id]) s.summary = text;
});
/* add titles that arrived in later versions, without bringing back any an admin removed */
{
  const seeded = new Set(S.seeded || [...BASE_IDS, ...S.catalog.map(s => s.id)]), have = new Set(S.catalog.map(s => s.id)), all = toCatalog();
  all.forEach(f => { if (!seeded.has(f.id) && !have.has(f.id)) S.catalog.push(f); });
  S.seeded = all.map(f => f.id);
}
/* version 1.13: take the cover-less titles out of saved catalogs and out of every account's lists */
S.catalog = S.catalog.filter(s => !NO_COVER.has(s.id));
Object.values(S.users).concat(S.guest ? [S.guest] : []).forEach(u => {
  ['library'].forEach(k => { if (u[k] && !Array.isArray(u[k])) NO_COVER.forEach(id => delete u[k][id]); else if (Array.isArray(u[k])) u[k] = u[k].filter(x => !NO_COVER.has(x.id || x.series || x)); });
  if (Array.isArray(u.notes)) u.notes = u.notes.filter(n => !NO_COVER.has(n.series));
});
/* version 1.32: every account keeps its own profile details, history and view */
Object.values(S.users).forEach(u => {
  if (!u.joined) u.joined = Date.now();
  if (typeof u.bio !== 'string') u.bio = '';
  if (!Array.isArray(u.favGenres)) u.favGenres = [];
  if (!Array.isArray(u.history)) u.history = u.admin ? demoUser().history : [];
});
/* version 1.8: bring saved catalogs and preferences up to the new tag list */
{
  const G = new Set(GENRES), T = new Set(THEMES), fresh = new Map(toCatalog().map(x => [x.id, x]));
  if ((S.tagsV || 0) < 3){
    S.catalog.forEach(s => {
      const n = fresh.get(s.id), all = [...new Set([...s.genres, ...s.themes, ...(n ? [...n.genres, ...n.themes] : [])])];
      s.genres = all.filter(x => G.has(x)); s.themes = all.filter(x => T.has(x));
      s.formats = [...new Set([...(s.formats || []), ...(n ? n.formats : [])])];
    });
    S.tagsV = 3;
  }
  S.catalog.forEach(s => { s.formats = s.formats || []; });
  if ((S.sumV || 0) < 1){
    S.catalog.forEach(s => { const n = fresh.get(s.id); if (n && n.summary && !s.summary) s.summary = n.summary; });
    S.sumV = 1;
  }
  if ((S.sumV || 0) < 2){
    S.catalog.forEach(s => { const n = fresh.get(s.id); if (n && n.summary && !s.summary) s.summary = n.summary; });
    S.sumV = 2;
  }
  if ((S.sumV || 0) < 3){
    S.catalog.forEach(s => { const n = fresh.get(s.id); if (n && n.summary && !s.summary) s.summary = n.summary; });
    S.sumV = 3;
  }
  const fill = p => { for (const [k,list] of [['rating',RATINGS],['type',TYPES],['demo',DEMOS],['genre',GENRES],['theme',THEMES]]) for (const o of list) if (p[k][o] === undefined) p[k][o] = true; };
  fill(S.guest.prefs); Object.values(S.users).forEach(u => fill(u.prefs));
}
/* one-time type corrections for saved catalogs */
if (!S.typesFixed){
  toCatalog().filter(f => ['apotheosis','glutton'].includes(f.id)).forEach(f => {
    const s = S.catalog.find(s => s.id === f.id);
    if (s && s.type === 'Manhwa') Object.assign(s, {type:f.type, langs:f.langs});
  });
  S.typesFixed = true;
}
/* version 1.22: titles that ended in the real update snapshot become Completed; the demo account gets three watched titles */
if ((S.liveV || 0) < 1){
  S.catalog.forEach(s => { if (LIVE_UPDATES[s.id]?.final) s.status = 'Completed'; });
  const d = S.users.The_Rocktopus;
  if (d && d.library) ['one-piece','dandadan','sakamoto-days'].forEach(id => { if (!d.library[id]) d.library[id] = {ch:1,page:1,list:'Wishlist',fav:false,at:0}; });
  S.liveV = 1;
}
/* alerts follow the collection: real info where the snapshot has the title, a labeled sample for other ongoing titles */
function syncNotes(u){
  if (!u || !u.library) return;
  const old = new Map((u.notes || []).map(n => [n.series, n]));
  let next = Math.max(0, ...(u.notes || []).map(n => n.id || 0)) + 1;
  const approx = w => /early/i.test(w) ? '2026-12-01' : /mid/i.test(w) ? '2026-11-15' : '';
  const out = [];
  Object.keys(u.library).forEach(id => {
    const s = S.catalog.find(x => x.id === id); if (!s) return;
    const live = LIVE_UPDATES[id]; let a;
    if (live) a = {kind: live.final ? 'Series Ended' : live.stale ? 'Latest Chapter' : 'New Chapter', popup: live.final ? `Final chapter ${live.ch} is out` : `Chapter ${live.ch} is out`, real:true, ch:live.ch, d:live.d || '', when:live.when || '', sort:live.d || approx(live.when || ''), src:live.src, stale:!!live.stale};
    else if (s.status !== 'Completed') a = {kind:'New Chapter', popup:'Sample alert: not a real update', real:false, ch:0, d:'', when:'', sort:'', src:'', stale:false};
    else return;
    const prev = old.get(id);
    out.push(Object.assign({id: prev ? prev.id : next++, series:id, read: prev && prev.ch === a.ch ? prev.read : false}, a));
  });
  out.sort((a,b) => (b.real - a.real) || (b.sort > a.sort ? 1 : b.sort < a.sort ? -1 : 0));
  u.notes = out;
}
const fmtDate = d => new Date(d + 'T12:00:00').toLocaleDateString('en-US', {month:'short', day:'numeric', year:'numeric'});
const agoText = n => {
  if (!n.real) return 'Sample';
  if (!n.d) return n.when;
  const days = Math.floor((Date.now() - new Date(n.d + 'T12:00:00')) / 864e5);
  return days <= 0 ? 'Today' : days === 1 ? 'Yesterday' : days < 60 ? `${days} days ago` : `${Math.round(days/30)} months ago`;
};
const save = () => { Object.values(S.users).forEach(syncNotes); try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const me = () => S.current ? S.users[S.current] : null;
const profile = () => me() || S.guest;
const series = id => S.catalog.find(s => s.id === id);
Object.values(S.users).forEach(syncNotes);

/* view-only state */
const ui = {pop:null, drop:null, tab:'Trending', q:'', filters:defaultPrefs(), colTab:'All', colSort:'Recently read', chStart:null, find:'', adminQ:'', adminShown:60, shown:60, tags:{}, match:'AND', tagQ:''};
const freshFilters = () => ({rating:allOn(RATINGS),type:allOn(TYPES),lang:allOn(LANGS),status:allOn(STATUSES)});
const persist = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
/* each account remembers its own Collection and Search view */
const viewNow = () => ({colTab:ui.colTab, colSort:ui.colSort, tab:ui.tab, filters:ui.filters, tags:ui.tags, match:ui.match});
function applyView(u){
  const v = (u && u.view) || {};
  ui.colTab = v.colTab || 'All'; ui.colSort = v.colSort || 'Recently read'; ui.tab = v.tab || 'Trending';
  ui.filters = Object.assign(freshFilters(), v.filters || {}); ui.tags = v.tags || {}; ui.match = v.match || 'AND'; ui.q = ''; ui.tagQ = '';
}
function captureView(){ const u = me(); if (!u) return; const now = JSON.stringify(viewNow()); if (JSON.stringify(u.view) !== now){ u.view = JSON.parse(now); persist(); } }
const clearFilters = () => { ui.filters = freshFilters(); ui.tags = {}; ui.match = 'AND'; ui.tagQ = ''; };
clearFilters();
applyView(me());

/* ---------- filtering and search ---------- */
function allowed(s){
  const p = profile().prefs;
  return p.rating[s.rating] && p.type[s.type] && p.demo[s.demo] !== false &&
    s.genres.every(g => p.genre[g] !== false) && s.themes.every(t => p.theme[t] !== false);
}
/* keeps letters and numbers of every script (Japanese, Korean, Chinese too) and drops accents, so a title can be searched in any language */
const norm = t => String(t).toLowerCase().replace(/×/g,'x').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').normalize('NFC').replace(/[^\p{L}\p{N} ]/gu,'').replace(/ +/g,' ').trim();
const isLatin = t => /^[a-z0-9 ]+$/.test(t);
/* version 1.36: the site language picks which name of a title is shown, and a search matches a title's name in any language */
const LANG_CODE = {Spanish:'es',French:'fr',Portuguese:'pt',Japanese:'ja',Korean:'ko',Chinese:'zh'};
const LANG_NAME = {ja:'Japanese',ko:'Korean',zh:'Chinese',es:'Spanish',fr:'French',pt:'Portuguese',en:'Also known as'};
const ttl = s => { const c = LANG_CODE[profile().settings?.siteLang]; return (c && NAMES[s.id]?.[c]?.[0]) || s.title; };
const allNames = s => [s.title, ...Object.values(NAMES[s.id] || {}).flat()];
const nameCache = new Map();
const nameKeys = s => { const k = s.id + '|' + s.title; let v = nameCache.get(k); if (!v){ v = allNames(s).map(norm).filter(Boolean); nameCache.set(k, v); } return v; };
function distance(a,b){
  let row = Array.from({length:b.length+1},(_,i)=>i);
  for (let i=1;i<=a.length;i++){
    let prev = row[0]; row[0] = i;
    for (let j=1;j<=b.length;j++){
      const t = row[j];
      row[j] = Math.min(row[j]+1, row[j-1]+1, prev + (a[i-1]===b[j-1]?0:1));
      prev = t;
    }
  }
  return row[b.length];
}
/* title, author, release year or first letter; forgives small typos */
function matches(s, raw){ return !!matchedName(s, raw); }
/* returns true when the title itself matches, or the matching other name when only an alternate name does */
function matchedName(s, raw){
  const q = norm(raw); if (!q) return true;
  const keys = nameKeys(s), title = keys[0] || '', author = norm(s.author || '');
  if (q.length === 1 && isLatin(q)) return title.startsWith(q) || altOf(s, k => isLatin(k) && k.startsWith(q));
  if (/^\d{4}$/.test(q)) return String(s.year) === q;
  const flat = x => x.replace(/ /g,''), qf = flat(q);
  if (title.includes(q) || author.includes(q) || flat(title).includes(qf)) return true;
  const alt = altOf(s, k => k.includes(q) || flat(k).includes(qf));
  if (alt || !isLatin(q)) return alt;
  const near = (w, x) => x.startsWith(w) || (w.length > 3 && distance(w, x.slice(0, Math.max(w.length, x.length))) <= (w.length > 6 ? 2 : 1));
  const words = (title+' '+author).split(' ');
  if (q.split(' ').every(w => words.some(x => near(w, x)))) return true;
  return altOf(s, k => isLatin(k) && q.split(' ').every(w => k.split(' ').some(x => near(w, x))));
}
/* the first other name of a title that passes the test, as written */
function altOf(s, test){
  const n = NAMES[s.id]; if (!n) return false;
  for (const v of Object.values(n).flat()){ const k = norm(v); if (k && test(k)) return v; }
  return false;
}
const rank = (list,id) => { const i = list.indexOf(id); return i < 0 ? list.length : i; };
function sorted(list, tab){
  const copy = [...list];
  if (tab === 'Browse all Titles') return copy.sort((a,b)=>ttl(a).localeCompare(ttl(b), LANG_CODE[profile().settings?.siteLang] || 'en'));
  const fresh = Object.entries(LIVE_UPDATES).filter(([,l])=>!l.stale && liveDate(l) && Date.now() - new Date(liveDate(l) + 'T12:00:00') < 60 * 864e5).sort((a,b)=>liveDate(b[1]).localeCompare(liveDate(a[1]))).map(([id])=>id);
  const order = tab === 'Recently Updated' ? [...fresh, ...UPDATE_ORDER.filter(i=>!fresh.includes(i))] : tab === 'Recently Added' ? ADDED_ORDER : [...TRENDING, ...UPDATE_ORDER.filter(i=>!TRENDING.includes(i))];
  return copy.sort((a,b)=>rank(order,a.id)-rank(order,b.id));
}
function picks(){
  const u = me(); if (!u) return [];
  const score = {};
  Object.keys(u.library).forEach(id => series(id)?.genres.forEach(g => score[g] = (score[g]||0)+1));
  (u.favGenres || []).forEach(g => score[g] = (score[g]||0)+2);
  return S.catalog.filter(s => !u.library[s.id] && allowed(s))
    .map(s => ({s, why:s.genres.filter(g=>score[g]).sort((a,b)=>score[b]-score[a]), n:s.genres.reduce((n,g)=>n+(score[g]||0),0)}))
    .filter(x => x.n).sort((a,b)=>b.n-a.n).slice(0,4);
}

/* ---------- shared pieces ---------- */
const meta = s => [s.type, s.status, s.year].filter(Boolean).join(' - ');
/* sample star rating (4.1 to 4.8), the same every time for a title; not a real reader score */
const stars = s => (4.1 + (hue(s.id) % 8) / 10).toFixed(1);
const liveDate = l => l.d || ({'early Dec 2026':'2026-12-01','mid-Nov 2026':'2026-11-15'}[l.when] || '');
const updLabel = s => {
  const l = LIVE_UPDATES[s.id];
  if (!l) { const m = UPDATED[s.id]; return {line1:`Updated ${m ? (m<60 ? m+'m' : '1h') : '2h'} ago`, line2: ADDED[s.id] ? 'Sample time' : `Chapter ${s.chapters} · sample time`}; }
  return {line1:`${l.final?'Final chapter ':'Chapter '}${l.ch}`, line2:`Updated ${l.d ? agoText({real:true,d:l.d}).toLowerCase() : l.when}`};
};
const SUMMARY_NOTE = {search:'The summary is written in my own words from public descriptions I found by web search (not from this site), so it may be incomplete.', webtoon:'The summary is written in my own words from this title’s WEBTOON page.', knowledge:'The summary is written in my own words from general knowledge, because this title’s page on the source site could not be read here, so it may contain mistakes.'};
const sourceNote = () => '';
const hue = id => [...id].reduce((n,c)=>(n*31+c.charCodeAt(0))%360, 7);
/* purple, blue, rose and brown: no greens */
const COVER_HUES = [255, 232, 280, 345, 4, 20];
const cover = (s, extra='') => {
  const img = s.image || COVERS[s.id];
  return `<div class="cover${img?' hasimg':''}" style="--h:${COVER_HUES[hue(s.id) % COVER_HUES.length]}" aria-hidden="true">${img ? `<img src="${esc(img)}" alt="">` : coverArt(s, hue(s.id))}${extra}<b>${esc(ttl(s))}</b></div>`;
};
const saveBtn = s => {
  const has = me()?.library[s.id];
  return `<button class="btn small ${has?'alt saved':''}" data-act="save" data-id="${s.id}">${has?'✓ Saved':'+ Save'}</button>`;
};
const card = (s, opts={}) => `<article class="card"><a href="#series-${s.id}">${cover(s, opts.rank?`<span class="rank">${opts.rank}</span>`:'')}
  <div class="info"><h3 title="${esc(ttl(s))}">${esc(ttl(s))}</h3><p>${opts.rank?`<span class="stars" aria-label="Rating ${stars(s)} out of 5 (sample)">★ ${stars(s)}</span> · ${s.type}`:meta(s)}</p>${opts.why?`<p>Because you read ${esc(opts.why)}</p>`:''}${opts.aka?`<p class="aka">Matches the name: ${esc(opts.aka)}</p>`:''}</div></a>${saveBtn(s)}</article>`;
const sw = (on, act, attrs, label) => `<div class="switchrow"><span>${label}</span><button class="switch" role="switch" aria-checked="${!!on}" aria-label="${label}" data-act="${act}" ${attrs}>${on?'On':'Off'}</button></div>`;
const progressBar = (s,e) => `<div>Ch. ${e.ch} of ${s.chapters}${ADDED[s.id]?' (sample)':''}${s.id==='naruto'?` · Vol. ${Math.min(72,Math.max(1,Math.round(e.ch*27/245)))} of 72`:''}<progress max="${s.chapters}" value="${e.ch}" aria-label="Reading progress for ${esc(ttl(s))}"></progress></div>`;
const since = t => { if (t < 1e12) return ['', '3 days ago', '1 day ago', '2 hr ago', '32 min ago'][t] || 'a while ago'; const m = Math.max(0, Math.round((Date.now() - t) / 60000)); return m < 1 ? 'just now' : m < 60 ? `${m} min ago` : m < 1440 ? `${Math.round(m/60)} hr ago` : m < 43200 ? `${Math.round(m/1440)} days ago` : 'a while ago'; };
const nextBtn = (s,e) => e && e.ch < s.chapters ? `<a class="btn alt small" href="#read-${s.id}--${e.ch+1}">Next: Ch. ${e.ch+1}</a>` : '';
const emptyCollection = total => total
  ? `<div class="panel empty"><h2>Nothing in ${esc(ui.colTab)} yet</h2><p>${ui.colTab==='Favorites' ? 'Tap ☆ Add favorite on a series page to see it here.' : `Move a series to ${esc(ui.colTab)} from its page, or save a new one.`}</p><button class="btn alt" data-act="colTab" data-tab="All">Show all ${total}</button></div>`
  : `<div class="panel empty"><h2>Your collection is empty</h2><p>Save a series and it will show up here with your progress and its alerts.</p><button class="btn" data-act="browse" data-tab="Trending">See what's trending</button></div>`;
const readLink = (s,e) => `#read-${s.id}--${e?e.ch:1}`;

/* ---------- header ---------- */
function renderHeader(){
  const u = me(), unread = u ? u.notes.filter(n=>!n.read).length : 0;
  const here = location.hash.slice(1) || 'home';
  const cur = r => here === r ? 'aria-current="page"' : '';
  let pop = '';
  if (ui.pop === 'alerts' && u) pop = `<div class="pop"><div class="title">Notifications</div>
    ${u.notes.slice(0,3).map(n=>`<a href="#series-${n.series}" data-act="readNote" data-id="${n.id}"><b>${esc(series(n.series) ? ttl(series(n.series)) : 'Removed title')}</b>${n.read?'':' <span class="badge">New</span>'}<small>${n.popup} - ${agoText(n)}</small></a>`).join('')}
    <a href="#notifications"><b>View all notifications</b></a></div>`;
  if (ui.pop === 'menu' && u) pop = `<div class="pop"><div class="title">Signed in as ${esc(u.username)}</div>
    <a href="#profile">Edit Profile</a><a href="#collection">Collection</a><a href="#notifications">Notifications</a><a href="#profile-settings">Profile Settings</a>
    ${u.admin?'<a href="#manage">Manage Manga (Admin)</a>':''}<button data-act="logout">Log Out</button></div>`;
  $('#header').innerHTML = `<div class="bar">
    <a class="logo" href="#home">Manga <span>Vault</span></a>
    <nav aria-label="Main">
      <button class="nav" data-act="openSearch" aria-label="Search" ${cur('search')}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/></svg></button>
      <button class="nav" data-act="alerts" aria-expanded="${ui.pop==='alerts'}">Alerts${unread?`<span class="badge">${unread}</span>`:''}</button>
      <a class="nav" href="#preferences" ${cur('preferences')}>Preferences</a>
      <button class="nav" data-act="goCollection" ${cur('collection')}>Collection</button>
      ${u ? `<button class="nav" data-act="menu" aria-label="Menu" aria-expanded="${ui.pop==='menu'}">☰</button>`
          : `<a class="btn alt small" href="#signin">Sign In</a>`}
    </nav></div>${pop}`;
}

/* ---------- views ---------- */
const views = {};
views.home = () => {
  const u = me();
  const reading = u ? Object.entries(u.library).filter(([id,e])=>e.list==='Reading' && series(id)).sort((a,b)=>b[1].at-a[1].at).slice(0,4) : [];
  const trend = TRENDING.map(series).filter(s=>s&&allowed(s));
  const recent = sorted(S.catalog.filter(allowed),'Recently Updated').slice(0,6);
  const sug = picks(), hidden = S.catalog.filter(s=>!allowed(s)).length;
  return `<h1>${u?`Welcome back, ${esc(u.username)}`:'Find your next read'}</h1>
  ${hidden?`<p class="muted">${hidden} title(s) hidden by your <a href="#preferences">content preferences</a>.</p>`:''}
  ${reading.length?`<section><div class="sechead"><h2>Continue Reading</h2></div><div class="resume">${reading.map(([id,e])=>{const s=series(id);return `<div class="box"><a href="#series-${id}" aria-label="${esc(ttl(s))}">${cover(s)}</a><div class="grow"><h3><a href="#series-${id}">${esc(s.title)}</a></h3>${progressBar(s,e)}<p class="row"><a class="btn small" href="${readLink(s,e)}">Resume page ${e.page}</a>${nextBtn(s,e) || `<a href="#series-${id}">Chapters</a>`}</p></div></div>`}).join('')}</div></section>`:''}
  <section><div class="sechead"><h2>Trending</h2><button class="btn alt small" data-act="browse" data-tab="Trending">See all</button></div>
    <div class="grid four">${trend.map((s,i)=>card(s,{rank:i+1})).join('') || '<p>Your preferences hide all trending titles.</p>'}</div></section>
  <section><div class="sechead"><h2>Recently Updated</h2><button class="btn alt small" data-act="browse" data-tab="Recently Updated">See all</button></div>
    <div class="updates">${recent.map(s=>{const u2=updLabel(s);return `<a class="update" href="#series-${s.id}">${cover(s)}<div><b title="${esc(ttl(s))}">${esc(ttl(s))}</b><small>${u2.line1}</small><small>${u2.line2}</small></div></a>`}).join('')}</div></section>
  ${sug.length?`<section><div class="sechead"><h2>Picked from your recent reads</h2></div><div class="grid four">${sug.map(x=>card(x.s,{why:x.why[0]})).join('')}</div></section>`:''}`;
};

const FILTERS = [['rating','Content Rating',RATINGS],['type','Type',TYPES],['genre','Genre',[]],['lang','Language',LANGS],['status','Status',STATUSES]];
function results(){
  const f = ui.filters;
  return sorted(S.catalog.filter(s => allowed(s) && matches(s, ui.q) && f.rating[s.rating] && f.type[s.type] && f.status[s.status] &&
    tagOK(s) && s.langs.some(l=>f.lang[l])), ui.tab);
}
/* Genre filter: click a tag to include it, again to exclude it, a third time to clear it */
const hasTag = (s,t) => s.genres.includes(t) || s.themes.includes(t) || (s.formats||[]).includes(t) || s.demo === t;
function tagOK(s){
  const names = Object.keys(ui.tags), inc = names.filter(t=>ui.tags[t]===1), exc = names.filter(t=>ui.tags[t]===-1);
  if (exc.some(t=>hasTag(s,t))) return false;
  return !inc.length || (ui.match === 'AND' ? inc.every(t=>hasTag(s,t)) : inc.some(t=>hasTag(s,t)));
}
const tagBtn = t => { const v = ui.tags[t]||0; return `<button class="tagopt" data-act="tag" data-name="${esc(t)}" data-state="${v}" aria-label="${esc(t)}${v===1?', included':v===-1?', excluded':''}"><span class="cb" aria-hidden="true"></span><span class="nm">${esc(t)}</span></button>`; };
const tagList = () => {
  const q = norm(ui.tagQ);
  const out = [['Genres',GENRES],['Themes',THEMES],['Formats',FORMATS],['Demographic',DEMOS]].map(([h,list]) => {
    const l = list.filter(t => !q || norm(t).includes(q) || norm(I18N.t(t)).includes(q));
    return l.length ? `<h4 class="tagh">${h.toUpperCase()}</h4><div class="taggrid">${l.map(tagBtn).join('')}</div>` : '';
  }).join('');
  return out || '<p class="muted">No tag matches that.</p>';
};
const tagMenu = () => `<div class="drop-menu tagmenu">
  <div class="tagbar"><span class="tagh">MATCH</span><div class="seg" role="group" aria-label="Match mode">${['AND','OR'].map(m=>`<button data-act="match" data-m="${m}" aria-pressed="${ui.match===m}">${m}</button>`).join('')}</div><span class="hint">Click to include, again to exclude</span></div>
  <div class="tagscroll"><h4 class="tagh">TAGS</h4>
    <label class="tagsearch"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg><input id="tagq" value="${esc(ui.tagQ)}" placeholder="Type to add a tag, press Enter..." autocomplete="off" aria-label="Search tags"></label>
    <div id="tagList">${tagList()}</div></div></div>`;
/* when only another name of a title matched the search, say which one */
const akaOf = s => { if (!norm(ui.q)) return ''; const m = matchedName(s, ui.q); return typeof m === 'string' && m !== ttl(s) ? m : ''; };
let lastResultsKey = '';
function resultsHTML(){
  const key = JSON.stringify([ui.q, ui.tab, ui.filters, ui.tags, ui.match]); if (key !== lastResultsKey){ lastResultsKey = key; ui.shown = 60; }
  const list = results(), off = Object.values(ui.filters).reduce((n,g)=>n+Object.values(g).filter(v=>!v).length,0) + Object.keys(ui.tags).length;
  const hidden = S.catalog.filter(s=>!allowed(s)).length;
  return `<p aria-live="polite"><b>${list.length} Result${list.length===1?'':'s'} - ${off} Filter${off===1?'':'s'} Selected</b>${hidden?` <span class="muted">(${hidden} hidden by <a href="#preferences">preferences</a>)</span>`:''}</p>
  ${list.length?`<div class="grid">${list.slice(0,ui.shown).map(s=>card(s, {aka:akaOf(s)})).join('')}</div>${list.length>ui.shown?`<p class="row" style="justify-content:center">Showing ${ui.shown} of ${list.length} <button class="btn alt" data-act="more">Show more</button></p>`:''}`:`<div class="panel empty"><h2>No series found</h2><p>Check the spelling, try a first letter, or reset the filters.</p><button class="btn" data-act="resetSearch">Reset search</button></div>`}`;
}
views.search = () => `<h1>Search</h1>
  <form class="bigsearch" data-form="search" role="search"><input id="sq" name="q" value="${esc(ui.q)}" autocomplete="off" placeholder="Search titles in any language, authors, years" aria-label="Search the catalog"><button class="btn">Search</button></form>
  <div class="tabs">${['Trending','Recently Updated','Recently Added','Browse all Titles'].map(t=>`<button class="tab" aria-pressed="${ui.tab===t}" data-act="tab" data-tab="${t}">${t}</button>`).join('')}</div>
  <div class="filters">${FILTERS.map(([k,label,opts])=>{const tagged=k==='genre', off=tagged?Object.keys(ui.tags).length:opts.filter(o=>!ui.filters[k][o]).length;return `<div class="drop${tagged?' wide':''}"><button data-act="drop" data-key="${k}" aria-expanded="${ui.drop===k}">${label}${off?(tagged?` (${off})`:` (${off} off)`):''} ▾</button>${ui.drop===k?(tagged?tagMenu():`<div class="drop-menu">${opts.map(o=>sw(ui.filters[k][o],'filter',`data-key="${k}" data-val="${o}"`,o)).join('')}</div>`):''}</div>`}).join('')}
    <button class="btn alt small" data-act="resetFilters">Reset Filter</button></div>
  <div id="results">${resultsHTML()}</div>`;

const latestPanel = s => {
  const l = LIVE_UPDATES[s.id];
  if (l) return `<div class="panel"><h2>Latest update</h2><p><b>${l.final ? 'Final chapter ' : 'Chapter '}${l.ch}</b> · ${l.d ? fmtDate(l.d) : l.when}</p><small class="muted">Real update, checked ${fmtDate(LIVE_ASOF)} (a saved snapshot, not live). Source: ${esc(l.src)}${l.stale ? '. Newer chapters may exist.' : ''}</small></div>`;
  return s.status === 'Completed' ? '' : `<div class="panel"><h2>Latest update</h2><small class="muted">No real update information has been checked for this title yet, so alerts for it are samples.</small></div>`;
};
const namesPanel = s => {
  const n = NAMES[s.id]; if (!n) return '';
  const rows = Object.keys(LANG_NAME).filter(k => n[k]).map(k => `<li><span class="muted">${LANG_NAME[k]}</span> <span lang="${k==='en'?'en':k}">${n[k].map(esc).join(' · ')}</span></li>`).join('');
  return `<div class="panel"><h2>Other names</h2><ul class="names">${rows}</ul><small class="muted">Names in other languages were added by Claude from memory, not taken from the source sites, so some may be wrong or missing.</small></div>`;
};
views.series = id => {
  const s = series(id); if (!s) return notFound();
  const u = me(), e = u?.library[id];
  const size = 24, start = Math.max(1, Math.min(ui.chStart ?? Math.max(1,(e?.ch||1)-3), Math.max(1,s.chapters-size+1)));
  const nums = Array.from({length:Math.min(size,s.chapters)},(_,i)=>start+i);
  return `<p><button class="btn alt small" data-act="back">← Back</button></p>
  <div class="series">${cover(s)}<div>
    <h1>${esc(ttl(s))}</h1><p class="muted">${meta(s)}${s.author?` - ${esc(s.author)}`:''} - ${s.rating}</p>
    <div class="panel"><h2>Summary</h2><p>${esc(s.summary) || 'No summary added yet.'}</p>${sourceNote(s)}</div>
    ${latestPanel(s)}
    ${namesPanel(s)}
    <div class="panel"><h2>Genres</h2><div class="row">${[...s.genres,...s.themes,...(s.formats||[])].map(g=>`<span class="tag">${g}</span>`).join('') || '<span class="muted">Not listed</span>'}</div></div>
    ${e?`<div class="panel">${progressBar(s,e)}<div class="row"><label>List <select class="input" data-change="list" data-id="${id}">${['Reading','Wishlist','Completed'].map(l=>`<option ${e.list===l?'selected':''}>${l}</option>`).join('')}</select></label>
      <button class="btn alt small" data-act="fav" data-id="${id}" aria-pressed="${e.fav}">${e.fav?'★ Favorite':'☆ Add favorite'}</button><button class="btn alt small" data-act="remove" data-id="${id}">Remove</button></div></div>`:''}
    <p class="row"><a class="btn" href="${readLink(s,e)}">${e?`Resume Ch. ${e.ch}, page ${e.page}`:'Start reading'}</a>${nextBtn(s,e)}${e?'':`<button class="btn alt" data-act="save" data-id="${id}">+ Save to Collection</button>`}</p>
    <div class="panel"><h2>Preview panels</h2><div class="strip">${[0,1,2].map(i=>`<a class="frame f${i}" href="#read-${id}--${e?e.ch:1}" aria-label="Open the reader">${panelArt(s,'v'+i,panelKind(s,'v',i))}</a>`).join('')}</div></div>
    <div class="panel"><h2>Chapters</h2><form class="row" data-form="jump"><label for="jump">Go to chapter</label><input id="jump" name="n" type="number" min="1" max="${s.chapters}" class="input" style="width:8rem" required><button class="btn small">Show</button></form>
      <div class="row" style="margin:.8rem 0"><button class="btn alt small" data-act="chPage" data-n="${start-size}" ${start<=1?'disabled':''}>Earlier</button><button class="btn alt small" data-act="chPage" data-n="${start+size}" ${start+size>s.chapters?'disabled':''}>Later</button></div>
      <div class="chapters">${nums.map(n=>`<a href="#read-${id}--${n}" class="${e?(n===e.ch?'here':n<e.ch?'read':''):''}">Chapter ${n}${e&&n===e.ch?' · saved':''}</a>`).join('')}</div></div>
  </div></div>`;
};

/* reader: guests keep their place in memory only */
const guestPage = {};
views.read = arg => {
  const [id, chRaw] = arg.split('--'); const s = series(id); if (!s) return notFound();
  const ch = Math.min(s.chapters, Math.max(1, parseInt(chRaw,10) || 1));
  const u = me(); let page = guestPage[id+ch] || 1;
  if (u){
    let e = u.library[id];
    if (!e) { e = u.library[id] = {ch, page:1, list:'Reading', fav:false, at:Date.now()}; toast(`${ttl(s)} added to your Reading list`); }
    if (e.ch !== ch) { e.ch = ch; e.page = 1; }
    if (e.list === 'Wishlist') e.list = 'Reading';
    e.at = Date.now(); page = e.page; u.lastActive = e.at;
    const h = (u.history = u.history || []); if (h[0] && h[0].id === id && h[0].ch === ch) h[0].at = e.at; else { h.unshift({id, ch, at:e.at}); if (h.length > 20) h.length = 20; }
    save();
  }
  const st = profile().settings;
  const lines = ['The story picks up right where it left off.','“Wait. Did you hear that?”','Something stirs beyond the gate.','“We keep going.”','A long silence follows.','“I remember this place.”'];
  const line = i => lines[(page*3+ch+i)%lines.length];
  return `<div class="reader"><p><a href="#series-${id}">← ${esc(ttl(s))}</a></p>
    <h1>Chapter ${ch}</h1>
    <div class="panel"><div class="row">
      <label>Chapter <input class="input" style="width:7rem" type="number" min="1" max="${s.chapters}" value="${ch}" data-change="chapter" data-id="${id}"></label>
      <label>Page <select class="input" style="width:5rem" data-change="page" data-id="${id}" data-ch="${ch}">${Array.from({length:PAGES},(_,i)=>`<option ${i+1===page?'selected':''}>${i+1}</option>`).join('')}</select></label>
      <label>Text size <select class="input" style="width:9rem" data-change="textSize">${[['normal','Normal'],['large','Large'],['xlarge','Extra large']].map(([v,l])=>`<option value="${v}" ${st.textSize===v?'selected':''}>${l}</option>`).join('')}</select></label></div>
      ${sw(st.contrast,'contrast','','Strong contrast')}
      <small class="muted">${u?'✓ Progress saves automatically':'<a href="#signin">Sign in</a> to save your progress'}</small></div>
    <div class="page layout${(page+ch)%3}" role="img" aria-label="Sample manga page ${page}: ${[0,1,2,3].slice(0,(page+ch)%3===2?4:3).map(i=>line(i).replace(/[“”]/g,'')).join(' ')}">${Array.from({length:(page+ch)%3===2?4:3},(_,i)=>`<div class="frame f${i}">${panelArt(s,'p'+ch+'-'+page+'-'+i,panelKind(s,'p'+ch+'-'+page,i))}<span class="bubble b${(page+i)%4}">${line(i)}</span></div>`).join('')}</div>
    <div class="pager"><button class="btn" data-act="turn" data-id="${id}" data-ch="${ch}" data-page="${page-1}" ${page===1&&ch===1?'disabled':''}>← Previous</button>
      <span>Page ${page} of ${PAGES}</span>
      <button class="btn" data-act="turn" data-id="${id}" data-ch="${ch}" data-page="${page+1}" ${page===PAGES&&ch===s.chapters?'disabled':''}>Next →</button></div>
    <p class="muted">Original sample artwork drawn for this prototype, not the real pages. Arrow keys also turn pages.</p></div>`;
};

const historyPanel = u => { const h = (u.history || []).filter(x => series(x.id)).slice(0, 8);
  return `<section class="panel"><h2>Reading history</h2>${h.length ? `<ul class="history">${h.map(x => `<li><a href="#read-${x.id}--${x.ch}"><b>${esc(ttl(series(x.id)))}</b> · Ch. ${x.ch}</a> <small class="muted">${since(x.at)}</small></li>`).join('')}</ul>` : '<p class="muted">Chapters you open will show up here.</p>'}</section>`; };
views.collection = () => {
  const u = me(); if (!u) return gate('Collection');
  const all = Object.entries(u.library).filter(([id])=>series(id));
  const inTab = (e,t) => t==='All' || (t==='Favorites'?e.fav:e.list===t);
  const pct = ([id,e]) => e.ch / series(id).chapters;
  const sorters = {'Recently read':(a,b)=>b[1].at-a[1].at, 'A to Z':(a,b)=>ttl(series(a[0])).localeCompare(ttl(series(b[0])), LANG_CODE[profile().settings?.siteLang] || 'en'), 'Most progress':(a,b)=>pct(b)-pct(a), 'Least progress':(a,b)=>pct(a)-pct(b)};
  const list = all.filter(([,e])=>inTab(e,ui.colTab)).sort(sorters[ui.colSort]||sorters['Recently read']);
  const sug = picks();
  return `<h1>Your Collection</h1><p class="muted">${all.length} series saved</p>
  <div class="tabs">${['All','Reading','Wishlist','Completed','Favorites'].map(t=>`<button class="tab" aria-pressed="${ui.colTab===t}" data-act="colTab" data-tab="${t}">${t} (${all.filter(([,e])=>inTab(e,t)).length})</button>`).join('')}
    <label class="sortby">Sort by <select class="input" data-change="colSort">${Object.keys(sorters).map(o=>`<option ${ui.colSort===o?'selected':''}>${o}</option>`).join('')}</select></label></div>
  <section class="list">${list.map(([id,e])=>{const s=series(id);return `<div class="box item"><a href="#series-${id}" aria-label="${esc(ttl(s))}">${cover(s)}</a><div class="grow" style="min-width:220px"><h3 title="${esc(ttl(s))}"><a href="#series-${id}">${esc(ttl(s))}</a> ${e.fav?'★':''}</h3><p class="muted">${meta(s)} · ${e.list}</p>${progressBar(s,e)}${e.list==='Wishlist'?'':`<small class="muted">${Math.round(e.ch/s.chapters*100)}% read · Last read ${since(e.at)}</small>`}</div><div class="row"><a class="btn small" href="${readLink(s,e)}">Resume</a>${nextBtn(s,e)}<button class="btn alt small" data-act="remove" data-id="${id}">Remove</button></div></div>`}).join('') || emptyCollection(all.length)}</section>
  ${historyPanel(u)}
  <p><button class="btn" data-act="browse" data-tab="Browse all Titles">Find more series to save</button></p>
  ${sug.length?`<section><div class="sechead"><h2>Picked from your recent reads</h2></div><div class="grid four">${sug.map(x=>card(x.s,{why:x.why[0]})).join('')}</div></section>`:''}`;
};

const caughtBtn = n => { const e = me()?.library[n.series], s = series(n.series); return e && s && e.ch < s.chapters ? `<button class="btn alt small" data-act="caughtUp" data-id="${n.id}">Mark caught up</button>` : ''; };
views.notifications = () => {
  const u = me(); if (!u) return gate('Notifications');
  return `<div class="sechead"><h1>Notifications</h1><button class="btn alt small" data-act="markAll" ${u.notes.every(n=>n.read)?'disabled':''}>Mark all as Read</button></div>
  <p><small class="muted">Alerts follow your collection. Titles with a real update show the latest chapter found in a dated check on ${fmtDate(LIVE_ASOF)}; this is a saved snapshot, not a live feed. Other ongoing titles show sample alerts.</small></p>
  <div class="list">${u.notes.map(n=>{const s=series(n.series); if(!s) return ''; return `<div class="box item">${cover(s)}<div class="grow"><h3><a href="#series-${s.id}" data-act="readNote" data-id="${n.id}">${esc(ttl(s))}</a></h3><p>${n.kind}: ${n.popup}</p><small class="muted">${agoText(n)} · ${n.real ? `Real update${n.d ? ', ' + fmtDate(n.d) : ''}, checked ${fmtDate(LIVE_ASOF)}. Source: ${esc(n.src)}${n.stale ? '. Newer chapters may exist.' : ''}` : 'Sample alert, not a real update'}</small></div><div class="row">${caughtBtn(n)}<button class="tag ${n.read?'':'new'}" data-act="toggleNote" data-id="${n.id}" title="Toggle read state">${n.read?'Read':'New'}</button></div></div>`}).join('') || '<div class="panel empty"><h2>No alerts yet</h2><p>Save an ongoing series and its new chapters will show up here.</p><button class="btn" data-act="browse" data-tab="Trending">Find a series to save</button></div>'}</div>`;
};

const PREF_GROUPS = [['rating','Content Rating','Maturity ratings you want to see',RATINGS],['type','Type','Formats you want to see',TYPES],['demo','Demographics','Target audiences you want visible',DEMOS],['genre','Blocked Genres','Switch a genre Off to hide titles tagged with it',GENRES],['theme','Blocked Themes','Switch a theme Off to hide titles tagged with it',THEMES]];
views.preferences = () => {
  const p = profile().prefs;
  const panel = ([k,title,sub,opts]) => `<div class="panel"><h2>${title}</h2><p class="muted">${sub}</p><div class="${opts.length>4?'toggles':''}">${opts.map(o=>sw(p[k][o],'pref',`data-key="${k}" data-val="${o}"`,o)).join('')}</div></div>`;
  return `<h1>Content Preferences</h1><p>Hide titles from your home feed by tag, type or demographics.</p>
  ${me()?'':'<p class="box" style="padding:.8rem">You are signed out. These choices apply on this device only. <a href="#signin">Sign in</a> to keep them with your account.</p>'}
  <div class="cols">${PREF_GROUPS.slice(0,3).map(panel).join('')}</div>${PREF_GROUPS.slice(3).map(panel).join('')}
  <button class="btn alt" data-act="resetPrefs">Reset to defaults</button>`;
};

const joinedText = t => new Date(t).toLocaleDateString('en-US', {month:'short', day:'numeric', year:'numeric'});
const statsOf = u => {
  const e = Object.entries(u.library).filter(([id]) => series(id)).map(([,x]) => x), n = l => e.filter(x => x.list === l).length;
  return {saved:e.length, reading:n('Reading'), wishlist:n('Wishlist'), completed:n('Completed'), favorites:e.filter(x=>x.fav).length, chapters:e.reduce((t,x) => t + (x.list === 'Wishlist' ? 0 : x.ch), 0)};
};
const statsPanel = u => { const t = statsOf(u); return `<div class="panel stats"><h2>Your reading stats</h2><dl>${[['Series saved',t.saved],['Reading',t.reading],['Wishlist',t.wishlist],['Completed',t.completed],['Favorites',t.favorites],['Chapters read',t.chapters.toLocaleString('en-US')],['Last active',u.lastActive ? since(u.lastActive) : 'now'],['Member since',joinedText(u.joined)]].map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl></div>`; };
views.profile = () => {
  const u = me(); if (!u) return gate('Edit Profile');
  return `<div class="narrow">${statsPanel(u)}</div><div class="narrow panel"><h1>Edit Profile</h1><p class="muted">Update public information</p>
  <form data-form="profile" novalidate>
    <label class="field"><span>Username</span><input name="username" value="${esc(u.username)}" autocomplete="off"></label>
    <label class="field"><span>Email</span><input name="email" type="email" value="${esc(u.email)}"></label>
    <label class="field"><span>About me <small class="muted">(up to 160 characters)</small></span><textarea name="bio" rows="3" maxlength="160" placeholder="What do you like to read?">${esc(u.bio||'')}</textarea></label>
    <fieldset class="field favs"><legend>Favorite genres <small class="muted">(pick up to 5)</small></legend><div class="toggles">${GENRES.map(g=>`<label class="row"><input type="checkbox" name="g_${esc(g)}" style="width:auto" ${(u.favGenres||[]).includes(g)?'checked':''}> ${esc(g)}</label>`).join('')}</div></fieldset>
    <h2>Change Password</h2><p class="muted">Leave blank to keep current</p>
    <label class="field"><span>New Password</span><input name="pw" type="password" placeholder="At least 6 characters" autocomplete="new-password"></label>
    <label class="field"><span>Re-enter Password</span><input name="pw2" type="password" placeholder="Re-enter Password" autocomplete="new-password"></label>
    <p class="error" role="alert"></p><button class="btn">Save Changes</button></form></div>`;
};

const SETTING_ROWS = [
 {k:'siteLang',group:'Language',label:'Site Language',help:'Choose how the site speaks to you',options:LANGS.map(l=>[l,l])},
 {k:'emailChapters',group:'Email',label:'New Chapter Emails',help:'Email me when a series in my collection updates.'},
 {k:'emailNews',group:'Email',label:'Site News',help:'Occasional emails about features and changes.'},
 {k:'textSize',group:'Reading comfort',label:'Text Size',help:'Make text larger across the site.',options:[['normal','Normal'],['large','Large'],['xlarge','Extra large']]},
 {k:'theme',group:'Reading comfort',label:'Theme',help:'Light or dark colors. Match my device follows your phone or computer.',options:[['light','Light'],['dark','Dark'],['auto','Match my device']]},
 {k:'contrast',group:'Reading comfort',label:'Strong Contrast',help:'Use black text, white backgrounds and bold borders.'}
];
function settingsHTML(){
  const st = me().settings, q = ui.find.toLowerCase();
  const rows = SETTING_ROWS.filter(r => (r.label+r.help+r.group+' '+I18N.t(r.label)+I18N.t(r.help)+I18N.t(r.group)).toLowerCase().includes(q));
  return [...new Set(rows.map(r=>r.group))].map(g=>`<div class="panel"><h2>${g}</h2>${rows.filter(r=>r.group===g).map(r=> r.options
    ? `<label class="field"><span>${r.label}</span><small class="muted">${r.help}</small><select data-change="setting" data-key="${r.k}">${r.options.map(([v,l])=>`<option value="${v}" ${st[r.k]===v?'selected':''}>${l}</option>`).join('')}</select></label>`
    : `${sw(st[r.k],'setting',`data-key="${r.k}"`,r.label)}<p class="muted" style="margin:0 .5rem .7rem">${r.help}</p>`).join('')}</div>`).join('') || '<div class="panel empty">No setting matches that search.</div>';
}
views['profile-settings'] = () => !me() ? gate('Profile Settings') : `<div class="narrow"><h1>Profile Settings</h1><p>Choose how the site speaks to you and what about.</p>
  <label class="field"><span>Find a setting</span><input id="find" value="${esc(ui.find)}" placeholder="Try “email” or “contrast”"></label>
  <div id="settingList">${settingsHTML()}</div><button class="btn alt" data-act="resetSettings">Reset to defaults</button></div>`;

const captcha = `<label class="captcha"><input type="checkbox" name="captcha"> <span><b>I’m not a robot</b><br><small class="muted">Demo captcha that everyone loves</small></span></label>`;
views.signin = () => `<div class="narrow panel"><h1>Welcome Back</h1><p class="muted">Sign in to sync your library and progress</p>
  <form data-form="signin" novalidate>
  <label class="field"><span>Email or username</span><input name="who" placeholder="Example@wtv.com" autocomplete="off"></label>
  <label class="field"><span>Password</span><input name="pw" type="password" placeholder="Your password" autocomplete="current-password"></label>
  ${captcha}<p class="error" role="alert"></p><div class="row"><button class="btn">Sign in</button><button type="button" class="btn alt" data-act="demo">Use demo account</button></div></form>
  <p>New here? <a href="#signup">Create an account</a></p></div>`;
views.signup = () => `<div class="narrow panel"><h1>Create your account</h1><p class="muted">Sign up to follow series and save progress</p>
  <form data-form="signup" novalidate>
  <label class="field"><span>Username</span><input name="username" placeholder="The_Rocktopus" autocomplete="off"></label>
  <label class="field"><span>Email</span><input name="email" type="email" placeholder="Example@wtv.com" autocomplete="off"></label>
  <label class="field"><span>Password</span><input name="pw" type="password" placeholder="At least 6 characters" autocomplete="new-password"></label>
  <label class="field"><span>Confirm Password</span><input name="pw2" type="password" autocomplete="new-password"></label>
  ${captcha}<p class="error" role="alert"></p><button class="btn">Create Account</button></form>
  <p>Already have an account? <a href="#signin">Log in</a></p></div>`;

function adminRows(){
  const all = S.catalog.filter(s=>matches(s,ui.adminQ)), list = all.slice(0, ui.adminShown);
  return list.map(s=>`<tr><td data-label="Title"><a href="#series-${s.id}">${esc(s.title)}</a></td><td data-label="Type">${s.type}</td><td data-label="Status">${s.status}</td><td data-label="Year">${s.year||'-'}</td><td class="acts"><div class="row"><button class="btn admin small" data-act="edit" data-id="${s.id}">Edit</button><button class="btn admin small" data-act="delete" data-id="${s.id}">Remove</button></div></td></tr>`).join('') || '<tr><td colspan="5">No titles match.</td></tr>';
}
function adminMore(){
  const n = S.catalog.filter(s=>matches(s,ui.adminQ)).length, shown = Math.min(n, ui.adminShown);
  return `<p class="muted" role="status">Showing ${shown} of ${n} titles</p>${n>shown?'<button class="btn alt" data-act="adminMore">Show more</button>':''}`;
}
views.manage = () => !me()?.admin ? `<div class="panel empty"><h1>Admins only</h1><p>Use the demo account to try the admin tools.</p><a class="btn" href="#signin">Sign In</a></div>` :
  `<div class="sechead"><h1>Manage Manga</h1><button class="btn admin" data-act="edit">+ Add title</button></div>
  <input class="input" id="adminQ" value="${esc(ui.adminQ)}" placeholder="Filter titles" aria-label="Filter titles">
  <div class="scroll"><table id="adminTable"><thead><tr><th>Title</th><th>Type</th><th>Status</th><th>Year</th><th>Actions</th></tr></thead><tbody id="adminRows">${adminRows()}</tbody></table></div>
  <div id="adminMore" class="adminmore">${adminMore()}</div>`;

const gate = name => `<div class="panel empty narrow"><h1>${name}</h1><p>Please Sign in or Create an account to use this feature.</p><p class="row" style="justify-content:center"><a class="btn" href="#signin">Sign In</a><a class="btn alt" href="#signup">Create account</a></p></div>`;
const notFound = () => `<div class="panel empty"><h1>Page not found</h1><a class="btn" href="#home">Go home</a></div>`;

/* ---------- render ---------- */
function applyComfort(){
  const st = profile().settings, h = document.documentElement;
  h.dataset.text = st.textSize; h.dataset.contrast = st.contrast ? 'high' : 'normal';
  const th = st.theme || 'light'; h.dataset.theme = th === 'auto' ? (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light') : th;
}
function render(){
  const hash = location.hash.slice(1) || 'home';
  const m = hash.match(/^(series|read)-(.+)$/);
  const view = m ? () => views[m[1]](m[2]) : Object.hasOwn(views, hash) && !['series','read'].includes(hash) ? views[hash] : notFound;
  applyComfort();
  I18N.setLang(profile().settings?.siteLang);
  const html = view();
  renderHeader();
  $('#main').innerHTML = html;
  captureView();
}
function refresh(){ const y = scrollY, f = focusKey(); render(); scrollTo(0,y); if (f) $(f)?.focus({preventScroll:true}); }
/* keep keyboard focus on the same control after a re-render */
function focusKey(){
  const a = document.activeElement; if (!a || !a.dataset) return null;
  const parts = ['act','change','key','val','id','tab'].filter(k=>a.dataset[k]!==undefined).map(k=>`[data-${k}="${CSS.escape(a.dataset[k])}"]`);
  return parts.length ? parts.join('') : null;
}
const go = r => { if (location.hash === '#'+r) refresh(); else location.hash = r; };

/* ---------- dialogs and toasts ---------- */
let lastFocus;
function modal(html){ if (!$('.overlay')) lastFocus = document.activeElement;
  $('#modal').innerHTML = `<div class="overlay"><div class="dialog" role="dialog" aria-modal="true">${html}</div></div>`;
  $('#modal :is(input,button,a)').focus(); }
function closeModal(){ $('#modal').innerHTML = ''; pending = null; if (lastFocus?.isConnected) lastFocus.focus(); }
let pending = null;
function confirmBox(title, text, yes, onYes){
  modal(`<h2>${title}</h2><p>${text}</p><div class="row"><button class="btn" data-act="yes">${yes}</button><button class="btn alt" data-act="close">No, keep it</button></div>`);
  pending = onYes;
}
const signInPrompt = () => modal(`<h2>Sign in required</h2><p>Please Sign in or Create an account to use this feature.</p><div class="row"><a class="btn" href="#signin" data-act="close">Sign In</a><a class="btn alt" href="#signup" data-act="close">Create account</a><button class="btn alt" data-act="close">Not now</button></div>`);
function toast(msg, undo){
  const t = document.createElement('div'); t.className = 'toast'; t.innerHTML = `<span>${esc(msg)}</span>`;
  if (undo){ const b = document.createElement('button'); b.className = 'btn alt small'; b.textContent = 'Undo'; b.onclick = () => { undo(); t.remove(); save(); refresh(); }; t.append(b); }
  $('#toasts').append(t); setTimeout(()=>t.remove(), undo ? 8000 : 3200);
}

/* ---------- actions ---------- */
function signInAs(u){ S.current = u.username; S.users[u.username] = u; u.lastActive = Date.now(); applyView(u); save(); ui.pop = null; go('home'); toast(`Signed in as ${u.username}`); }
const findUser = who => Object.values(S.users).find(u => [u.username,u.email].some(v=>v.toLowerCase()===who.toLowerCase()));
function changeSetting(k, value){
  const u = me(), row = SETTING_ROWS.find(r=>r.k===k);
  const label = v => typeof v === 'boolean' ? (v?'On':'Off') : (row.options.find(o=>o[0]===v)?.[1] ?? v);
  const old = u.settings[k];
  refresh(); /* show the old value until confirmed */
  confirmBox('Are you sure you want to change this?', `${row.label}: <b>${label(old)}</b> → <b>${label(value)}</b>`, 'Yes, change it', () => {
    u.settings[k] = value; save(); refresh();
    toast(`${row.label} updated`);
  });
}
const acts = {
  skip: (el,ev) => { ev.preventDefault(); $('#main').focus(); },
  alerts: () => { if (!me()) return signInPrompt(); ui.pop = ui.pop==='alerts'?null:'alerts'; renderHeader(); $('[data-act="alerts"]').focus(); },
  menu: () => { ui.pop = ui.pop==='menu'?null:'menu'; renderHeader(); $('[data-act="menu"]').focus(); },
  openSearch: () => { go('search'); setTimeout(() => $('#sq')?.focus(), 60); },
  goCollection: () => me() ? go('collection') : signInPrompt(),
  logout: () => { S.current = null; ui.pop = null; applyView(null); save(); go('home'); toast('Logged out'); },
  demo: () => signInAs(S.users.The_Rocktopus || demoUser()),
  close: (el,ev) => { closeModal(); follow(el,ev); },
  yes: () => { const f = pending; closeModal(); f?.(); },
  back: () => {
    /* go to the last page in this visit that is not this series or its reader; with none, go to Search */
    const cur = location.hash.slice(1) || 'home', id = cur.replace(/^series-/, '');
    let i = trail.length - 1;
    while (i >= 0 && (trail[i] === cur || trail[i].startsWith('read-') || trail[i] === 'series-' + id)) i--;
    const target = i >= 0 ? trail[i] : 'search';
    trail.length = Math.max(0, i);
    go(target);
  },
  browse: el => { ui.q=''; ui.tab=el.dataset.tab; clearFilters(); go('search'); },
  tab: el => { ui.tab = el.dataset.tab; refresh(); },
  more: () => { ui.shown += 60; refresh(); },
  adminMore: () => { ui.adminShown += 60; $('#adminRows').innerHTML = adminRows(); $('#adminMore').innerHTML = adminMore(); },
  tag: el => {
    const n = el.dataset.name, v = ui.tags[n]||0, next = v===0 ? 1 : v===1 ? -1 : 0;
    if (next) ui.tags[n] = next; else delete ui.tags[n];
    const y = $('.tagscroll')?.scrollTop || 0; refresh();
    const sc = $('.tagscroll'); if (sc) sc.scrollTop = y;
    $(`[data-name="${CSS.escape(n)}"]`)?.focus({preventScroll:true});
  },
  match: el => { ui.match = el.dataset.m; refresh(); },
  drop: el => { ui.drop = ui.drop===el.dataset.key?null:el.dataset.key; refresh(); },
  filter: el => { const {key,val} = el.dataset; ui.filters[key][val] = !ui.filters[key][val]; const y = $('.drop-menu').scrollTop; refresh(); $('.drop-menu').scrollTop = y; },
  resetFilters: () => { clearFilters(); ui.drop=null; refresh(); },
  resetSearch: () => { clearFilters(); ui.q=''; refresh(); },
  save: el => {
    const u = me(); if (!u) return signInPrompt();
    const id = el.dataset.id;
    if (u.library[id]) return removeSaved(id);
    u.library[id] = {ch:1,page:1,list:'Wishlist',fav:false,at:Date.now()}; save(); refresh(); toast(`${series(id).title} saved to your Wishlist`);
  },
  remove: el => removeSaved(el.dataset.id),
  fav: el => { const e = me().library[el.dataset.id]; e.fav = !e.fav; save(); refresh(); },
  colTab: el => { ui.colTab = el.dataset.tab; refresh(); },
  chPage: el => { ui.chStart = +el.dataset.n; refresh(); },
  turn: el => {
    const {id,ch} = el.dataset; let c = +ch, p = +el.dataset.page;
    if (p > PAGES) { c++; p = 1; } else if (p < 1) { c--; p = PAGES; }
    setPage(id,c,p);
  },
  contrast: () => { const st = profile().settings; st.contrast = !st.contrast; save(); refresh(); },
  readNote: (el,ev) => { const n = me().notes.find(n=>n.id===+el.dataset.id); n.read = true; ui.pop=null; save(); follow(el,ev); },
  toggleNote: el => { const n = me().notes.find(n=>n.id===+el.dataset.id); n.read = !n.read; save(); refresh(); },
  caughtUp: el => { const u = me(), n = u.notes.find(n=>n.id===+el.dataset.id), e = u.library[n.series], s = series(n.series), was = {ch:e.ch, page:e.page, read:n.read};
    e.ch = s.chapters; e.page = 1; e.at = Date.now(); n.read = true; save(); refresh();
    toast(`Caught up on ${ttl(s)} (Ch. ${e.ch})`, () => { e.ch = was.ch; e.page = was.page; n.read = was.read; }); },
  markAll: () => { me().notes.forEach(n=>n.read=true); save(); refresh(); toast('All notifications marked as read'); },
  pref: el => { const {key,val} = el.dataset, p = profile().prefs; p[key][val] = !p[key][val]; save(); refresh(); },
  resetPrefs: () => confirmBox('Reset content preferences?','Every option will be switched back On.','Yes, reset',()=>{ profile().prefs = defaultPrefs(); save(); refresh(); toast('Preferences reset'); }),
  setting: el => { if (el.tagName === 'BUTTON') changeSetting(el.dataset.key, !me().settings[el.dataset.key]); },
  resetSettings: () => confirmBox('Reset all settings?','Language, email and reading comfort settings return to their defaults.','Yes, reset',()=>{ me().settings = defaultSettings(); save(); refresh(); toast('Settings reset to defaults'); }),
  edit: el => editDialog(el.dataset.id),
  delete: el => {
    const s = series(el.dataset.id);
    confirmBox('Remove this title?', `<b>${esc(s.title)}</b> will be removed from the catalog.`, 'Yes, remove', () => {
      const i = S.catalog.indexOf(s); S.catalog.splice(i,1); save(); refresh();
      toast(`Removed ${s.title}`, () => S.catalog.splice(i,0,s));
    });
  }
};
/* links that re-render themselves away need to navigate by hand */
function follow(el,ev){ if (el.tagName === 'A'){ ev.preventDefault(); go(el.getAttribute('href').slice(1)); } }
function removeSaved(id){
  const u = me(), entry = u.library[id]; delete u.library[id]; save(); refresh();
  toast(`Removed ${ttl(series(id))}`, () => u.library[id] = entry);
}
function setPage(id,ch,page){
  const u = me();
  if (u){ const e = u.library[id]; if (e){ e.ch = ch; e.page = page; save(); } } else guestPage[id+ch] = page;
  const target = `read-${id}--${ch}`;
  if (location.hash === '#'+target) refresh(); else location.hash = target;
}
function editDialog(id){
  const s = id ? series(id) : {title:'',type:'Manga',status:'Ongoing',year:new Date().getFullYear(),chapters:1,genres:['Action'],summary:'',author:''};
  const opts = (list,v) => list.map(o=>`<option ${o===v?'selected':''}>${o}</option>`).join('');
  modal(`<h2>${id?'Edit title':'Add a title'}</h2><form data-form="title" data-id="${id||''}" novalidate>
    <label class="field"><span>Title</span><input name="title" value="${esc(s.title)}"></label>
    <label class="field"><span>Author</span><input name="author" value="${esc(s.author)}"></label>
    <label class="field"><span>Type</span><select name="type">${opts(TYPES,s.type)}</select></label>
    <label class="field"><span>Status</span><select name="status">${opts(STATUSES,s.status)}</select></label>
    <label class="field"><span>Release year</span><input name="year" type="number" value="${s.year ?? ''}"></label>
    <label class="field"><span>Chapters</span><input name="chapters" type="number" value="${s.chapters}"></label>
    <label class="field"><span>Main genre</span><select name="genre">${opts(GENRES,s.genres[0])}</select></label>
    <label class="field"><span>Cover image (optional, use art you have permission to use)</span><input name="cover" type="file" accept="image/*"></label>
    ${s.image?'<label class="row field"><input type="checkbox" name="clearCover" style="width:auto"> Remove current image</label>':''}
    <label class="field"><span>Spoiler-free summary</span><textarea name="summary" rows="3">${esc(s.summary)}</textarea></label>
    <p class="error" role="alert"></p><div class="row"><button class="btn admin">Save title</button><button type="button" class="btn alt" data-act="close">Cancel</button></div></form>`);
}

/* scale uploads down so they fit in browser storage */
function shrink(file){
  return new Promise((done, fail) => {
    const reader = new FileReader();
    reader.onerror = fail;
    reader.onload = () => {
      const img = new Image();
      img.onerror = fail;
      img.onload = () => {
        const scale = Math.min(1, 400 / img.width), canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale); canvas.height = Math.round(img.height * scale);
        canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
        done(canvas.toDataURL('image/jpeg', .85));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

/* ---------- passwords ----------
   Only a salted hash is saved, in this browser. This is not a substitute for server-side sign-in. */
const hex = bytes => [...new Uint8Array(bytes)].map(b=>b.toString(16).padStart(2,'0')).join('');
async function hashPassword(pw, salt = hex(crypto.getRandomValues(new Uint8Array(16)))){
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(pw), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({name:'PBKDF2', hash:'SHA-256', salt:new TextEncoder().encode(salt), iterations:210000}, key, 256);
  return {salt, hash:hex(bits)};
}
const passwordMatches = async (pw, auth) => (await hashPassword(pw, auth.salt)).hash === auth.hash;
const NO_CRYPTO = 'This browser cannot protect passwords here. Open the page over https or in an up-to-date browser.';

/* ---------- forms ---------- */
const emailOK = e => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
const nameOK = n => /^[A-Za-z0-9_]{3,20}$/.test(n);
const forms = {
  search: d => { ui.q = d.q; $('#results').innerHTML = resultsHTML(); },
  jump: d => { ui.chStart = +d.n || 1; refresh(); },
  signin: async (d,err) => {
    if (!d.who.trim() || d.pw.length < 6) return err('Enter your email or username and a password of at least 6 characters.');
    if (!d.captcha) return err('Please tick the captcha.');
    const who = d.who.trim();
    const isDemo = ['the_rocktopus','example@wtv.com'].includes(who.toLowerCase());
    const u = findUser(who) || (isDemo ? demoUser() : null);
    if (!u) return err('Email, username or password is incorrect.');
    if (!u.admin){ /* the demo (admin) account accepts any password */
      if (!u.auth) return err('This account was saved without a password. Create it again with the same username and email to set one.');
      if (!crypto.subtle) return err(NO_CRYPTO);
      if (!await passwordMatches(d.pw, u.auth)) return err('Email, username or password is incorrect.');
    }
    signInAs(u);
  },
  signup: async (d,err) => {
    const name = d.username.trim(), email = d.email.trim();
    if (!nameOK(name)) return err('Username needs 3–20 letters, numbers or underscores.');
    if (!emailOK(email)) return err('Enter a valid email address.');
    if (d.pw.length < 6) return err('Password needs at least 6 characters.');
    if (d.pw !== d.pw2) return err('Passwords do not match.');
    if (!d.captcha) return err('Please tick the captcha.');
    const byName = findUser(name), byEmail = findUser(email);
    /* an account from an earlier version has no password yet: let its owner add one */
    const old = byName && byName === byEmail && !byName.auth && !byName.admin ? byName : null;
    if (!old && (byName || byEmail || name.toLowerCase()==='the_rocktopus' || email.toLowerCase()==='example@wtv.com' || name.startsWith('__')))
      return err('That username or email is already in use.');
    if (!crypto.subtle) return err(NO_CRYPTO);
    const auth = await hashPassword(d.pw);
    signInAs(old ? Object.assign(old,{auth}) : {username:name,email,auth,admin:false,library:{},notes:[],prefs:clone(S.guest.prefs),settings:clone(S.guest.settings),joined:Date.now(),bio:'',favGenres:[],history:[]});
  },
  profile: async (d,err) => {
    const u = me(), name = d.username.trim(), email = d.email.trim();
    if (!nameOK(name)) return err('Username needs 3–20 letters, numbers or underscores.');
    if (!emailOK(email)) return err('Enter a valid email address.');
    if ((d.pw || d.pw2) && d.pw.length < 6) return err('New password needs at least 6 characters.');
    if (d.pw !== d.pw2) return err('Passwords do not match.');
    if ([findUser(name),findUser(email)].some(x=>x && x!==u)) return err('That username or email is already in use.');
    if (name.startsWith('__')) return err('Choose a different username.');
    const favs = GENRES.filter(g => d['g_' + g] !== undefined);
    if (favs.length > 5) return err('Pick up to 5 favorite genres.');
    u.bio = (d.bio || '').trim().slice(0, 160); u.favGenres = favs;
    if (d.pw){
      if (u.admin) return err('The demo account password cannot be changed.');
      if (!crypto.subtle) return err(NO_CRYPTO);
      u.auth = await hashPassword(d.pw);
    }
    delete S.users[u.username]; u.username = name; u.email = email; S.users[name] = u; S.current = name;
    save(); refresh(); toast('Profile saved');
  },
  title: (d,err,form) => {
    const id = form.dataset.id, title = d.title.trim(), year = d.year === '' ? null : +d.year, chapters = +d.chapters;
    if (!title) return err('Title is required.');
    if ((year !== null && !(year >= 1900 && year <= 2100)) || !(chapters >= 1)) return err('Check the year and chapter count.');
    const commit = async () => {
      let image;
      try { if (d.cover?.size) image = await shrink(d.cover); }
      catch (e) { return toast('That image could not be read. Title not saved.'); }
      if (d.clearCover && !image) image = '';
      const old = id ? series(id) : null;
      const genres = old ? [d.genre, ...old.genres.filter(g=>g!==d.genre && g!==old.genres[0])] : [d.genre];
      const data = {title,author:d.author.trim(),type:d.type,status:d.status,year,chapters,genres,summary:d.summary.trim()||'No summary yet.'};
      if (image !== undefined) data.image = image;
      closeModal();
      if (old){ const before = clone(old); Object.assign(old,data); toast(`Updated ${title}`, ()=>{ delete old.image; Object.assign(old,before); }); }
      else { const s = {id:'t'+Date.now(),themes:[],formats:[],rating:'Safe',demo:'Shounen',langs:['English'],...data}; S.catalog.push(s); toast(`Added ${title}`, ()=>S.catalog.splice(S.catalog.indexOf(s),1)); }
      save(); refresh();
    };
    const t = norm(title).replace(/ /g,'');
    const dup = S.catalog.find(s => { const o = norm(s.title).replace(/ /g,''); return s.id!==id && (o===t || (t.length>4 && distance(o,t)<=2)); });
    if (dup) confirmBox('Possible duplicate', `<b>${esc(dup.title)}</b> (${dup.type}${dup.year?`, ${dup.year}`:''}) is already in the catalog. Save “${esc(title)}” anyway?`, 'Save anyway', commit);
    else commit();
  }
};

/* ---------- events ---------- */
document.addEventListener('submit', ev => {
  const form = ev.target.closest('[data-form]'); if (!form) return;
  ev.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  const err = msg => { $('.error', form).textContent = msg; };
  forms[form.dataset.form](data, err, form);
});
document.addEventListener('click', ev => {
  const el = ev.target.closest('[data-act]');
  const inDrop = ev.target.closest('.drop'), inPop = ev.target.closest('.pop,[data-act="alerts"],[data-act="menu"]');
  const closeDrop = ui.drop && !inDrop, closePop = ui.pop && !inPop;
  if (closeDrop) ui.drop = null;
  if (closePop) ui.pop = null;
  if (el && !el.disabled) acts[el.dataset.act]?.(el, ev);
  if (closePop) renderHeader();
  if (closeDrop) document.querySelectorAll('.drop-menu').forEach(m=>m.remove());
});
/* buttons trigger these on click; selects and inputs trigger them on change */
document.addEventListener('change', ev => {
  const el = ev.target, kind = el.dataset.change; if (!kind) return;
  const {id} = el.dataset;
  if (kind === 'list'){ me().library[id].list = el.value; save(); refresh(); toast(`Moved to ${el.value}`); }
  if (kind === 'colSort'){ ui.colSort = el.value; refresh(); }
  if (kind === 'chapter'){ const n = Math.min(series(id).chapters, Math.max(1, parseInt(el.value,10)||1)); location.hash = `read-${id}--${n}`; }
  if (kind === 'page') setPage(id, +el.dataset.ch, +el.value);
  if (kind === 'textSize'){ profile().settings.textSize = el.value; save(); refresh(); }
  if (kind === 'setting') changeSetting(el.dataset.key, el.value);
});
document.addEventListener('input', ev => {
  const {id,value} = ev.target;
  if (id === 'tagq'){ ui.tagQ = value; $('#tagList').innerHTML = tagList(); }
  if (id === 'sq'){ ui.q = value; $('#results').innerHTML = resultsHTML(); }
  if (id === 'find'){ ui.find = value; $('#settingList').innerHTML = settingsHTML(); }
  if (id === 'adminQ'){ ui.adminQ = value; ui.adminShown = 60; $('#adminRows').innerHTML = adminRows(); $('#adminMore').innerHTML = adminMore(); }
});
document.addEventListener('keydown', ev => {
  if (ev.key === 'Enter' && ev.target.id === 'tagq'){
    ev.preventDefault();
    const q = norm(ev.target.value), all = [...GENRES,...THEMES,...FORMATS,...DEMOS];
    const hit = all.find(t=>norm(t)===q) || all.find(t=>norm(t).startsWith(q)) || all.find(t=>norm(t).includes(q));
    if (q && hit){ ui.tags[hit] = 1; ui.tagQ = ''; refresh(); $('#tagq')?.focus({preventScroll:true}); }
    return;
  }
  if (ev.key === 'Escape'){
    if ($('.overlay')) return closeModal();
    if (ui.pop || ui.drop){ ui.pop = ui.drop = null; refresh(); }
    if ($('#suggest')) $('#suggest').innerHTML = '';
  }
  if (ev.key === 'Tab' && $('.overlay')){
    const f = [...document.querySelectorAll('.dialog :is(a,button,input,select,textarea)')];
    const i = f.indexOf(document.activeElement);
    if (ev.shiftKey && i <= 0){ ev.preventDefault(); f.at(-1).focus(); }
    else if (!ev.shiftKey && i === f.length-1){ ev.preventDefault(); f[0].focus(); }
  }
  if (location.hash.startsWith('#read-') && !$('.overlay') && !/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)){
    if (ev.key === 'ArrowRight') $('.pager [data-act]:last-child')?.click();
    if (ev.key === 'ArrowLeft') $('.pager [data-act]:first-child')?.click();
  }
});
let lastRoute = '';
const trail = [];
const noteTrail = () => { const r = location.hash.slice(1).replace(/--\d+$/, '') || 'home'; if (trail[trail.length - 1] !== r) trail.push(r); if (trail.length > 60) trail.shift(); };
noteTrail();
addEventListener('hashchange', () => {
  noteTrail();
  const route = location.hash.replace(/--\d+$/,'');
  ui.pop = ui.drop = null; if (route !== lastRoute) ui.chStart = null; lastRoute = route;
  if ($('.overlay')) closeModal();
  render(); scrollTo(0,0);
});
render();
})();
