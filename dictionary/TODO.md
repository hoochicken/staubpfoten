# TODO – dictionary

Collected from `documentation/` (the `_archive-ichbinnand/` folder was left out). Paths are relative to `documentation/`.

## 1. Pages marked `[in Arbeit]` or still empty

- [x] `abenteuer/schnellstarter.md`: only a heading and `[in Arbeit]`, but it is in the nav.
- [x] `kadettschaft/ausruestung/anzuege.md:68`: section **Arbeitsanzüge** says `[in Arbeit]`.
- [x] `kultur/musik/musik.md:3`: `[in Arbeit]`. So far only the Dünenhorn and the songs.
- [x] `welt/bromsal/bromsal.md:35`: **Tempel-Fenster** says `[in Arbeit]`. Zyklus 1 is a raw list. Field 9 is still `leeres Feld (offen für Zukunft)` (line 119).
- [x] `welt/bromsal/granaten-fertigung.md:5`: `[in Arbeit]`. The rest is under "Notizen" and needs writing up as text.
- [x] Suit stubs (image + heading only, no text):
  - `anzuege/scuba-tiefen.md`, `scuba-klein.md`, `bord-anzug.md`, `terra-prototyp.md`, `eva-standard.md`, `kadett-standard.md`, `kadett-anzug-typ-k-1r.md`
  - one sentence each: `eva-bord-marser-helm.md`, `eva-bord-iin-helm.md`, `soldat-kommunikationsmodul.md`
- [x] `welt/geographie/noctis-labyrinthus.md`: brainstorm notes ("Was ist das? / Warum extrem passend:"), not finished text yet.

## 2. Open questions and unfinished sentences

- [ ] `welt/kraefte/ki.md:60`: "bis 30 Jahre später, **XYZ** passiert": the event that restarts the hatred of KI still needs to be decided.
- [ ] `welt/kraefte/voelker.md`
  - l.5 and l.21: species name **"Sechsfinger??"**: "das ändert sich wahrscheinlich". Decide on the final name (Feline / Marser?).
  - l.9: Luna names "polnisch **Kfyloon?**"
  - l.14: author note in the text: "<= ein nichtbekannter Fakt; da würde keiner draufkommen!"
  - l.43: sentence breaks off: "Daher hatten sie bereits kKo takt zu Gott [in Arbeit]"
  - l.56: "Zweibeinige Wesen, haben andere vierbeinige Terraner dabei ..." (Terraner section is a stub)
  - "Entspricht Polen / Brittanien": real-world comparisons. Should they appear on the public site?
- [ ] `welt/kraefte/gott.md`
  - l.54: list ends with `* ...`
  - l.58–61: "noch nicht definierten Zwischenfall mit einer Probe Gottes": wird getötet? flieht?
  - l.65–66: "Ginger und die Brombeeren – ist ds nich aktuell?", "was sagt die ki nand stattdessen?"
- [ ] `welt/geographie/brom.md`
  - l.23: Kiementräger: "… tötet die Person?????"
  - l.46: "das Brom kommt aus dem Bromdelta?, wird vertrieben von wem?"
- [ ] `welt/bromsal/bunker.md:108`: "manchmal fehlen Dinge – Schmuggel?"
- [ ] `welt/fauna.md`: several animals are marked as not yet defined:
  - Flittermolche: shape and colour (l.53)
  - Echsenschupps: size, colour, body shape, behaviour, livestock or wild? (l.63–69)
  - Streitschupps: behaviour (l.75)
- [ ] `rules/regeln.md:79`: **Charakter-Tod** breaks off: "Dramatische Rettungsaktionen sind natürlich auch super! Denn die ..." (rules gap: how do rescue attempts / 0 LP work?)
- [ ] `welt/bromsal/bauernhof-kropp.md:103`: "Später befindet sich dort etwas, das dort eigentlich nicht hingehört ..." (on purpose, or still to be decided?)
- [ ] `kadettschaft/ausruestung/index.md`: "Regulärer Bodentrupp-Anzug – Standard (Platzhalter)", "Elite (E) (Platzhalter / optional)"
- [ ] `technik/hr.md:21`: leftover half-sentence "… je nach auszuführender Arbeit und wie s" directly before the new text. Delete or finish it.

## 3. Consistency (canon terms)

- [ ] **WEL**: "Wehrertüchtigungslager" (5×: `index.md`, `kadettschaft/allgemein.md`, `npc/wehrerziehungslager.md`, `welt/bromsal/wel.md` 2×) vs. "Wehrertüchtigungslager" (10×, CLAUDE.md). Pick one.
- [ ] **Zephyr / Zephyr**: about 22× "Zephyr" and 8× "Zephyr". Pick one spelling.
- [ ] **Nand** (old main character / project name) still appears in the live pages: `npc/wehrerziehungslager.md`, `welt/quantenraum.md`, `welt/geographie/brom.md`, `welt/geschichte/zeitgeschehen.md`, `welt/kraefte/gott.md`, `welt/kraefte/raummolche.md`, `welt/kraefte/voelker.md`. Check whether Nand is still canon as an NPC or a leftover.
- [ ] Map files are named `karte-bruchsal-umgebung*.png` (real place name). Only the file names; optional.

