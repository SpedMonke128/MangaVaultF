/* Original cover illustrations drawn as SVG. */
const SCENE_ART = {
  peaks: '<path d="M0 230L55 120L90 175L130 80L200 210V300H0Z" fill="#000" opacity=".35"/><path d="M130 80L108 125L128 115L140 130L154 116Z" fill="#fff" opacity=".8"/><path d="M0 260L70 185L120 240L165 200L200 235V300H0Z" fill="#000" opacity=".55"/>',
  city: '<path d="M0 300V170H25V120H52V190H70V90H105V160H125V135H150V75H175V180H200V300Z" fill="#000" opacity=".55"/><g fill="#F7F5E9" opacity=".85"><path d="M33 135h6v8h-6zM80 108h6v8h-6zM92 130h6v8h-6zM158 95h6v8h-6zM158 125h6v8h-6zM133 150h6v8h-6zM10 188h6v8h-6zM82 168h6v8h-6z"/></g>',
  castle: '<path d="M30 300V170L45 140L60 170V200H80V120L100 75L120 120V200H140V155L155 125L170 155V300Z" fill="#000" opacity=".6"/><path d="M94 215V190Q100 180 106 190V215ZM41 190h8v14h-8zM151 176h8v14h-8z" fill="#F7F5E9" opacity=".85"/>',
  forest: '<g fill="#000" opacity=".4"><path d="M20 260L45 130L70 260ZM75 250L105 95L135 250ZM135 265L162 140L190 265Z"/></g><g fill="#000" opacity=".65"><path d="M-10 300L22 180L55 300ZM45 300L75 195L108 300ZM100 300L135 170L170 300ZM152 300L185 205L218 300Z"/></g>',
  sea: '<path d="M0 190Q25 175 50 190T100 190T150 190T200 190V300H0Z" fill="#000" opacity=".3"/><path d="M0 225Q25 208 50 225T100 225T150 225T200 225V300H0Z" fill="#000" opacity=".5"/><g stroke="#fff" stroke-width="2" fill="none" opacity=".7"><path d="M40 90q8-9 16 0q8-9 16 0M105 120q6-7 12 0q6-7 12 0"/></g>',
  planet: '<circle cx="95" cy="130" r="52" fill="#BA9593"/><path d="M60 105q30 18 82 2M47 140q45 22 98 0" stroke="#000" stroke-width="7" fill="none" opacity=".2"/><ellipse cx="95" cy="132" rx="90" ry="18" fill="none" stroke="#F7F5E9" stroke-width="4" transform="rotate(-18 95 132)"/><path d="M0 270Q100 215 200 270V300H0Z" fill="#000" opacity=".55"/>',
  crystal: '<path d="M100 55L145 125L100 220L55 125Z" fill="#F7F5E9" opacity=".85"/><path d="M100 55L100 220L55 125Z" fill="#000" opacity=".18"/><path d="M35 90l6 14l14 6l-14 6l-6 14l-6-14l-14-6l14-6ZM165 170l4 10l10 4l-10 4l-4 10l-4-10l-10-4l10-4Z" fill="#fff"/><path d="M0 265L60 235L120 260L200 225V300H0Z" fill="#000" opacity=".5"/>',
  balloons: '<g><ellipse cx="70" cy="105" rx="38" ry="46" fill="#F7F5E9"/><ellipse cx="70" cy="105" rx="15" ry="46" fill="#BA9593"/><path d="M45 140L63 175M95 140L77 175" stroke="#fff"/><path d="M60 175h20v15H60z" fill="#60463B"/><ellipse cx="152" cy="65" rx="21" ry="26" fill="#D6BFBE"/><path d="M140 87l8 18M164 87l-8 18" stroke="#fff"/><path d="M146 105h12v9h-12z" fill="#60463B"/></g><path d="M0 255Q60 205 120 250T200 235V300H0Z" fill="#000" opacity=".45"/>',
  home: '<path d="M0 245Q100 195 200 245V300H0Z" fill="#000" opacity=".5"/><path d="M55 225V160L100 122L145 160V225Z" fill="#60463B"/><path d="M45 166L100 118L155 166" stroke="#F7F5E9" stroke-width="8" fill="none"/><path d="M68 172h20v20H68zM112 172h20v20h-20z" fill="#F7F5E9"/><path d="M90 225v-28h20v28Z" fill="#0B032D"/>'
};
const GENRE_SCENE = {Action:'peaks',Fantasy:'castle','Sci-Fi':'planet',Mystery:'forest',Horror:'forest',Romance:'home','Slice of Life':'home',Comedy:'balloons',Crime:'city',Mecha:'city',Magic:'crystal',Survival:'forest',Superhero:'city',Thriller:'forest'};
function coverArt(s, h){
  const scene = SCENE_ART[SCENES[s.id] || GENRE_SCENE[s.genres[0]] || 'peaks'];
  const x = 30 + h % 140, y = 35 + h % 45;
  return `<svg viewBox="0 0 200 300" preserveAspectRatio="xMidYMid slice" focusable="false"><circle cx="${x}" cy="${y}" r="22" fill="#F7F5E9" opacity=".75"/>${scene}</svg>`;
}

