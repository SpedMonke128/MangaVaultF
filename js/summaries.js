/* Summaries for the added titles, all written in my own words (not copied from any site).
   WEBTOON_SUMMARIES: written from each title's WEBTOON series page.
   KNOWLEDGE_SUMMARIES: written from my general knowledge because the title's page (MyAnimeList, MANGA Plus) could not be read here, so they may contain mistakes.
   SEARCH_SUMMARIES: written from public descriptions found by web search (publisher, news and database pages), in my own words.
   Each row is: title|summary. Titles not listed keep no summary. */
const SUMMARY_BASIS = {};

const WEBTOON_SUMMARIES = `
Omniscient Reader|An office worker learns that the web novel he loves is turning real, and as the only reader who knows how it ends, he tries to change the world’s fate.
The Primal Hunter|Jake, an ordinary office worker, is pulled into a dangerous fantasy world and has to survive while growing into an elite hunter across a vast multiverse.
Absolute Regression|In the martial world of Murim, Mugeuk Geom uses a forbidden ritual to send himself back in time so he can prepare before an old enemy returns.
Myst, Might, Mayhem|After his grandfather is brutally killed, Jeong trains in martial arts and becomes a merciless avenger known as the Scythe Demon to hunt the killer.
Surviving the Game as a Barbarian|A gamer wakes up inside an unbeaten game as the barbarian Bjorn Yandel and has to survive its world.
What Death Taught Me|Burned at the stake after being framed, Rinette wakes up as her younger self and sets out to stop her stepsister, the real culprit, and protect her family.
Dreaming Freedom|A lonely high schooler shunned by a former friend takes refuge in lucid dreams, where a stranger offers to help her take revenge.
The Boxer|A boxer nobody can beat appears in the middle of a struggle between darkness and light, and the outcome is settled in the ring.
The Druid of Seoul Station|Suho Park is sent to another planet and then pulled back to an Earth that is constantly fighting monsters that have slipped in.
Trapped in a Soap Opera|Jia Han, a former orphan who has just bought her dream home, dies while watching a soap opera and wakes up as its villainess, where every glance risks scandal.
Osora|Prince Osora, born to rule the Calaveras Kingdom, is taken as collateral by magical beings at war with humans while torn between a fiancée and a childhood friend.
Tears on a Withered Flower|Haesu is deep in debt after her husband cheats on her, and she is drawn to a younger man who may be hiding secrets.
unOrdinary|At a high school where the elite wield superpowers, an ordinary-seeming teenager named John has a secret past that threatens the school’s social order.
Superfish|DJ is accidentally bonded to a witch’s core after meeting the witch Superfish, and the two team up to find a cure while creatures hunt them.
A Spell for a Smith|A shy witch in a forest cottage and a surly dwarf at his forge grow closer, though secrets complicate their attraction.
The Patron of Villains|A man wakes up as a noble in a game that ends in apocalypse and raises future villains as children to head off the doom, while the kingdom sees him as a frightening mastermind.
The Stellar Swordmaster|Vlad, a streetwise orphan in a crime-ridden trading town, takes up the sword for power after a disgraced knight wrecks his brothel, and ends up serving House Vayezid.
Down To Earth|Kade, a loner with a dull routine, has his life upended when an alien girl crash-lands in his backyard and decides to stay.
Star Catcher|Lucas, a withdrawn young man struggling with depression, starts at Star Valley University and must learn to forgive himself after meeting a stranger.
No Boys? NO BAND!|After failing a record label audition, a mostly all-girls pop group pretends to be a boy band and has to keep up the deception as its fame grows.
Blue Moon|Cylla Lindon, fated to die under a full moon, lives on borrowed time after a death god delays her fate, caught between the god and a lonely neighbor.
Descended from Divinity|Junghyeok Baek, a divine demon overlord of Murim, finds himself reincarnated as Roman Dimitri, the dim-witted son of a baron who loves aristocratic luxury, and sets out to shake up the continent of Salamander.
Oversummoned, Overpowered, and Over It!|On an ordinary school day, Inori Takafuji and his classmates are summoned to another world by a goddess, and he is so overpowered that the adventure may be a breeze.
The Sword-Eating Swordmaster|After a deadly swordmaster slaughters everyone dear to him, Arhan is guided by his ancestor’s spirit to a bloodline power that lets him devour swords and inherit their strength and memories, bringing him closer to vengeance.
The Reborn Young Lord is an Assassin|Cyan Vert, the Duke’s illegitimate son and the empire’s greatest assassin, is betrayed by the righteous brother whose shadow he has always lived in, then wakes up as a boy again just before the fatal blow.
The Extra's Academy Survival Guide|Ed Rothstaylor is a third-rate villain in a game, disowned by his family and kicked out of the dormitory, and his presence starts changing the game’s timeline, so he has to move the story along while staying out of the spotlight.
Green Skin|Ten years after arriving in a fantasy world, Taeseong loses everything to a fellow human’s betrayal, and is reincarnated as a goblin named Gorulz with a chance to take revenge.
Omniscient Reader's Viewpoint|An office worker learns that the web novel he loves is turning real, and as the only reader who knows how it ends, he tries to change the world’s fate.
Nevermore|Two girls who have died, Lenore and Annabel Lee, are pulled into a mysterious academy where they must find out how they died, survive dangerous finals and earn a chance to live again.
The Price Is Your Everything|Poisoned by her own family and husband, Nerys Truydd returns to her academy days and sets out to take revenge on everyone who wronged her.
Adopting a Zombie|A failed scientist who studies a zombie in hopes of finding a cure finds herself falling for it.
Serena|In nineteenth-century Wellenberg, the heiress Serena and her cold husband Eiser try to save their failing hotel, while her jealousy over a servant strains their loveless marriage.
This Wasn't in My Adoption Plan!|Reincarnated as an illegitimate child of the Brauno family, Aerin finds that her adoptive father is the duke who killed her in her past life, and she decides to resist his control.
Trapped Together|Because of a strange jinx, Seonyul keeps getting stuck with a quiet, hardworking classmate named Ro-un, from high school through different college departments.
Lookism|Daniel, a withdrawn outsider, wakes up in a strikingly different body and has to decide how far he will go to keep it and his secrets.
Assistant Manager Kim Hates K-Pop Idols|An overworked assistant manager wakes up nine years in the past and has to debut in an idol group he never wanted to join in order to undo his sister’s death.
Like Mother, Like Daughter|Somyung Gil, a talented young woman pushed to be her mother’s ideal daughter, grows suspicious of her mother after her brother is found drowned and looks for a way out of her control.
The Regressed Empress's Abduction Marriage|In Jakador, a duke’s daughter is poisoned by her husband after he becomes king, then wakes at 21 determined to escape that fate.
Reborn Rich|After thirteen years of loyal service, Hyeonwoo is betrayed by the family behind South Korea’s largest conglomerate and wakes up in the body of the founder’s youngest grandson to plot his revenge.
Revenge with My New Husband|Betrayed and killed by her husband, Isu wakes on her wedding day seven years earlier and teams up with Jeonghyeok in a contract marriage to get her revenge.
Unnie, I Like You!|Chanmi remembers a past life in which the person she loved died young, and now finds her again as a university professor with no memory of their bond.
Ancient Animal Tales|A Tyrannosaurus rex stranded on an island for more than twenty years waits to die until a sign of hope appears.
One Day, My Sister Died|After her sister is found dead, Louanne takes her place as the bride of an exiled, monstrous prince at Sable Manor, hiding her magic while she looks for the truth.
Living with Romeo|Back home after three years away, a college student finds her mother sharing the house with a carefree housemate named Romi, a man she dislikes but slowly warms to.
Miyeon|Miyeon Seo goes to bed as a high school senior and wakes up at 25 as an aspiring actress, with six years of memory missing that she has to piece together.
Richer with Every Click|Jinho Jeong, unemployed after spending much of his twenties as an online game player, is offered a brokerage job by his old guildmaster, who is counting on his knack for games of chance.
Moralless Scandal|After dying while plotting revenge on her husband, Lorena is sent back in time and plans a scandalous divorce to protect her family and bring him down.
The Barbarian from the Middle Ages|Wolfgang, a barbarian turned to stone for a thousand years, wakes up in modern South Korea and has to hunt down Devilhaus, the demon who destroyed his tribe.
Fever Dreams|Mujeong is cursed to glimpse the private moments of anyone she touches, and finds herself caught in a love triangle between her devoted childhood friend and a smooth-talking younger intern.
The PEENKY Promise|Victoria, creator of the virtual-reality dating app PEENKY, lives in a market where people buy partners, marriages and even children, and struggles to keep real human connection alive.
Tangled in Deception|Haeseung is posing as the biological mother of her nephew Jiun when she agrees to a marriage of convenience with Taeha, a cold corporate heir who has secretly discovered her lie.
Path of the Heretic: The Legend of Randidly Ghosthound|Randidly Ghosthound, a lost loner in a world transformed by a System and filled with monsters, helps build a survivor enclave while dealing with an unfriendly town and a Tribulation watching him.
Survivalism|Dojin Cha, a quiet man stranded on the deadly continent of Karman with no way home, relies on an AI assistant that runs on mana to stay alive.
Midnight Lessons|Weighed down by her family’s debt, Jisu takes secret midnight tutoring sessions with the enigmatic Juyul, and the professional line between them blurs into romance.
A Very Private Space|Socially awkward student Cho-i Kim hides in an abandoned library until a notorious upperclassman discovers her secret crush and proposes a fake dating deal.
Fate Reroll: Toppler of Kings|Betrayed by his father and condemned to death by lightning, Nox Ke is reborn as an infant with a system that lets him reroll his fate and pursue revenge.
Screw It, I'm Selling Cola!|Hanbin was pulled into the Kingdom of Britania twenty years ago; he quits his palace job to run a café, but his espresso flops, so he invents cola.
Until No Demon Remains|A boy shunned by his village after killing the demon that murdered his parents joins a demon-hunting dokkaebi, who sends him to train with elite hunters.
In His Hands|Raised to be a dutiful bride, Marion is pulled into the orbit of Belial, a god of vice who trades wishes for souls, after a gem sets off painful sensations in her.
Martial King|Fei, a former high school fighter forced out of the sport by an injury, joins his university’s MMA club and rediscovers the drive to chase martial arts greatness.
The Player Purge: When the World Becomes a Game|A dark star turns the Blue Planet into a game in which humans are NPCs hunted by players from other worlds, until Yun Qi awakens a hidden class and fights back.
The Regressor and the Saintess|A feared figure from an Empire’s slums gets a second chance at life years before meeting the Saintess, and resolves to prevent the fate she has foreseen.
Reviving My Poor Estate|An overworked ordinary woman wakes up in the body of a noble lady, Chloe Grace, and has to bring her impoverished fantasy estate back to life.
Obsession Kills the Saintess Twice|Elena, a commoner turned saintess, must marry the crown prince instead of Faris, a temple slave she once knew, and tries to reconnect with him after returning to the past.
I Got Stuck in a Poorly Made Game|Tommy is one of more than 30,000 players trapped inside a virtual reality game and has to beat its glitchy world against the clock to free everyone.
The Awakening Contract|Zane awakens with a power everyone calls useless, and refuses an ordinary life by consuming a Contract Crystal to become his own Familiar in a world run on contracts.
Stigma of Patronage|Yeonjae gave up her dream of being a pianist to raise her son alone, and has to hide the truth when Jeheon returns to sponsor a gifted boy without knowing the child is his own.
The Mafia Nanny|Davina, an elite nanny, is pulled back into the Venetian mafia world she left behind and has to protect her charge Mikey from his father’s ambitions while resisting her attraction to the underboss.
Daytime in the Bunker|Seou, who once deserted the son of a murderer, is locked in a dark bunker with him and has to work out whether he wants to protect her or punish her.
I Dare You|Sarang Yu, a second-year high school student, is pushed into increasingly dark humiliation-game dares by classmates who suspect something twisted in her.
Eleceed|Jiwoo, a kind young man with cat-like reflexes, teams up with Kayden, a secret agent trapped in a cat’s body, to fight groups that want evil to rule the world.
Sweet Romance, Spicy Roommates|Eunseol meets her high school ex again years after they parted and has to deal with a night she has no memory of.
FOG LAND|Science teacher Dante Kang is caught in Fog Land, a mysterious prison for the world’s worst criminals, and must escape its nine hellish circles after a riot breaks out.
The Otherworldly Family Man|Juhwan Kim, a lonely man, is given a family by a mysterious Santa-like figure on Christmas Eve and is then sent to a harsh world where he has to protect his new widowed stepfamily.
Boyfriends.|Four university students enter a multi-partner relationship and work through the complications of dating several people at once.
My Bias Gets on the Last Train|On his nightly last train home, Yeo-un bonds with Hae-in over a shared favorite indie band, but she is secretly its singer, a truth that could drive them apart.
I Miss Your Blue Hair|Marcel, a blue-haired boy in a seemingly dangerous world, comes up against Milo, a prince running from his parents’ plans and hiding a secret, as their worlds threaten to collide.
Good Witch & Bad Boy|Maggie just wants an ordinary school life, but an intimidating seatmate discovers she is a witch, and bullies and curses follow.
Echo Remains|Calu, eaten up by guilt over her mother’s death, hunts every surviving zombie dinosaur, while an alien named Veilor wants the magical jewel that makes it possible.
INNOVA Galactic Enterprises|Idris, a former corporate poster boy whom the galaxy’s most powerful company wants dead, is drawn into a conflict alongside a grieving runaway and a failed human processor under its authoritarian AI.
Right Before The Sun Sets|Cristian and his crew set off on a weekend road trip as a farewell before he moves abroad, though plenty could go wrong.
Frostbite|Superhero celebrity Cassien Winters feels that something is missing until an eccentric forensic scientist re-enters his life, tied to recurring dreams of a bunny boy.
BABEL|Criminals, fighters and players from around the world must win games and battles to climb a giant prison tower and save their world from Eternal Judgement.
Master of Tides|Kia, a pirate thrown into the sea, is rescued by a mermaid named Emil and taken to the underwater city of Atlas, where she hopes to escape.
3 of Seven|In the Eshrane Galaxy, the Omnipresence is trying to seize power from the ruling Council of Planets, and only Chera, an average middle child, stands in its way.
Running Red|Alexandrus, a vampire and alchemist, runs a medical practice in the British Colonies with a colleague while struggling to feel anything after losing his human life.
The Shepherd Wizard|Turan hides his true strength to live as a simple shepherd, descended from wizards and raised in secrecy, until a wandering knight sees his potential and he must choose between hiding and embracing his destiny.
The Witch and The Bull|Tan, a royal advisor who hates witches, is cursed into the form of a bull and has to rely on a kind witch named Aro to break the spell.
I'll Take That Marriage This Time|Saina Devof, adored by her noble family, loses her debut, her family’s honor and her future in a single night, then wakes up eighteen again and swears off marriage until a duke vows to rewrite her destiny.
Gul|Gul, a rowdy young orc who is good at running, running fast and running away, meets a mysterious dark elf named Wran and is handed a mission nobody else in his village could keep pace with.
My Fiancé Won't Stop Babying Me|Annette Hayworth, a former knight-princess sent to marry Grand Duke Cardin Harzent in a political union, is turned into a child after an attack and has to regain her adult self.
The Dragon King's Bride|Lucina’s selfish stepmother offers her as a bride to save the family from an invading army, so she has to marry King Hakan in the arid kingdom of Tayar.
To Hell with This Mistress|Reika Miura dies in a violent confrontation after discovering her husband’s affair with a junior coworker, then wakes eighteen months earlier inside the coworker’s body and plots revenge.
Situationship|Law student Teagan Hargrove and her childhood friend Heath Reynolds, who can’t stand each other, agree to a no-strings arrangement for one summer of wedding season.
That Was My Lucky Break|Cheated on and with nowhere to go, Sophie moves into her brother’s apartment and finds a roommate she barely knows, a veterinarian named Liam.
Goth Boy and the Jock|A self-assured goth is drawn to a blunt, straightforward jock, and their back-and-forth teasing gradually turns into romantic tension.
The Beloved Incompetent Stepmom|Elsha, a neglected duke’s daughter, is forced to marry a feared war hero, the Archduke, only to find him absent and his adopted sons wary of her.
Diner for Adas|Bri is cursed into working as a waitress at a diner for adas this summer, and a friendly soccer player named Amox offers to help.
Sweet Romance Spicy Roommates|Eunseol meets her high school ex again years after they parted and has to deal with a night she has no memory of.
`;

