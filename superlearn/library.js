// Superlearning Alpha card library: free decks in many subjects, endless generated decks and online sources.
// Library decks are copied into "your decks" when you add them. Card line format: front | back | emoji (optional).
const SUBJECTS = [
  ["all", "✨", "All", "Alle"], ["lang", "🗣️", "Languages", "Sprachen"], ["science", "🔬", "Science", "Wissenschaft"], ["math", "➗", "Math", "Mathe"],
  ["geo", "🌍", "Geography", "Geografie"], ["history", "🏛️", "History", "Geschichte"], ["tech", "💻", "Tech & coding", "Technik & Code"],
  ["electronics", "🔌", "Electronics", "Elektronik"], ["radio", "📡", "Radio & flying", "Funk & Fliegen"], ["music", "🎵", "Music & art", "Musik & Kunst"],
  ["life", "🌱", "Body & life", "Körper & Leben"], ["fun", "🎲", "Fun & trivia", "Spaß & Quiz"]
];
const L = (id, subj, emoji, en, de, fl, bl, text) => ({ id: "lib-" + id, subj, emoji, name: [en, de], fl, bl, text });
const LIB = [
  /* ---------- languages ---------- */
  L("fr", "lang", "🇫🇷", "Français basics", "Französisch Grundlagen", "fr-FR", "en-US", `
bonjour|hello|👋
au revoir|goodbye|🙋
merci beaucoup|thank you very much|🙏
s'il vous plaît|please|💐
oui / non|yes / no|✅
le chat|the cat|🐈
le chien|the dog|🐕
la maison|the house|🏠
la plage|the beach|🏖️
la mer|the sea|🌊
le soleil|the sun|☀️
le pain|the bread|🥖
le fromage|the cheese|🧀
le vin|the wine|🍷
l'eau|the water|💧
la pomme|the apple|🍎
le café|the coffee|☕
l'ami|the friend|🤝
grand / petit|big / small|🐘
heureux|happy|😄
fatigué|tired|😴
Comment ça va ?|How are you?|🙂
Je ne comprends pas.|I don't understand.|🤷
Où sont les toilettes ?|Where is the bathroom?|🚻
Combien ça coûte ?|How much does it cost?|💰
L'addition, s'il vous plaît.|The check, please.|🧾
aujourd'hui|today|📆
demain|tomorrow|📅
à gauche / à droite|left / right|↔️
J'ai faim.|I'm hungry.|🍽️`),
  L("it", "lang", "🇮🇹", "Italiano basics", "Italienisch Grundlagen", "it-IT", "en-US", `
ciao|hi / bye|👋
buongiorno|good morning|🌅
buonanotte|good night|🌙
grazie mille|thanks a lot|🙏
per favore|please|💐
il gatto|the cat|🐈
il cane|the dog|🐕
la casa|the house|🏠
la spiaggia|the beach|🏖️
il mare|the sea|🌊
il sole|the sun|☀️
la pizza|the pizza|🍕
il gelato|the ice cream|🍨
il vino|the wine|🍷
l'acqua|the water|💧
la stazione|the train station|🚉
l'amico|the friend|🤝
bello|beautiful|🌹
felice|happy|😄
stanco|tired|😴
Come stai?|How are you?|🙂
Non capisco.|I don't understand.|🤷
Quanto costa?|How much is it?|💰
Il conto, per favore.|The check, please.|🧾
Dov'è il bagno?|Where is the bathroom?|🚻
oggi|today|📆
domani|tomorrow|📅
sinistra / destra|left / right|↔️`),
  L("de-verbs", "lang", "🇩🇪", "German irregular verbs", "Starke Verben Deutsch", "de-DE", "de-DE", `
sein|war – ist gewesen
haben|hatte – hat gehabt
werden|wurde – ist geworden
gehen|ging – ist gegangen
kommen|kam – ist gekommen
sehen|sah – hat gesehen
geben|gab – hat gegeben
nehmen|nahm – hat genommen
finden|fand – hat gefunden
denken|dachte – hat gedacht
bringen|brachte – hat gebracht
wissen|wusste – hat gewusst
essen|aß – hat gegessen
trinken|trank – hat getrunken
schreiben|schrieb – hat geschrieben
lesen|las – hat gelesen
sprechen|sprach – hat gesprochen
fahren|fuhr – ist gefahren
fliegen|flog – ist geflogen
schwimmen|schwamm – ist geschwommen
laufen|lief – ist gelaufen
schlafen|schlief – hat geschlafen
singen|sang – hat gesungen
bleiben|blieb – ist geblieben
helfen|half – hat geholfen
treffen|traf – hat getroffen
vergessen|vergaß – hat vergessen
verlieren|verlor – hat verloren
ziehen|zog – hat gezogen
stehen|stand – hat gestanden`),
  L("idioms", "lang", "🇬🇧", "English idioms", "Englische Redewendungen", "en-US", "en-US", `
break the ice|start a conversation in an awkward situation|🧊
a piece of cake|something very easy|🍰
hit the sack|go to bed|🛌
under the weather|feeling ill|🤒
spill the beans|reveal a secret|🫘
once in a blue moon|very rarely|🌙
the ball is in your court|it's your decision now|🎾
bite the bullet|do something unpleasant that can't be avoided|😬
cost an arm and a leg|be very expensive|💸
let the cat out of the bag|accidentally reveal a secret|🐈
beat around the bush|avoid saying something directly|🌳
call it a day|stop working|🌇
hit the nail on the head|be exactly right|🔨
get cold feet|become nervous before a big step|🥶
when pigs fly|never|🐖
on cloud nine|extremely happy|☁️
cut corners|do something cheaply or badly|✂️
burn the midnight oil|work late into the night|🕯️
a blessing in disguise|something good that seemed bad at first|🎁
the best of both worlds|all the advantages of two things|🌍`),
  L("de-idioms", "lang", "🥨", "German idioms", "Deutsche Redewendungen", "de-DE", "en-US", `
Ich verstehe nur Bahnhof.|I don't understand a thing.|🚉
Das ist nicht mein Bier.|That's not my problem.|🍺
Tomaten auf den Augen haben|to not see what's obvious|🍅
Da steppt der Bär.|It's a great party.|🐻
die Daumen drücken|to keep your fingers crossed|🤞
Schwein haben|to be lucky|🐷
Ich glaub, mein Schwein pfeift.|I can't believe it!|🐖
jemandem auf den Keks gehen|to get on someone's nerves|🍪
Alles hat ein Ende, nur die Wurst hat zwei.|Everything ends, except a sausage which has two.|🌭
die Katze im Sack kaufen|to buy something without seeing it|🐈
um den heißen Brei herumreden|to beat around the bush|🥣
Ende gut, alles gut.|All's well that ends well.|✅
Hals- und Beinbruch!|Break a leg! (good luck)|🍀
auf dem Holzweg sein|to be on the wrong track|🌲
seinen Senf dazugeben|to add your two cents|🌭
Kohldampf haben|to be starving|🥬`),
  L("hiragana", "lang", "🇯🇵", "Japanese hiragana", "Japanisch Hiragana", "ja-JP", "en-US", `
あ|a
い|i
う|u
え|e
お|o
か|ka
き|ki
く|ku
け|ke
こ|ko
さ|sa
し|shi
す|su
せ|se
そ|so
た|ta
ち|chi
つ|tsu
て|te
と|to
な|na
に|ni
ぬ|nu
ね|ne
の|no
は|ha
ひ|hi
ふ|fu
へ|he
ほ|ho
ま|ma
み|mi
む|mu
め|me
も|mo
や|ya
ゆ|yu
よ|yo
ら|ra
り|ri
る|ru
れ|re
ろ|ro
わ|wa
を|wo
ん|n`),
  L("greek", "lang", "🇬🇷", "Greek alphabet", "Griechisches Alphabet", "en-US", "en-US", `
Α α|alpha
Β β|beta
Γ γ|gamma
Δ δ|delta
Ε ε|epsilon
Ζ ζ|zeta
Η η|eta
Θ θ|theta
Ι ι|iota
Κ κ|kappa
Λ λ|lambda
Μ μ|mu
Ν ν|nu
Ξ ξ|xi
Ο ο|omicron
Π π|pi
Ρ ρ|rho
Σ σ|sigma
Τ τ|tau
Υ υ|upsilon
Φ φ|phi
Χ χ|chi
Ψ ψ|psi
Ω ω|omega`),

  /* ---------- science ---------- */
  L("elements", "science", "⚗️", "Periodic table 1–36", "Periodensystem 1–36", "en-US", "en-US", `
H|Hydrogen (1)
He|Helium (2)
Li|Lithium (3)
Be|Beryllium (4)
B|Boron (5)
C|Carbon (6)
N|Nitrogen (7)
O|Oxygen (8)
F|Fluorine (9)
Ne|Neon (10)
Na|Sodium (11)
Mg|Magnesium (12)
Al|Aluminium (13)
Si|Silicon (14)
P|Phosphorus (15)
S|Sulfur (16)
Cl|Chlorine (17)
Ar|Argon (18)
K|Potassium (19)
Ca|Calcium (20)
Sc|Scandium (21)
Ti|Titanium (22)
V|Vanadium (23)
Cr|Chromium (24)
Mn|Manganese (25)
Fe|Iron (26)
Co|Cobalt (27)
Ni|Nickel (28)
Cu|Copper (29)
Zn|Zinc (30)
Ga|Gallium (31)
Ge|Germanium (32)
As|Arsenic (33)
Se|Selenium (34)
Br|Bromine (35)
Kr|Krypton (36)`),
  L("elements-famous", "science", "🥇", "Famous element symbols", "Bekannte Elementsymbole", "en-US", "en-US", `
Au|Gold (from Latin aurum)|🥇
Ag|Silver (argentum)|🥈
Pb|Lead (plumbum)|🔩
Sn|Tin (stannum)|🥫
Hg|Mercury (hydrargyrum)|🌡️
W|Tungsten (wolfram)|💡
Pt|Platinum|💍
U|Uranium|☢️
Ra|Radium|☢️
Rn|Radon|🫧
I|Iodine|🧪
Xe|Xenon|💡
Ti|Titanium|🦾
Li|Lithium|🔋
Si|Silicon|💻
Sb|Antimony (stibium)|🧪`),
  L("formulas-chem", "science", "🧪", "Chemical formulas", "Chemische Formeln", "en-US", "en-US", `
H₂O|water|💧
CO₂|carbon dioxide|🌫️
O₂|oxygen gas|🫁
NaCl|table salt (sodium chloride)|🧂
C₆H₁₂O₆|glucose|🍬
CH₄|methane|🔥
NH₃|ammonia|🧴
H₂SO₄|sulfuric acid|⚠️
HCl|hydrochloric acid|🧪
NaHCO₃|baking soda|🧁
CaCO₃|limestone / chalk|🪨
H₂O₂|hydrogen peroxide|🫧
C₂H₅OH|ethanol (alcohol)|🍺
O₃|ozone|🌍
CO|carbon monoxide|☠️
Fe₂O₃|rust (iron oxide)|🔩`),
  L("space", "science", "🪐", "Planets & space", "Planeten & Weltraum", "en-US", "en-US", `
Closest planet to the Sun?|Mercury|☀️
Hottest planet?|Venus (about 465 °C)|🔥
Largest planet?|Jupiter|🪐
Planet with the most famous rings?|Saturn|💍
Planet that rotates on its side?|Uranus|🔄
Windiest planet?|Neptune (winds over 2000 km/h)|💨
The red planet?|Mars|🔴
How long does sunlight take to reach Earth?|About 8 minutes 20 seconds|⏱️
Name of our galaxy?|The Milky Way|🌌
Nearest star after the Sun?|Proxima Centauri (4.24 light years)|⭐
First person on the Moon?|Neil Armstrong, 20 July 1969|👨‍🚀
First human in space?|Yuri Gagarin, 1961|🚀
How far is the Moon?|About 384,400 km|🌙
What is a light year?|The distance light travels in one year, about 9.46 trillion km|💡
Largest volcano in the solar system?|Olympus Mons on Mars|🌋
Biggest moon of Saturn?|Titan|🌑
Biggest moon in the solar system?|Ganymede (Jupiter)|🌕
Age of the universe?|About 13.8 billion years|⌛`),
  L("physics", "science", "⚛️", "Physics units & constants", "Physik: Einheiten & Konstanten", "en-US", "en-US", `
Speed of light|299,792 km/s|💡
Gravity on Earth (g)|9.81 m/s²|🍎
Unit of force|Newton (N)|🏋️
Unit of energy|Joule (J)|⚡
Unit of power|Watt (W)|💡
Unit of pressure|Pascal (Pa)|🎈
Unit of frequency|Hertz (Hz)|〰️
Unit of electric charge|Coulomb (C)|🔋
Absolute zero|0 K = −273.15 °C|🥶
Speed of sound in air|about 343 m/s|🔊
Newton's 2nd law|F = m · a|🚀
Einstein's famous equation|E = m · c²|🧑‍🔬
Kinetic energy|E = ½ · m · v²|🏎️
Density|ρ = m / V|🧱
Unit of magnetic flux density|Tesla (T)|🧲
Water boils at sea level|100 °C = 212 °F|♨️`),
  L("animals", "science", "🦁", "Animal record holders", "Tier-Rekorde", "en-US", "en-US", `
Fastest land animal?|Cheetah, up to about 110 km/h|🐆
Fastest bird in a dive?|Peregrine falcon, over 300 km/h|🦅
Largest animal ever?|Blue whale|🐋
Tallest animal?|Giraffe|🦒
Animal with three hearts?|Octopus|🐙
Longest-living vertebrate?|Greenland shark, possibly 400 years|🦈
Largest land animal?|African elephant|🐘
Which mammal can truly fly?|The bat|🦇
Slowest mammal?|Three-toed sloth|🦥
Loudest animal?|Sperm whale|🔊
Animal that sleeps standing?|Horse|🐎
Which bird can fly backwards?|Hummingbird|🐦
Smallest mammal?|Etruscan shrew (or bumblebee bat)|🐭
How many legs does a spider have?|Eight|🕷️
Largest reptile?|Saltwater crocodile|🐊
What is a group of crows called?|A murder|🐦‍⬛`),

  /* ---------- math (static) ---------- */
  L("math-formulas", "math", "📐", "Geometry formulas", "Geometrie-Formeln", "en-US", "en-US", `
Area of a circle|A = π · r²|⭕
Circumference of a circle|C = 2 · π · r|⭕
Area of a rectangle|A = length · width|▭
Area of a triangle|A = ½ · base · height|🔺
Pythagoras|a² + b² = c²|📐
Volume of a cube|V = a³|🧊
Volume of a cylinder|V = π · r² · h|🥫
Volume of a sphere|V = 4/3 · π · r³|⚽
Surface of a sphere|A = 4 · π · r²|🌐
Sum of angles in a triangle|180°|🔺
Sum of angles in a quadrilateral|360°|⬜
π to 5 decimals|3.14159|🥧
Euler's number e|2.71828|📈
Golden ratio φ|1.61803|🐚
Slope of a line|m = (y₂ − y₁) / (x₂ − x₁)|📈
Quadratic formula|x = (−b ± √(b² − 4ac)) / 2a|🧮`),
  L("math-pct", "math", "💯", "Fractions & percent", "Brüche & Prozent", "en-US", "en-US", `
1/2|50%
1/3|33.3%
2/3|66.7%
1/4|25%
3/4|75%
1/5|20%
2/5|40%
1/6|16.7%
1/8|12.5%
3/8|37.5%
5/8|62.5%
7/8|87.5%
1/10|10%
1/12|8.3%
1/20|5%
1/25|4%
1/50|2%
1/100|1%`),

  /* ---------- geography ---------- */
  L("world-capitals", "geo", "🏙️", "World capitals", "Hauptstädte der Welt", "en-US", "en-US", `
USA|Washington, D.C.|🇺🇸
Canada|Ottawa|🇨🇦
Mexico|Mexico City|🇲🇽
Brazil|Brasília|🇧🇷
Argentina|Buenos Aires|🇦🇷
Chile|Santiago|🇨🇱
Peru|Lima|🇵🇪
Colombia|Bogotá|🇨🇴
Australia|Canberra|🇦🇺
New Zealand|Wellington|🇳🇿
Japan|Tokyo|🇯🇵
China|Beijing|🇨🇳
South Korea|Seoul|🇰🇷
India|New Delhi|🇮🇳
Thailand|Bangkok|🇹🇭
Vietnam|Hanoi|🇻🇳
Indonesia|Jakarta|🇮🇩
Philippines|Manila|🇵🇭
Turkey|Ankara|🇹🇷
Egypt|Cairo|🇪🇬
Kenya|Nairobi|🇰🇪
Nigeria|Abuja|🇳🇬
South Africa|Pretoria (executive)|🇿🇦
Morocco|Rabat|🇲🇦
Israel|Jerusalem|🇮🇱
Saudi Arabia|Riyadh|🇸🇦
Iran|Tehran|🇮🇷
Russia|Moscow|🇷🇺
Ukraine|Kyiv|🇺🇦
Canada's largest city (not capital)|Toronto|🇨🇦`),
  L("us-states", "geo", "🇺🇸", "US state capitals", "US-Bundesstaaten & Hauptstädte", "en-US", "en-US", `
Alabama|Montgomery
Alaska|Juneau
Arizona|Phoenix
Arkansas|Little Rock
California|Sacramento
Colorado|Denver
Connecticut|Hartford
Delaware|Dover
Florida|Tallahassee
Georgia|Atlanta
Hawaii|Honolulu
Idaho|Boise
Illinois|Springfield
Indiana|Indianapolis
Iowa|Des Moines
Kansas|Topeka
Kentucky|Frankfort
Louisiana|Baton Rouge
Maine|Augusta
Maryland|Annapolis
Massachusetts|Boston
Michigan|Lansing
Minnesota|Saint Paul
Mississippi|Jackson
Missouri|Jefferson City
Montana|Helena
Nebraska|Lincoln
Nevada|Carson City
New Hampshire|Concord
New Jersey|Trenton
New Mexico|Santa Fe
New York|Albany
North Carolina|Raleigh
North Dakota|Bismarck
Ohio|Columbus
Oklahoma|Oklahoma City
Oregon|Salem
Pennsylvania|Harrisburg
Rhode Island|Providence
South Carolina|Columbia
South Dakota|Pierre
Tennessee|Nashville
Texas|Austin
Utah|Salt Lake City
Vermont|Montpelier
Virginia|Richmond
Washington|Olympia
West Virginia|Charleston
Wisconsin|Madison
Wyoming|Cheyenne`),
  L("bundeslaender", "geo", "🇩🇪", "German states & capitals", "Bundesländer & Hauptstädte", "de-DE", "de-DE", `
Baden-Württemberg|Stuttgart
Bayern|München
Berlin|Berlin
Brandenburg|Potsdam
Bremen|Bremen
Hamburg|Hamburg
Hessen|Wiesbaden
Mecklenburg-Vorpommern|Schwerin
Niedersachsen|Hannover
Nordrhein-Westfalen|Düsseldorf
Rheinland-Pfalz|Mainz
Saarland|Saarbrücken
Sachsen|Dresden
Sachsen-Anhalt|Magdeburg
Schleswig-Holstein|Kiel
Thüringen|Erfurt`),
  L("geo-records", "geo", "🏔️", "Earth records", "Rekorde der Erde", "en-US", "en-US", `
Highest mountain?|Mount Everest, 8,849 m|🏔️
Longest river?|The Nile (the Amazon is a close rival)|🏞️
Largest ocean?|Pacific Ocean|🌊
Largest desert?|Antarctica (largest hot desert: Sahara)|🏜️
Largest country by area?|Russia|🇷🇺
Smallest country?|Vatican City|🇻🇦
Most populous country?|India|🇮🇳
Deepest point in the ocean?|Challenger Deep, about 10,900 m|🕳️
Largest lake by area?|Caspian Sea|💧
Largest freshwater lake by volume?|Lake Baikal|💧
Highest waterfall?|Angel Falls, Venezuela|💦
Largest island?|Greenland|🧊
How many continents?|Seven|🌍
Longest mountain range on land?|The Andes|⛰️
Highest mountain in Germany?|Zugspitze, 2,962 m|🇩🇪
Highest mountain in the contiguous USA?|Mount Whitney, 4,421 m|🇺🇸`),

  /* ---------- history ---------- */
  L("world-history", "history", "📜", "World history dates", "Weltgeschichte: Daten", "en-US", "en-US", `
Fall of the Western Roman Empire|476|🏛️
Charlemagne crowned emperor|800|👑
Magna Carta signed|1215|📜
Gutenberg's printing press (around)|1450|🖨️
Columbus reaches the Americas|1492|⛵
Luther's 95 theses|1517|📌
US Declaration of Independence|1776|🇺🇸
French Revolution begins|1789|🇫🇷
Battle of Waterloo|1815|⚔️
Start of World War I|1914|🪖
End of World War I|1918|🕊️
Start of World War II|1939|💥
End of World War II|1945|🕊️
First Moon landing|1969|🌙
Fall of the Berlin Wall|1989|🧱
German reunification|1990|🇩🇪
World Wide Web invented by Tim Berners-Lee|1989|🌐
First iPhone released|2007|📱
Wright brothers' first powered flight|1903|✈️
Titanic sinks|1912|🚢`),
  L("inventions", "history", "💡", "Inventions & inventors", "Erfindungen & Erfinder", "en-US", "en-US", `
Telephone (patent 1876)|Alexander Graham Bell|☎️
Practical light bulb|Thomas Edison (and Joseph Swan)|💡
Printing press with movable type|Johannes Gutenberg|🖨️
Automobile (1886)|Carl Benz|🚗
Airplane (1903)|Wright brothers|✈️
Radio transmission|Guglielmo Marconi|📻
Penicillin (1928)|Alexander Fleming|💊
World Wide Web|Tim Berners-Lee|🌐
Theory of relativity|Albert Einstein|🧑‍🔬
Dynamite|Alfred Nobel|🧨
Steam engine improvements|James Watt|🚂
AC electric system|Nikola Tesla|⚡
Diesel engine|Rudolf Diesel|⛽
X-rays (1895)|Wilhelm Röntgen|🩻
Programmable computer Z3 (1941)|Konrad Zuse|💻
Laws of motion and gravity|Isaac Newton|🍎`),

  /* ---------- tech & coding ---------- */
  L("linux", "tech", "🐧", "Linux commands", "Linux-Befehle", "en-US", "en-US", `
ls|list files in a folder
cd|change directory
pwd|print the current directory
cp|copy files
mv|move or rename files
rm|remove files
mkdir|make a directory
cat|print a file's contents
grep|search text with patterns
find|search for files
chmod|change file permissions
sudo|run a command as administrator
ps|list running processes
kill|stop a process
top|live view of processes
df -h|show free disk space
du -sh|show the size of a folder
tar -xzf|extract a .tar.gz archive
ssh|log in to another computer securely
curl|transfer data from a URL`),
  L("git", "tech", "🌿", "Git commands", "Git-Befehle", "en-US", "en-US", `
git clone|copy a repository to your computer
git status|show changed files
git add|stage changes for the next commit
git commit -m|save staged changes with a message
git push|upload commits to the remote
git pull|download and merge remote changes
git branch|list or create branches
git checkout -b|create and switch to a new branch
git merge|join another branch into the current one
git log|show the commit history
git diff|show unstaged changes
git stash|put changes aside temporarily
git reset --hard|discard all local changes
git rebase|replay commits on top of another branch
git tag|mark a release
git remote -v|show remote repositories`),
  L("python", "tech", "🐍", "Python basics", "Python-Grundlagen", "en-US", "en-US", `
print("hi")|show text on the screen
len(x)|number of items in x
range(5)|numbers 0 to 4
for x in items:|loop over items
if x > 3:|run code only when the condition is true
def name():|define a function
return|give a value back from a function
[1, 2, 3]|a list
{"a": 1}|a dictionary
(1, 2)|a tuple (can't be changed)
import math|load a module
x.append(4)|add an item to the end of a list
"a,b".split(",")|["a", "b"]
f"{name}"|f-string: put a variable into text
try / except|catch errors
with open("f.txt") as f:|open a file and close it automatically
lambda x: x * 2|a tiny anonymous function
x // 2|integer division
x ** 2|x to the power of 2
None|"no value" in Python`),
  L("webdev", "tech", "🌐", "HTML, CSS & JavaScript", "HTML, CSS & JavaScript", "en-US", "en-US", `
<a href="…">|a link
<img src="…">|an image
<div>|a generic block container
<ul> / <li>|a bullet list and its items
<button>|a clickable button
display: flex|lay children out in a row or column
margin vs padding|space outside vs inside the border
color / background|text colour / background colour
@media (max-width: 600px)|styles for small screens
const x = 5|a variable that can't be reassigned
let x = 5|a variable that can change
document.querySelector()|find an element on the page
addEventListener("click", fn)|run fn when clicked
fetch(url)|load data from the web
JSON.parse(text)|turn JSON text into an object
=== vs ==|strict equality vs loose equality
array.map(fn)|make a new array by transforming each item
async / await|wait for a promise without blocking
localStorage|save small data in the browser
console.log()|print to the developer console`),
  L("shortcuts", "tech", "⌨️", "Keyboard shortcuts", "Tastenkürzel", "en-US", "en-US", `
Ctrl/Cmd + C|copy
Ctrl/Cmd + V|paste
Ctrl/Cmd + X|cut
Ctrl/Cmd + Z|undo
Ctrl/Cmd + Shift + Z (or Ctrl + Y)|redo
Ctrl/Cmd + A|select all
Ctrl/Cmd + F|find
Ctrl/Cmd + S|save
Ctrl/Cmd + T|new browser tab
Ctrl/Cmd + Shift + T|reopen closed tab
Ctrl/Cmd + W|close tab
Alt + Tab (Cmd + Tab)|switch apps
Win + D|show desktop (Windows)
Win + Shift + S|screenshot of an area (Windows)
Cmd + Shift + 4|screenshot of an area (Mac)
Ctrl/Cmd + L|jump to the address bar`),

  /* ---------- electronics ---------- */
  L("resistor", "electronics", "🌈", "Resistor color code", "Widerstands-Farbcode", "en-US", "en-US", `
Black|0|⚫
Brown|1 (tolerance ±1%)|🟤
Red|2 (tolerance ±2%)|🔴
Orange|3|🟠
Yellow|4|🟡
Green|5|🟢
Blue|6|🔵
Violet|7|🟣
Grey|8|🩶
White|9|⚪
Gold (as tolerance)|±5%|🥇
Silver (as tolerance)|±10%|🥈
Brown Black Red|1 kΩ|🔧
Yellow Violet Red|4.7 kΩ|🔧
Brown Black Orange|10 kΩ|🔧
Red Red Brown|220 Ω|🔧`),
  L("si-prefix", "electronics", "📏", "SI prefixes", "SI-Vorsätze", "en-US", "en-US", `
G (giga)|10⁹
M (mega)|10⁶
k (kilo)|10³
m (milli)|10⁻³
µ (micro)|10⁻⁶
n (nano)|10⁻⁹
p (pico)|10⁻¹²
T (tera)|10¹²
c (centi)|10⁻²
d (deci)|10⁻¹
1 µF in nF|1000 nF
100 nF in µF|0.1 µF
4.7 kΩ in Ω|4700 Ω
2.4 GHz in MHz|2400 MHz`),
  L("ohm", "electronics", "⚡", "Electronics formulas", "Elektronik-Formeln", "en-US", "en-US", `
Ohm's law|U = R · I (V = I · R)|⚡
Electrical power|P = U · I|💡
Power with resistance|P = I² · R = U² / R|🔥
Resistors in series|R = R1 + R2 + …|➖
Two resistors in parallel|R = (R1 · R2) / (R1 + R2)|🟰
LED series resistor|R = (Vsupply − Vled) / I|🔴
Voltage divider|Vout = Vin · R2 / (R1 + R2)|➗
RC time constant|τ = R · C|⏱️
Capacitive reactance|Xc = 1 / (2π · f · C)|〰️
Inductive reactance|XL = 2π · f · L|🌀
Resonant frequency (LC)|f = 1 / (2π · √(L·C))|📻
Energy in a capacitor|E = ½ · C · U²|🔋
Wavelength|λ = c / f (300 / MHz = metres)|📡
Battery runtime|hours ≈ capacity (mAh) / current (mA)|🔋`),
  L("components", "electronics", "🔧", "Components & what they do", "Bauteile & ihre Aufgabe", "en-US", "en-US", `
Resistor|limits current|🔧
Capacitor|stores charge, smooths and filters|🔋
Inductor (coil)|stores energy in a magnetic field|🌀
Diode|lets current flow one way only|➡️
LED|diode that emits light|💡
Transistor|switch or amplifier|🎛️
MOSFET|voltage-controlled switch for bigger loads|🔌
Relay|switch operated by an electromagnet|🧲
Voltage regulator (e.g. LM7805)|gives a steady output voltage|🔒
Crystal|precise clock frequency|💎
Potentiometer|adjustable resistor|🎚️
Fuse|breaks the circuit if too much current flows|🔥
Optocoupler|transfers a signal with light, isolated|👀
Zener diode|holds a fixed voltage in reverse|⚡
Pull-up resistor|holds an input HIGH until pulled low|⬆️
Decoupling capacitor (100 nF)|filters noise right at a chip's power pin|🧹`),
  L("esp32", "electronics", "📟", "Arduino & ESP32", "Arduino & ESP32", "en-US", "en-US", `
setup()|runs once at start
loop()|runs over and over
pinMode(pin, OUTPUT)|set a pin as output
digitalWrite(pin, HIGH)|switch a pin on
digitalRead(pin)|read a pin: HIGH or LOW
analogRead(pin)|read a voltage as a number
delay(1000)|wait one second
millis()|milliseconds since start
Serial.begin(115200)|start the serial monitor
Serial.println(x)|print a line to the serial monitor
I²C pins|SDA (data) and SCL (clock)
SPI pins|MOSI, MISO, SCK and CS
ESP32 Wi-Fi|WiFi.begin(ssid, password)
ESP32 logic level|3.3 V (not 5 V tolerant!)
PWM on ESP32|ledcWrite (LEDC peripheral)
Deep sleep|esp_deep_sleep_start()`),

  /* ---------- radio & flying ---------- */
  L("morse", "radio", "📡", "Morse code alphabet", "Morsealphabet", "en-US", "en-US", `
A|· −
B|− · · ·
C|− · − ·
D|− · ·
E|·
F|· · − ·
G|− − ·
H|· · · ·
I|· ·
J|· − − −
K|− · −
L|· − · ·
M|− −
N|− ·
O|− − −
P|· − − ·
Q|− − · −
R|· − ·
S|· · ·
T|−
U|· · −
V|· · · −
W|· − −
X|− · · −
Y|− · − −
Z|− − · ·`),
  L("metar", "radio", "🛩️", "METAR & aviation codes", "METAR- & Flieger-Kürzel", "en-US", "en-US", `
SKC / CLR|sky clear|☀️
FEW|few clouds (1–2 oktas)|🌤️
SCT|scattered (3–4 oktas)|⛅
BKN|broken (5–7 oktas)|🌥️
OVC|overcast (8 oktas)|☁️
BR|mist|🌫️
FG|fog|🌁
HZ|haze|😶‍🌫️
RA|rain|🌧️
SN|snow|🌨️
TS|thunderstorm|⛈️
-RA / +RA|light rain / heavy rain|🌦️
VCSH|showers in the vicinity|🌦️
CAVOK|ceiling and visibility OK|👌
A2992|altimeter 29.92 inHg|⏲️
Q1013|QNH 1013 hPa|⏲️
29015G25KT|wind from 290° at 15 kt, gusts 25|💨
ATIS|recorded airport weather and info|📻
Squawk 7500|hijack|🚨
Squawk 7600|radio failure|📵
Squawk 7700|emergency|🆘
Squawk 1200|VFR (USA)|✈️`),
  L("c172", "radio", "✈️", "Cessna 172 V-speeds", "Cessna 172 V-Geschwindigkeiten", "en-US", "en-US", `
Vr (rotate)|55 KIAS
Vx (best angle of climb)|62 KIAS
Vy (best rate of climb)|74 KIAS
Best glide|68 KIAS
Vfe (max flaps extended, 10°)|110 KIAS
Vfe (flaps 10°–30°)|85 KIAS
Va (maneuvering, max weight)|105 KIAS
Vno (max structural cruise)|129 KIAS
Vne (never exceed)|163 KIAS
Vso (stall, landing config)|48 KIAS
Vs (stall, clean)|53 KIAS
Normal approach|60–70 KIAS`),

  /* ---------- music & art ---------- */
  L("tempo", "music", "🎼", "Musical terms (Italian)", "Musikbegriffe (Italienisch)", "it-IT", "en-US", `
largo|very slow and broad
adagio|slow
andante|walking pace
moderato|moderate
allegro|fast and lively
presto|very fast
piano (p)|soft
forte (f)|loud
pianissimo (pp)|very soft
fortissimo (ff)|very loud
crescendo|gradually louder
decrescendo / diminuendo|gradually softer
staccato|short and detached
legato|smooth and connected
ritardando|gradually slower
a cappella|voices without instruments
da capo (D.C.)|from the beginning
fermata|hold the note longer`),
  L("keys", "music", "🎹", "Key signatures", "Tonarten & Vorzeichen", "en-US", "en-US", `
C major|no sharps or flats
G major|1 sharp: F♯
D major|2 sharps: F♯ C♯
A major|3 sharps: F♯ C♯ G♯
E major|4 sharps
B major|5 sharps
F major|1 flat: B♭
B♭ major|2 flats: B♭ E♭
E♭ major|3 flats
A♭ major|4 flats
A minor|relative of C major (no accidentals)
E minor|relative of G major (1 sharp)
D minor|relative of F major (1 flat)
Order of sharps|F C G D A E B
Order of flats|B E A D G C F`),
  L("painters", "music", "🎨", "Famous paintings", "Berühmte Gemälde", "en-US", "en-US", `
Mona Lisa|Leonardo da Vinci|🖼️
The Starry Night|Vincent van Gogh|🌌
The Scream|Edvard Munch|😱
Girl with a Pearl Earring|Johannes Vermeer|💎
The Persistence of Memory (melting clocks)|Salvador Dalí|🕰️
The Birth of Venus|Sandro Botticelli|🐚
Guernica|Pablo Picasso|🐂
The Last Supper|Leonardo da Vinci|🍞
Water Lilies|Claude Monet|🪷
The Night Watch|Rembrandt|🛡️
The Great Wave off Kanagawa|Hokusai|🌊
The Kiss|Gustav Klimt|💋
American Gothic|Grant Wood|🌾
Wanderer above the Sea of Fog|Caspar David Friedrich|🌫️
Campbell's Soup Cans|Andy Warhol|🥫
Sistine Chapel ceiling|Michelangelo|⛪`),
  L("composers", "music", "🎻", "Composers & works", "Komponisten & Werke", "en-US", "en-US", `
Für Elise|Ludwig van Beethoven|🎹
The Four Seasons|Antonio Vivaldi|🍂
Eine kleine Nachtmusik|Wolfgang Amadeus Mozart|🌙
Canon in D|Johann Pachelbel|🎻
Brandenburg Concertos|Johann Sebastian Bach|🎼
The Blue Danube waltz|Johann Strauss II|💃
Swan Lake|Pyotr Tchaikovsky|🦢
Clair de Lune|Claude Debussy|🌕
Boléro|Maurice Ravel|🥁
Ode to Joy (9th Symphony)|Ludwig van Beethoven|🎶
The Magic Flute|Wolfgang Amadeus Mozart|🪈
Water Music|George Frideric Handel|🚣
Ride of the Valkyries|Richard Wagner|🐎
Carmen|Georges Bizet|🌹
The Planets|Gustav Holst|🪐
Rhapsody in Blue|George Gershwin|🎷`),

  /* ---------- body & life ---------- */
  L("body", "life", "🫀", "Human body", "Menschlicher Körper", "en-US", "en-US", `
Largest organ?|The skin|🧍
Number of bones in an adult?|206|🦴
Smallest bone?|Stapes (stirrup) in the ear|👂
Longest bone?|Femur (thigh bone)|🦵
How many chambers does the heart have?|Four|🫀
Organ that filters blood?|Kidneys|🫘
Where is insulin made?|Pancreas|🍬
Largest internal organ?|Liver|🟤
Normal resting heart rate?|About 60–100 beats per minute|💓
Normal body temperature?|About 37 °C (98.6 °F)|🌡️
Blood type that can donate to all (red cells)?|O negative|🩸
How many teeth does an adult have?|32 (with wisdom teeth)|🦷
Strongest muscle by force?|Masseter (jaw muscle)|😬
Where are red blood cells made?|Bone marrow|🦴
How much of the body is water?|About 60%|💧
Part of the brain for balance?|Cerebellum|🧠`),
  L("vitamins", "life", "🥦", "Vitamins & where to find them", "Vitamine & wo sie stecken", "en-US", "en-US", `
Vitamin A|carrots, sweet potato, liver · eyes|🥕
Vitamin B12|meat, fish, eggs, dairy · nerves & blood|🥚
Vitamin C|citrus, bell pepper, kiwi · immune system|🍊
Vitamin D|sunlight, fatty fish · bones|☀️
Vitamin E|nuts, seeds, plant oils · antioxidant|🥜
Vitamin K|leafy greens · blood clotting|🥬
Folate (B9)|leafy greens, legumes · cell growth|🫘
Iron|red meat, lentils, spinach · oxygen transport|🥩
Calcium|dairy, almonds, kale · bones & teeth|🥛
Magnesium|nuts, whole grains, dark chocolate · muscles|🍫
Omega-3|salmon, walnuts, flax · heart & brain|🐟
Potassium|bananas, potatoes, beans · blood pressure|🍌
Zinc|oysters, meat, pumpkin seeds · immunity|🦪
Fiber|vegetables, oats, beans · digestion|🌾`),
  L("firstaid", "life", "⛑️", "First aid basics", "Erste Hilfe Grundlagen", "en-US", "en-US", `
Emergency number in Europe|112|🇪🇺
Emergency number in the USA|911|🇺🇸
CPR compression rate|100–120 per minute|💓
CPR compression depth (adult)|5–6 cm (about 2 inches)|⬇️
CPR ratio without mask training|compressions only is OK; trained: 30 compressions, 2 breaths|🫁
Song with the right CPR tempo|"Stayin' Alive"|🎵
Recovery position is for…|an unconscious person who is breathing|🛌
Burn: first step|cool with running water for 20 minutes|💧
Heavy bleeding|press firmly on the wound|🩹
Signs of stroke (FAST)|Face drooping, Arm weakness, Speech difficulty, Time to call|🧠
Choking adult who can't cough|back blows and abdominal thrusts|🫁
AED stands for|Automated External Defibrillator|⚡`),
  L("emotions-de", "life", "😊", "Feelings in German", "Gefühle auf Deutsch", "de-DE", "en-US", `
froh|glad|😊
wütend|angry|😠
ängstlich|anxious|😰
überrascht|surprised|😲
stolz|proud|🦚
eifersüchtig|jealous|😒
gelangweilt|bored|🥱
verliebt|in love|😍
erleichtert|relieved|😮‍💨
neugierig|curious|🧐
dankbar|grateful|🙏
entspannt|relaxed|😌
nervös|nervous|😬
einsam|lonely|🥺
begeistert|thrilled|🤩`),

  /* ---------- fun ---------- */
  L("animal-groups", "fun", "🦁", "Animal group names", "Tiergruppen auf Englisch", "en-US", "en-US", `
A group of lions|a pride|🦁
A group of crows|a murder|🐦‍⬛
A group of owls|a parliament|🦉
A group of flamingos|a flamboyance|🦩
A group of wolves|a pack|🐺
A group of fish|a school|🐟
A group of geese on the ground|a gaggle|🪿
A group of bees|a swarm|🐝
A group of whales|a pod|🐋
A group of cats|a clowder|🐈
A group of jellyfish|a smack|🪼
A group of ferrets|a business|💼
A group of rhinos|a crash|🦏
A group of zebras|a dazzle|🦓
A group of pugs|a grumble|🐶
A group of unicorns (just for fun)|a blessing|🦄`),
  L("emoji-movies", "fun", "🍿", "Guess the movie from emojis", "Film-Raten mit Emojis", "en-US", "en-US", `
🦁👑|The Lion King
🚢🧊💔|Titanic
🦖🏝️|Jurassic Park
👻🚫|Ghostbusters
🧙‍♂️💍🌋|The Lord of the Rings
🐠🔍|Finding Nemo
🕷️🧑|Spider-Man
🍫🏭|Charlie and the Chocolate Factory
👽📞🏠|E.T.
🦈🏖️|Jaws
⏰🚗⚡|Back to the Future
🧸🤠🚀|Toy Story
❄️👸⛄|Frozen
🐀👨‍🍳|Ratatouille
🎈🏠👴|Up
🤖🌱|WALL-E`),
  L("books", "fun", "📖", "Books & authors", "Bücher & Autoren", "en-US", "en-US", `
1984|George Orwell|👁️
Faust|Johann Wolfgang von Goethe|😈
Harry Potter|J. K. Rowling|🧙
The Hobbit|J. R. R. Tolkien|🐉
Don Quixote|Miguel de Cervantes|🐴
Pride and Prejudice|Jane Austen|💌
Moby-Dick|Herman Melville|🐋
The Metamorphosis|Franz Kafka|🪲
The Little Prince|Antoine de Saint-Exupéry|🌹
War and Peace|Leo Tolstoy|⚔️
Romeo and Juliet|William Shakespeare|💘
The Old Man and the Sea|Ernest Hemingway|🎣
Siddhartha|Hermann Hesse|🧘
The Hitchhiker's Guide to the Galaxy|Douglas Adams|🌌
Frankenstein|Mary Shelley|🧟
Sherlock Holmes|Arthur Conan Doyle|🔍`),
  L("food-world", "fun", "🍜", "Dishes of the world", "Gerichte der Welt", "en-US", "en-US", `
Paella|Spain|🇪🇸
Sushi|Japan|🇯🇵
Pizza Margherita|Italy (Naples)|🇮🇹
Tacos al pastor|Mexico|🇲🇽
Currywurst|Germany (Berlin)|🇩🇪
Pho|Vietnam|🇻🇳
Croissant|France (via Austria)|🇫🇷
Goulash|Hungary|🇭🇺
Pad Thai|Thailand|🇹🇭
Moussaka|Greece|🇬🇷
Poutine|Canada|🇨🇦
Kimchi|Korea|🇰🇷
Wiener Schnitzel|Austria|🇦🇹
Feijoada|Brazil|🇧🇷
Falafel|Middle East|🧆
Fish and chips|United Kingdom|🇬🇧`)
];

