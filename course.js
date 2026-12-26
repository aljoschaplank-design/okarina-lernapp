// Each step contains its own playable example. Durations are in quarter notes.
const chapters=['Die ersten Töne','Noten lesen','Rhythmus & Ausdruck','Vom Blatt spielen']
const course=[
['Die ersten Noten','Violinschlüssel · C, D, E',8,'Finde drei vertraute Töne im Notenbild und verbinde sie mit deinen Griffen.',[
 ['Fünf Linien und ein Schlüssel','Lies von links nach rechts. Die fünf Linien zählst du von unten. Der Violinschlüssel schlingt sich um die zweite Linie, das G. Wir schreiben die Alt-C-Okarina hier eine Oktave tiefer als sie klingt. Greife wie gewohnt.','C D E D'],
 ['Drei Ankerpunkte','Das C sitzt auf einem kleinen Strich unter dem System, der Hilfslinie. D liegt in der Lücke darüber. E sitzt auf der untersten der fünf Linien. Tippe auf die Noten und vergleiche die Griffe.','C D E E'],
 ['Lies in beide Richtungen','Folge den Köpfen mit den Augen. Sage die Namen laut, greife dann stumm und spiele zuletzt. Schalte die Griffhilfe aus und versuche es noch einmal.','E D C D E D E C']]],
['Vier Schläge pro Takt','Viertel, Halbe und Ganze',9,'Erkenne am Notenkopf, wie lange ein Ton klingt.',[
 ['Ein voller Takt','Die obere 4 bedeutet vier Schläge pro Takt. Die untere 4 sagt, dass eine Viertelnote einen Schlag zählt. Jede gefüllte Note mit einfachem Hals dauert hier einen Schlag. Am senkrechten Taktstrich beginnt die nächste Eins.','C D E D C C D E'],
 ['Den Kopf genau ansehen','Ein leerer Kopf mit Hals ist eine halbe Note. Halte ihn zwei Schläge lang. Ein leerer Kopf ohne Hals ist eine ganze Note und füllt alle vier Schläge. Zähle weiter, auch wenn deine Finger still bleiben.','E2 D2 C4'],
 ['Klang und Dauer trennen','Klopfe erst nur die Einsätze auf dem Tisch. Spiele dann die Tonhöhen dazu. Im ersten Takt klingt E auf drei und vier, im zweiten D auf eins und zwei.','C D E2 D2 E C']]],
['Zwei neue Plätze','F und G im Notensystem',8,'Nutze die Schleife des Violinschlüssels, um G sofort zu finden.',[
 ['Die erste Lücke','E liegt auf der untersten Linie, F im ersten Zwischenraum und G auf der zweiten Linie. Vom E aus öffnest du rechts nacheinander Mittel- und Zeigefinger.','E F G2 G F E2'],
 ['Eine Stufe überspringen','Von einer Linie zur nächsten Linie überspringst du einen Ton. Gehe von E direkt zu G und zurück. Bewege beide Finger gleichzeitig, damit kein F dazwischenklingt.','E G E G F D C2'],
 ['Fünf Töne mischen','Suche jedes G, bevor du anfängst. Greife den ersten Ton ohne hinzusehen und lass deinen Blick beim Spielen schon zum nächsten Kopf wandern.','C E G F E D C2']]],
['Bis zum hohen C','A, H und C′',9,'Erweitere dein Notenbild bis in den dritten Zwischenraum.',[
 ['Die mittlere Linie','Über G kommt A im zweiten Zwischenraum. H liegt auf der mittleren Linie. Ab dort zeigt der Hals oft nach unten. Die Tonhöhe liest du nur am Kopf ab.','G A H2 H A G2'],
 ['Zwei verschiedene C','Das hohe C liegt im dritten Zwischenraum. Das tiefe C erkennst du an der Hilfslinie. Im Griffbild markiert ein Strich das hohe C. Stütze das Instrument beim Öffnen der linken Hand.','C E G c c H A G'],
 ['Lies die Kurve','Benenne erst die drei obersten Töne. Zähle bei jedem langen Ton bis zwei. Prüfe danach, ob der linke kleine Finger liegen geblieben ist.','G H c2 H A G2']]],
['Sprünge sicher greifen','Intervalle und hohes D',10,'Lies Abstände und überspringe Töne, ohne sie mitzuspielen.',[
 ['Ein Schritt oder ein Sprung?','Von der Linie zur benachbarten Lücke ist es ein Schritt. Von Linie zu Linie oder Lücke zu Lücke ist es ein Sprung über eine Stufe. Singe oder summe zuerst die Richtung.','C D E G F A G2'],
 ['Das hohe D','Die vierte Linie von unten ist D′. Stütze die Okarina neben den Löchern. Löse vom hohen C aus den linken Daumen und schließe ihn auf dem Rückweg wieder dicht.','H c d2 d c H2'],
 ['Den Zielgriff vorbereiten','Lies die beiden Noten eines Sprungs zusammen. Spiele G und D′ erst getrennt, dann im Takt. Falls ein Zwischenton erklingt, übe den Wechsel ohne Luft.','G d H G A F D2']]],
['Das erste Notenblatt','Vier Takte in C-Dur',10,'Lies eine kurze Melodie in C-Dur ohne Vorhören.',[
 ['Erst schauen, dann spielen','C-Dur hat keine Vorzeichen. Suche vor dem Spielen den ersten und höchsten Ton. Klopfe vier gleichmäßige Schläge und greife dann die ersten beiden Takte.','C E G2 A G E2'],
 ['Zwei Zeilen verbinden','Jede Zeile beginnt wieder links. Zwei Striche am Ende, einer dünn und einer dick, markieren den Schluss. Atme zwischen den Zeilen kurz ein.','C E G2 A G E2 F A G F E D C2'],
 ['Ohne Buchstaben','Verdecke die Griffhilfe. Lies die Noten erst stumm. Versuche anschließend, alle vier Takte ohne Neustart durchzuspielen. Vergleiche erst danach mit dem Hörbeispiel.','G E C2 D F A2 G F E D C4']]],
['Stille im Takt','Viertel- und halbe Pausen',9,'Halte den Puls in einer Pause und finde den nächsten Einsatz.',[
 ['Eine Zählzeit Luft','Das geschwungene Zeichen ist eine Viertelpause. Unterbrich die Luft einen Schlag lang. Zähle laut „eins, zwei, still, vier“ und bereite in der Pause den Griff für G vor.','C E - G G - E D'],
 ['Zwei Schläge Stille','Ein kleiner Balken auf der mittleren Linie ist eine halbe Pause. Er dauert zwei Schläge. Lass den Fuß weitertippen und nutze diese Zeit zum Einatmen.','G2 -2 E D -2'],
 ['Nach der Pause einsetzen','Der erste Takt beginnt mit Stille. Zähle die Eins im Kopf, spiele auf zwei und halte den letzten Ton über drei und vier.','- G E2 F - D2']]],
['Ein Walzer im Wald','Dreivierteltakt',9,'Spüre den Unterschied zwischen drei und vier Schlägen.',[
 ['Die Eins finden','Im 3/4-Takt zählst du immer bis drei. Betone die Eins mit einem klaren „du“ und spiele zwei und drei etwas leichter. Klopfe erst mit, bevor du bläst.','C E G D F A',3],
 ['Lang und kurz','Eine halbe Note füllt zwei der drei Schläge. Spiele das G auf eins und zwei. Das E kommt auf drei. Der nächste Takt beginnt gleich danach.','G2 E F2 D',3],
 ['Vier Takte drehen','Lies jede Dreiergruppe als Einheit. Lasse die Pause auf der letzten Drei genau einen Schlag lang stehen.','D F A G2 E F E D C2 -',3]]],
['Zwei Töne pro Schlag','Achtelpaare',10,'Spiele zwei gleich lange Töne auf einen einzigen Pulsschlag.',[
 ['Eins und zwei und','Zwei gefüllte Köpfe, deren Hälse oben oder unten durch einen Balken verbunden sind, sind hier zwei Achtel. Zähle „eins und zwei und drei vier“. Klopfe nur die Zahlen mit dem Fuß.','C.5 D.5 E.5 F.5 G G'],
 ['Der Puls bleibt gleich','Teile den zweiten und vierten Schlag in zwei Hälften. Halte die Finger dicht an den Löchern. Die Viertel bleiben so lang wie vorher.','G A.5 H.5 c H.5 A.5 G2 E2'],
 ['Über die Taktgrenze','Sage erst „du-du“ für jedes Paar. Achte beim Abstieg auf die Lage der Köpfe, auch wenn der Balken unter den Noten liegt.','A.5 H.5 c.5 H.5 A G F.5 E.5 D C2']]],
['Der Punkt verlängert','Punktierte Noten',10,'Lerne, einen Ton um die Hälfte seines Wertes zu verlängern.',[
 ['Drei Schläge halten','Ein Punkt rechts neben der Note fügt die Hälfte ihres Wertes hinzu. Die halbe Note dauert zwei Schläge. Mit Punkt sind es drei.','C3 E G3 F'],
 ['Drei halbe Schläge','Eine punktierte Viertel dauert anderthalb Schläge. Zähle „eins und zwei UND“. Erst auf dem letzten „und“ kommt das einzelne Achtel mit Fähnchen.','E1.5 F.5 G2 G1.5 E.5 D2'],
 ['Lange und kurze Schritte','Lass den Fuß auf jeder Zahl tippen. Vergleiche das kurze D im ersten Takt mit den zwei gleich langen Achteln am Anfang des zweiten.','C1.5 D.5 E G F.5 E.5 D C2']]],
['Vor der Eins','Auftakt und Schlusstakt',10,'Starte eine Melodie auf dem letzten Schlag vor dem ersten vollen Takt.',[
 ['Ein Takt mit Anlauf','Ein Auftakt ist ein unvollständiger Anfangstakt. Hier hörst du drei Klicks und spielst das G auf vier. Das C im nächsten Takt fällt auf die betonte Eins.','G C E G E C3',4,1],
 ['Die Schläge ergänzen sich','Der eine Schlag am Anfang und die drei Schläge im letzten Takt ergeben zusammen vier. Zähle den Schlusston vollständig aus.','D G2 A H c3',4,1],
 ['Ein Auftakt im Walzer','Im Dreivierteltakt bleiben vor dem Auftakt zwei Klicks. Spiele A auf drei. Das D danach ist die erste volle Eins.','A D F A G2 F D2',3,1]]],
['Mit Ausdruck spielen','Kurze Töne und Atemstellen',10,'Unterscheide kurze Artikulation und verkürzte Notenwerte.',[
 ['Ein Punkt über dem Kopf','Ein Punkt über oder unter dem Kopf heißt Staccato. Spiele den Ton kurz und löse ihn mit der Zunge. Sein Platz im Takt bleibt gleich. Ein Punkt rechts verlängert dagegen die Note.','C! E! G2 G! E! C2'],
 ['Unterschiede hörbar machen','Spiele die ersten beiden Töne kurz. Halte das dritte G drei Schläge und hol in der Pause Luft. Auf der nächsten Eins beginnt eine neue kleine Melodie.','G! G! G2 G3 - E F G A G2 E2'],
 ['Ein Bogen aus Luft','Plane nach je zwei Takten einen Atemzug ein. Trenne nur die markierten Töne deutlich, die übrigen spielst du weich mit der Silbe „du“.','D! F! A G F2 D - E.5 F.5 G A! G! F E D2']]],
['Das erste Kreuz','Fis und Versetzungszeichen',10,'Entdecke den Halbton zwischen F und G auf deiner Okarina.',[
 ['Ein neuer Griff','Ein Kreuz vor F erhöht es um einen Halbton zu Fis. Greife G und schließe rechts nur mit dem Mittelfinger. Vergleiche F und Fis in zwei verschiedenen Takten.','F2 G2 I2 G2'],
 ['Wie lange gilt das Kreuz?','Ein Kreuz direkt vor einer Note gilt für diesen Ton in dieser Lage bis zum nächsten Taktstrich. Das zweite F im ersten Takt ist ebenfalls Fis. Danach greifst du wieder F.','I G I E F G F E'],
 ['Halbton hören','Greife Fis und G im Wechsel. Höre auf den kleinen Abstand. Spiele zuerst langsam und prüfe, ob der rechte Zeigefinger offen bleibt.','E I G2 A G I G']]],
['Mit einem Vorzeichen','G-Dur lesen',10,'Behalte ein Kreuz am Anfang jeder Notenzeile im Kopf.',[
 ['Das Kreuz am Schlüssel','In G-Dur steht ein Kreuz gleich nach dem Violinschlüssel. Es gilt für jedes F in jeder Lage und bleibt über Taktstriche hinweg gültig. Spiele also immer Fis.','G A H c d c H A',4,0,true],
 ['Der Weg nach G','Spiele die Stufen unter G. Jedes Mal, wenn du den ersten Zwischenraum siehst, denkst du jetzt an Fis. Die Auflösung zu G klingt wie eine Ankunft.','D E I G A I G2',4,0,true],
 ['Die Tonart prüfen','Schau am Anfang jeder Zeile nach dem Vorzeichen. Finde vorab alle Stellen mit Fis, lies dann vier Takte am Stück.','G H d2 c H A2 G A I D E I G2',4,0,true]]],
['Vorausschauen','Zweivierteltakt und Muster',10,'Erfasse kleine Gruppen auf einen Blick und spiele sie als Einheit.',[
 ['Zwei Schläge pro Takt','Im 2/4-Takt zählst du eins, zwei. Suche zwei Takte, die gleich aussehen. Greife sie als kleine Bewegung statt jeden Ton einzeln zu suchen.','C D E2 C D E2',2],
 ['Eine kleine Änderung','Der Anfang kommt wieder, aber das Ziel ändert sich. Finde zuerst die Abweichung im vierten Takt. Schaue beim Halten des E schon auf das nächste C.','C D E2 C D G2',2],
 ['Den Blick wandern lassen','Denke beim Spielen der Achtel bereits an das nächste G. Halte den Puls auch beim Sprung in die nächste Zeile.','E.5 F.5 G A G E.5 F.5 G C2',2]]],
['Im Takt zurückfinden','Pausen und Wiedereinstieg',12,'Übe, nach einem Fehler auf der nächsten Eins weiterzuspielen.',[
 ['Die Eins als Rettungspunkt','Merke dir den ersten Ton jedes Taktes. Spiele den ersten Takt, greife im zweiten nur stumm und steige beim dritten wieder hörbar ein.','C D E G A G E2 F G A F E D C2'],
 ['Pausen zum Zielen nutzen','Zähle die Pause innerlich. Lege die Finger für den nächsten Ton schon bereit. Klopfe die kleine Achtelgruppe einmal vorab.','G - A.5 H.5 c H A G2 - G F E D2 C2'],
 ['Ohne Neustart','Wähle ein Tempo, in dem du auch die schnellste Stelle schaffst. Wenn du hängen bleibst, lass den Takt aus und setze am nächsten Taktstrich ein.','D F A G2 - F.5 G.5 A F E2 D',3]]],
['Ein neues Stück planen','Sechs Takte ohne Vorhören',12,'Untersuche Tonart, Takt, schwierige Stellen und Atempausen vor dem Start.',[
 ['Drei Dinge zuerst','Sieh nach dem Kreuz, den Taktzahlen und dem ersten Griff. Klopfe anschließend nur die schwierigste Stelle. Dann spiele diese zwei Takte in G-Dur.','G1.5 A.5 H A I G',3,0,true],
 ['Einen Atemplan machen','Lies die sechs Takte mit den Augen. Nach dem zweiten und vierten Takt ist Platz zum Atmen. Greife die beiden ersten Töne jeder Zeile ohne Luft.','G A H d2 - c H A G2 - E I A G3',3,0,true],
 ['Einmal ganz durch','Versuche diese Melodie ohne Hilfe. Prüfe erst danach mit der Aufnahme, ob du das Fis, beide Achtel und die letzte lange Note getroffen hast.','D G H A2 - G.5 A.5 H c H A G I E I G3',3,0,true]]],
['Vom Blatt spielen','Dein erstes unbekanntes Lied',15,'Spiele acht unbekannte Takte selbstständig und vergleiche erst danach.',[
 ['Den Puls wählen','Überfliege das Blatt. Prüfe Vorzeichen und Taktart. Suche die kürzesten Noten und klopfe einen Takt in einem Tempo, in dem du sie bequem spielen kannst.','G E C2 D.5 E.5 F G2 A G E - D2 C2'],
 ['Die Generalprobe','Spiele ohne Griffhilfe und ohne vorher anzuhören. Lass den Blick vorausschauen. Vergleiche hinterher nur die Stellen, an denen du unsicher warst.','C E G A G2 E - F.5 E.5 D F G E D C2 G1.5 A.5 H c H A G - F A G F E D C2'],
 ['Dein eigenes Blatt','In der letzten Runde bekommst du ein frisches Notenblatt. Spiele zuerst nur zum Puls. Kontrolliere anschließend mit der Okarinastimme. Übe schwierige Takte einzeln und versuche am nächsten Tag ein neues Blatt.','G H d2 c H A - G A.5 H.5 A I E I G2',4,0,true]]]
]
