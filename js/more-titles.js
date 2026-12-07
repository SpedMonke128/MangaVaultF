/* Titles added from the public lists of MyAnimeList, WEBTOON, Tapas and MANGA Plus.
   Each row below is: source|title|type|status|year|genres|rating|demographic|author|summary
   status: O ongoing, C completed, H hiatus   rating: 1 Safe, 2 Suggestive, 3 Not Safe, 4 Explicit
   demographic: sh Shounen, se Seinen, sj Shoujo, jo Josei
   A blank year, genre, author or summary means the source page did not list it.
   Ratings and demographics are sample values, not taken from the sites. */

const BASE_IDS = SEED.map(r => r[0]);

const SOURCES = {
  mal:{name:'MyAnimeList', url:'https://myanimelist.net/topmanga.php',
    note:'Title, type and start year come from MyAnimeList’s top manga pages, and status follows the end date it lists. Genres, rating, demographic and chapter count are sample values, and so are any extra tags.'},
  webtoon:{name:'WEBTOON', url:'https://www.webtoons.com/en/',
    note:'Title and main genre come from WEBTOON’s English home page. Type, status, release year, rating, chapter count and any extra tags are sample values.'},
  plus:{name:'MANGA Plus', url:'https://mangaplus.shueisha.co.jp/updates',
    note:'Title comes from the MANGA Plus title list, and ongoing or completed status follows Wikipedia’s MANGA Plus list. Release year, genres, rating, demographic, chapter count and any extra tags are sample values.'},
  kn:{name:'',url:'',note:'This title was added later. Its type, status, start year, author, genres, rating, demographic and summary are written from general knowledge, were not checked against a site, and may contain mistakes. The chapter count is a sample value.'},
  tapas:{name:'Tapas', url:'https://tapas.io/',
    note:'Title comes from Tapas. Everything else is a sample value, except for Save the Demon King, which was read from its series page.'}
};

/* id -> source key, for every title in this file */
const ADDED = {};