const KNOWLEDGE_SUMMARIES = `
Berserk|A lone mercenary swordsman, marked for sacrifice and hunted by demons, carries a huge blade through a dark medieval world, haunted by his past with the Band of the Hawk and its charismatic leader.
JoJo no Kimyou na Bouken Part 7: Steel Ball Run|In an alternate 1890 America, riders enter a brutal cross-country horse race with a huge prize, and a paralyzed former jockey and a mysterious rival uncover far darker stakes along the way.
Vagabond|A fictionalized retelling of Miyamoto Musashi’s life, following a violent young man who becomes a wandering swordsman and searches for what it means to be truly strong.
Monster|A brilliant surgeon saves a boy’s life at the cost of his career, then spends years tracking down the same boy, now a terrifying killer, across Germany.
The Greatest Estate Developer|A modern-day architect is transported into a novel as an heir to a bankrupt noble house and uses his engineering and construction know-how to rebuild the estate.
Slam Dunk|Hanamichi Sakuragi, a delinquent who has been rejected fifty times, joins his high school basketball team to impress a girl and slowly becomes a real player.
Vinland Saga|A young Viking raised on war, driven by revenge against his father’s killer, slowly questions the cycle of violence and dreams of a peaceful land across the sea.
Fullmetal Alchemist|Two brothers who lose their bodies in a failed alchemical attempt to revive their mother search for the Philosopher’s Stone and uncover a conspiracy inside their nation.
Grand Blue|A freshman moves in with his uncle’s diving shop and is dragged into his university’s diving club, where drinking, pranks and ocean adventures come before real diving.
Kingdom|A war orphan and his friend dream of becoming great generals in China’s Warring States period, and he helps a young king fight to unify the land.
Houseki no Kuni|In a far future where humans are gemstone beings who fight invaders from the moon, a fragile, low-ranking gem named Phos wants to be useful and changes the world.
Uma Musume Cinderella Gray|Based on the horse-girl franchise, this follows Oguri Cap, a humble girl from the countryside who rises through the competitive world of racing.
Real|Three young men linked by wheelchair basketball and personal setbacks struggle to deal with injuries, failures and the will to keep playing.
Oyasumi Punpun|A quiet boy, drawn as a simple bird, grows from childhood to adulthood through a painful coming-of-age marked by a fragile first love and a troubled family.
Umineko no Naku Koro ni Chiru - Episode 8: Twilight of the Golden Witch|The final arc of a mystery series about a family gathering on a remote island, where the line between witchcraft and human crime comes to a head.
Umineko no Naku Koro ni Chiru - Episode 7: Requiem of the Golden Witch|A late arc of a mystery series about a family gathering on a remote island, where witch lore and murder mystery collide as secrets come out.
Ashita no Joe|A young drifter from the slums discovers boxing in a juvenile detention center and pours everything into becoming a champion fighter.
20th Century Boys|Childhood friends realize that a mysterious cult leader is carrying out a plot from their shared childhood fantasy, and band together to stop him.
Yotsuba to!|Yotsuba, a cheerful, curious five-year-old, discovers everyday things for the first time while living with her adoptive father and his neighbors.
Kaguya-sama wa Kokurasetai: Tensai-tachi no Renai Zunousen|Two brilliant student council leaders, both too proud to confess, scheme against each other so the other will confess love first.
Haikyuu!!|Shoyo Hinata, a short but athletic boy, joins a volleyball team at a school with a long history, teams up with a rival and chases the national stage.
Sousou no Frieren|After the hero’s party defeats the Demon King, an elf mage who lives for centuries sets out to understand her late companions and the humans she traveled with.
GTO|Eikichi Onizuka, a former gang leader, becomes a teacher with unorthodox methods to solve the problems of his troubled students.
3-gatsu no Lion|A lonely teenage professional shogi player in Tokyo finds warmth with three sisters while struggling with loneliness and the pressure of competition.
Koe no Katachi|A former bully tries to make amends with the deaf girl he tormented in elementary school, and both must face guilt, isolation and healing.
Kokou no Hito|A solitary mountaineer pursues dangerous climbs alone, driven by an almost obsessive need to push himself to extremes.
Akatsuki no Yona|A pampered princess loses her father and her throne in a coup, and flees with her loyal bodyguard to gather legendary dragon warriors and take back her kingdom.
Tian Guan Cifu|A fallen god who has ascended three times meets a mysterious ghost king in a tale about the gods, ghosts and the troubled history behind their bond.
Nana|Two young women with the same first name meet on a train to Tokyo and become roommates, and their lives intertwine through music, romance and growing up.
Kaze no Tani no Nausicaä|A young princess in a world ravaged by a toxic jungle and giant insects tries to protect her people and mediate between warring nations and nature.
Dungeon Meshi|After their dungeon party is wiped out and a sibling is eaten, an adventuring group dives back in, cooking and eating the monsters along the way.
Medalist|A girl who dreams of becoming a figure skater meets a former skater turned coach who sees her potential, and the two set out together for the top.
Hunter x Hunter|A boy sets out to become a Hunter, an elite adventurer, in the hope of finding his father, and makes friends and rivals on dangerous exams and missions.
Uchuu Kyoudai|Two brothers who promised each other as children to go to space grow up, and the younger one chases his astronaut dream after his brother gets there first.
Kono Oto Tomare!|A high school’s dwindling koto club is revived by a new member and a reformed delinquent, and the group works toward performing together.
Hajime no Ippo|A bullied teenage boy gets into boxing and grows, with relentless training, from a timid beginner into a serious competitor.
Tongari Boushi no Atelier|A girl who longs for magic discovers a hidden secret of the craft and becomes an apprentice to a mysterious witch who teaches her how it truly works.
Shoujo Shuumatsu Ryokou|Two girls wander a silent, ruined world on a motorcycle, finding what remains of civilization and living day by day.
Kaoru Hana wa Rin to Saku|A soft-spoken boy at a rough boys’ school befriends a girl from the neighboring elite girls’ school, and their gentle friendship grows into romance.
Beck|An ordinary teenage boy is pulled into the world of music after meeting a talented guitarist and joining a band that tries to make it big.
Mushishi|A wanderer named Ginko travels a timeless Japan helping people troubled by mushi, mysterious life forms that cause strange phenomena.
Usogui|A professional gambler known as the Lie Eater is hired to referee a series of deadly, high-stakes gambles to settle a debt.
Made in Abyss|Riko, a young girl in an orphanage town, descends into a vast, dangerous pit called the Abyss with a robot boy to find her mother.
Ikoku Nikki|A reserved novelist takes in her late sister’s teenage daughter, and the two slowly build a gentle household and a closer bond.
Natsume Yuujinchou|Takashi Natsume, a boy who can see spirits, inherits his grandmother’s book of contracts with yokai and gradually returns the names that were taken from them.
Ao Ashi|A talented but hot-headed junior high school soccer player is scouted by a youth club and has to learn to see the pitch like a professional.
Death Note|A genius student finds a notebook that kills anyone whose name is written in it, and a mysterious detective hunts him in a battle of wits.
Dorohedoro|A man with a lizard’s head and no memory searches a violent city for the sorcerer who cursed him, along with a friend who runs a restaurant.
One Punch-Man|Saitama, a hero who defeats any enemy with one punch, struggles with boredom and with the recognition and ranking of the hero association.
Kusuriya no Hitorigoto|Maomao, a young apothecary taken into the emperor’s court as a servant, uses her knowledge of medicine and poison to solve strange cases among the palace ladies.
Kozure Ookami|A former executioner turned assassin-for-hire wanders feudal Japan with his infant son on a path of vengeance against the clan that destroyed his family.
Golden Kamuy|A veteran of the Russo-Japanese War teams up with an Ainu girl to find gold hidden by a prison convict, hunted by rival groups across Hokkaido.
Yokohama Kaidashi Kikou|In a gentle, quiet future where the world slowly fades, a robot woman runs a coffee shop and wanders the countryside.
Gintama|In an Edo-period Japan invaded by aliens, a lazy samurai and his friends take odd jobs, mixing comedy, parody and sudden drama.
Aria|On a terraformed Mars, a young woman trains as a gondolier in a city modeled on Venice, finding small wonders in everyday life.
Akira|In a post-apocalyptic Neo-Tokyo, a biker gang member’s friend gains terrifying psychic powers after a government experiment, and the city is torn apart.
Yagate Kimi ni Naru|A high school girl who has never felt romantic love meets an older student council member who falls for her, and they sort out what love really is.
Mo Dao Zu Shi|A reviled cultivator is brought back to life years after his death and teams up with a famed, composed cultivator to uncover a conspiracy from the past.
Sayonara Eri|A teenage filmmaker records his mother’s final days, then meets a mysterious girl, and the line between film and reality blurs.
Solo Leveling|The weakest hunter in a world full of dungeons gains the power to level up without limit and becomes the strongest.
Tower of God|A boy who has spent his life in a dark cavern follows his only friend into a mysterious tower where those who reach the top can have any wish.
Eleceed|A kind-hearted youth with extraordinary reflexes teams up with a secret agent trapped in the form of a cat, and they take on dangerous enemies.
The Breaker|A timid high school student is taken in by a mysterious martial arts master, and learns to fight his way through the dangerous world of martial arts gangs.
The Breaker: New Waves|A continuation of The Breaker, in which the hero’s martial arts clan faces new, more powerful enemies and rival schools.
The Boxer|A young prodigy with no interest in boxing is pushed into the ring and shows an unstoppable talent that challenges the sport’s established fighters.
Wind Breaker|A boy who loves cycling joins his school’s cycling club and discovers how much fun and teamwork road racing is.
The Legend of the Northern Blade|After his clan is destroyed, the former heir of the Northern Heavenly Sect struggles to survive in the martial world as an outcast and rebuilds his clan.
Return of the Blossoming Blade|A once-feared master of the Blossoming sect returns to the past to save the weakened sect and avoid its fall.
Villains Are Destined to Die|A woman reincarnated in her favorite otome game as its doomed villainess tries to survive a world where every path leads to death.
Who Made Me a Princess|A woman is reborn as an infant princess in the novel she was reading and aims to win her cold-hearted father’s love so she can live.
SSS-Class Revival Hunter|A weak hunter who can only watch his friends advance discovers a skill that lets him revive after death and grows stronger each time.
I Shall Master This Family|A young man who was the hardworking servant of a rich family is reborn into the family’s youngest child’s body and plans to take control of the household.
Sweet Home|A lonely teenager moves into a new apartment building just as people begin turning into monsters, and the residents have to fight to survive.
Bastard|A teenager hides that his father is a serial killer, and he is forced to help him dispose of victims, while the people closest to him begin to suspect.
Webtoon Character Na Kang Lim|A reader is transported into a webtoon as a minor character and has to survive the story that he knows too well.
Semantic Error|A computer science student and a rigid, perfectionist senior team up for a project, and their clashing personalities turn into romance.
The Ravages of Time|A retelling of the Three Kingdoms period that follows strategists and generals in the chaos of the late Han dynasty and the rise of rival warlords.
Doupo Cangqiong|A once-genius young man loses his power, then regains it with the help of a mysterious soul and sets out to become the strongest fighter.
Douluo Dalu|A young man with a special martial soul trains at an academy in a world where each person awakens a spiritual weapon.
Quanzhi Gaoshou|A professional online gamer is betrayed and removed from his team, then rebuilds his career with a new account and a new team in a popular game.
Yuan Zun|A young man named Zhou Yuan fights for a place at a prestigious academy and trains toward becoming a powerful master in a world of spiritual energy.
Feng Shen Ji|A fantasy adaptation of the classic investiture of the gods legend, following heroes and immortals in the war between two dynasties.
19 Tian|Two friends who have loved each other since childhood navigate school life and affection in a lighthearted romance.
Jumyou wo Kaitotte Moratta. Ichinen ni Tsuki, Ichimanen de.|A broke man sells his remaining lifespan for cash and meets an appraiser who shows him how much each year is worth.
Akane-banashi|Akane, the daughter of a rakugo performer who fails his promotion exam, resolves to follow his path and master the art of traditional comic storytelling.
Black Clover|Asta, born without magic in a world where everyone has it, trains his sword and anti-magic with his friend Yuno to become the Wizard King.
Blue Box|A badminton-playing boy and a basketball star in the same sports school grow closer when they end up living under the same roof, each pushing the other to give their all.
Burn the Witch|In a hidden London where dragons and witches live, two agents of a secret bureau protect the dragons from the hidden dangers they pose to humans.
Ichi the Witch|A witch who travels with a hunter of the cursed, and is also a thief, grants wishes in strange ways in a world of gods and witch magic.
Kagurabachi|A young swordsmith’s son, whose father was killed over his enchanted blades, sets out to avenge him and take back the blades that were stolen.
Me & Roboco|A comedy about Bondo, a boy who ends up living with a fast-talking, chaotic maid robot, Roboco, who gets into trouble.
RuriDragon|A teenage girl discovers that she is half dragon when horns grow from her head, and tries to live her normal school life while finding out the truth about her family.
SAKAMOTO DAYS|A feared legendary hitman retires to run a convenience store with his family, but his past keeps pulling him back into violent fights.
Witch Watch|A boy who is a fiercely strong oni lives with a childhood friend who is a witch, and their everyday life turns into comic magical trouble.
Blue Exorcist|Rin Okumura learns that he is the son of Satan and joins an exorcist academy to fight demons and prove himself.
Seraph of the End: Vampire Reign|After a virus wipes out most humans and vampires take over, a boy who lost his family wants to take revenge by joining a demon-hunting force.
World Trigger|When gateways to another dimension open and monsters called Neighbors invade, a young trigger-user joins the Border defense force to protect his city.
Dandadan|A girl who believes in ghosts and a boy who believes in aliens make a bet and discover that both are real, and both get pulled into supernatural chaos.
SPY x FAMILY|A spy who needs a family for a mission builds a fake household with a telepathic girl and an assassin wife, each hiding their secret from the others.
GHOST REAPER GIRL|A girl who was killed becomes a ghost reaper in a school full of spirits and has to help the dead move on.
Chainsaw Man|Denji, a poor devil hunter fused with his chainsaw-devil dog, becomes a Chainsaw Man and joins a government agency that hunts devils.
Assassination Classroom|A class of low-performing students is taught by a super-powered octopus-like creature who has promised to destroy Earth, and they are tasked with assassinating him.
Bleach|Ichigo Kurosaki, a teenager who can see ghosts, gains the powers of a Soul Reaper and protects the living from evil spirits.
Dr. STONE|After all of humanity is turned to stone for thousands of years, a brilliant young scientist wakes up and sets out to rebuild civilization using science.
Demon Slayer: Kimetsu no Yaiba|After his family is slaughtered by demons and his sister turned into one, Tanjiro becomes a demon slayer to find a cure for her.
Jujutsu Kaisen|Yuji Itadori, a high schooler with superhuman strength, swallows a cursed finger and enters a school of sorcerers who battle curses.
Jujutsu Kaisen Modulo|A spin-off from the Jujutsu Kaisen world, following new characters in a story set in the same universe of cursed spirits.
My Hero Academia|In a world where most people have superpowers, a boy born without one inherits the power of the greatest hero and attends a hero academy.
Hinomaru Sumo|A small, quick-footed high schooler with a love of sumo joins a sumo club and aims to prove that technique and spirit can beat bigger opponents.
Food Wars!: Shokugeki no Soma|A boy who has grown up in his father’s diner enters an elite culinary school and takes on its brutal cooking competitions.
We Never Learn|A third-year student who needs a university recommendation tutors two classmates, each brilliant in one field and weak in another, who have a crush on him.
Mashle: Magic and Muscles|In a magic-obsessed world, a boy without magic gets into a wizard academy and uses his extreme strength to stand out and survive.
UNDEAD UNLUCK|A girl whose touch causes misfortune and a man who can’t die team up and take on a mysterious organization that targets people with special powers.
The Promised Neverland|Children at a seemingly warm orphanage find out that their home is a farm for demons, and plan a daring escape.
Bakuman|Two teenage friends set out to become professional manga creators, working together on a hit series while chasing a dream.
Nisekoi: False Love|The sons and daughters of two rival gangs pretend to be a couple to keep the peace, as a boy searches for the girl he promised to marry long ago.
Rurouni Kenshin|A former assassin who has sworn never to kill wanders Japan as a swordsman, protecting people with a reverse-blade sword.
Dragon Ball|A boy with a monkey tail and superhuman strength sets out to collect the seven Dragon Balls and becomes a martial arts hero.
Tokyo Ghoul|A college student who is turned into half ghoul after an attack by a ghoul has to survive a hidden world while hiding what he has become.
Claymore|In a world plagued by shape-shifting monsters, a half-human, half-yoma woman warrior known as a Claymore protects a village and gets caught in a larger conflict.
Platinum End|A suicidal teenager is saved by an angel, given powers, and drawn into a deadly contest among chosen people to become the next god.
Rosario + Vampire|A boy who barely passes into a school for monsters hides that he is human, while the girls around him each have secrets.
Twin Star Exorcists|Two young exorcists from rival families, destined to have a child to save the world, are paired together and fight spirits.
Kuroko's Basketball|A seemingly unremarkable basketball player who is the phantom sixth man of a legendary team teams up with a hot-headed rookie to beat his former teammates.
Captain Tsubasa|A soccer-loving boy chases the dream of becoming a world-class player and leads his teams to national and international victory.
Hell's Paradise: Jigokuraku|A condemned ninja agrees to find an elixir of life on a mysterious island to earn a pardon, and encounters deadly creatures and rivals.
Summer Time Rendering|A young man returns to his home island for a funeral and discovers a shadowy doppelgänger threat, then loops through time to stop it.
Blue Flag|A shy student, a popular classmate and a childhood friend enter a tangled web of feelings during their last year of high school.
Hokkaido Gals Are Super Adorable!|A boy who moves from Tokyo to Hokkaido finds that his classmates, the local girls, are friendly, and he is pulled into their cheerful life.
Romantic Killer|A girl who loves games and food is pushed by a magical creature into a series of romantic encounters she doesn’t want.
Takopi's Original Sin|An alien from another planet arrives to spread happiness and meets a girl in desperate circumstances, and their meeting exposes a grim reality.
Ayakashi Triangle|A boy who lives to see spirits meets a childhood friend who becomes an exorcist, and their complicated relationship develops amid supernatural events.
Astra Lost in Space|A group of teenagers on a camping trip are transported across space and have to survive and discover why they were targeted.
The Elusive Samurai|After his father’s defeat, a young son of a samurai general becomes a fugitive during the Kamakura shogunate while trying to restore his family’s honor.
【OSHI NO KO】|A doctor who is reborn as the child of his favorite idol finds out what happens behind the glamour of the entertainment world.
Boruto: Naruto Next Generations|Naruto’s son Boruto grows up in a peaceful ninja world and finds his own path while threats emerge from a new generation of enemies.
Boruto: Two Blue Vortex|A time-skip continuation of Boruto in which the young ninja returns to Konoha after years away and confronts the forces that changed him.
Dragon Ball Super|Goku and his friends face new gods of destruction and tournaments across universes after the defeat of Majin Buu.
Terra Formars|A mission to Mars to wipe out cockroaches that were seeded onto the planet goes wrong when they evolve into human-sized fighters.
Samurai 8: The Tale of Hachimaru|In a far-future world that mixes technology and samurai culture, a boy who is bedridden since birth gains a mysterious power and sets out on a journey.
Gokurakugai|Two exorcists in a district full of monsters take on the creatures that threaten the residents.
Metaphor: ReFantazio|A manga tie-in to Atlus’s fantasy role-playing game, in which a young man sets out to lift a curse on a prince and take part in the contest for the throne of a kingdom of many peoples.
Bungou Stray Dogs: Beast|An alternate-universe spin-off of Bungou Stray Dogs in which familiar ability users, including Dazai and Atsushi, are thrown into a darker version of their world.
`;