/* ---------- endless generated decks: a fresh random batch every time ---------- */
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const roman = (n) => [[1000, "M"], [900, "CM"], [500, "D"], [400, "CD"], [100, "C"], [90, "XC"], [50, "L"], [40, "XL"], [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]].reduce((s, [v, r]) => { while (n >= v) { s += r; n -= v; } return s; }, "");
const uniq = (make, n) => { const seen = new Map(); for (let k = 0; seen.size < n && k < n * 20; k++) { const c = make(); if (!seen.has(c.f)) seen.set(c.f, c); } return [...seen.values()]; };
const GENERATORS = [
  { id: "gen-times", subj: "math", emoji: "✖️", name: ["Times tables 2–12", "Einmaleins 2–12"], make: () => uniq(() => { const a = rnd(2, 12), b = rnd(2, 12); return { f: `${a} × ${b}`, b: String(a * b) }; }, 25) },
  { id: "gen-big", subj: "math", emoji: "🧮", name: ["Big times tables 11–20", "Großes Einmaleins 11–20"], make: () => uniq(() => { const a = rnd(11, 20), b = rnd(2, 20); return { f: `${a} × ${b}`, b: String(a * b) }; }, 20) },
  { id: "gen-squares", subj: "math", emoji: "🟦", name: ["Squares & roots", "Quadrate & Wurzeln"], make: () => uniq(() => { const n = rnd(2, 30); return Math.random() < 0.5 ? { f: `${n}²`, b: String(n * n) } : { f: `√${n * n}`, b: String(n) }; }, 20) },
  { id: "gen-pow2", subj: "math", emoji: "2️⃣", name: ["Powers of 2", "Zweierpotenzen"], make: () => Loaders.shuffle(Array.from({ length: 21 }, (_, i) => ({ f: `2^${i}`, b: (2 ** i).toLocaleString("en-US") }))) },
  { id: "gen-add", subj: "math", emoji: "➕", name: ["Mental math sprint", "Kopfrechen-Sprint"], make: () => uniq(() => { const op = rnd(0, 3), a = rnd(12, 99), b = rnd(3, 60), k = rnd(3, 9);
    return [{ f: `${a} + ${b}`, b: String(a + b) }, { f: `${a + b} − ${b}`, b: String(a) }, { f: `${b} × ${k}`, b: String(b * k) }, { f: `${a * k} ÷ ${k}`, b: String(a) }][op]; }, 30) },
  { id: "gen-pct", subj: "math", emoji: "💯", name: ["Percent of a number", "Prozent rechnen"], make: () => uniq(() => { const p = [5, 10, 15, 20, 25, 50, 75][rnd(0, 6)], n = rnd(1, 40) * 20; return { f: `${p}% of ${n}`, b: String((p * n) / 100) }; }, 20) },
  { id: "gen-roman", subj: "math", emoji: "🏛️", name: ["Roman numerals", "Römische Zahlen"], make: () => uniq(() => { const n = Math.random() < 0.3 ? rnd(1900, 2030) : rnd(1, 120); return Math.random() < 0.5 ? { f: String(n), b: roman(n) } : { f: roman(n), b: String(n) }; }, 25) },
  { id: "gen-bin", subj: "tech", emoji: "0️⃣", name: ["Binary numbers", "Binärzahlen"], make: () => uniq(() => { const n = rnd(0, 63); return Math.random() < 0.5 ? { f: n.toString(2).padStart(6, "0"), b: String(n) } : { f: `${n} → binary`, b: n.toString(2) }; }, 20) },
  { id: "gen-hex", subj: "tech", emoji: "#️⃣", name: ["Hexadecimal", "Hexadezimal"], make: () => uniq(() => { const n = rnd(0, 255); return Math.random() < 0.5 ? { f: "0x" + n.toString(16).toUpperCase().padStart(2, "0"), b: String(n) } : { f: `${n} → hex`, b: "0x" + n.toString(16).toUpperCase() }; }, 20) },
  { id: "gen-units", subj: "science", emoji: "📏", name: ["Unit conversions", "Einheiten umrechnen"], make: () => uniq(() => { const k = rnd(0, 5), n = rnd(1, 20); return [
    { f: `${n} km in miles`, b: (n * 0.621371).toFixed(1) + " mi" }, { f: `${n * 10} °C in °F`, b: Math.round(n * 10 * 1.8 + 32) + " °F" }, { f: `${n} kg in pounds`, b: (n * 2.20462).toFixed(1) + " lb" },
    { f: `${n} inches in cm`, b: (n * 2.54).toFixed(1) + " cm" }, { f: `${n * 1000} ft in metres`, b: Math.round(n * 1000 * 0.3048) + " m" }, { f: `${n * 10} knots in km/h`, b: Math.round(n * 10 * 1.852) + " km/h" }][k]; }, 20) },
  { id: "gen-clock", subj: "fun", emoji: "🕰️", name: ["Time math", "Uhrzeiten rechnen"], make: () => uniq(() => { const h = rnd(0, 23), m = rnd(0, 11) * 5, add = rnd(1, 20) * 10, t = h * 60 + m + add, p = (x) => String(x).padStart(2, "0"); return { f: `${p(h)}:${p(m)} + ${add} min`, b: `${p(Math.floor(t / 60) % 24)}:${p(t % 60)}` }; }, 20) },
  { id: "gen-ohm", subj: "electronics", emoji: "⚡", name: ["Ohm's law practice", "Ohmsches Gesetz üben"], make: () => uniq(() => { const r = [10, 22, 47, 100, 220, 330, 470, 1000][rnd(0, 7)], i = [0.01, 0.02, 0.05, 0.1, 0.2, 0.5][rnd(0, 5)], u = +(r * i).toFixed(2), k = rnd(0, 2);
    return k === 0 ? { f: `R = ${r} Ω, I = ${i * 1000} mA → U = ?`, b: `${u} V` } : k === 1 ? { f: `U = ${u} V, R = ${r} Ω → I = ?`, b: `${+(i * 1000).toFixed(1)} mA` } : { f: `U = ${u} V, I = ${i * 1000} mA → P = ?`, b: `${+(u * i * 1000).toFixed(1)} mW` }; }, 20) }
];

