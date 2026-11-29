// Built-in starter decks for Superlearning Alpha. Card: { f: front, b: back, e?: emoji }.
// fl / bl = speech language of the front and back side.
const p = (s) => s.trim().split("\n").map((l) => { const [f, b, e] = l.split("|").map((x) => x.trim()); return { f, b, e }; });

const BUILTIN_DECKS = [
  { id: "de-en", name: "Deutsch ↔ English Basics", emoji: "🇩🇪", fl: "de-DE", bl: "en-US", cards: p(`
der Hund|the dog|🐕
die Katze|the cat|🐈
das Haus|the house|🏠
das Wasser|the water|💧
der Apfel|the apple|🍎
das Brot|the bread|🍞
die Sonne|the sun|☀️
der Mond|the moon|🌙
der Strand|the beach|🏖️
das Meer|the sea|🌊
die Welle|the wave|🌊
der Baum|the tree|🌳
die Blume|the flower|🌸
das Auto|the car|🚗
das Fahrrad|the bicycle|🚲
das Flugzeug|the airplane|✈️
der Zug|the train|🚆
die Schule|the school|🏫
das Buch|the book|📖
der Freund|the friend|🤝
die Familie|the family|👪
glücklich|happy|😄
traurig|sad|😢
müde|tired|😴
schnell|fast|⚡
langsam|slow|🐢
heiß|hot|🔥
kalt|cold|🥶
lernen|to learn|🧠
schlafen|to sleep|🛌
essen|to eat|🍽️
trinken|to drink|🥤
laufen|to run|🏃
schwimmen|to swim|🏊
singen|to sing|🎤
lachen|to laugh|😂
Guten Morgen!|Good morning!|🌅
Wie geht's?|How are you?|🙂
Danke schön!|Thank you very much!|🙏
Entschuldigung|Excuse me / Sorry|🙇
Ich verstehe nicht.|I don't understand.|🤷
Wo ist der Bahnhof?|Where is the train station?|🚉
Das ist lecker!|That is delicious!|😋
Ich habe Hunger.|I am hungry.|🍔
Bis später!|See you later!|👋
der Schmetterling|the butterfly|🦋
die Schildkröte|the turtle|🐢
das Eichhörnchen|the squirrel|🐿️
der Regenschirm|the umbrella|☂️
die Brille|the glasses|👓`) },

  { id: "es-en", name: "Español ↔ English", emoji: "🇪🇸", fl: "es-ES", bl: "en-US", cards: p(`
hola|hello|👋
adiós|goodbye|🙋
por favor|please|🙏
gracias|thank you|💐
el perro|the dog|🐕
el gato|the cat|🐈
la casa|the house|🏠
el agua|the water|💧
la playa|the beach|🏖️
el mar|the sea|🌊
el sol|the sun|☀️
la luna|the moon|🌙
la comida|the food|🍲
la cerveza|the beer|🍺
el café|the coffee|☕
el amigo|the friend|🤝
grande|big|🐘
pequeño|small|🐭
feliz|happy|😄
cansado|tired|😴
¿Cuánto cuesta?|How much is it?|💰
¿Dónde está el baño?|Where is the bathroom?|🚻
No entiendo.|I don't understand.|🤷
Tengo hambre.|I'm hungry.|🌮
la cuenta, por favor|the check, please|🧾
mañana|tomorrow|📅
hoy|today|📆
ayer|yesterday|⏪
izquierda|left|⬅️
derecha|right|➡️`) },

  { id: "nato", name: "NATO Alphabet", emoji: "🎖️", fl: "en-US", bl: "en-US", cards: p(`
A|Alfa
B|Bravo
C|Charlie
D|Delta
E|Echo
F|Foxtrot
G|Golf
H|Hotel
I|India
J|Juliett
K|Kilo
L|Lima
M|Mike
N|November
O|Oscar
P|Papa
Q|Quebec
R|Romeo
S|Sierra
T|Tango
U|Uniform
V|Victor
W|Whiskey
X|X-ray
Y|Yankee
Z|Zulu`) },

  { id: "qcodes", name: "Ham Radio Q-Codes", emoji: "📡", fl: "en-US", bl: "en-US", cards: p(`
QRL?|Is this frequency busy?
QRM|Interference from other stations
QRN|Static, atmospheric noise
QRO|Increase power
QRP|Reduce power / low power
QRQ|Send faster
QRS|Send slower
QRT|Stop sending, closing down
QRV|I am ready
QRX|Wait, stand by
QRZ?|Who is calling me?
QSB|Your signal is fading
QSL|I confirm, acknowledged
QSO|A contact, a conversation
QSY|Change frequency
QTH|My location
73|Best regards
88|Love and kisses
CQ|Calling any station
DX|Long distance contact`) },

  { id: "capitals", name: "Europe Capitals", emoji: "🏰", fl: "en-US", bl: "en-US", cards: p(`
Germany|Berlin|🇩🇪
France|Paris|🇫🇷
Italy|Rome|🇮🇹
Spain|Madrid|🇪🇸
Portugal|Lisbon|🇵🇹
Austria|Vienna|🇦🇹
Switzerland|Bern|🇨🇭
Netherlands|Amsterdam|🇳🇱
Belgium|Brussels|🇧🇪
Denmark|Copenhagen|🇩🇰
Sweden|Stockholm|🇸🇪
Norway|Oslo|🇳🇴
Finland|Helsinki|🇫🇮
Poland|Warsaw|🇵🇱
Czechia|Prague|🇨🇿
Hungary|Budapest|🇭🇺
Greece|Athens|🇬🇷
Ireland|Dublin|🇮🇪
Croatia|Zagreb|🇭🇷
Iceland|Reykjavík|🇮🇸`) },

  { id: "brain", name: "Brain Fun Facts", emoji: "🧠", fl: "en-US", bl: "en-US", cards: p(`
How much does an adult human brain weigh?|About 1.4 kg (3 pounds)|⚖️
What share of your body's energy does the brain use?|About 20 percent|🔋
Which brain waves are linked to relaxed alertness?|Alpha waves, 8 to 12 Hz|🌊
Which brain waves dominate deep sleep?|Delta waves, below 4 Hz|😴
Which brain waves are linked to daydreaming and drowsiness?|Theta waves, 4 to 8 Hz|💭
What is a binaural beat?|The beat your brain hears when each ear gets a slightly different tone|🎧
Who invented the forgetting curve?|Hermann Ebbinghaus, 1885|📉
What is spaced repetition?|Reviewing just before you would forget, with growing gaps|📅
Who developed Suggestopedia (superlearning)?|Georgi Lozanov, Bulgaria, 1970s|🇧🇬
What tempo did Lozanov use for his concert sessions?|Slow baroque music, about 60 beats per minute|🎻
Which part of the brain is key for new memories?|The hippocampus (it looks like a seahorse)|🐴
When does the brain consolidate memories?|Mostly during sleep|🌙`) }
];
