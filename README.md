# Okarina – GitHub Pages

Eine statische, mobil optimierte Lern-Webapp für eine 12-Loch-Okarina in C.
24 Lektionen, 72 Abschlussübungen, Notenlesen, Rhythmusspiel, Griffbilder,
Blattspiel-Trainer und ein Bereich für eigene Noten. Kein Server, Build,
API-Schlüssel oder npm-Paket nötig.

## Auf GitHub veröffentlichen

1. ZIP entpacken. Erstelle auf GitHub ein neues Repository, z.B. `ocarina`.
2. Im Repository **Add file → Upload files** wählen. Lade den Inhalt des
   entpackten Ordners in das Stammverzeichnis des Repositorys. Die
   `index.html` muss direkt auf der obersten Ebene liegen. Die leere Datei
   `.nojekyll` gehört ebenfalls dazu (bei Bedarf über Add file → Create new
   file anlegen). Committe die Dateien auf den Branch `main`.
3. **Settings → Pages → Build and deployment** öffnen. Bei **Source**
   **Deploy from a branch** wählen, Branch `main`, Ordner `/ (root)`, dann
   **Save**.
4. Warte, bis GitHub die Veröffentlichung bestätigt. Die Adresse lautet bei
   einem Projekt-Repository normalerweise
   `https://DEIN-BENUTZERNAME.github.io/ocarina/`. Unter Settings → Pages
   steht die tatsächliche URL.

Offizielle Anleitung:
https://docs.github.com/de/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

Alternativ kannst du alle Dateien mit einem lokalen Git-Client in ein bereits
erstelltes Repository hochladen. Es ist kein spezieller Actions-Workflow nötig.

## Auf dem iPhone

Öffne die GitHub-Pages-Adresse in Safari. Über Teilen → Zum Home-Bildschirm
kannst du die Webapp hinzufügen. Der Ton startet über die Play-Schaltfläche
mit dem nativen HTML-Audioplayer. Stelle die Medienlautstärke auf dem iPhone ein.
Nach dem ersten vollständigen Laden über HTTPS kann die Webapp offline
genutzt werden, solange Safari die Websitedaten beibehält. Wenn du eine neuere
Version hochlädst, schließe die alten App-Ansichten vollständig und öffne die
Webapp erneut, damit der neue Service Worker aktiv werden kann.

## Lernstand

Der Lernstand wird im Browser lokal und je Projektpfad gespeichert. GitHub
erhält keine Übungsdaten. Beim Wechsel von einer anderen Domain wird der dort
gespeicherte Lernstand nicht automatisch übernommen. In dieser Ausgabe kannst
du unter Einstellungen den abgeschlossenen Lernstand, Sterne, Einstellungen
und eigene Lieder als JSON sichern und später wieder laden. Laufende Quizrunden
werden bei einer Wiederherstellung neu begonnen.

## Musik in dieser Ausgabe

GitHub Pages sind üblicherweise öffentlich. Diese für die Veröffentlichung
vorbereitete Ausgabe enthält die originalen Lernübungen und drei unabhängige
Übungsstücke. Die zuvor integrierten Arrangements bekannter Spielemusik sind
nicht Bestandteil dieses Pakets. Die bisherige private App wird dadurch
nicht verändert. Unter **Lieder → Eigenes Lied hinzufügen** kannst du Noten,
die du selbst erstellt hast oder verwenden darfst, lokal eingeben und abspielen.
Sie werden nicht auf GitHub veröffentlicht. Die Begleitung ist ein optionaler
leiser Metronompuls.

Alle Fonts und Notenzeichen sind lokal eingebunden. Die jeweiligen Lizenztexte
liegen als TXT-Dateien bei. Die enthaltenen Landschafts- und Instrumentgrafiken
stammen aus dem vorhandenen Lernprojekt. Prüfe vor dem öffentlichen Hochladen
ggf. zusätzlich die Rechte an später hinzugefügten Inhalten.

## Lokal prüfen oder weiterentwickeln

Im Ordner mit der index.html kannst du einen HTTP-Server starten, etwa mit
`python -m http.server 8000`, und http://localhost:8000 öffnen.
Über HTTPS oder localhost wird der Service Worker registriert. Direkter
Dateiaufruf ist zum Ansehen möglich, Offlineinstallation benötigt jedoch
einen sicheren Web-Ursprung.

Struktur: `app.js` (Navigation, Audio, Griffbilder), `course.js` (Lektionen),
`drills.js` (Übungen), `notation.js` (Notenzeilen), `portable.js`
(eigene Noten und Sicherungen), `offline.js` und `sw.js` (Offlinebetrieb),
`manifest.webmanifest` (Installation), `style.css` (Darstellung).
Bei eigenen Änderungen an gecachten Assets passe in `sw.js` die Versionsnummer
an. Die relative Pfadstruktur muss erhalten bleiben.
