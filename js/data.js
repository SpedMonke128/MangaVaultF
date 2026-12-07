/* Sample catalog. Titles, types, statuses and years for the first ten come from the search wireframe.
   Genres, ratings and most authors are unverified sample values. */
/* Tag vocabulary for the Genre filter. Revenge and Gore are not on the reference list but were already on this site, so they stay under Themes. */
const GENRES = ['Action','Adult','Adventure','Boys Love','Comedy','Crime','Drama','Ecchi','Fantasy','Girls Love','Hentai','Historical','Horror','Isekai','Magical Girls','Mature','Mecha','Medical','Mystery','Philosophical','Psychological','Romance','Sci-Fi','Slice of Life','Smut','Sports','Superhero','Thriller','Tragedy','Wuxia'];
const THEMES = ['Aliens','Animals','Cooking','Crossdressing','Delinquents','Demons','Genderswap','Ghosts','Gore','Gyaru','Harem','Incest','Loli','Mafia','Magic','Martial Arts','Military','Monster Girls','Monsters','Music','Ninja','Office Workers','Police','Post-Apocalyptic','Reincarnation','Revenge','Reverse Harem','Samurai','School Life','Shota','Supernatural','Survival','Time Travel','Traditional Games','Vampires','Video Games','Villainess','Virtual Reality','Zombies'];
const FORMATS = ['4-Koma','Adaptation','Anthology','Award Winning','Doujinshi','Full Color','Long Strip','Oneshot','Web Comic'];
const RATINGS = ['Safe','Suggestive','Not Safe','Explicit'];
const TYPES = ['Manga','Manhwa','Manhua','Other'];
const DEMOS = ['Josei','Kodomo','Seinen','Shoujo','Shounen'];
const STATUSES = ['Ongoing','Completed','Hiatus'];
const LANGS = ['English','Spanish','French','Portuguese','Japanese','Korean','Chinese'];

/* id, title, type, status, year, chapters, genres, themes, rating, demographic, author, summary */
const SEED = [
 ['apotheosis','Apotheosis','Manhua','Completed',2015,1301,['Action','Fantasy'],[],'Suggestive','Shounen','','Once a young master of a great family, Luo Zheng has been reduced to servitude, and his sister is held by a powerful force. A newfound power gives him a chance to fight his way up and rescue her.'],
 ['mythic-item','Mythic Item Obtained','Manhwa','Ongoing',2022,195,['Action','Fantasy'],[],'Safe','Shounen','','Monsters threaten the world, and Awakened raiders fight them. Jaehyeon Min is barely scraping by after early mistakes until he claims a one-of-a-kind mythic item that offers him a second chance.'],
 ['martial-peak','Martial Peak','Manhua','Completed',2018,3862,['Action','Fantasy'],[],'Suggestive','Seinen','','Yang Kai is a trial disciple who sweeps floors at the Lingxiao martial arts sect. A mysterious black book with no words changes his luck and starts him on the long climb toward the peak of martial arts.'],
 ['great-lord','Spare Me, Great Lord','Manhua','Ongoing',2020,640,['Comedy','Fantasy'],[],'Safe','Shounen','','As spiritual energy returns to the world, the orphaned student Lu Shu discovers he grows stronger by provoking negative emotions in others. He puts his sharp tongue to work while looking out for his younger sister.'],
 ['damn-reincarnation','Damn Reincarnation','Manhwa','Hiatus',2022,110,['Action','Fantasy'],[],'Suggestive','Shounen','','The warrior Hamel dies before he and his companions can finish their war against the Demon Kings. He is reborn as Eugene Lionheart, a descendant of his comrade Vermouth, and sets out on the road he left unfinished.'],
 ['awakener','Full Time Awakener','Manhua','Ongoing',2025,172,['Action','School Life'],[],'Safe','Shounen','','Bai Yi, the strongest Awakener, loses his whole team to a betrayal. Reborn twenty years in the past, before his powers first awakened, he trains to protect the people he lost and bring down those responsible.'],
 ['one-piece','One Piece','Manga','Ongoing',1997,1100,['Action','Comedy'],[],'Safe','Shounen','Eiichiro Oda','Monkey D. Luffy, a young pirate whose body stretches like rubber, gathers a crew and sails in search of the legendary treasure called the One Piece, aiming to become King of the Pirates.'],
 ['naruto','Naruto','Manga','Completed',1999,700,['Action','Comedy'],['Ninja'],'Safe','Shounen','Masashi Kishimoto','Naruto Uzumaki, a loud young ninja shunned by much of his village, trains alongside his teammates and dreams of becoming Hokage, the village leader, to earn everyone’s respect.'],
 ['log-future','Log Into the Future','Manhua','Ongoing',2022,310,['Sci-Fi','Action'],[],'Safe','Seinen','','Sheng Lu gains the mysterious ability to travel ten thousand years ahead, where humanity has vanished. He brings back advanced martial knowledge to prepare for the fight to keep people alive.'],
 ['hundred-years','Hundred Years Game','Manhwa','Ongoing',2020,240,['Mystery','Survival'],[],'Suggestive','Seinen','','Once every hundred years, a competition offers its single winner more than one wish. Han Si-Joon enters the brutal contest and risks everything to save his family.'],
 ['reborn-assassin','Reborn Assassin: Supreme Academy Genius','Manhwa','Ongoing',2024,88,['Action','School Life','Revenge'],[],'Suggestive','Shounen','','A former assassin starts over as the top student at an elite academy.'],
 ['glutton','The Glutton: Devourer of Kings','Manhua','Ongoing',2024,64,['Action','Horror'],['Gore'],'Not Safe','Seinen','','After the Demon Kings destroy humanity, the awakener Ash sacrifices himself to take down the Demon King of Gluttony. He wakes ten years in the past with that demon’s power and a chance to stop the disaster early.'],
 ['villain-noble','I Reincarnated as a Villainous Noble','Manhwa','Ongoing',2023,97,['Fantasy','Comedy','Romance'],['Isekai'],'Safe','Josei','','Cast as the villain of a story already known, a newcomer rewrites the part.'],
 ['extinctive','Humans’ Extinctive Emergency','Manhwa','Ongoing',2023,142,['Sci-Fi','Survival'],['Gore'],'Not Safe','Seinen','','A vast comet covers the Earth and humanity’s wishes come true, plunging the world into catastrophe. Some who gained powers choose to become heroes and stand against human extinction.'],
 ['non-human','Non-Human','Manhwa','Ongoing',2023,75,['Mystery','Drama','Crime'],[],'Suggestive','Seinen','','An investigator suspects the person in question is not a person at all.'],
 ['kind-intruder','A Kind Intruder','Manhwa','Ongoing',2024,51,['Romance','Slice of Life'],[],'Safe','Shoujo','','Raised by her neighbors after losing her mother and brother, Ihan is about to start university when she finds herself living with Chio, her childhood companion, and realizing her feelings may be more than familial.']
];
/* minutes since latest chapter, for "Recently Updated" */
const UPDATED = {'extinctive':53,'hundred-years':51,'non-human':60,'log-future':64,'kind-intruder':68};
const UPDATE_ORDER = ['extinctive','hundred-years','non-human','log-future','kind-intruder','awakener','glutton','villain-noble','reborn-assassin','mythic-item','great-lord','one-piece','damn-reincarnation','martial-peak','apotheosis','naruto'];
const TRENDING = ['awakener','reborn-assassin','glutton','villain-noble'];
const ADDED_ORDER = ['kind-intruder','glutton','reborn-assassin','awakener','non-human','extinctive','villain-noble','log-future','mythic-item','damn-reincarnation','hundred-years','great-lord','martial-peak','apotheosis','naruto','one-piece'];

