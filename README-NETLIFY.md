# MOB Weihnachtswelt 2026 – OnePager 1.4

## Neues Projekt (empfohlen: GitHub + Netlify)
1. ZIP entpacken. Neues **privates** GitHub-Repository anlegen und den Inhalt des ZIPs direkt in dessen Root hochladen. `public/`, `netlify/`, `tests/`, `package.json` und `netlify.toml` müssen nebeneinander liegen.
2. In Netlify ein neues Projekt aus diesem Git-Repository importieren. Die vorhandene `netlify.toml` stellt Build (`npm run build`), Publish (`public`) und Functions (`netlify/functions`) ein.
3. In den Netlify-Projekteinstellungen unter Environment variables `ORGANIZER_PIN` mit einem selbst gewählten, langen Code setzen. Er muss für Functions verfügbar sein. Danach deployen. Ohne Variable ist der Organisationsbereich gesperrt. Es gibt bewusst keinen Produktions-Standardcode.
4. Nach erfolgreichem Deploy die Seite öffnen. `/BUILD.txt` zeigt `MOB Weihnachtswelt OnePager v1.4`. Unter `/api/state` sollte JSON mit `state` erscheinen. Auf zwei Geräten den gleichen Link öffnen und die Synchronisierung ausprobieren.
5. Unten „Organisation“ öffnen, Code eingeben, Anwesenheiten und Teamanzahl einstellen, speichern, Teams auslosen. Spätere Ankunft: Status auf Dabei ändern und speichern. Manuelle Zuordnung und Punktkorrektur sind ebenfalls möglich.

Ein reiner Drag-and-drop-Upload von `public/` stellt nur die statische Seite bereit, nicht die Serverfunktion. Für das komplette Projekt das Git-Deployment (oder einen Netlify-CLI-Deploy inklusive Functions) nutzen. Keine alte App, kein Service Worker, keine Anmeldung für Teilnehmer. Die alte App kann unabhängig davon bestehen bleiben. Die neue URL enthält personenbezogene Bilder: nur im Freundeskreis teilen. Noindex ist kein Zugriffsschutz.

## Spiel
18 Teammissionen, 10 gemeinsame Aktionen und 12 Weihnachtslieder (erste Strophe, traditionelle Texte). Jede Mannschaft hat maximal eine offene Mission; andere Mannschaften spielen unabhängig. Aufgaben werden ohne Wiederholung bis zur Erschöpfung gezogen. Danach wird der Pool neu befüllt, offene Aufgaben sind ausgeschlossen. Punkte 3–5; Gruppenaufgaben ohne Punkte. Nach Spielbeginn ist eine erneute komplette Auslosung nur nach bewusstem Reset möglich. Neue Teilnehmer erhalten einen Buchstabenplatzhalter; Originalportraits sind für die zehn bekannten Personen enthalten. Klänge sind optional und starten erst nach einem Klick.

## Speicherung und Tests
Netlify Blobs speichert den gemeinsamen kleinen Spielstand, mit Versionsprüfung und bedingten Schreibvorgängen. Bei gleichzeitigen Änderungen wird eine Konfliktmeldung angezeigt; erneut tippen. Das ist keine transaktionale Datenbank für Hochlastbetrieb. Während der Organisation wird die automatische Abfrage angehalten, damit Eingaben nicht überschrieben werden; bei Änderungen anderer Geräte kann ein Konflikt angezeigt werden. Nach Schließen über „Sperren“ läuft die Abfrage wieder. Teilnehmeraktionen sind bewusst ohne Login, daher kann jeder mit dem Link auch Aufgaben und Punkte im Rahmen der Spielregeln bestätigen.

`npm run build` prüft JavaScript-Syntax und Assets, `npm test` führt lokale Regeltests aus. Netlify-Deployment und echter geräteübergreifender Betrieb müssen am neuen Projekt geprüft werden. Es werden keine Offline-Fortschritte im Live-Modus vorgetäuscht. Die separate HTML-Vorschau ist nur für lokale Tests (Organisator-Code 2026); nicht als Live-Webseite hochladen. Sie nutzt lokale Ersatzschriften, Live nutzt Cinzel und Source Sans 3, wenn Google Fonts erreichbar sind.

Version 1.3: korrigierte Portraits Simon/Peter, Schneefall, animierte Kaminillustration, warme Farben und Kontrastkorrekturen.

Version 1.4: überarbeitete Aufgabenpools und Überschrift. Bestehende offene Aufgaben aus v1.3 können noch gespeichert sein; für einen frischen Test die Runde im Organisationsbereich zurücksetzen (löscht Punkte, Aufgaben und Teams).

## v1.5 Countdown
Freischaltung am 28.11.2026 um 11:15 Uhr MEZ. Vorher blendet die Webseite alle Inhalte aus und die State-Funktion verweigert Spielzugriffe (HTTP 423). Statische Dateien bleiben technisch abrufbar; kein vertraulicher Inhaltsschutz. Der Countdown nutzt die Serverzeit. Keine neue Umgebungsvariable nötig.