## 4. Site structure (mkdocs)

- [ ] `mkdocs.yml:164`: the Archiv nav points to `_archive-ichbinnand/rules/schnellstarter.md`, which **does not exist**.
- [ ] Pages that are neither in the nav nor included anywhere:
  - `kadettschaft/ausruestung/index.md` (Ausrüstung overview with all the codes!)
  - `kadettschaft/lieder.md`
  - `kadettschaft/rangabzeichen.md`
  - `rules/quellen/mars-hymne-rot-gruen-blau.md`
  - `kadettschaft/ausruestung/anzuege/kadett-anzug-typ-k-1r.md`
  - (`impressum.md` is fine: linked from the footer)
- [ ] Broken image: `technik/verschiedenes.md:26` → `_images/modularfaust-farbe.png`. The file is `.jpeg`.
- [ ] Archive: `_archive-ichbinnand/abenteuer/03-stimme-aus-der-stille.md` has 3 broken `include-markdown` paths (`welt/karten/...`). Only matters if the archive is still built.

## 5. Small typos (sample)

- [ ] `kadettschaft/ausruestung/anzuege/kadett-lp-assistenz.md:56`: "tatus" → "Status"
- [ ] `welt/kraefte/voelker.md`: "worurch", "Dimensiosgefüge", "kKo takt"
- [ ] `welt/kraefte/gott.md`: "zu einen", "nocv", "Hott uninteressant", "ds nich"
- [ ] `welt/kraefte/ki.md`: "AUfgabe", "Sichrheit", "Parsönlichkeitsrechte"
- [ ] `welt/kraefte/raummolche.md:38`: "Ramolche umschwäremen"
- [ ] `welt/bromsal/bromsal.md`: "betseht"
- [ ] `kadettschaft/allgemein.md:39`: "Die Ausbildungen  findet"
- [ ] `welt/bromsal/granaten-fertigung.md`: "-**Werkzeugkoffer**" is missing the space after `-`, so it won't render as a list item

## 6. Canon conflicts found in the adventures (`_abenteuer/`)

Found while integrating the adventures into the dictionary – decide and then align all pages:

- [ ] **Furiermeister Kelv vs. Furiermeisterin Anda**: old drafts make Kelv the drill master; the Schnellstarter has Furiermeisterin Anda + Mechaniker Kelv. Dictionary now follows the PDF. Adventure 11 also writes "Kerv".
- [ ] **Bauer Kropp / "Orb Kropp" / "Krop Orb"**: three spellings for the farmer (and the cadet Orb). Is Orb Kropp's son?
- [ ] **WEL site**: "ehemaliger Lufthafen" (PDF) vs. "Alter Raumhafen" (adventures) – same place?
- [ ] **Moebbels / Möbbels / Möppels**: spelling; kids Friedel, Edda, Lotti, Kuno, Mina, Püppi vs. "Emma Moebbels (4)" in the short version.
- [ ] **Alma**: "Professorin Alma Ludwig Humbo" vs. "Alma Kranz" vs. "Ärztin Alma" – one person?
- [ ] **Founder of the Schwarzer Rüppelgurt**: "Lisa" (adventure 13) vs. "gegründet von einer KI" (`rules/charaktererstellung-rueppelgurt.md`).
- [ ] **Wilem**: officer "Wilem Raich" (12), old time-traveller "Soldat Wilem aus Bromsal" (20) and the "Zephyr-Wilem-Erinnerungs-Tempel" – related?
- [ ] **Zylle's pronouns** switch between er/sie in adventure 07 (dictionary uses "Gladiatorin").
- [ ] **Edible ferns**: `kultur/kueche.md` says ferns are NOT edible (safety rule), but city specialities in `welt/geographie/mars.md` use Farnfladen, Farntaschen, Farnspitzen, Farnkraut.
- [ ] **Flieder**: `fauna.md` "lamettaartig, zwitschernd" vs. adventure 08 "fleischfressende Raubspezies" (both now on the page).
- [ ] **Ornithopter wings**: 2 vs. 4 wings in different texts.
- [ ] **Bromsal temple windows**: adventure 11 names six windows ("Das erste Sehen" …), the temple material names six cycles ("Die Ferne Heimat" …); `material-grosser-tempel` labels the cycles as the temple in **Marsstadt**.
- [ ] **Solan**: had Heinlein's hobby/secret/quest copy-pasted – removed; Solan needs her own hobby/secret/quest.