const MORE_RAW = `
mal|Berserk|Manga|O|1989|Action,Fantasy,Horror,Gore|4|se|Kentaro Miura|
mal|JoJo no Kimyou na Bouken Part 7: Steel Ball Run|Manga|C|2004|Action,Fantasy,Mystery|3|se|Hirohiko Araki|
mal|Vagabond|Manga|H|1998|Action,Drama,Samurai|3|se|Takehiko Inoue|
mal|Monster|Manga|C|1994|Mystery,Crime,Drama|3|se|Naoki Urasawa|
mal|The Greatest Estate Developer|Manhwa|C|2021|Fantasy,Comedy,Isekai|1|sh||
mal|Slam Dunk|Manga|C|1990|Comedy,Drama,School Life|1|sh|Takehiko Inoue|
mal|Vinland Saga|Manga|C|2005|Action,Drama|3|se|Makoto Yukimura|
mal|Fullmetal Alchemist|Manga|C|2001|Action,Fantasy,Drama|1|sh|Hiromu Arakawa|
mal|Grand Blue|Manga|O|2014|Comedy,School Life,Slice of Life|2|se|Kenji Inoue / Kimitake Yoshioka|
mal|Kingdom|Manga|O|2006|Action,Drama|3|se|Yasuhisa Hara|
mal|Houseki no Kuni|Manga|C|2012|Fantasy,Drama,Mystery|2|se|Haruko Ichikawa|
mal|Uma Musume Cinderella Gray|Manga|C|2020|Drama|1|se||
mal|Real|Manga|O|1999|Drama|2|se|Takehiko Inoue|
mal|Oyasumi Punpun|Manga|C|2007|Drama,Slice of Life|4|se|Inio Asano|
mal|Umineko no Naku Koro ni Chiru - Episode 8: Twilight of the Golden Witch|Manga|C|2012|Mystery,Horror|3|se||
mal|Umineko no Naku Koro ni Chiru - Episode 7: Requiem of the Golden Witch|Manga|C|2011|Mystery,Horror|3|se||
mal|Ashita no Joe|Manga|C|1968|Drama|2|sh|Asao Takamori / Tetsuya Chiba|
mal|20th Century Boys|Manga|C|1999|Mystery,Sci-Fi,Drama|2|se|Naoki Urasawa|
mal|Yotsuba to!|Manga|O|2003|Comedy,Slice of Life|1|sh|Kiyohiko Azuma|
mal|Kaguya-sama wa Kokurasetai: Tensai-tachi no Renai Zunousen|Manga|C|2015|Comedy,Romance,School Life|1|se|Aka Akasaka|
mal|Haikyuu!!|Manga|C|2012|Comedy,Drama,School Life|1|sh|Haruichi Furudate|
mal|Sousou no Frieren|Manga|H|2020|Fantasy,Drama|1|sh|Kanehito Yamada / Tsukasa Abe|
mal|On the Way to Meet Mom|Manhwa|C|2024||1|jo||
mal|GTO|Manga|C|1996|Comedy,Drama,School Life|2|sh|Tohru Fujisawa|
mal|3-gatsu no Lion|Manga|O|2007|Drama,Slice of Life|1|se|Chika Umino|
mal|Koe no Katachi|Manga|C|2013|Drama,Romance,School Life|1|sh|Yoshitoki Oima|
mal|Kokou no Hito|Manga|C|2007|Drama,Survival|2|se|Shinichi Sakamoto|
mal|Akatsuki no Yona|Manga|C|2009|Fantasy,Romance,Action|1|sj|Mizuho Kusanagi|
mal|Tian Guan Cifu|Manhua|O|2019|Fantasy,Romance,Action|1|jo||
mal|No Home|Manhwa|C|2018||1|jo||
mal|Nana|Manga|C|2000|Drama,Romance,Slice of Life|2|jo|Ai Yazawa|
mal|Kaze no Tani no Nausicaä|Manga|C|1982|Fantasy,Sci-Fi,Action|1|sh|Hayao Miyazaki|
mal|Dungeon Meshi|Manga|C|2014|Fantasy,Comedy,Action|1|se|Ryoko Kui|
mal|Medalist|Manga|C|2020|Drama,Slice of Life|1|se|Tsurumaikada|
mal|Hunter x Hunter|Manga|H|1998|Action,Fantasy|2|sh|Yoshihiro Togashi|
mal|Veil|Manga|O|2019||2|se||
mal|Uchuu Kyoudai|Manga|C|2007|Drama,Sci-Fi,Slice of Life|1|se|Chuya Koyama|
mal|Kono Oto Tomare!|Manga|O|2012|Drama,School Life|1|sh|Amu Sumi|
mal|Jumyou wo Kaitotte Moratta. Ichinen ni Tsuki, Ichimanen de.|Manga|C|2016|Drama|1|se||
mal|Hajime no Ippo|Manga|O|1989|Drama,Action|2|sh|George Morikawa|
mal|Tongari Boushi no Atelier|Manga|O|2016|Fantasy,Magic|1|se|Kamome Shirahama|
mal|Shoujo Shuumatsu Ryokou|Manga|C|2014|Sci-Fi,Slice of Life,Survival|1|se|Tsukumizu|
mal|Kaoru Hana wa Rin to Saku|Manga|O|2021|Romance,School Life,Drama|1|sh|Saka Mikami|
mal|Kimi to Tsuzuru Utakata|Manga|C|2020||1|sj||
mal|Beck|Manga|C|2000|Drama,Comedy|1|sh|Harold Sakuishi|
mal|Mushishi|Manga|C|1999|Fantasy,Mystery,Slice of Life|1|se|Yuki Urushibara|
mal|Usogui|Manga|C|2006|Mystery,Drama,Crime|3|se|Toshio Sako|
mal|Made in Abyss|Manga|O|2012|Fantasy,Mystery,Survival,Gore|3|se|Akihito Tsukushi|
mal|Ikoku Nikki|Manga|C|2017|Drama,Slice of Life|1|se||
mal|Natsume Yuujinchou|Manga|O|2003|Fantasy,Slice of Life,Drama|1|sj|Yuki Midorikawa|
mal|Ao Ashi|Manga|C|2015|Drama,School Life|1|sh|Yuugo Kobayashi|
mal|Death Note|Manga|C|2003|Mystery,Crime|3|sh|Tsugumi Ohba / Takeshi Obata|
mal|Dorohedoro|Manga|C|2000|Action,Fantasy,Horror,Gore,Comedy|4|se|Q Hayashida|
mal|One Punch-Man|Manga|O|2012|Action,Comedy,Sci-Fi|2|se|ONE / Yusuke Murata|
mal|Kusuriya no Hitorigoto|Manga|O|2017|Mystery,Drama,Romance|1|se||
mal|The Horizon|Manhwa|C|2016|Drama,Survival|3|se||
mal|Bungou Stray Dogs: Beast|Manga|C|2019|Action,Mystery,Crime|2|sh||
mal|Omniscient Reader's Viewpoint|Manhwa|O|2020|Action,Fantasy,Survival|2|sh|sing N song / Sleepy-C|
mal|Koori no Jouheki|Manga|C|2020||1|sj||
mal|My Bias Gets on the Last Train|Manhwa|O|2024||1|jo||
mal|Kozure Ookami|Manga|C|1970|Action,Drama,Samurai|3|se|Kazuo Koike / Goseki Kojima|
mal|Golden Kamuy|Manga|C|2014|Action,Survival,Comedy,Drama|3|se|Satoru Noda|
mal|Yokohama Kaidashi Kikou|Manga|C|1994|Sci-Fi,Slice of Life|1|se|Hitoshi Ashinano|
mal|Gintama|Manga|C|2003|Comedy,Action,Sci-Fi|1|sh|Hideaki Sorachi|
mal|Aria|Manga|C|2002|Sci-Fi,Slice of Life|1|sh|Kozue Amano|
mal|Akira|Manga|C|1982|Sci-Fi,Action|3|se|Katsuhiro Otomo|
mal|Yagate Kimi ni Naru|Manga|C|2015|Romance,School Life,Drama|1|sj|Nio Nakatani|
mal|Mo Dao Zu Shi|Manhua|C|2017|Fantasy,Mystery,Action,Romance|2|jo||
mal|Sayonara Eri|Manga|C|2022|Drama,Mystery|2|se|Tatsuki Fujimoto|
mal|Solo Leveling|Manhwa|C|2018|Action,Fantasy|2|sh|Chugong / DUBU|
mal|Tower of God|Manhwa|H|2010|Fantasy,Action,Mystery|2|sh|SIU|
mal|Eleceed|Manhwa|O|2018|Action,Comedy,Fantasy|1|sh||
mal|The Breaker|Manhwa|C|2007|Action,School Life|2|se|Jeon Geuk-jin / Park Jin-hwan|
mal|The Breaker: New Waves|Manhwa|C|2010|Action,School Life|2|se|Jeon Geuk-jin / Park Jin-hwan|
mal|The Boxer|Manhwa|C|2019|Action,Drama|2|se|JH|
mal|Wind Breaker|Manhwa|C|2013|Drama,School Life|1|sh||
mal|The Legend of the Northern Blade|Manhwa|C|2019|Action,Fantasy|2|sh||
mal|Return of the Blossoming Blade|Manhwa|O|2021|Action,Fantasy|2|sh||
mal|Villains Are Destined to Die|Manhwa|O|2020|Fantasy,Romance|2|jo||
mal|Who Made Me a Princess|Manhwa|C|2017|Fantasy,Romance|1|sj||
mal|SSS-Class Revival Hunter|Manhwa|O|2020|Action,Fantasy|2|sh||
mal|I Shall Master This Family|Manhwa|O|2021|Fantasy,Drama|2|sh||
mal|Leviathan|Manhwa|C|2018|Action,Drama|2|sh||
mal|Sweet Home|Manhwa|C|2017|Horror,Survival,Gore|4|se|Kim Carnby / Hwang Young-chan|
mal|Bastard|Manhwa|C|2014|Horror,Mystery,Crime,Gore|4|se|Kim Carnby / Hwang Young-chan|
mal|Spirit Fingers|Manhwa|C|2015|Drama,Slice of Life,School Life|1|jo||
mal|The Knight Only Lives Today|Manhwa|O|2024|Fantasy,Action|2|sh||
mal|Webtoon Character Na Kang Lim|Manhwa|C|2021|Fantasy,Action|2|sh||
mal|Seasons of Blossom|Manhwa|C|2020|Drama,School Life|1|sj||
mal|Lost in the Cloud|Manhwa|C|2020|Fantasy,Romance|2|jo||
mal|The Hunter's Gonna Lay Low|Manhwa|O|2024|Action,Fantasy|2|sh||
mal|Semantic Error|Manhwa|C|2020|Romance,Drama,School Life|2|jo||
mal|Romance 101|Manhwa|C|2018|Romance,Comedy,School Life|2|sj||
mal|The Ravages of Time|Manhua|O|2001|Action,Drama|3|se|Chen Mou|
mal|Doupo Cangqiong|Manhua|O|2012|Action,Fantasy,Magic|2|sh||
mal|Douluo Dalu|Manhua|O|2011|Action,Fantasy,Magic|2|sh||
mal|Quanzhi Gaoshou|Manhua|O|2015|Action,Comedy|1|sh||
mal|Yuan Zun|Manhua|O|2017|Action,Fantasy|2|sh||
mal|Feng Shen Ji|Manhua|C|2010|Action,Fantasy|2|sh||
mal|19 Tian|Manhua|O|2018|Romance,Comedy,School Life|1|jo||
webtoon|The Shepherd Wizard|Other|O||Fantasy|1|sh||
webtoon|The Witch and The Bull|Other|O||Fantasy|1|sh||
webtoon|The Druid of Seoul Station|Other|O||Action|2|sh||
webtoon|My Fiancé Won't Stop Babying Me|Other|O||Romance|2|sj||
webtoon|I'll Take That Marriage This Time|Other|O||Romance|2|sj||
webtoon|Gul|Other|O||Action|2|sh||
webtoon|Diner for Adas|Other|O||Romance|2|sj||
webtoon|The Dragon King's Bride|Other|O||Romance|2|sj||
webtoon|Descended from Divinity|Other|O||Fantasy|1|sh||
webtoon|Oversummoned, Overpowered, and Over It!|Other|O||Fantasy|1|sh||
webtoon|Osora|Other|O||Fantasy|1|sh||
webtoon|Superfish|Other|O|||1|sh||
webtoon|Tears on a Withered Flower|Other|O||Romance|2|sj||
webtoon|unOrdinary|Manhwa|O||Superhero|2|sh|uru-chan|
webtoon|The Mafia Nanny|Other|O||Romance|2|sj||
webtoon|The Patron of Villains|Other|O||Fantasy|1|sh||
webtoon|A Spell for a Smith|Other|O||Fantasy|1|sh||
webtoon|I Dare You|Other|O||Thriller|2|se||
webtoon|The Stellar Swordmaster|Manhwa|O|2023|Action|2|sh||
webtoon|The Price Is Your Everything|Other|O||Drama|2|jo||
webtoon|Serena|Other|O||Drama|2|jo||
webtoon|Adopting a Zombie|Other|O||Drama|2|jo||
webtoon|Tangled in Deception|Other|O||Drama|2|jo||
webtoon|Trapped Together|Other|O||Drama|2|jo||
webtoon|This Wasn't in My Adoption Plan!|Other|O||Drama|2|jo||
webtoon|Lookism|Manhwa|O|2014|Drama|2|se|Taejun Pak|
webtoon|Assistant Manager Kim Hates K-Pop Idols|Other|O||Drama|1|jo||
webtoon|Like Mother, Like Daughter|Other|O||Drama|1|jo||
webtoon|Reborn Rich|Manhwa|O||Drama|2|se||
webtoon|The Regressed Empress's Abduction Marriage|Other|O||Drama|2|jo||
webtoon|Unnie, I Like You!|Other|O||Drama|2|jo||
webtoon|Ancient Animal Tales|Other|O||Drama|1|jo||
webtoon|One Day, My Sister Died|Other|O||Drama|2|jo||
webtoon|Living with Romeo|Other|O||Drama|2|jo||
webtoon|Revenge with My New Husband|Other|O||Drama|2|jo||
webtoon|Miyeon|Other|O||Drama|2|jo||
webtoon|Richer with Every Click|Other|O||Drama|1|jo||
webtoon|The Barbarian from the Middle Ages|Other|O||Fantasy|1|sh||
webtoon|Martial King|Other|O||Action|2|sh||
webtoon|Fever Dreams|Other|O||Comedy|1|sh||
webtoon|The Player Purge: When the World Becomes a Game|Other|O||Action|2|sh||
webtoon|The Regressor and the Saintess|Other|O||Fantasy|1|sh||
webtoon|The PEENKY Promise|Other|O||Romance|2|sj||
webtoon|Reviving My Poor Estate|Other|O||Fantasy|1|sj||
webtoon|Obsession Kills the Saintess Twice|Other|O||Romance|2|sj||
webtoon|Path of the Heretic: The Legend of Randidly Ghosthound|Other|O||Action|2|sh||
webtoon|Survivalism|Other|O||Action|2|sh||
webtoon|Midnight Lessons|Other|O||Romance|2|sj||
webtoon|A Very Private Space|Other|O||Romance|2|sj||
webtoon|Fate Reroll: Toppler of Kings|Other|O||Action|2|sh||
webtoon|I Got Stuck in a Poorly Made Game|Other|O||Fantasy|1|sh||
webtoon|The Awakening Contract|Other|O||Action|2|sh||
webtoon|Screw It, I'm Selling Cola!|Other|O||Fantasy|1|sh||
webtoon|Until No Demon Remains|Other|O||Fantasy|1|sh||
webtoon|Stigma of Patronage|Other|O||Romance|2|sj||
webtoon|To Hell with This Mistress|Other|O||Romance|2|sj||
webtoon|Situationship|Other|O|||2|sj||
webtoon|Sweet Romance Spicy Roommates|Other|O|||2|sj||
webtoon|That Was My Lucky Break|Other|O||Romance|2|sj||
webtoon|I Married the Dragon I Killed|Other|O||Fantasy|1|sj||
webtoon|Goth Boy and the Jock|Other|O||Romance|2|sj||
webtoon|The Extra's Academy Survival Guide|Manhwa|O|2023|Fantasy|1|sh||
webtoon|The Beloved Incompetent Stepmom|Other|O||Romance|2|sj||
webtoon|The Primal Hunter|Other|O||Action|2|sh||
webtoon|Green Skin|Other|O||Action|2|sh||
webtoon|The Reborn Young Lord is an Assassin|Other|O||Fantasy|1|sh||
webtoon|The Sword-Eating Swordmaster|Other|O||Action|2|sh||
webtoon|Echo Remains|Other|O|||1|sh||
webtoon|I Miss Your Blue Hair|Other|O|||1|sh||
webtoon|Master of Tides|Other|O|||1|sh||
webtoon|Good Witch & Bad Boy|Other|O|||1|sh||
webtoon|No Boys? NO BAND!|Other|O|||1|sh||
webtoon|Blue Moon|Other|O|||1|sh||
webtoon|BABEL|Other|O|||1|sh||
webtoon|Frostbite|Other|O|||1|sh||
webtoon|INNOVA Galactic Enterprises|Other|O|||1|sh||
webtoon|Right Before The Sun Sets|Other|O|||1|sh||
webtoon|Running Red|Other|O|||1|sh||
webtoon|3 of Seven|Other|O|||1|sh||
tapas|Save the Demon King|Other|O||Fantasy,Romance,Time Travel|2|sj|Twoony|After a demon king’s death sets off an apocalypse, a farmer’s daughter turned mage is sent back in time with 100 days to save him, and falls for him along the way.
tapas|The Girlfriend Project|Other|O|||2|sj||
tapas|The God of Pain's Groom|Other|O|||2|sj||
tapas|Jewel of the Sea|Other|O|||2|sj||
plus|Akane-banashi|Manga|O|2022|Drama|1|sh|Yuki Suenaga / Takamasa Moue|
plus|Alien Headbutt|Manga|O||Comedy,Sci-Fi|1|sh||
plus|Animal Signal|Manga|O||Comedy|1|sh||
plus|Black Clover|Manga|O|2015|Action,Fantasy,Magic|1|sh|Yuki Tabata|
plus|Blue Box|Manga|O|2021|Romance,School Life,Drama|1|sh|Kouji Miura|
plus|Burn the Witch|Manga|H|2018|Fantasy,Magic|1|sh|Tite Kubo|
plus|Cannon Master|Manga|O||Action|1|sh||
plus|Class 2-B Hero Destroyerz|Manga|O||Comedy|1|sh||
plus|Drawn to the Fire|Manga|O||Action|1|sh||
plus|Hal Formula|Manga|O||Drama|1|sh||
plus|Hima-Ten!|Manga|O||Comedy|1|sh||
plus|Ichi the Witch|Manga|O|2024|Fantasy,Action|2|sh|Osamu Nishi / Shiro Usazaki|
plus|Kagurabachi|Manga|O|2023|Action,Revenge|2|sh|Takeru Hokazono|
plus|Kinato's Magic|Manga|O||Fantasy,Magic|1|sh||
plus|The Mage Next Door|Manga|O||Fantasy,Comedy|1|sh||
plus|Me & Roboco|Manga|O|2021|Comedy,Sci-Fi|1|sh|Shuhei Miyazaki|
plus|Nue's Exorcist|Manga|O|2023|Fantasy,Action|2|sh||
plus|Roku's House of Oddities|Manga|O||Mystery|1|sh||
plus|RuriDragon|Manga|O|2022|Comedy,Fantasy|1|sh|Masaoki Shindo|
plus|SAKAMOTO DAYS|Manga|O|2020|Action,Comedy|2|sh|Yuto Suzuki|
plus|Shinobi Undercover|Manga|O||Action,Comedy,Ninja|1|sh|Ippon Takegushi / Santa Mitarashi|
plus|Someone Hertz|Manga|O||Comedy|1|sh||
plus|Ultimate Exorcist Kiyoshi|Manga|O||Action,Fantasy|1|sh||
plus|Under Doctor|Manga|O||Drama|1|sh||
plus|Witch Watch|Manga|O|2021|Comedy,Fantasy,Magic|1|sh|Kenta Shinohara|
plus|Blue Exorcist|Manga|O|2009|Action,Fantasy,Magic|2|sh|Kazue Kato|
plus|Gokurakugai|Manga|O|2022|Action,Fantasy|2|sh|Yuto Sano|
plus|Seraph of the End: Vampire Reign|Manga|O|2012|Action,Fantasy,Horror|3|sh|Takaya Kagami / Yamato Yamamoto|
plus|World Trigger|Manga|O|2013|Action,Sci-Fi|1|sh|Daisuke Ashihara|
plus|Dandadan|Manga|O|2021|Action,Comedy,Sci-Fi|2|sh|Yukinobu Tatsu|
plus|SPY x FAMILY|Manga|O|2019|Action,Comedy|1|sh|Tatsuya Endo|
plus|GHOST REAPER GIRL|Manga|H|2021|Action,Horror|2|sh|Akissa Saike|
plus|Drama Queen|Manga|O||Drama|1|sh||
plus|GHOST FIXERS|Manga|O||Action,Horror|1|sh|Yasuki Tanaka|
plus|Hero Organization|Manga|O||Action,Comedy|1|sh|Kei Saikawa / Akira Takahashi|
plus|MAD|Manga|O||Action|1|sh|Yusuke Otori|
plus|Monochrome Days|Manga|O||Drama|1|sh|Yosuke Matsumoto|
plus|The Creepy and Freaky|Manga|O||Horror,Comedy|1|sh|Kamentotsu|
plus|The Marshal King|Manga|H||Fantasy,Action|2|sh|Boichi|
plus|Märchen Crown|Manga|O||Fantasy|1|sh|Aka Akasaka / AoiKujira / Azychika|
plus|Strikeout Pitch|Manga|O||Drama|1|sh|Kyu Sumiyoshi|
plus|War of the Adults|Manga|O||Drama|1|sh|Kappy / Masaaki Tsuzuki|
plus|Metaphor: ReFantazio|Manga|O||Fantasy,Action|2|sh|ATLUS / Yoichi Amano|
plus|Boruto: Two Blue Vortex|Manga|O|2023|Action,Ninja|2|sh||
plus|Dragon Ball Super|Manga|H|2015|Action,Comedy,Sci-Fi|1|sh|Akira Toriyama / Toyotarou|
plus|Terra Formars|Manga|H|2011|Action,Sci-Fi,Gore|4|se|Yu Sasuga / Kenichi Tachibana|
plus|Chainsaw Man|Manga|C|2018|Action,Horror,Gore|3|sh|Tatsuki Fujimoto|
plus|Assassination Classroom|Manga|C|2012|Action,Comedy,School Life|2|sh|Yusei Matsui|
plus|Bleach|Manga|C|2001|Action,Fantasy|2|sh|Tite Kubo|
plus|Dr. STONE|Manga|C|2017|Sci-Fi,Action,Comedy|1|sh|Riichiro Inagaki / Boichi|
plus|Demon Slayer: Kimetsu no Yaiba|Manga|C|2016|Action,Fantasy,Horror|3|sh|Koyoharu Gotouge|
plus|Jujutsu Kaisen|Manga|C|2018|Action,Fantasy,Horror,Gore,School Life|3|sh|Gege Akutami|
plus|Jujutsu Kaisen Modulo|Manga|C|2025|Action,Fantasy,Horror|3|sh|Gege Akutami / Yuji Iwasaki|
plus|My Hero Academia|Manga|C|2014|Action,School Life|1|sh|Kohei Horikoshi|
plus|Hinomaru Sumo|Manga|C|2018|Drama,School Life|1|sh|Kawada|
plus|Food Wars!: Shokugeki no Soma|Manga|C|2012|Comedy,School Life|2|sh|Yuto Tsukuda / Shun Saeki|
plus|We Never Learn|Manga|C|2017|Comedy,Romance,School Life|2|sh|Taishi Tsutsui|
plus|Mashle: Magic and Muscles|Manga|C|2020|Comedy,Fantasy,Magic|1|sh|Hajime Komoto|
plus|UNDEAD UNLUCK|Manga|C|2020|Action,Fantasy,Comedy|2|sh|Yoshifumi Tozuka|
plus|The Promised Neverland|Manga|C|2016|Mystery,Horror,Survival|3|sh|Kaiu Shirai / Posuka Demizu|
plus|Bakuman|Manga|C|2008|Drama,Comedy|1|sh|Tsugumi Ohba / Takeshi Obata|
plus|Nisekoi: False Love|Manga|C|2011|Comedy,Romance,School Life|2|sh|Naoshi Komi|
plus|Rurouni Kenshin|Manga|C|1994|Action,Samurai|2|sh|Nobuhiro Watsuki|
plus|Dragon Ball|Manga|C|1984|Action,Comedy,Fantasy|1|sh|Akira Toriyama|
plus|Tokyo Ghoul|Manga|C|2011|Action,Horror,Gore|4|se|Sui Ishida|
plus|Claymore|Manga|C|2001|Action,Fantasy,Horror|3|sh|Norihiro Yagi|
plus|Platinum End|Manga|C|2015|Mystery,Fantasy|3|sh|Tsugumi Ohba / Takeshi Obata|
plus|Rosario + Vampire|Manga|C|2004|Comedy,Fantasy,Romance|2|sh|Akihisa Ikeda|
plus|Twin Star Exorcists|Manga|C|2013|Action,Fantasy|2|sh|Yoshiaki Sukeno|
plus|Kuroko's Basketball|Manga|C|2008|Comedy,Drama,School Life|1|sh|Tadatoshi Fujimaki|
plus|Captain Tsubasa|Manga|C|1981|Drama|1|sh|Yoichi Takahashi|
plus|Hell's Paradise: Jigokuraku|Manga|C|2018|Action,Fantasy,Gore|4|sh|Yuji Kaku|
plus|Summer Time Rendering|Manga|C|2017|Mystery,Horror,Sci-Fi,Time Travel|3|sh|Yasuki Tanaka|
plus|Blue Flag|Manga|C|2017|Romance,School Life,Drama|2|sh|KAITO|
plus|Hokkaido Gals Are Super Adorable!|Manga|C|2020|Comedy,Romance,Slice of Life|2|sh||
plus|Romantic Killer|Manga|C|2020|Comedy,Romance|1|sh|Wataru Momose|
plus|Takopi's Original Sin|Manga|C|2022|Drama|3|se|Taizan5|
plus|Ayakashi Triangle|Manga|C|2019|Comedy,Fantasy,Romance|2|sh|Kentaro Yabuki|
plus|Astra Lost in Space|Manga|C|2016|Sci-Fi,Survival,Mystery|1|sh|Kenta Shinohara|
plus|The Elusive Samurai|Manga|C|2021|Action,Samurai,Comedy|1|sh|Yusei Matsui|
plus|【OSHI NO KO】|Manga|C|2020|Drama,Mystery,Revenge|2|se|Aka Akasaka / Mengo Yokoyari|
plus|Boruto: Naruto Next Generations|Manga|C|2016|Action,Ninja|1|sh|Ukyo Kodachi / Mikio Ikemoto|
plus|Eunuch of Empire|Manga|C||Drama|2|sh|Kei Saikawa / Kotaro Shono|
plus|Otr of the Flame|Manga|C||Fantasy|1|sh|Yuki Kawaguchi|
plus|Kaedegami|Manga|C||Fantasy|1|sh|Jun Harukawa|
plus|Stellar Friends|Manga|C||Sci-Fi|1|sh|Ichinohe|
plus|Super Psychic Policeman Chojo|Manga|C||Action,Comedy|1|sh|Shun Numa|
plus|Embers|Manga|C||Action|2|sh|Kei Kurumazaki / Sotaro Nishii|
plus|Samurai 8: The Tale of Hachimaru|Manga|C|2019|Action,Sci-Fi,Samurai|1|sh|Masashi Kishimoto / Akira Okubo|
plus|Cipher Academy|Manga|C||School Life|1|sh||
plus|Dear Anemone|Manga|C||Action|1|sh||
plus|Do Retry|Manga|C||Fantasy|1|sh||
plus|Doron Dororon|Manga|C||Action,Fantasy|1|sh||
plus|Double Taisei|Manga|C||Comedy|1|sh||
plus|Earthchild|Manga|C||Fantasy|1|sh||
plus|Ekiden Bros|Manga|C||Drama|1|sh||
plus|Kill Blue|Manga|C||Action,Crime|2|sh||
plus|Kyokuto Necromance|Manga|C||Fantasy|1|sh||
plus|The Last Saiyuki|Manga|C||Fantasy,Comedy|1|sh||
plus|MamaYuyu|Manga|C||Comedy|1|sh||
kn|Attack on Titan|Manga|C|2009|Action,Drama,Fantasy,Military,Survival,Gore|3|sh|Hajime Isayama|Humanity lives behind enormous walls to hide from man-eating giants, and after one breaks through, a boy named Eren joins the military to fight them and uncover where they came from.
kn|Blue Lock|Manga|O|2018|Sports,Drama|2|sh|Muneyuki Kaneshiro|After Japan's national soccer team fails, a program locks 300 young strikers in a facility to forge one ruthless ego-driven striker who can lead the country to a World Cup win.
kn|Fruits Basket|Manga|C|1998|Romance,Comedy,Drama,Slice of Life,Supernatural|1|sj|Natsuki Takaya|Orphaned student Tohru Honda moves in with a family cursed to turn into zodiac animals when hugged by the opposite sex, and she helps heal their wounds.
kn|Gantz|Manga|C|2000|Action,Sci-Fi,Horror,Gore,Aliens|4|se|Hiroya Oku|Two people killed in an accident wake in a room with a black sphere that sends them to hunt aliens in a deadly game with strict scoring.
kn|Pluto|Manga|C|2003|Sci-Fi,Mystery,Drama,Crime|2|se|Naoki Urasawa, Osamu Tezuka|A robot detective investigates the murders of the world's strongest robots and human advocates in a reimagining of a classic Astro Boy story.
kn|Fairy Tail|Manga|C|2006|Action,Adventure,Fantasy,Comedy,Magic|2|sh|Hiro Mashima|Lucy, an aspiring wizard, joins the rowdy guild Fairy Tail and teams up with the fire dragon slayer Natsu on jobs and quests.
kn|Ranma ½|Manga|C|1987|Comedy,Romance,Martial Arts,Genderswap|2|sh|Rumiko Takahashi|A martial artist cursed to become a girl when splashed with cold water gets engaged to the daughter of his father's friend and lands in endless fights.
kn|Yu Yu Hakusho|Manga|C|1990|Action,Supernatural,Fantasy,Martial Arts|2|sh|Yoshihiro Togashi|Delinquent Yusuke Urameshi is killed saving a child, comes back to life as a spirit detective, and takes on demons and tournaments.
kn|Mob Psycho 100|Manga|C|2012|Action,Comedy,Supernatural,School Life|2|sh|ONE|Shigeo "Mob" Kageyama is a middle schooler with huge psychic power who tries to live a normal life while working for a fake psychic.
kn|Chihayafuru|Manga|C|2007|Drama,Sports,Slice of Life,School Life,Traditional Games|1|jo|Yuki Suetsugu|Chihaya is inspired by a childhood friend to take up competitive karuta, a Japanese card game of poetry, and chases the title of Queen.
kn|Uzumaki|Manga|C|1998|Horror,Mystery,Supernatural|3|se|Junji Ito|A small coastal town is cursed by spirals, which twist the lives, bodies and minds of its people in increasingly disturbing ways.
kn|Tokyo Revengers|Manga|C|2017|Action,Drama,Time Travel,Delinquents|3|sh|Ken Wakui|A down-on-his-luck man travels back to his middle school days to save his girlfriend from a violent gang by changing the course of events.
kn|Space Brothers|Manga|O|2007|Sci-Fi,Drama,Slice of Life,Comedy|1|se|Chuya Koyama|Two brothers promise to become astronauts, and years later the younger is already one while the older, laid off from his job, tries to follow.
kn|Horimiya|Manga|C|2011|Romance,Comedy,Slice of Life,School Life|1|sh|HERO, Daisuke Hagiwara|Two classmates who each hide a different side of themselves from school, a popular girl who is homely at home and a gloomy boy with piercings, grow close.
kn|Soul Eater|Manga|C|2004|Action,Fantasy,Comedy,Supernatural|2|sh|Atsushi Ohkubo|At a school for weapon-wielding meisters and their living weapons, students collect souls to turn their weapons into death scythes.
kn|Fire Force|Manga|C|2015|Action,Sci-Fi,Supernatural,Comedy|2|sh|Atsushi Ohkubo|In a Tokyo where people burst into flame monsters, a special firefighter company led by newcomer Shinra works to calm them and uncover the cause.
kn|Toriko|Manga|C|2008|Action,Adventure,Comedy,Fantasy,Cooking|2|sh|Mitsutoshi Shimabukuro|Toriko, a Gourmet Hunter, travels a world of fierce beasts and rare ingredients to complete his dream full-course meal.
kn|Parasyte|Manga|C|1988|Horror,Sci-Fi,Action,Gore,Aliens|4|se|Hitoshi Iwaaki|Alien parasites that take over human heads start to feed on people, and a teenager whose parasite lodged in his hand must live alongside it.
kn|Ouran High School Host Club|Manga|C|2002|Comedy,Romance,School Life,Slice of Life|1|sj|Bisco Hatori|Scholarship student Haruhi breaks a vase and has to work off the debt as a member of the school's host club of rich, flamboyant boys.
kn|Cardcaptor Sakura|Manga|C|1996|Fantasy,Romance,Comedy,Magical Girls|1|sj|CLAMP|Young Sakura accidentally releases magical Clow Cards and must recapture them with the help of a guardian beast and her friend Tomoyo.
kn|Barakamon|Manga|C|2009|Comedy,Slice of Life,Drama|1|se|Satsuki Yoshino|A young calligrapher sent to a remote island after punching a critic finds fresh inspiration among its energetic villagers and a lively little girl.
kn|Yotsuba&!|Manga|O|2003|Comedy,Slice of Life|1|se|Kiyohiko Azuma|A cheerful, curious little girl named Yotsuba turns ordinary daily things into adventures in her new neighborhood.
kn|Inuyasha|Manga|C|1996|Action,Adventure,Fantasy,Romance,Demons,Time Travel|2|sh|Rumiko Takahashi|A modern girl falls through a well into feudal Japan, where she teams up with a half-demon to collect the shards of a shattered magical jewel.
kn|Tomb Raider King|Manhwa|O|2018|Action,Adventure,Fantasy,Monsters|2||Gom Gom, Tang Tang|After an unearthly gate appears, a skilled hunter who loots dungeon treasure takes on dangerous quests while hiding a secret.
kn|Nano Machine|Manhwa|O|2020|Action,Martial Arts,Sci-Fi,Fantasy|2|sh|Han Joong-weol|A disciple abused by a demonic cult is given nanomachines by his descendant from the future and rises through the martial world.
kn|The Beginning After the End|Manhwa|O|2018|Action,Fantasy,Adventure,Isekai,Reincarnation,Magic|2|sh|TurtleMe, Fuyuki23|A king wise in battle but lonely in life is reborn as a baby in a world of magic, and tries to live better a second time.
kn|Noblesse|Manhwa|C|2007|Action,Supernatural,Fantasy,School Life,Vampires|2|sh|Son Jeho, Lee Kwangsu|After sleeping for 820 years, an aristocratic vampire wakes in modern Korea and enrolls in a high school run by his former servant.
kn|The God of High School|Manhwa|C|2011|Action,Martial Arts,Fantasy,School Life|2|sh|Yongje Park|A martial-arts tournament for high schoolers, with a prize that can grant any wish, draws fighters into a bigger struggle involving gods.
kn|The Gamer|Manhwa|C|2009|Action,Adventure,Fantasy,Video Games,Magic,School Life|2|sh|Sung Sang-young|A teenager wakes up with the ability to see the world as a game, with stats, quests and levels, and uses it to grow stronger.
kn|Cheese in the Trap|Manhwa|C|2010|Romance,Drama,Psychological,School Life|1|jo|Soonkki|A college student gets entangled with a charming senior who seems perfect but may be hiding a cold side.
kn|Weak Hero|Manhwa|O|2018|Action,Drama,School Life,Psychological|2|sh|Seopass, Razen|A slight, studious student with a sharp mind uses strategy, instead of strength, to survive violent school bullies.
kn|Battle Through the Heavens|Manhua|C|2009|Action,Adventure,Fantasy,Martial Arts,Magic|2|sh|Tiancan Tudou|A fallen genius loses his talent and mentor's power, then regains it and sets out to become a master of fighting energy.
kn|Soul Land|Manhua|O|2012|Action,Adventure,Fantasy,Martial Arts,Romance|2|sh|Tang Jia San Shao|In a world of martial spirits, a young man with two spirits, one a hammer and one a grass, trains at an academy.
kn|Tales of Demons and Gods|Manhua|O|2015|Action,Fantasy,Martial Arts,Reincarnation,Demons|2|sh|Mad Snail|A demon-cultivation master is reborn into his younger self with knowledge of the future, and tries to change a tragic path and protect those he loves.
kn|Perfect World|Manhua|O|2018|Action,Adventure,Fantasy,Martial Arts|2|sh|Chen Dong|A boy from a small village takes on a dangerous journey as he cultivates and uncovers a vast world of ancient powers.
kn|Martial Universe|Manhua|O|2018|Action,Adventure,Fantasy,Martial Arts|2|sh|Tiancan Tudou|A young martial artist with a mysterious talisman fights for strength in a world run by power.
kn|Swallowed Star|Manhua|O|2017|Action,Sci-Fi,Adventure,Martial Arts|2|sh|I Eat Tomatoes|In a future where humanity fights alien beasts, a boy gets a chance to become a powerful warrior at the Origin Martial Academy.
kn|Heaven Official's Blessing|Manhua|O|2019|Romance,Fantasy,Supernatural,Boys Love,Comedy|2|sh|Mo Xiang Tong Xiu|A disgraced god is exiled to earth for the third time and gets pulled into a bond with a mysterious ghost king.
kn|Grandmaster of Demonic Cultivation|Manhua|C|2016|Fantasy,Mystery,Supernatural,Boys Love,Martial Arts,Reincarnation|2|sh|Mo Xiang Tong Xiu|A feared cultivator is reborn years after his death and joins forces with a famous but stern righteous cultivator to uncover the truth about his past.
kn|Great Teacher Onizuka|Manga|C|1997|Comedy,Drama,School Life,Slice of Life,Delinquents|2|sh|Tohru Fujisawa|A former biker gang member decides to become a teacher and wins over troubled students with his unorthodox ways.
kn|Black Lagoon|Manga|O|2002|Action,Crime,Thriller,Mature|4|se|Rei Hiroe|An ordinary office worker taken hostage by pirates chooses to join their crew and works in the dangerous underworld of Southeast Asia.
kn|Hellsing|Manga|C|1997|Action,Horror,Supernatural,Vampires,Gore|4|se|Kouta Hirano|A powerful vampire and his organization defend England against undead threats alongside a young vampire policewoman.
kn|Trigun|Manga|C|1995|Action,Adventure,Sci-Fi,Comedy|2|sh|Yasuhiro Nightow|A gunman known as the Humanoid Typhoon, with a huge bounty, wanders a desert planet while trying to avoid killing anyone.
kn|Kimi ni Todoke|Manga|O|2005|Romance,Slice of Life,School Life,Drama|1|sj|Karuho Shiina|A shy girl who is mistaken for a ghost by her classmates slowly makes friends and grows closer to the popular boy in class.
kn|Skip Beat!|Manga|O|2002|Romance,Comedy,Drama,Music|1|sj|Yoshiki Nakamura|After being dumped by her idol boyfriend, a devoted girl vows revenge by entering show business.
kn|Banana Fish|Manga|C|1985|Action,Crime,Drama,Thriller,Mature|3|sj|Akimi Yoshida|A young gang leader in New York investigates a mysterious drug and forms a close bond with a visiting Japanese photographer.
kn|Maid Sama!|Manga|C|2005|Romance,Comedy,School Life|1|sj|Hiro Fujiwara|A strict student council president secretly works at a maid cafe, and a popular classmate finds out.
kn|Blame!|Manga|C|1997|Sci-Fi,Action,Post-Apocalyptic,Mature|3|se|Tsutomu Nihei|In an endless megastructure overrun by hostile machines, a lone wanderer searches for humans who carry the Net Terminal Gene.
kn|Initial D|Manga|C|1995|Sports,Action,Drama,Slice of Life|2|se|Shuichi Shigeno|A tofu-delivery driver turns out to be a talented street racer on mountain passes in his father's old car.
kn|Black Jack|Manga|C|1973|Medical,Drama,Mystery|2|sh|Osamu Tezuka|A brilliant but unlicensed surgeon takes on impossible operations for huge fees while wrestling with questions of life, death and money.
kn|Beastars|Manga|C|2016|Drama,Mystery,Romance,School Life,Animals|2|sh|Paru Itagaki|At a school of talking animals, a gentle wolf named Legoshi gets drawn into a murder mystery and a bond with a rabbit named Haru.
kn|Gals!|Manga|C|1999|Comedy,Slice of Life,Gyaru,School Life|2|sj|Mihona Fujii|Ran Kotobuki, a loud, loyal gyaru in Shibuya, helps her friends and family through all kinds of trouble.
kn|Monster Musume|Manga|O|2012|Comedy,Ecchi,Fantasy,Harem,Monster Girls|3|se|Okayado|After a law brings human-like monster girls into society, an ordinary man ends up hosting several of them in his house.
kn|Miss Kobayashi's Dragon Maid|Manga|O|2013|Comedy,Fantasy,Slice of Life,Monster Girls|2|se|Coolkyoushinja|An office worker takes in a dragon who shows up at her door and works as her maid, and soon other dragons arrive too.
kn|Salaryman Kintaro|Manga|C|1994|Drama,Comedy,Action,Office Workers|2|se|Hiroshi Motomiya|A former gang leader decides to become a regular company man and charges at office life with the same stubborn spirit.
kn|My Next Life as a Villainess: All Routes Lead to Doom!|Manga|O|2015|Fantasy,Comedy,Romance,Isekai,Villainess,Reincarnation|1|sj|Satoru Yamaguchi|A girl who remembers her past life as a player finds herself as the villainess of her favorite romance game, where every route ends in disaster.
kn|I Am a Hero|Manga|C|2009|Horror,Action,Thriller,Zombies,Survival,Gore|4|se|Kengo Hanazawa|A struggling manga assistant lives through a sudden outbreak that turns people into violent zombies and carries a shotgun to survive.
kn|Highschool of the Dead|Manga|C|2006|Action,Horror,Ecchi,Zombies,Survival,School Life,Gore|4|se|Daisuke Sato, Shouji Sato|When a zombie outbreak hits Japan, a group of students and a nurse fight their way across town to find their families.
kn|Neon Genesis Evangelion|Manga|C|1994|Mecha,Sci-Fi,Drama,Psychological,Post-Apocalyptic|3|sh|Yoshiyuki Sadamoto|A shy teenager is made to pilot a giant bio-machine to fight mysterious beings called Angels that threaten a ruined Earth.
kn|Mobile Suit Gundam: The Origin|Manga|C|2001|Mecha,Sci-Fi,Action,Drama,Military|2|sh|Yoshikazu Yasuhiko|A retelling of the original Gundam story about a young man who becomes a pilot in a war between the Earth Federation and the Zeon space colonies.
kn|Hana-Kimi|Manga|C|1996|Romance,Comedy,School Life,Crossdressing|1|sj|Hisaya Nakajo|A girl disguises herself as a boy to attend an all-boys school in order to be near a high-jump athlete she admires.
kn|Princess Jellyfish|Manga|C|2008|Comedy,Romance,Slice of Life,Crossdressing|1|jo|Akiko Higashimura|A shy jellyfish-loving young woman who lives in a house of reclusive women gets a stylish makeover from a stranger who is secretly a man.
kn|Sword Art Online: Aincrad|Manga|C|2010|Action,Adventure,Fantasy,Sci-Fi,Virtual Reality,Video Games,Romance|2|sh|Reki Kawahara, Tsubasa Haduki|Thousands of gamers are trapped in a virtual reality world, where dying in the game means dying for real, and a solo player named Kirito tries to clear all 100 floors.
kn|.hack//Legend of the Twilight|Manga|C|2002|Fantasy,Adventure,Virtual Reality,Video Games,Action|1|sh|Tatsuya Hamazaki|Twins win a chance to play an online game they have heard about, only to discover a mystery that reaches beyond the game itself.
kn|Sailor Moon|Manga|C|1991|Magical Girls,Romance,Fantasy,Comedy,Action|1|sj|Naoko Takeuchi|A clumsy middle schooler discovers she is the guardian Sailor Moon and, with other sailor guardians, protects the world from evil forces.
kn|Puella Magi Madoka Magica|Manga|C|2011|Magical Girls,Fantasy,Psychological,Drama,Tragedy|2|sh|Magica Quartet, Hanokage|A girl offered the chance to become a magical girl in exchange for a wish learns the dark price of the contract.
kn|D.Gray-man|Manga|H|2004|Action,Adventure,Supernatural,Demons|2|sh|Katsura Hoshino|An exorcist with a cursed arm joins a church organization to fight the Akuma, machines powered by tortured souls, and the Millennium Earl who creates them.
kn|Noragami|Manga|O|2010|Action,Fantasy,Supernatural|2|sh|Adachitoka|A minor god with no shrine takes odd jobs for five yen each in hopes of earning worshippers, and is drawn into the affairs of spirits after a schoolgirl is changed by an accident.
kn|Ao Haru Ride|Manga|C|2011|Romance,Drama,School Life|1|sj|Io Sakisaka|Futaba finds her first love again in high school, but he has changed, and the two try to work out who they were and who they have become.
kn|Orange|Manga|C|2012|Romance,Drama,Sci-Fi,Time Travel,School Life|1|sj|Ichigo Takano|Naho receives letters from her future self telling her how to avoid regrets, and tries to change the fate of a new transfer student.
kn|Your Lie in April|Manga|C|2011|Drama,Romance,Music,School Life,Tragedy|1|sh|Naoshi Arakawa|A former piano prodigy who can no longer hear his music meets a free-spirited violinist who pulls him back toward performing.
kn|March Comes in Like a Lion|Manga|O|2007|Drama,Slice of Life,Traditional Games|1|se|Chica Umino|A lonely teenage professional shogi player finds a kind of family with three sisters who live nearby while he copes with competition and isolation.
kn|Ghost in the Shell|Manga|C|1989|Sci-Fi,Action,Philosophical,Police|3|se|Masamune Shirow|A cyborg agent of a security section in a networked future hunts hackers and criminals while questioning what makes her human.
kn|Lone Wolf and Cub|Manga|C|1970|Action,Historical,Samurai|3|se|Kazuo Koike, Goseki Kojima|A disgraced executioner of the shogun wanders feudal Japan as an assassin for hire, pushing his infant son in a cart.
kn|Pandora Hearts|Manga|C|2006|Fantasy,Mystery,Action,Drama|2|sh|Jun Mochizuki|After he is thrown into a mysterious abyss, a young noble returns bound to a chain and sets out to uncover the truth about his past and a cursed world.
kn|Vampire Knight|Manga|C|2004|Romance,Fantasy,Supernatural,Vampires,School Life|2|sj|Matsuri Hino|At a boarding school where vampires live among humans, a girl who guards the school with a friend is caught between two very different boys.
kn|Fushigi Yugi|Manga|C|1992|Fantasy,Romance,Adventure,Historical,Reverse Harem|2|sj|Yuu Watase|Two schoolgirls are drawn into a book that takes them to an ancient China-like world, where one becomes a priestess seeking seven warriors.
kn|Kamisama Kiss|Manga|C|2008|Romance,Comedy,Fantasy,Supernatural|1|sj|Julietta Suzuki|A homeless girl becomes the new god of a run-down shrine and takes in a fox spirit who is not happy to serve a human.
kn|Nodame Cantabile|Manga|C|2001|Romance,Comedy,Drama,Music|1|jo|Tomoko Ninomiya|A perfectionist music student and a messy, gifted pianist form a friendship and a partnership as they move toward careers in classical music.
kn|Eyeshield 21|Manga|C|2002|Sports,Comedy,Action,School Life|1|sh|Riichiro Inagaki, Yusuke Murata|A timid boy with fast legs is forced onto his school's American football team as a masked running back and rises with the team.
kn|The Prince of Tennis|Manga|C|1999|Sports,Comedy,School Life|1|sh|Takeshi Konomi|A talented young tennis player returns from the United States to join his school's club and leads it through tournament matches.
kn|Medaka Box|Manga|C|2009|Action,Comedy,School Life,Supernatural|2|sh|Nisio Isin, Akira Akatsuki|A powerful student council president answers every request in a suggestion box, which leads to clashes with the school's strangest students.
kn|Fist of the North Star|Manga|C|1983|Action,Post-Apocalyptic,Martial Arts,Gore|3|sh|Buronson, Tetsuo Hara|In a wasteland after nuclear war, a master of a deadly martial art wanders to protect the weak and confront rivals from his own school.
kn|Saint Seiya|Manga|C|1986|Action,Fantasy,Martial Arts,Supernatural|2|sh|Masami Kurumada|Young warriors wearing armor tied to constellations fight to protect the goddess Athena from gods and rival armies.
kn|Yu-Gi-Oh!|Manga|C|1996|Adventure,Fantasy,Traditional Games,Supernatural|2|sh|Kazuki Takahashi|A shy boy solves an ancient puzzle and unleashes a spirit that challenges bullies and criminals to high-stakes games, later centered on a card game.
kn|Black Butler|Manga|O|2006|Mystery,Fantasy,Supernatural,Demons,Historical|2|sh|Yana Toboso|In Victorian England, a young noble who is a secret agent for the Queen is served by a butler who is actually a demon bound to him by a contract.
kn|True Beauty|Manhwa|C|2018|Romance,Comedy,Drama,School Life|1|sj|Yaongyi|A girl who is teased for her looks learns to use makeup to transform herself and finds her new image and her secret hard to keep up at a new school.
kn|Annarasumanara|Manhwa|C|2013|Drama,Fantasy,Slice of Life|1|jo|Ha Il-kwon|A girl who has lost her hope meets a mysterious magician at an amusement park that is about to close, and his tricks begin to change the people around her.
kn|Dr. Frost|Manhwa|C|2011|Psychological,Drama,Mystery|1|se|Lee Jong-kyu|A genius professor of psychology who has no emotions of his own helps people through their problems with sharply unconventional methods.
kn|Hellbound|Manhwa|C|2019|Horror,Supernatural,Thriller|3|se|Yeon Sang-ho, Choi Gyu-seok|Supernatural beings begin to announce the exact time that people will die and send monsters to carry out the judgment, which leads to a cult that claims divine justice.
kn|Hardcore Leveling Warrior|Manhwa|O|2016|Action,Fantasy,Video Games|2|sh||The top-ranked player of a virtual reality game is wiped out by a rival and has to start over from level one, then rebuild his reputation in a world that has changed.
kn|Return of the Mount Hua Sect|Manhwa|O|2020|Action,Martial Arts,Reincarnation,Wuxia,Comedy|2|sh||A once-famous swordsman of a fallen martial arts sect is reborn a hundred years later and sets out to restore the school's reputation.
kn|Rebirth of the Urban Immortal Cultivator|Manhua|O|2018|Action,Fantasy,Martial Arts,Reincarnation|2|sh||A cultivator who dies facing a tribulation is reborn in a modern city and uses his old knowledge to rise again.
kn|Against the Gods|Manhua|O|2018|Action,Fantasy,Martial Arts,Reincarnation|2|sh||A young man who receives a mysterious cauldron after being betrayed sets out on a long path of cultivation to take revenge and challenge the gods.
kn|The Great Ruler|Manhua|O|2016|Action,Fantasy,Adventure,Martial Arts|2|sh||A boy from a fallen clan trains hard and uncovers a path to power while trying to restore his family's honor in a world governed by martial strength.
kn|Throne of Seal|Manhua|O|2018|Fantasy,Action,Adventure|2|sh||A young man receives the seal of a legendary order and sets out to help humanity against demonic enemies in a long fantasy journey.
kn|Soul Land II|Manhua|O|2015|Fantasy,Action,Adventure,Martial Arts|2|sh||In a world where people awaken spirits tied to weapons and creatures, a young prodigy of a powerful clan trains to become the strongest.
kn|Stellar Transformation|Manhua|O|2018|Fantasy,Action,Martial Arts|2|sh||A young cultivator relies on a rare ability to harness the power of stars to rise above his rivals in a competitive martial world.
kn|Paradise Kiss|Manga|C|1999|Romance,Drama,Slice of Life|2|jo|Ai Yazawa|A studious high school girl is recruited by a group of art students to model for their fashion label, and she is drawn into a bold world of design that changes how she sees her life.
kn|Rave Master|Manga|C|1998|Action,Adventure,Fantasy,Magic|1|sh|Hiro Mashima|A boy named Haru is chosen to inherit the sword of the Rave Master and travels the world with a dog-like creature and new friends to stop a dark force that threatens it.
`;

(() => {
  const RATING = {1:'Safe', 2:'Suggestive', 3:'Not Safe', 4:'Explicit'};
  const DEMO = {sh:'Shounen', se:'Seinen', sj:'Shoujo', jo:'Josei'};
  const STATUS = {O:'Ongoing', C:'Completed', H:'Hiatus'};
  const slug = t => t.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'title';
  const used = new Set(SEED.map(r => r[0]));
  MORE_RAW.split('\n').forEach(line => {
    if (!line.trim()) return;
    const [src, title, type, st, year, gen, rating, demo, author = '', summary = ''] = line.split('|');
    let id = slug(title);
    for (let n = 2; used.has(id); n++) id = slug(title) + '-' + n;
    used.add(id);
    const all = gen ? gen.split(',') : [];
    ADDED[id] = src;
    /* 10 is only the number of sample chapters the prototype reader offers */
    SEED.push([id, title, type, STATUS[st], year ? +year : null, 10, all.filter(g => !THEMES.includes(g)), all.filter(g => THEMES.includes(g)),
      RATING[rating], DEMO[demo], author, summary]);
  });
})();