const SEARCH_SUMMARIES = `
Kinato's Magic|A fantasy about Kinato, a young man with healing powers who believes his magic is only good for everyday jobs such as working as a village chiropractor.
Under Doctor|In the modern criminal underworld, Haiji Kino is an underground doctor whose special eyes show the weak points of a body, and who pairs top medical skill with strong fighting ability.
Nue's Exorcist|Gakuro Yajima has seen spirits since he was small but is timid around them; at his new school he meets Nue, a spirit who lives in a room no one else can see, and he is drawn into exorcist work.
Ultimate Exorcist Kiyoshi|Kiyoshi Harai is shy and naive, yet he is the strongest exorcist in the world, having trained since a demon killed his family, and he has a list of 100 things he wants to do in high school.
Hero Organization|In a future where humanity fights space monsters in mechanical armor, a man who tries to improve the outdated mechs used by civilian pilots is executed by the Hero Organization, which presents him as a hero killed in battle, and his son Leo plots revenge.
Strikeout Pitch|A school baseball story where the strongest is decided in three pitches, with a team aiming for the summer Koshien tournament.
Märchen Crown|A fairy-tale romance fantasy in which Rapunzel, a girl living in a tall tower deep in a forest, meets a climber named Mikel.
Super Psychic Policeman Chojo|A rookie officer is partnered with Meguru Chojo, a senior policeman with psychic powers who is disliked by everyone at the station, and the two keep their neighborhood safe in comic fashion.
Otr of the Flame|In a world frozen by the advance of the Ice Kingdom, a kind-hearted young man named Otr shares his breath with his village’s sacred flame, which becomes a fire spirit, and fights to defend his fortress from the Ice Kingdom’s army.
Hima-Ten!|Tenichi Iemori is a high schooler who loves housework and takes a part-time job as a house cleaner, and his new client turns out to be Himari, a classmate who runs a company, in this romantic comedy.
Shinobi Undercover|A young ninja who is extremely awkward is sent to secretly guard a klutzy high school student named Aoi, while rogue ninja assassins at the school are also after her.
Someone Hertz|Two high schoolers who adore late-night comedy radio, a perfectionist student council president and a tiny, wisecracking classmate, try to get their jokes read on the show, and their rivalry slowly turns into something more.
Ghost Fixers|In 2034, the town of Mikurigaoka New Town is plagued by otherworldly phenomena called ghosts, and a middle schooler and a girl who has just moved in help an organization that deals with them.
Monochrome Days|Fudo Hanaichi is an office worker who gave up on his dream of making manga until a senior at work asks him to help write hers, and he wonders whether to pick up the pen again.
The Creepy and Freaky|A set of tales of terror told as if fear were something you could shop for, inviting readers to browse and linger over the stories.
War of the Adults|A drama about adults in a surveillance society, where money, reputation and violence get tangled together in a strange social experiment.
Eunuch of Empire|In a distant empire, eunuchs are the only men allowed inside the secret harem, and when a young eunuch named Jafar meets three beautiful sisters there, their meeting shakes the whole country.
Kaedegami|Set on an eastern frontier plagued by man-eating monsters, this myth-inspired adventure follows a boy named Kou, raised by a demon, who travels with her to put the god Chiyou back together piece by piece.
Embers|Haitani, a delinquent known as the strongest brawler in his school, unexpectedly runs into the world of soccer.
Dear Anemone|A seemingly random group of people is dropped at a research outpost on a mysterious island, where evolution has gone horribly wrong, and they try to find out what happened at the lab.
Do Retry|In postwar Japan, a scrappy war orphan named Aozora takes up boxing to protect his little sister, following in the footsteps of his boxer father.
Doron Dororon|Humans are threatened by monsters called mononoke, and a would-be monster slayer with no supernatural energy gets his chance when he meets a kind-hearted mononoke named Kusanagi.
Kyokuto Necromance|Kaoru Uno suddenly starts seeing monsters called shiryo, or death spirits, and when a ring from his father calls one to protect him, he is drawn into a fight against evil necromancers.
Class 2-B Hero Destroyerz|After a hero defeats the Demon King, the old ruler leaves behind a successor, Valaris III, who travels out of the demon castle into our world to restore the reign of darkness, in a comedy from the creator of Gintama.
Hal Formula|Miharu Suzukaze is a 19-year-old without parents who dreams of racing in the top World Formula 1 league but is stuck in the lowest class, WF4, until his younger brother's words push him to keep going.
Roku's House of Oddities|A horror comedy with a slice-of-life feel, in which supernatural residents who look ready for a battle manga spend their days living a relaxed, peaceful life.
The Mage Next Door|A laid-back mage named Toya Osoegawa is sent from the Magic Realm to modern Japan to catch bad mages who misuse their spells for crime and mischief.
Drama Queen|Nomamoto works in a factory under an abusive alien boss and meets Kitami, whose family was killed by aliens; the two become friends, but one day Kitami does something shocking.
Animal Signal|A comedy about the Anima Countermeasures Center, an organization whose members have animal-inspired abilities, and the crimes and mysteries those powers cause.
Alien Headbutt|A professional wrestler returns to his home island and finds it overrun by strange alien fighters, so he takes them on with wrestling moves.
Cannon Master|A fantasy adventure set in a vast desert of wind and sand, following a young apprentice and his veteran master as they travel through dangerous lands.
Kill Blue|A legendary hitman wakes up in a teenager’s body after a mysterious incident and has to go undercover at a school to find out what happened to him.
The Marshal King|In a post-apocalyptic, steampunk Wild West, outlaws and the marshals who hunt them clash, and a young man named Jim Godspeed claims to have killed his notorious outlaw father.
Stellar Friends|Yota cannot accept the death of his best friend Octo-chan and, on a night of despair, makes a forbidden wish. What answers it begins a fantasy and sci-fi story about a friendship that refuses to end.
MAD|Mysterious alien life-forms have invaded Earth and wiped out most of humanity. John, his sister and a handful of survivors keep moving in search of a new place to live, until the aliens target them again.
Drawn to the Fire|To keep a promise to the girl next door who moved away, Keiki sets out to become a basketball champion, but he quits after being crushed by a true prodigy. As the seasons pass and he heals, an unexpected newcomer draws him back to the game.
Cipher Academy|Iroha Irohazaka enrolls in a new school in Japan built to train students to crack codes in case of a future war, and struggles to keep up in class. A mysterious classmate named Kogoe then hands him an unusual pair of glasses with a secret.
Double Taisei|Taisei Tendo is a genius shogi player who is the polite Tai by day and the free-spirited Sei by night. Just as Tai prepares for the qualifying tournament to turn professional, the two switch places and his world is turned upside down.
Earthchild|Kareri Hoshifuri is an Earthchild, a person given powers by the planet itself who spends her time on secret missions to protect it. After she saves the high schooler Reisuke Sawada, he falls hard for her, and the pair try to keep their romance going while a world-ending crisis looms.
Ekiden Bros|Nobunaga grew up in a dormitory full of long-distance runners training for the ekiden relay race and dreams of running himself, but cannot take the first step. When he is pulled into a race at school, he catches the eye of the running club.
The Last Saiyuki|Third-grader Ryunosuke, who just wants to play baseball, is told by his father that a girl named Koharu is now his little sister. She is blind, her arms and legs are prosthetic, and she holds a power that could be dangerous to the world, in a modern retelling of the Journey to the West legend.
MamaYuyu|After eight centuries of war, humans and demons live in peace, so the young hero Corleo, raised by the current Demon Lord, has little to do. His quiet life changes when a hero and a demon lord from another world arrive.
On the Way to Meet Mom|Mori is found in an abandoned house and taken to a children's shelter, where a mysterious patron begins sending him gifts. When his closest friend leaves with her mother, he learns that every child has one and sets out on a long journey to find his own.
No Home|Haejoon Goh, who left home after being shunned for seeing ghosts, and Eunyung Baek, a troubled student who lives in a tent, are forced to share a rundown school dormitory. They dislike the place and each other, and the story follows their rough road toward growing up.
Veil|A full-color, quiet romance told in short moments between a police officer and a blind woman who meet by chance on the street. Their bond develops slowly through small scenes and dreamlike illustrations.
Kimi to Tsuzuru Utakata|Shizuku Hoshikawa is a shy loner who secretly writes a novel. When her popular classmate Kaori reads it and loves it, Kaori suggests they start dating to give Shizuku material for her next book, and the two begin an unlikely love story.
The Horizon|After a war has destroyed the world, a boy and a girl meet by chance and keep walking along an empty road with no adults to rely on. Together they try to find safety in a place that offers none, in a bleak survival tale.
Koori no Jouheki|Koyuki Hikawa is awkward with people and keeps a wall between herself and everyone else, spending high school alone. Then the overly friendly Minato Amamiya keeps pushing past it, and she is pulled into a circle with the popular Miki and the easygoing Yota.
Leviathan|A comet has flooded the planet, and what is left of humanity lives on boats while huge sea monsters hunt below the surface. After their father sacrifices himself to save them, the siblings Bota and Lita struggle to survive and reach safety.
Spirit Fingers|Amy Song is an awkward, unsure high schooler who joins the Spirit Fingers, an unusual and welcoming art club. Through it she discovers who she really is, which turns out to be about much more than painting.
The Knight Only Lives Today|Enkrid has dreamed of being a knight his whole life, but his lack of talent keeps it out of reach. After he dies in battle and wakes up at the start of the same day, he finds he can train and fight over and over, and sets out to see how far that can take him.
Seasons of Blossom|A school anthology set across spring, summer, fall and winter, with each season following different students whose stories are loosely linked. It begins with a light fake-dating setup and moves into first love, friendship and the harder pressures of growing up.
Lost in the Cloud|Skylar secretly takes photos of his crush Chan-il and stores them online. When the classmate Cirrus finds the collection, Skylar is pulled into a tense, uneasy closeness and starts to doubt what Cirrus really wants, in a psychological boys' love drama.
The Hunter's Gonna Lay Low|Cha Euijae, a famed S-rank hunter, closes a rift over the West Sea and is thrown eight years into a peaceful future where he is presumed dead. He takes a part-time job at a hangover soup restaurant to live quietly, but a masked stranger and the country's top hunter will not leave him alone.
Romance 101|Bareum plans every minute of her day in a planner but has never had a date. A friend's handsome coworker lures her into a programming club, where she keeps running into his short-tempered friend, and her lack of experience gets in the way.
I Married the Dragon I Killed|After his family casts him out for refusing an engagement to the Red Dragon Valdrova, Ferda kills her and takes her heart, which she gave up freely, only to find his victory hollow. He turns back time and decides this time to marry the dragon.
The Girlfriend Project|When her scholarship is cut, Julia agrees to be paid by her project partner Ryn to pose as her girlfriend over the holidays. She then has to win over Ryn's wealthy family, who look down on both of them, and her own feelings may be at risk.
The God of Pain's Groom|Every few generations the Clandor family has sent a bride to Khaol, the God of Pain. When his twin sister refuses, River puts on her place and pretends to be the bride, and is shocked to learn the god is real, accepts him, and does not mind that he is a man.
Jewel of the Sea|A young mermaid is injured and captured by a ship. Rather than kill her as they would a siren, its handsome captain lets her stay and shelters her from the sea and his crew while she heals, and the two grow close despite their different worlds.
`;

(() => {
  const key = t => t.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '');
  const byKey = new Map(SEED.map(r => [key(r[1]), r]));
  [[WEBTOON_SUMMARIES, 'webtoon'], [KNOWLEDGE_SUMMARIES, 'knowledge'], [SEARCH_SUMMARIES, 'search']].forEach(([raw, basis]) => {
    raw.split('\n').forEach(line => {
      if (!line.trim()) return;
      const i = line.indexOf('|'), r = byKey.get(key(line.slice(0, i)));
      if (r && !r[11] && BASE_IDS.indexOf(r[0]) < 0){ r[11] = line.slice(i + 1); SUMMARY_BASIS[r[0]] = basis; }
    });
  });
})();
