/* Spielbeschreibung + Strategie für 66, 20 ab und Mau-Mau.
   Wird im Spiel (Regeln → Strategie) und für die Spielzettel zum Ausdrucken
   (scripts/karten_sheets.mjs → karten/sheets/*.pdf) benutzt. Gleiche Regeln wie im Spiel. */
const KGUIDE = {
  '66': {
    name: '66 (Sechsundsechzig)', short: '66', emoji: '6️⃣', file: '66',
    players: '2 Spieler', deck: '24 Karten (9 bis Ass)',
    about: 'Ein schnelles Stichspiel zu zweit. Wer zuerst <b>66 Augen</b> aus Stichen und Meldungen hat, meldet sich ab und gewinnt das Spiel. 7 Punkte ergeben ein <b>Bummerl</b>.',
    setup: [
      'Karten: Ass, 10, König, Dame, Bube, 9 in allen 4 Farben.',
      'Jeder bekommt 3 Karten, dann wird eine Karte offen als <b>Trumpf</b> quer unter den Stapel (Talon) gelegt, dann noch einmal je 3 Karten.',
      'Die Vorhand (nicht der Geber) spielt aus. Der Geber wechselt jedes Spiel.'
    ],
    values: [['Ass', '11'], ['10', '10'], ['König', '4'], ['Dame', '3'], ['Bube', '2'], ['9', '0']],
    valuesNote: 'Rangfolge A 10 K D B 9 · zusammen 120 Augen + 10 für den letzten Stich',
    rules: [
      ['Talon offen', 'Kein Farbzwang: jede Karte darf gelegt werden. Höhere Karte der ausgespielten Farbe oder ein Trumpf sticht. Danach ziehen beide nach, der Stichgewinner zuerst.'],
      ['Trumpf-9 tauschen', 'Wer am Ausspielen ist und die Trumpf-Neun hat, darf sie gegen die offene Trumpfkarte tauschen (solange noch mindestens 2 Karten im Talon liegen).'],
      ['Melden', 'König + Dame derselben Farbe: <b>20</b>, in Trumpf <b>40</b>. Ansagen, wenn du am Ausspielen bist, und eine der beiden Karten ausspielen. Die Meldung zählt erst, wenn du einen Stich hast.'],
      ['Zudrehen', 'Wer am Ausspielen ist, kann den Talon schließen (Trumpfkarte umdrehen). Ab dann wird nicht mehr gezogen und es gilt Farbzwang. Man muss die 66 jetzt allein schaffen.'],
      ['Talon zu oder leer', 'Farbe bedienen und wenn möglich stechen (höher legen). Wer nicht bedienen kann, muss trumpfen.'],
      ['Abmelden', 'Sobald du 66 hast (mit mindestens einem Stich), sagst du <b>„66!“</b> und das Spiel ist aus. Wer sich falsch abmeldet, verliert.'],
      ['Niemand hat 66', 'Wer den letzten Stich macht, bekommt +10 und gewinnt das Spiel.']
    ],
    score: [
      ['Gegner hat 33 oder mehr', '1 Punkt'],
      ['Gegner unter 33 (Schneider)', '2 Punkte'],
      ['Gegner ohne Stich (Schwarz)', '3 Punkte'],
      ['Zugedreht und keine 66', 'Gegner bekommt 2 (3, wenn er beim Zudrehen noch keinen Stich hatte)'],
      ['7 Punkte', '1 Bummerl, neues Spiel bei 0']
    ],
    strat: [
      ['Mitzählen', 'Zähle deine Augen immer mit, auch die Meldungen. Merke dir, welche Asse und Zehner schon gefallen sind.'],
      ['Früh billig spielen', 'Solange der Talon offen ist, lege 9er und Buben. Asse, Zehner und Trümpfe sind am Ende viel mehr wert.'],
      ['Zehner schützen', 'Spiel keine Zehn aus, solange das Ass dieser Farbe noch draußen ist. Der Gegner nimmt sie dir mit 21 Augen weg.'],
      ['Fette Stiche holen', 'Legt der Gegner eine 10 oder ein Ass, nimm den Stich mit dem Ass derselben Farbe oder einem kleinen Trumpf (Bube, 9).'],
      ['Paare halten', 'König und Dame derselben Farbe zusammenhalten und melden, sobald du ausspielst. Hast du noch keinen Stich, hol dir zuerst einen, sonst zählt die Meldung nicht.'],
      ['Dame zuerst', 'Beim Melden lieber die Dame ausspielen und den König behalten, der sticht später höher.'],
      ['Trumpf-9 tauschen', 'Tausche fast immer, die offene Trumpfkarte ist höher. Wer den Talon zuletzt zieht, bekommt die Trumpfkarte.'],
      ['Zudrehen', 'Dreh zu, wenn du etwa 40 Augen hast und die restlichen Stiche sicher sind (Trumpf-Ass, Trumpf-10, blanke Asse). Bonus: Der Gegner kann dann oft keine 33 mehr erreichen.'],
      ['Talon leer', 'Jetzt muss bedient werden. Erst die Trümpfe ziehen (hohe Trümpfe ausspielen), dann sind deine Asse sicher. Einen hohen Trumpf für den letzten Stich (+10) aufheben.'],
      ['Knapp vorne', 'Lieber sicher mit 66 abmelden als auf Schneider spielen. Ein Punkt ist besser als keiner.']
    ],
    pad: { cols: ['Spiel', 'Spieler 1', 'Spieler 2', 'Notiz'], rows: 22, note: 'Pro Spiel 1, 2 oder 3 Punkte eintragen. Bei 7 gibt es ein Bummerl (Strich) und es geht bei 0 weiter.', bummerl: true }
  },

  '20ab': {
    name: '20 ab', short: '20 ab', emoji: '🔻', file: '20ab',
    players: '3 bis 5 Spieler (am besten 4)', deck: '32 Karten (7 bis Ass)',
    about: 'Jeder startet mit <b>20 Punkten</b> und versucht, nach unten zu zählen. Jeder Stich zieht einen Punkt ab. Wer mitspielt und keinen Stich macht, bekommt 5 dazu. Wer zuerst bei <b>0 oder darunter</b> ist, gewinnt.',
    setup: [
      'Jeder schreibt 20 auf. Der Geber gibt jedem zuerst <b>3 Karten</b>.',
      'Der Spieler links vom Geber schaut seine 3 Karten an und <b>bestimmt Trumpf</b>.',
      'Dann bekommt jeder noch <b>2 Karten</b> (5 pro Spieler). Der Rest ist der Stapel zum Tauschen.'
    ],
    values: [['Rangfolge (hoch → niedrig)', 'A 10 K D B 9 8 7'], ['Trumpf', 'sticht jede andere Farbe'], ['Augen', 'zählen nicht']],
    valuesNote: 'Es zählt nur die Anzahl der Stiche.',
    rules: [
      ['Mitgehen oder aussteigen', 'Reihum links vom Trumpfmacher sagt jeder, ob er mitspielt. Der Trumpfmacher muss immer spielen. Wer aussteigt, legt seine Karten weg und schreibt nichts.'],
      ['Kreuz ist Trumpf', 'Alle müssen mitspielen, keiner darf aussteigen.'],
      ['Herz ist Trumpf', 'Alles zählt doppelt (−2 pro Stich, +10 ohne Stich).'],
      ['Tauschen', 'Wer mitspielt, darf der Reihe nach bis zu 3 Karten weglegen und neue vom Stapel ziehen.'],
      ['Spielen', 'Der Trumpfmacher spielt aus. Farbe bedienen; wer nicht kann, muss trumpfen; wer auch keinen Trumpf hat, wirft ab. Höchster Trumpf, sonst höchste Karte der ausgespielten Farbe gewinnt. Wer sticht, spielt aus. 5 Stiche.'],
      ['Alle steigen aus', 'Der Trumpfmacher bekommt alle Stiche kampflos und schreibt 5 ab (bei Herz 10).']
    ],
    score: [
      ['Jeder Stich', '−1 (Herz −2)'],
      ['Mitgespielt, kein Stich', '+5 (Herz +10)'],
      ['Ausgestiegen', '0'],
      ['Alle anderen ausgestiegen', 'Trumpfmacher −5 (Herz −10)'],
      ['Ziel', '0 oder weniger gewinnt, dann alle wieder auf 20']
    ],
    strat: [
      ['Trumpf wählen', 'Nimm die Farbe, von der du unter deinen 3 Karten die meisten und höchsten hast. Ein Ass oder eine 10 in Trumpf ist fast ein sicherer Stich.'],
      ['Kreuz', 'Kreuz zwingt alle zum Mitspielen. Gut, wenn du selbst stark bist: Die anderen verteilen die Stiche, schwache Spieler bekommen +5.'],
      ['Herz', 'Herz nur mit starkem Blatt. Doppelt zählt auch doppelt beim Verlieren, und wer keinen Stich macht, bekommt gleich +10.'],
      ['Mitgehen', 'Geh mit, wenn du einen Stich ziemlich sicher hast: Trumpf-Ass, Trumpf-10, zwei Trümpfe oder ein Ass in einer anderen Farbe. Sonst lieber aussteigen, +5 tut weh.'],
      ['Wenige Mitspieler', 'Steigen viele aus, reichen schwächere Karten, weil sich nur wenige die 5 Stiche teilen.'],
      ['Kurz vor dem Ziel', 'Hast du nur noch 1 bis 4 Punkte, lohnt sich auch mal ein riskanteres Mitgehen. Ist ein Gegner fast bei 0, geh mit, um ihm Stiche wegzunehmen.'],
      ['Tauschen', 'Wirf niedrige Karten anderer Farben weg und behalte Trümpfe und Asse. Mach eine Farbe ganz frei, dann kannst du dort früher trumpfen.'],
      ['Asse früh', 'Ein Ass in einer anderen Farbe früh ausspielen, bevor jemand diese Farbe nicht mehr hat und trumpft.'],
      ['Trümpfe ziehen', 'Mit 3 oder mehr Trümpfen hohe Trümpfe ausspielen, bis die anderen keine mehr haben. Dann gehören dir die übrigen Stiche.'],
      ['Mitzählen', 'Jede Farbe hat 8 Karten. Zähle mit, wie viele Trümpfe schon gefallen sind, dann weißt du, wann dein König oder deine Dame oben ist.']
    ],
    pad: { cols: ['Runde', 'Trumpf', 'Spieler 1', 'Spieler 2', 'Spieler 3', 'Spieler 4', 'Spieler 5'], rows: 22, start: 20, note: 'Erste Zeile: alle 20. Pro Runde den neuen Stand eintragen. Wer zuerst 0 oder weniger hat, gewinnt.' }
  },

  maumau: {
    name: 'Mau-Mau', short: 'Mau-Mau', emoji: '🎴', file: 'MauMau',
    players: '2 bis 5 Spieler (am besten 4)', deck: '32 Karten (7 bis Ass)',
    about: 'Der Klassiker: Wer zuerst alle Karten losgeworden ist, ruft <b>„Mau-Mau!“</b> und gewinnt die Runde. Die anderen schreiben die Werte ihrer Restkarten als Strafpunkte auf. Bei <b>100</b> endet die Partie, wenig Punkte gewinnen.',
    setup: [
      'Jeder bekommt <b>5 Karten</b>. Eine Karte wird offen hingelegt, der Rest ist der verdeckte Stapel.',
      'Der Spieler links vom Geber fängt an, es geht im Uhrzeigersinn.',
      'Ist der Stapel leer, wird der Ablagestapel (ohne die oberste Karte) neu gemischt.'
    ],
    values: [['Bube', '20'], ['Ass', '11'], ['10 9 8 7', 'Augenwert'], ['König', '4'], ['Dame', '3']],
    valuesNote: 'Strafpunkte für Karten, die am Ende noch auf der Hand sind',
    rules: [
      ['Legen', 'Lege eine Karte gleicher <b>Farbe</b> oder gleichen <b>Werts</b> auf die oberste Karte.'],
      ['Ziehen', 'Kannst oder willst du nicht legen, zieh eine Karte. Passt sie, darfst du sie sofort legen, sonst ist der Nächste dran.'],
      ['7', 'Der Nächste zieht 2 Karten. Er kann stattdessen selbst eine 7 legen, dann zieht der Übernächste 4 usw.'],
      ['8', 'Der Nächste muss aussetzen.'],
      ['Bube', 'Passt auf jede Karte, nur nicht auf einen Buben. Wer ihn legt, wünscht sich eine Farbe. Der Nächste muss diese Farbe legen (keinen Buben) oder ziehen.'],
      ['Mau!', 'Wer seine vorletzte Karte legt, sagt <b>„Mau!“</b>. Vergessen kostet 2 Strafkarten.'],
      ['Mau-Mau!', 'Wer die letzte Karte legt, sagt <b>„Mau-Mau!“</b> und gewinnt die Runde.'],
      ['Hausregeln', 'Wenn ihr wollt: <b>9</b> = Richtungswechsel, <b>Ass</b> = der Spieler ist gleich nochmal dran. Vor dem Spiel absprechen.']
    ],
    score: [
      ['Gewinner', '0 Punkte'],
      ['Alle anderen', 'Summe ihrer Restkarten'],
      ['Ziel', 'Wer zuerst 100 erreicht, beendet die Partie. Wer dann am wenigsten hat, gewinnt.']
    ],
    strat: [
      ['Buben aufheben', 'Der Bube passt fast immer. Heb ihn als Joker auf, wenn du nichts Passendes hast oder für die letzte Karte.'],
      ['Aber nicht zu lange', 'Ein Bube kostet 20 Strafpunkte. Hat ein Gegner nur noch 1 oder 2 Karten, spiel ihn lieber jetzt.'],
      ['Klug wünschen', 'Wünsch dir die Farbe, von der du die meisten Karten hast. So kannst du die nächsten Male sicher legen.'],
      ['Farbe wechseln', 'Hast du die Wahl, leg eine Karte gleichen Werts, die zu deiner längsten Farbe wechselt.'],
      ['7er als Konter', 'Behalte eine 7, damit du eine 7 des Vordermanns weitergeben kannst und nicht selbst ziehen musst.'],
      ['Angriff auf den Führenden', 'Hat dein Nachbar nur noch wenige Karten, leg ihm eine 7 (zieht 2) oder eine 8 (setzt aus).'],
      ['Hohe Karten zuerst', 'Asse und Zehner früh loswerden. Wird die Runde plötzlich beendet, kosten sie die meisten Strafpunkte.'],
      ['Gegner beobachten', 'Zieht jemand bei Herz, hat er wohl kein Herz. Wechsle zu genau dieser Farbe, wenn er bald dran ist.'],
      ['Mau sagen', 'Klingt simpel, aber vergessenes „Mau!“ kostet 2 Karten. Sag es laut, bevor die Karte liegt.']
    ],
    pad: { cols: ['Runde', 'Spieler 1', 'Spieler 2', 'Spieler 3', 'Spieler 4', 'Spieler 5'], rows: 22, note: 'Pro Runde die Strafpunkte dazuzählen und den neuen Stand eintragen. Bei 100 ist Schluss, wenig gewinnt.' }
  }
};
if (typeof module !== 'undefined') module.exports = KGUIDE;