/* Original manga-style panels drawn in code: halftone, speed lines and ink silhouettes (not from any real manga). */
const hashOf = str => { let h = 7; for (const c of String(str)) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };
const sceneKey = s => SCENES[s.id] || GENRE_SCENE[s.genres[0]] || 'peaks';
function panelArt(s, seed, kind){
  const h = hashOf(s.id + seed), k = h % 9973, scene = SCENE_ART[sceneKey(s)];
  const dots = `<pattern id="hd${k}" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1.3" fill="#0B032D" opacity=".38"/></pattern>`;
  let body = '';
  if (kind === 'dark'){
    const stars = Array.from({length:14}, (_, i) => `<circle cx="${(h * (i + 3)) % 290 + 5}" cy="${(h * (i + 7)) % 110 + 5}" r="1.4" fill="#F7F5E9"/>`).join('');
    body = `<rect width="300" height="200" fill="#0B032D"/>${stars}<circle cx="${60 + h % 180}" cy="${35 + h % 30}" r="20" fill="#F7F5E9"/><g transform="translate(50,-100)" style="filter:invert(.1)">${scene}</g><rect y="170" width="300" height="30" fill="#000" opacity=".5"/>`;
  } else if (kind === 'speed'){
    const lines = Array.from({length:44}, (_, i) => { const t = i / 44 * Math.PI * 2, r = 40 + (h * (i + 1)) % 25; return `<path d="M${150 + Math.cos(t) * r} ${100 + Math.sin(t) * r}L${150 + Math.cos(t) * 260} ${100 + Math.sin(t) * 260}" stroke="#0B032D" stroke-width="${1 + i % 3}" opacity=".75"/>`; }).join('');
    body = `<rect width="300" height="200" fill="#F7F5E9"/>${lines}<circle cx="150" cy="100" r="46" fill="#F7F5E9"/><circle cx="150" cy="84" r="13" fill="#0B032D"/><path d="M128 118Q150 102 172 118L180 170H120Z" fill="#0B032D"/><path d="M172 124L205 100" stroke="#0B032D" stroke-width="7" stroke-linecap="round"/>`;
  } else if (kind === 'close'){
    body = `<rect width="300" height="200" fill="#F7F5E9"/><rect width="300" height="200" fill="url(#hd${k})"/><path d="M30 92Q95 40 150 92Q95 132 30 92Z" fill="#fff" stroke="#0B032D" stroke-width="5"/><circle cx="92" cy="90" r="22" fill="#0B032D"/><circle cx="84" cy="82" r="7" fill="#fff"/><path d="M165 92Q225 40 275 92Q225 132 165 92Z" fill="#fff" stroke="#0B032D" stroke-width="5"/><circle cx="226" cy="90" r="22" fill="#0B032D"/><circle cx="218" cy="82" r="7" fill="#fff"/><path d="M24 50Q95 14 150 56M170 56Q225 14 285 50" stroke="#0B032D" stroke-width="7" fill="none" stroke-linecap="round"/>`;
  } else {
    body = `<rect width="300" height="200" fill="#F7F5E9"/><rect width="300" height="150" fill="url(#hd${k})"/><circle cx="${40 + h % 220}" cy="${28 + h % 35}" r="20" fill="#F7F5E9" stroke="#0B032D" stroke-width="3"/><g transform="translate(50,-100)">${scene}</g><rect y="175" width="300" height="25" fill="#0B032D" opacity=".7"/>`;
  }
  return `<svg viewBox="0 0 300 200" preserveAspectRatio="xMidYMid slice" focusable="false" aria-hidden="true"><defs>${dots}</defs>${body}</svg>`;
}
const PANEL_KINDS = ['wide', 'speed', 'close', 'dark'];
const panelKind = (s, seed, i) => PANEL_KINDS[(hashOf(s.id + seed) + i * 3) % PANEL_KINDS.length];