/* ---------- more free online sources ---------- */
const OnlineMore = {
  TRIVIA_API: [["general_knowledge", "🌍", "General knowledge", "Allgemeinwissen"], ["science", "🔬", "Science", "Wissenschaft"], ["history", "🏛️", "History", "Geschichte"], ["geography", "🗺️", "Geography", "Geografie"], ["arts_and_literature", "📚", "Arts & literature", "Kunst & Literatur"], ["music", "🎵", "Music", "Musik"], ["film_and_tv", "🎬", "Film & TV", "Film & TV"], ["food_and_drink", "🍔", "Food & drink", "Essen & Trinken"], ["sport_and_leisure", "⚽", "Sport", "Sport"], ["society_and_culture", "🏙️", "Society", "Gesellschaft"]],
  // The Trivia API (the-trivia-api.com), free tier, no key
  async triviaApi({ cat = "science", difficulty = "" }) {
    const d = await Loaders.json(`https://the-trivia-api.com/v2/questions?limit=20&categories=${cat}${difficulty ? "&difficulties=" + difficulty : ""}`);
    if (!Array.isArray(d) || !d.length) throw new Error("no questions");
    const c = this.TRIVIA_API.find((x) => x[0] === cat) || [cat, "❓", cat, cat];
    return { name: `Quiz · ${c[2]}`, emoji: c[1], fl: "en-US", bl: "en-US", src: "The Trivia API", cards: d.map((q) => ({ f: q.question.text, b: q.correctAnswer, c: q.incorrectAnswers })) };
  },
  // Wikidata (CC0): live queries, labels in German or English
  WIKIDATA: [
    ["elements", "⚗️", "All 118 elements", "Alle 118 Elemente", (l) => `SELECT ?f ?bLabel WHERE { ?b wdt:P31 wd:Q11344; wdt:P246 ?f; wdt:P1086 ?n. SERVICE wikibase:label { bd:serviceParam wikibase:language "${l},en". } } ORDER BY ?n LIMIT 118`],
    ["currency", "💱", "Currencies of the world", "Währungen der Welt", (l) => `SELECT ?fLabel ?bLabel WHERE { ?f wdt:P31 wd:Q3624078; wdt:P38 ?b; wikibase:sitelinks ?s. FILTER NOT EXISTS { ?f wdt:P576 [] } SERVICE wikibase:label { bd:serviceParam wikibase:language "${l},en". } } ORDER BY DESC(?s) LIMIT 60`],
    ["language", "🗣️", "Official languages by country", "Amtssprachen der Länder", (l) => `SELECT ?fLabel (SAMPLE(?bl) AS ?lang) WHERE { ?f wdt:P31 wd:Q3624078; wdt:P37 ?b; wikibase:sitelinks ?s. FILTER NOT EXISTS { ?f wdt:P576 [] } ?b rdfs:label ?bl. FILTER(LANG(?bl) = "${l}") SERVICE wikibase:label { bd:serviceParam wikibase:language "${l},en". } } GROUP BY ?fLabel ?s ORDER BY DESC(?s) LIMIT 60`],
    ["books", "📖", "Famous books → author", "Berühmte Bücher → Autor", (l) => `SELECT ?fLabel ?bLabel WHERE { ?f wdt:P31 wd:Q7725634; wdt:P50 ?b; wikibase:sitelinks ?s. FILTER(?s > 70) SERVICE wikibase:label { bd:serviceParam wikibase:language "${l},en". } } ORDER BY DESC(?s) LIMIT 50`],
    ["films", "🎬", "Famous films → director", "Berühmte Filme → Regie", (l) => `SELECT ?fLabel ?bLabel WHERE { ?f wdt:P31 wd:Q11424; wdt:P57 ?b; wikibase:sitelinks ?s. FILTER(?s > 90) SERVICE wikibase:label { bd:serviceParam wikibase:language "${l},en". } } ORDER BY DESC(?s) LIMIT 50`],
    ["paintings", "🎨", "Famous paintings → painter", "Berühmte Gemälde → Maler", (l) => `SELECT ?fLabel ?bLabel WHERE { ?f wdt:P31 wd:Q3305213; wdt:P170 ?b; wikibase:sitelinks ?s. FILTER(?s > 30) SERVICE wikibase:label { bd:serviceParam wikibase:language "${l},en". } } ORDER BY DESC(?s) LIMIT 50`],
    ["bigcities", "🏙️", "Big cities → country", "Großstädte → Land", (l) => `SELECT ?fLabel ?bLabel WHERE { ?f wdt:P31 wd:Q1637706; wdt:P17 ?b; wikibase:sitelinks ?s. SERVICE wikibase:label { bd:serviceParam wikibase:language "${l},en". } } ORDER BY DESC(?s) LIMIT 60`]
  ],
  async wikidata(key, lang = "en") {
    const q = this.WIKIDATA.find((x) => x[0] === key); if (!q) throw new Error("unknown");
    const d = await Loaders.json("https://query.wikidata.org/sparql?format=json&query=" + encodeURIComponent(q[4](lang)));
    const seen = new Set(), cards = [];
    for (const r of d.results.bindings) {
      const f = (r.fLabel || r.f || {}).value, b = (r.bLabel || r.lang || {}).value;
      if (!f || !b || /^Q\d+$/.test(f) || /^Q\d+$/.test(b) || seen.has(f)) continue; seen.add(f); cards.push({ f, b });
    }
    if (!cards.length) throw new Error("no results");
    const L2 = lang === "de" ? "de-DE" : "en-US";
    return { name: lang === "de" ? q[3] : q[2], emoji: q[1], fl: L2, bl: L2, src: "Wikidata (CC0)", cards };
  }
};

const libCards = (e) => p(e.text);
const libName = (e) => (S.lang === "de" ? e.name[1] : e.name[0]);