const SEED_NOTES = [
 {id:1,series:'damn-reincarnation',kind:'Off Hiatus',popup:'Back from hiatus with new chapters',ago:'1 day ago',read:false},
 {id:2,series:'awakener',kind:'New Chapter',popup:'Chapter 172 is out',ago:'2 days ago',read:false},
 {id:3,series:'mythic-item',kind:'New Chapter',popup:'Season finale',ago:'3 weeks ago',read:false},
 {id:4,series:'apotheosis',kind:'New Chapter',popup:'New chapter',ago:'4 months ago',read:true}
];

/* To use your own cover images, put the files in an "images" folder and list them here,
   e.g. { 'naruto': 'images/naruto.jpg' }. Series not listed get an original illustration. */
const COVERS = {};

/* which illustration each series gets */
const SCENES = {
 'apotheosis':'peaks','mythic-item':'crystal','martial-peak':'peaks','great-lord':'balloons','damn-reincarnation':'castle',
 'awakener':'crystal','one-piece':'sea','naruto':'forest','log-future':'city','hundred-years':'castle','reborn-assassin':'city',
 'glutton':'castle','villain-noble':'balloons','extinctive':'planet','non-human':'forest','kind-intruder':'home'
};

/* series whose summary could not be matched to a real title */
const UNCONFIRMED = ['reborn-assassin','villain-noble','non-human'];

/* one-line summaries from version 1.3, so saved catalogs can move the real summary out of the genre list */
const LEGACY_SUMMARIES = {
 "apotheosis": "A young fighter with nothing to his name sets out to climb to the top of a world ruled by strength.",
 "mythic-item": "One lucky drop changes the odds for an overlooked player.",
 "martial-peak": "A sweeper at a martial sect begins a very long road toward mastery.",
 "great-lord": "A sharp-tongued student finds that annoying people has unexpected rewards.",
 "damn-reincarnation": "A veteran warrior wakes in a new life with old business to finish.",
 "awakener": "Awakening is a career here, and one newcomer takes it very seriously.",
 "one-piece": "A rubber-limbed young pirate gathers a crew and sails after a legendary treasure.",
 "naruto": "A loud young ninja works to earn the respect of his village.",
 "log-future": "A daily login opens a window onto what comes next.",
 "hundred-years": "Players join a game that measures its rounds in decades.",
 "glutton": "A hunger that can consume any power draws the attention of rulers.",
 "extinctive": "Humanity gets a warning and very little time.",
 "kind-intruder": "An uninvited houseguest turns out to be surprisingly good company."
};

/* summaries from the earlier version, so saved catalogs can be updated without losing admin edits */
const OLD_SUMMARIES = {
 "apotheosis": "Revenge",
 "mythic-item": "Survival",
 "martial-peak": "Drama",
 "great-lord": "School Life",
 "damn-reincarnation": "Magic",
 "awakener": "Magic",
 "one-piece": "Fantasy",
 "naruto": "Drama",
 "log-future": "Time Travel",
 "hundred-years": "Fantasy",
 "glutton": "Fantasy",
 "extinctive": "Horror",
 "kind-intruder": "Comedy"
};
