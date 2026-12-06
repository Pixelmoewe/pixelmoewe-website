# pixelmoewe.de – Website-Struktur

Kleine Tools und Minigames aus Hamburg. Eine einseitige Website (One-Pager) plus Impressum und Datenschutz.

## Marke

- **Name:** Pixelmöwe (Domain: pixelmoewe.de)
- **Slogan:** Saves time. Steals fries. (deutsch: Spart Zeit. Klaut Pommes.)
- **Ton:** locker, frech, hamburgisch („Moin“), nahbar. Statt „Laden“ immer „Bude“.
- **Logo:** Pixel-Möwe mit Sonnenbrille vor einer gestreiften Retro-Sonne, darunter der Schriftzug „Pixel“ (weiß) + „möwe“ (orange) und der Slogan.

## Design

| Token | Wert | Verwendung |
|---|---|---|
| Hintergrund | `#010217` | Seite |
| Hintergrund 2 | `#0a0c2b` | abwechselnde Sektionen |
| Karte | `#10133a` | Karten |
| Linie | `#23275a` | Rahmen, Trennlinien |
| Akzent | `#ff8c1a` | Buttons, Labels, Links, Bullets |
| Akzent dunkel | `#d65c14` | gestrichelter Rahmen der Anfrage-Box |
| Text | `#ffffff` | Überschriften, Text |
| Text gedämpft | `#aab0c4` | Fließtext, Navigation |

- **Schrift:** Poppins (700 für Überschriften und Buttons, 400 für Text), lokal eingebettet – keine Google-Fonts-Anfrage.
- **Größen:** H2 42 px, H3 22 px, Text 17 px, Labels 14 px in Großbuchstaben mit Sperrung.
- **Radien:** Karten 18 px, Buttons 12 px, Social-Links 10 px.
- **Layout:** Inhalt max. 1040 px breit, Sektionen 84 px Abstand oben/unten, Karten im Raster (umbrechend, auf dem Handy untereinander).
- **Deko:** Pixel-Treppe aus orangen Quadraten in der Ecke unten rechts. Karten-Überschriften mit kleinem orangem Pixel-Quadrat davor.
- **Kein:** Cookies, Tracking, externe Inhalte, Emojis als Icons.

## Seitenaufbau (Startseite)

### 1. Navigation (fixiert oben)
- Links: Möwen-Icon + „Pixel**möwe**“ (Link nach oben)
- Rechts: Games · Tools · Über · Kontakt (Sprunglinks, auf dem Handy ausgeblendet)

### 2. Hero
- Logo groß (Möwe + Schriftzug + Slogan), Möwe animiert:
  - Logo ploppt beim Laden auf
  - Möwe wippt dauerhaft leicht, hüpft etwa alle 7 Sekunden
  - Antippen: Möwe hüpft, Sprechblase reihum „Pommes?“, „Moin!“, „Kreisch!“, „Spart Zeit!“
  - Bei „Bewegung reduzieren“ keine Animation
- Text: „Kleine Tools und Minigames aus Hamburg – gebaut nach Feierabend, gemacht für deinen.“
- Buttons: **Zu den Games** (orange) · **Tools für deine Bude** (Rahmen)

