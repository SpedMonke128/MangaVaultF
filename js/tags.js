/* Extra tags for titles, using the Genre filter vocabulary in data.js.
   Each row is: title|genres|themes|formats, and only lists tags to add to what the title already has.
   These are sample tags from general knowledge, not taken from the source sites, so some may be off. */
const FORMAT_OF = {};

const TAG_RAW = `
Apotheosis|Adventure|Martial Arts|Adaptation
Under Doctor|Medical||
Ancient Animal Tales||Animals|
Monochrome Days||Office Workers|
Hero Organization|Mecha||
Pluto|Philosophical||
Ouran High School Host Club||Crossdressing,Reverse Harem|
Fruits Basket||Reverse Harem|
Unnie, I Like You!|Girls Love||
The Ravages of Time|Wuxia||
Mythic Item Obtained||Monsters|Adaptation
Martial Peak|Adventure|Martial Arts|Adaptation
Spare Me, Great Lord||Supernatural|Adaptation
Damn Reincarnation|Adventure|Reincarnation|Adaptation
Full Time Awakener||Reincarnation,Time Travel|
One Piece|Adventure||Award Winning
Naruto|Adventure|Martial Arts|
Log Into the Future|Adventure|Time Travel|
Hundred Years Game|Thriller||
Reborn Assassin: Supreme Academy Genius||Reincarnation|
The Glutton: Devourer of Kings||Demons,Post-Apocalyptic|
I Reincarnated as a Villainous Noble||Reincarnation|
Humans’ Extinctive Emergency|Thriller|Post-Apocalyptic|
Non-Human|Thriller||
Berserk|Adventure,Tragedy|Demons,Monsters|
JoJo no Kimyou na Bouken Part 7: Steel Ball Run|Adventure,Historical|Supernatural|
Vagabond|Adventure,Historical|Martial Arts|Award Winning
Monster|Psychological,Thriller||Award Winning
The Greatest Estate Developer|Isekai|Reincarnation|Adaptation
Slam Dunk|Sports||Award Winning
Vinland Saga|Adventure,Historical,Tragedy||Award Winning
Fullmetal Alchemist|Adventure|Military|Award Winning
Kingdom|Historical|Military|Award Winning
Uma Musume Cinderella Gray|Sports||
Real|Sports||
Oyasumi Punpun|Psychological,Tragedy,Philosophical||
Umineko no Naku Koro ni Chiru - Episode 8: Twilight of the Golden Witch|Psychological,Thriller|Supernatural|Adaptation
Umineko no Naku Koro ni Chiru - Episode 7: Requiem of the Golden Witch|Psychological,Thriller|Supernatural|Adaptation
Ashita no Joe|Sports||
20th Century Boys|Thriller||Award Winning
Haikyuu!!|Sports||Award Winning
Sousou no Frieren|Adventure|Magic|Award Winning
GTO||Delinquents|Award Winning
3-gatsu no Lion||Traditional Games|
Kokou no Hito|Adventure,Sports||
Akatsuki no Yona|Adventure|Reverse Harem|
Tian Guan Cifu|Boys Love,Adventure|Supernatural|Adaptation
Nana||Music|Award Winning
Kaze no Tani no Nausicaä|Adventure|Post-Apocalyptic|
Dungeon Meshi|Adventure|Cooking,Monsters|
Medalist|Sports||
Hunter x Hunter|Adventure||
Kono Oto Tomare!||Music|
Hajime no Ippo|Sports||
Tongari Boushi no Atelier|Adventure||
Shoujo Shuumatsu Ryokou|Adventure|Post-Apocalyptic|
Beck||Music|Award Winning
Mushishi|Adventure,Historical,Philosophical|Supernatural|Award Winning
Usogui|Psychological,Thriller||
Made in Abyss|Adventure|Monsters|
Ikoku Nikki|Girls Love||
Natsume Yuujinchou||Supernatural|
Ao Ashi|Sports||
Death Note|Psychological,Thriller|Police,Supernatural|
Dorohedoro|Adventure|Demons,Monsters|
One Punch-Man|Superhero||
Kusuriya no Hitorigoto|Historical,Medical||Adaptation
The Horizon||Post-Apocalyptic|
Bungou Stray Dogs: Beast||Mafia,Supernatural|
Omniscient Reader's Viewpoint|Adventure|Post-Apocalyptic|Adaptation
Kozure Ookami|Adventure,Historical||
Golden Kamuy|Adventure,Historical||Award Winning
Yokohama Kaidashi Kikou||Post-Apocalyptic|
Gintama||Aliens,Samurai|
Akira||Post-Apocalyptic|Award Winning
Yagate Kimi ni Naru|Girls Love||
Mo Dao Zu Shi|Boys Love,Adventure|Supernatural,Ghosts|Adaptation
Sayonara Eri|Psychological,Tragedy||Oneshot
Solo Leveling|Adventure|Monsters|Adaptation
Tower of God|Adventure||
Eleceed|Adventure|Supernatural|
The Breaker||Martial Arts|
The Breaker: New Waves||Martial Arts|
The Boxer|Sports||
Wind Breaker|Sports||
The Legend of the Northern Blade|Adventure,Wuxia|Martial Arts|Adaptation
Return of the Blossoming Blade|Wuxia|Martial Arts,Reincarnation|Adaptation
Villains Are Destined to Die|Isekai|Villainess,Reincarnation|Adaptation
Who Made Me a Princess|Isekai|Reincarnation|
SSS-Class Revival Hunter|Adventure|Monsters|Adaptation
I Shall Master This Family||Reincarnation|Adaptation
Sweet Home|Thriller|Monsters,Post-Apocalyptic|
Bastard|Psychological,Thriller||
Webtoon Character Na Kang Lim|Isekai||
Semantic Error|Boys Love||
The Ravages of Time|Historical|Military|
Doupo Cangqiong|Adventure|Martial Arts|Adaptation
Douluo Dalu|Adventure|Martial Arts|Adaptation
Quanzhi Gaoshou||Video Games|Adaptation
Yuan Zun|Adventure|Martial Arts|Adaptation
Feng Shen Ji|Historical|Supernatural|
19 Tian|Boys Love||
Oversummoned, Overpowered, and Over It!|Isekai||
Superfish||Supernatural|
unOrdinary||School Life|
The Mafia Nanny||Mafia|
Adopting a Zombie||Zombies|
Lookism||School Life|
Assistant Manager Kim Hates K-Pop Idols||Office Workers,Music|
Reborn Rich||Reincarnation|Adaptation
The Regressed Empress's Abduction Marriage||Time Travel|
Revenge with My New Husband||Revenge|
Martial King||Martial Arts|
The Player Purge: When the World Becomes a Game||Video Games|
The Regressor and the Saintess||Time Travel|
Path of the Heretic: The Legend of Randidly Ghosthound|Adventure||Adaptation
Survivalism||Survival|
I Got Stuck in a Poorly Made Game||Video Games|
Until No Demon Remains||Demons|
The Extra's Academy Survival Guide||School Life|Adaptation
The Primal Hunter|Adventure|Monsters|Adaptation
The Reborn Young Lord is an Assassin||Reincarnation|
Save the Demon King||Demons|
Alien Headbutt||Aliens|
Animal Signal||Animals|
Black Clover|Adventure||
Blue Box|Sports||
Ichi the Witch||Magic|
Nue's Exorcist||Supernatural|
Roku's House of Oddities||Supernatural|
Ultimate Exorcist Kiyoshi||Supernatural|
Blue Exorcist|Adventure|Demons,Supernatural,School Life|
Gokurakugai||Supernatural|
Seraph of the End: Vampire Reign||Vampires,Post-Apocalyptic,Military|
World Trigger||Aliens,Military|
Dandadan||Aliens,Ghosts,Supernatural|
GHOST REAPER GIRL||Ghosts,Supernatural|
GHOST FIXERS||Ghosts,Supernatural|
Hero Organization|Superhero||
Strikeout Pitch|Sports||
Metaphor: ReFantazio|Adventure|Magic|Adaptation
Boruto: Two Blue Vortex|Adventure||
Dragon Ball Super|Adventure|Aliens,Martial Arts|
Terra Formars|Thriller|Monsters|
Chainsaw Man||Demons|
Bleach|Adventure|Supernatural,Ghosts|
Dr. STONE|Adventure|Post-Apocalyptic|
Demon Slayer: Kimetsu no Yaiba|Adventure,Historical|Demons,Supernatural|
Jujutsu Kaisen||Supernatural|
Jujutsu Kaisen Modulo||Supernatural|
My Hero Academia|Superhero||
Hinomaru Sumo|Sports||
Food Wars!: Shokugeki no Soma|Ecchi|Cooking|
We Never Learn|Ecchi|Harem|
UNDEAD UNLUCK|Adventure|Supernatural|
The Promised Neverland|Thriller||
Nisekoi: False Love||Harem|
Rurouni Kenshin|Adventure,Historical|Martial Arts|
Dragon Ball|Adventure|Martial Arts|
Tokyo Ghoul|Psychological,Thriller|Monsters|
Claymore|Adventure|Monsters|
Platinum End|Psychological,Thriller|Supernatural|
Rosario + Vampire|Ecchi|Harem,Vampires,Monster Girls|
Twin Star Exorcists||Supernatural|
Kuroko's Basketball|Sports||
Captain Tsubasa|Sports||
Hell's Paradise: Jigokuraku|Adventure,Historical|Ninja,Survival|
Summer Time Rendering|Thriller|Supernatural|
Hokkaido Gals Are Super Adorable!||Gyaru|
Takopi's Original Sin|Tragedy|Aliens|
Ayakashi Triangle|Ecchi|Supernatural,Genderswap|
Astra Lost in Space|Adventure||
The Elusive Samurai|Historical||
【OSHI NO KO】||Reincarnation|
Boruto: Naruto Next Generations|Adventure||
Eunuch of Empire|Historical||
Super Psychic Policeman Chojo||Police,Supernatural|
Samurai 8: The Tale of Hachimaru|Adventure||
Ekiden Bros|Sports||
`;

(() => {
  const G = new Set(GENRES), T = new Set(THEMES), key = t => t.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '');
  const extra = new Map();
  TAG_RAW.split('\n').forEach(line => {
    if (!line.trim()) return;
    const [title, g = '', t = '', f = ''] = line.split('|');
    extra.set(key(title), [g, t, f].map(x => x ? x.split(',') : []));
  });
  const used = new Set();
  SEED.forEach(r => {
    const [g, t, f] = extra.get(key(r[1])) || [[], [], []];
    if (extra.has(key(r[1]))) used.add(key(r[1]));
    const all = [...new Set([...r[6], ...r[7], ...g, ...t])];
    if (r[8] === 'Explicit' && !all.includes('Mature')) all.push('Mature');
    r[6] = all.filter(x => G.has(x));
    r[7] = all.filter(x => T.has(x));
    /* webcomics read as full-colour vertical strips */
    const auto = r[2] === 'Manga' || r[1] === 'The Ravages of Time' ? [] : ['Long Strip', 'Full Color', 'Web Comic'];
    FORMAT_OF[r[0]] = [...new Set([...auto, ...f])];
  });
  const missed = [...extra.keys()].filter(k => !used.has(k));
  if (missed.length) console.warn('tags.js: no title for', missed);
})();
