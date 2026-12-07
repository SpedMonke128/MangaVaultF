/* Names a title is known by in other languages, so a search in any of them finds it.
   Each row is: id|Japanese|Korean|Chinese|Spanish|French|Portuguese|also known as (romanization, English or other titles)
   Several names in one field are separated by ;  A blank field means no name is listed.
   These come from Claude's general knowledge, not from the source sites, and only cover titles where a name was known.
   Some may be wrong, and titles with a name that matches the English one are left blank. */
const NAME_RAW = `
one-piece|ワンピース|원피스|海贼王;航海王||||Wan Pisu
naruto|NARUTO -ナルト-;ナルト|나루토|火影忍者||||
boruto-naruto-next-generations|BORUTO -ボルト- NARUTO NEXT GENERATIONS;ボルト|보루토|博人传|||Boruto|
boruto-two-blue-vortex|BORUTO -ボルト- TWO BLUE VORTEX|보루토 투 블루 보텍스|博人传 双蓝涡||||
berserk|ベルセルク|베르세르크|剑风传奇||||Berserk
vagabond|バガボンド|배가본드|浪人街;流浪剑客||||Takehiko Inoue's Vagabond
monster|MONSTER|몬스터|怪物||||
slam-dunk|SLAM DUNK;スラムダンク|슬램덩크|灌篮高手||||
vinland-saga|ヴィンランド・サガ|빈란드 사가|冰海战记||||
fullmetal-alchemist|鋼の錬金術師;ハガレン|강철의 연금술사|钢之炼金术师||||Hagane no Renkinjutsushi;FMA
grand-blue|ぐらんぶる|그랑블루|||||Grand Blue Dreaming;Guranburu
kingdom|キングダム|킹덤|王者天下||||
houseki-no-kuni|宝石の国|보석의 나라|宝石之国||||Land of the Lustrous
uma-musume-cinderella-gray|ウマ娘 シンデレラグレイ|우마무스메 신데렐라 그레이|赛马娘 灰姑娘||||Umamusume Cinderella Gray
real|リアル|리얼|||||Real
oyasumi-punpun|おやすみプンプン||晚安布布||||Goodnight Punpun
umineko-no-naku-koro-ni-chiru-episode-8-twilight-of-the-golden-witch|うみねこのなく頃に散 Episode8 Twilight of the golden witch||||||When the Seagulls Cry
umineko-no-naku-koro-ni-chiru-episode-7-requiem-of-the-golden-witch|うみねこのなく頃に散 Episode7 Requiem of the golden witch||||||When the Seagulls Cry
ashita-no-joe|あしたのジョー|내일의 죠|小拳王||||Tomorrow's Joe
20th-century-boys|20世紀少年|20세기 소년|20世纪少年||||Nijusseiki Shounen
yotsuba-to|よつばと！|요츠바랑!|四叶妹妹||Yotsuba&!|Yotsuba&!|Yotsuba&!;Yotsubato!
kaguya-sama-wa-kokurasetai-tensai-tachi-no-renai-zunousen|かぐや様は告らせたい〜天才たちの恋愛頭脳戦〜|카구야 님은 고백받고 싶어 ~천재들의 연애 두뇌전~|辉夜姬想让人告白～天才们的恋爱头脑战～|Kaguya-sama: Love Is War|Kaguya-sama : Love is War|Kaguya-sama: Love Is War|Kaguya-sama: Love Is War
haikyuu|ハイキュー!!|하이큐!!|排球少年!!|Haikyū!!|Haikyu !!|Haikyū!!|Haikyu!!;Haikyu
sousou-no-frieren|葬送のフリーレン|장송의 프리렌|葬送的芙莉莲|Frieren y el viaje al más allá|Frieren|Frieren e a Jornada para o Além|Frieren: Beyond Journey's End;Frieren at the Funeral
gto|GTO;グレート・ティーチャー・オニヅカ|GTO|麻辣教师GTO||||Great Teacher Onizuka
3-gatsu-no-lion|3月のライオン|3월의 라이언|三月的狮子||||March Comes in Like a Lion;Sangatsu no Lion
koe-no-katachi|聲の形|목소리의 형태|声之形|La forma de la voz|Silent Voice||A Silent Voice
kokou-no-hito|孤高の人|고독한 사람|||||The Climber
akatsuki-no-yona|暁のヨナ|새벽의 요나|拂晓的尤娜||||Yona of the Dawn
tian-guan-cifu|天官赐福||天官赐福||||Heaven Official's Blessing;Tian Guan Ci Fu;TGCF
nana|NANA|나나|NANA||||
kaze-no-tani-no-nausicaa|風の谷のナウシカ|바람 계곡의 나우시카|风之谷|Nausicaä del Valle del Viento|Nausicaä de la vallée du vent|Nausicaä do Vale do Vento|Nausicaä of the Valley of the Wind
dungeon-meshi|ダンジョン飯|던전밥|迷宫饭||||Delicious in Dungeon;Dungeon Food
medalist|メダリスト|메달리스트|||||Medalist
hunter-x-hunter|HUNTER×HUNTER;ハンター×ハンター|헌터×헌터|全职猎人||||HxH;Hunter Hunter
uchuu-kyoudai|宇宙兄弟|우주형제|宇宙兄弟||||Space Brothers
kono-oto-tomare|この音とまれ！|이 소리 멈춰라!|||||Kono Oto Tomare;Sounds of Life
jumyou-wo-kaitotte-moratta-ichinen-ni-tsuki-ichimanen-de|寿命を買い取ってもらった。一年につき、一万円で。||||||I Sold My Life for Ten Thousand Yen per Year;Jumyou wo Kaitotte Moratta
hajime-no-ippo|はじめの一歩|더 파이팅|第一神拳||||Fighting Spirit
tongari-boushi-no-atelier|とんがり帽子のアトリエ|뾰족모자의 아틀리에|尖帽子的魔法工房|El taller del sombrero puntiagudo|L'Atelier des sorciers||Witch Hat Atelier
shoujo-shuumatsu-ryokou|少女終末旅行|소녀종말여행|少女终末旅行||||Girls' Last Tour
kaoru-hana-wa-rin-to-saku|薫る花は凛と咲く||||||The Fragrant Flower Blooms with Dignity
kimi-to-tsuzuru-utakata|君と綴る泡沫||||||Kimi to Tsuzuru Utakata
beck|BECK||||||Beck: Mongolian Chop Squad
mushishi|蟲師|충사|虫师||||Mushi-shi
usogui|嘘喰い|거짓말쟁이 잡아먹기|||||Lie Eater
made-in-abyss|メイドインアビス|메이드 인 어비스|来自深渊||||Meido in Abisu
natsume-yuujinchou|夏目友人帳|나츠메 우인장|夏目友人帐||||Natsume's Book of Friends
ao-ashi|アオアシ|아오아시|||||Ao Ashi
death-note|DEATH NOTE;デスノート|데스노트|死亡笔记||||
dorohedoro|ドロヘドロ|도로헤도로|异兽魔都||||
one-punch-man|ワンパンマン|원펀맨|一拳超人||||Wanpanman;OPM
kusuriya-no-hitorigoto|薬屋のひとりごと|약사의 혼잣말|药屋少女的呢喃||||The Apothecary Diaries
bungou-stray-dogs-beast|文豪ストレイドッグス BEAST|문호 스트레이독스 BEAST|文豪野犬 BEAST||||Bungo Stray Dogs Beast
kozure-ookami|子連れ狼|아기를 데리고 다니는 늑대|||||Lone Wolf and Cub
golden-kamuy|ゴールデンカムイ|골든 카무이|黄金神威||||
yokohama-kaidashi-kikou|ヨコハマ買い出し紀行||||||Yokohama Shopping Log
gintama|銀魂|은혼|银魂||||
aria|ARIA|아리아|||||Aria
akira|AKIRA|아키라|阿基拉||||
yagate-kimi-ni-naru|やがて君になる||||||Bloom Into You
mo-dao-zu-shi|魔道祖師|마도조사|魔道祖师||||Grandmaster of Demonic Cultivation;MDZS
sayonara-eri|さよなら絵梨|||再见绘梨|||Goodbye, Eri
solo-leveling|俺だけレベルアップな件|나 혼자만 레벨업|我独自升级||||Na Honjaman Rebel-eop;Ore dake Level Up na Ken
tower-of-god|神之塔|신의 탑|神之塔|La torre de Dios|La Tour de Dieu|Torre de Deus|Sin-ui Tap;Kami no Tou
eleceed||엘리시드|||||Elisid
the-breaker|ザ・ブレイカー|브레이커|||||
the-breaker-new-waves||브레이커: 뉴 웨이브|||||
the-boxer||더 복서|||||
wind-breaker||윈드 브레이커|||||
the-legend-of-the-northern-blade||북검전기|||||Bukgeom Jeongi
return-of-the-blossoming-blade||화산귀환||||||Hwasangwihwan;Return of Mount Hua
villains-are-destined-to-die||악당은 살고 싶다|||||Akdang-eun Salgo Sipda
who-made-me-a-princess||어느 날 공주가 되어버렸다|||||Suddenly Became a Princess One Day
sss-class-revival-hunter||SSS급 죽어야 사는 헌터|||||SSS-Class Suicide Hunter
i-shall-master-this-family||이번 생은 가주가 되겠습니다|||||
sweet-home||스위트홈|甜蜜家园||||Sweet Home
bastard||배스타드|||||
spirit-fingers||스피릿 핑거스|||||
the-knight-only-lives-today||기사는 오늘만 산다|||||
semantic-error||시맨틱 에러|||||Semantikeu Ereo
romance-101||로맨스 101|||||
omniscient-reader-s-viewpoint|全知的な読者の視点から|전지적 독자 시점|全知读者视角|||Omniscient Reader|ORV;Jeonjijeok Dokja Sijeom
lookism|ルッキズム|외모지상주의|外貌至上主义||||Oemojisangjuui
reborn-rich||재벌집 막내아들|财阀家的小儿子||||Chaebol's Youngest Son;Jaebeolzip Maknaeadeul
the-ravages-of-time||火凤燎原|火凤燎原||||Huo Feng Liao Yuan
doupo-cangqiong|闘破蒼穹|투파창궁|斗破苍穹||||Battle Through the Heavens;BTTH
douluo-dalu|斗羅大陸|투라대륙|斗罗大陆||||Soul Land;Dou Luo Da Lu
quanzhi-gaoshou|全職高手|전직 고수|全职高手||||The King's Avatar;Quan Zhi Gao Shou
yuan-zun|元尊|원존|元尊||||Dragon Prince Yuan
feng-shen-ji||봉신기|封神纪||||Feng Shen Ji
19-tian||19일|19天||||19 Days
martial-peak|武煉巔峰|무련전봉|武炼巅峰||||Wu Lian Dian Feng;Martial Peak
great-lord||대왕님 목숨만 살려주세요|大王饶命||||Da Wang Rao Ming
black-clover|ブラッククローバー|블랙 클로버|黑色五叶草||||
blue-box|アオのハコ|블루 박스|蓝箱||||Ao no Hako
burn-the-witch|バーン・ザ・ウィッチ|번 더 위치|||||Burn the Witch
sakamoto-days|SAKAMOTO DAYS|사카모토 데이즈|坂本日常||||Sakamoto Deizu
dandadan|ダンダダン|던던단|超自然武装当哒当||||Dan Da Dan
spy-x-family|SPY×FAMILY|스파이 패밀리|间谍过家家|SPY×FAMILY|SPY×FAMILY|SPY×FAMILY|Spy Family
chainsaw-man|チェンソーマン|체인소 맨|电锯人||||Chensoman
kagurabachi|カグラバチ|카구라바치|||||Kagurabachi
witch-watch|ウィッチウォッチ|위치 워치|魔女守护者||||Witchu Wotchu
blue-exorcist|青の祓魔師|청의 엑소시스트|青之驱魔师||||Ao no Exorcist
seraph-of-the-end-vampire-reign|終わりのセラフ|종말의 세라프|终结的炽天使||||Owari no Seraph
world-trigger|ワールドトリガー|월드 트리거|境界触发者||||
terra-formars|テラフォーマーズ|테라포마스|火星异种||||
assassination-classroom|暗殺教室|암살교실|暗杀教室||||Ansatsu Kyoushitsu
bleach|BLEACH|블리치|死神||||Burīchi
dr-stone|Dr.STONE|닥터 스톤|石纪元||||Dr Stone
demon-slayer-kimetsu-no-yaiba|鬼滅の刃|귀멸의 칼날|鬼灭之刃|Guardianes de la Noche|Demon Slayer||Kimetsu no Yaiba
jujutsu-kaisen|呪術廻戦|주술회전|咒术回战|||Jujutsu Kaisen: Batalha de Feiticeiros|Jujutsu Kaisen
jujutsu-kaisen-modulo|呪術廻戦 モジュロ|주술회전 모듈로|咒术回战 模块||||JJK Modulo
my-hero-academia|僕のヒーローアカデミア|나의 히어로 아카데미아|我的英雄学院|Boku no Hero Academia||Boku no Hero Academia|Boku no Hero Academia;BNHA
hinomaru-sumo|火ノ丸相撲|히노마루 스모|火之丸相扑||||Hinomaru Zumou
food-wars-shokugeki-no-soma|食戟のソーマ|식극의 소마|食戟之灵|||Food Wars!|Shokugeki no Soma
we-never-learn|ぼくたちは勉強ができない|우리는 공부를 못해|||||Bokutachi wa Benkyou ga Dekinai;Boku Ben
mashle-magic-and-muscles|マッシュル-MASHLE-|매쉬 롤||||Mashle|Mashle: Magic and Muscles
undead-unluck|アンデッドアンラック|언데드 언럭|||||Undead Unluck
the-promised-neverland|約束のネバーランド|약속의 네버랜드|约定的梦幻岛||||Yakusoku no Neverland
bakuman|バクマン。|바쿠만|食梦者||||
nisekoi-false-love|ニセコイ|니세코이|伪恋|||Nisekoi|
rurouni-kenshin|るろうに剣心|바람의 검심|浪客剑心|Samurái X|Kenshin le vagabond|Samurai X|Samurai X;Rurōni Kenshin
dragon-ball|ドラゴンボール|드래곤볼|龙珠|Bola de Dragón|||Doragon Boru
dragon-ball-super|ドラゴンボール超|드래곤볼 슈퍼|龙珠超||||Doragon Boru Supa
tokyo-ghoul|東京喰種|도쿄 구울|东京喰种||||Tokyo Kushu
claymore|クレイモア|클레이모어|大剑||||
platinum-end|プラチナエンド|플래티넘 엔드|白金终局||||
rosario-vampire|ロザリオとバンパイア|로자리오와 뱀파이어|||||Rozario to Vanpaia
twin-star-exorcists|双星の陰陽師|쌍성의 음양사|双星之阴阳师||||Sousei no Onmyouji
kuroko-s-basketball|黒子のバスケ|쿠로코의 농구|黑子的篮球|Kuroko no Basket|Kuroko's Basket|Kuroko no Basket|Kuroko no Basuke
captain-tsubasa|キャプテン翼|캡틴 츠바사|足球小将|Campeones;Oliver y Benji|Olive et Tom|Super Campeões|Captain Tsubasa;Kyaputen Tsubasa
hell-s-paradise-jigokuraku|地獄楽|지옥락|地狱乐|||Hell's Paradise|Jigokuraku
summer-time-rendering|サマータイムレンダ|서머타임 렌더링|夏日重现|||Summertime Render|
blue-flag|ブルーフラッグ|블루 플래그|||||Blue Flag
romantic-killer|ロマンティック・キラー|로맨틱 킬러|||||Romantic Killer
takopi-s-original-sin|タコピーの原罪|타코피의 원죄|章鱼哔的原罪||||Takopi no Genzai
ayakashi-triangle|あやかしトライアングル|아야카시 트라이앵글|妖怪三角||||
astra-lost-in-space|彼方のアストラ|저편의 아스트라|彼方的阿斯特拉||||Kanata no Astra
the-elusive-samurai|逃げ上手の若君||||||Nige Jozu no Wakagimi
oshi-no-ko|【推しの子】|【최애의 아이】|【我推的孩子】||||Oshi no Ko
samurai-8-the-tale-of-hachimaru|SAMURAI 8 八丸伝|사무라이 8 하치마루전|SAMURAI 8 八丸传|||Samurai 8|Hachimaruden
the-last-saiyuki|最後の西遊記||||||Saigo no Saiyuki
akane-banashi|あかね噺|아카네 이야기|||||Akane-banashi
kinato-s-magic|キナトの魔法||||||
nue-s-exorcist|鵺の陰陽師|누에의 음양사|||||Nue no Onmyouji
ruridragon|ルリドラゴン|루리 드래곤|||||RuriDragon
ghost-reaper-girl|GHOST REAPER GIRL||||||
under-doctor|アンダードクター||||||
hima-ten|ヒマテン!||||||
the-mage-next-door|隣の魔法使い||||||
me-roboco|僕とロボコ|나와 로보코|||||Boku to Roboko
ultimate-exorcist-kiyoshi|最強祓魔師キヨシ||||||
`;
const NAMES = {};
const NAME_KEYS = ['ja','ko','zh','es','fr','pt','en'];
NAME_RAW.trim().split('\n').forEach(line => {
  const c = line.split('|'); const id = c.shift(); if (!id) return;
  const row = {}; NAME_KEYS.forEach((k,i) => { const v = (c[i] || '').split(';').map(x => x.trim()).filter(Boolean); if (v.length) row[k] = v; });
  if (Object.keys(row).length) NAMES[id] = row;
});