### 3. Games (`#games`)
- Label: GAMES
- Überschrift: Minigames für WoW Forever
- Intro: „Warteschlange, Flugroute oder Raid-Pause? Meine Addons bringen kleine Spiele direkt ins Spiel – kostenlos auf CurseForge.“
- Karten:
  - **Azeroth Survival** – „Überlebe Welle um Welle im Stil von Vampire Survivors. Wähle Allianz oder Horde – die Gegner passen sich deiner Fraktion an.“ → [Auf CurseForge ansehen](https://www.curseforge.com/wow/addons/azeroth-survival)
  - **Azeroth Romantik** – „Gemütliches Plättchenlegen mit Wäldern, Bergen, Schnee und Wüste. Baue deine eigene kleine Welt – perfekt für Wartezeiten.“ → [Auf CurseForge ansehen](https://www.curseforge.com/wow/addons/azeroth-romantik)

### 4. Tools (`#tools`, Hintergrund 2)
- Label: TOOLS
- Überschrift: Digitale Helfer für kleine Buden
- Intro (fett): „Für Cafés, Kioske, Studios & alle, die ihr Ding machen.“
- Intro: „Schluss mit Zettelchaos und unübersichtlichen Tabellen. Ich baue einfache Tools, die im Browser laufen – ohne Abo und ohne Schnickschnack.“
- Karten:
  - **Dienstpläne** – Schichten planen, Wünsche eintragen, Plan teilen – übersichtlich für dich und dein Team.
  - **Kundenkarteien** – Kontakte, Termine und Notizen zu deinen Stammkunden an einem Ort.
  - **Tracker & mehr** – Lager, Bestellungen, Aufgaben – angepasst an die Abläufe in deiner Bude.
- Anfrage-Box (gestrichelter Rahmen): „Du hast ein Problem, das ein kleines Tool lösen könnte? Schreib mir – das erste Gespräch ist kostenlos.“ → Button **Anfrage senden** (`mailto:hallo@pixelmoewe.de?subject=Anfrage Tool`)

### 5. Über (`#ueber`)
- Bild: rundes Möwen-Logo (150 px)
- Label: ÜBER PIXELMÖWE
- Überschrift: Moin, ich bin Paku!
- Text: „Tagsüber führe ich ein Team im Einzelhandel, abends tüftle ich an kleinen Tools und Spielen. Pixelmöwe ist mein Projekt für alles, was Zeit spart und Spaß macht.“
- Text: „Aus meinem Arbeitsalltag weiß ich, wo im Alltag Zeit verloren geht – und genau dort setzen meine Tools an.“

### 6. Kontakt (`#kontakt`, Hintergrund 2, zentriert)
- Label: KONTAKT
- Überschrift: Sag Moin!
- Text: „Fragen, Ideen, Feedback zu den Addons oder eine Anfrage für dein Tool:“
- Button: **hallo@pixelmoewe.de**
- Social: Instagram (`pixelmoewe_hh`) · TikTok (`pixelmoewe_hh`)

### 7. Footer
- Links: © 2026 Pixelmöwe · Hamburg
- Rechts: Impressum · Datenschutz

## Impressum (`impressum.html`)

- **Angaben gemäß § 5 DDG:** Pixelmöwe – Patrick Kunde, c/o Online-Impressum 1336, Europaring 90, 53757 Sankt Augustin
- **Kontakt:** E-Mail hallo@pixelmoewe.de *(offen: zweiter Kontaktweg, z. B. Telefonnummer, ist noch nachzutragen)*
- **Umsatzsteuer:** Gemäß § 19 UStG wird keine Umsatzsteuer berechnet (Kleinunternehmerregelung).
- **Verbraucherstreitbeilegung:** nicht bereit oder verpflichtet
- **Haftung für Links:** CurseForge, Instagram, TikTok
- **Markenhinweis:** World of Warcraft / Blizzard Entertainment, keine Verbindung zu Blizzard

## Datenschutz (`datenschutz.html`)

1. Verantwortlicher (Adresse wie Impressum)
2. Das Wichtigste in Kürze: keine Cookies, kein Tracking, keine Drittanbieter-Inhalte, Schrift und Bilder eingebettet
3. Hosting: GitHub Pages (GitHub, Inc., USA), Server-Logfiles, Art. 6 Abs. 1 lit. f DSGVO, EU-US Data Privacy Framework
4. Kontakt per E-Mail: Zoho Mail, EU-Rechenzentren der Zoho Corporation B.V. (Utrecht), Auftragsverarbeitung nach Art. 28 DSGVO
5. Links zu sozialen Netzwerken: nur einfache Links, keine Plugins
6. Ihre Rechte: Art. 15–18, 20, 21 DSGVO
7. Beschwerderecht: Hamburgischer Beauftragter für Datenschutz und Informationsfreiheit
- Stand: Dezember 2026

## Technik

- Hosting: GitHub Pages mit eigener Domain pixelmoewe.de (DNS bei INWX)
- Drei eigenständige HTML-Dateien: `index.html`, `impressum.html`, `datenschutz.html`
- Bilder: Logo (Schriftzug + Slogan), Möwen-Emblem separat für die Animation, rundes Profil-/Favicon-Bild
- E-Mail: Zoho Mail (hallo@, support@, konten@pixelmoewe.de)
