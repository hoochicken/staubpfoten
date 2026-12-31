# CLAUDE.md – dictionary (Staubpfoten-Regelwerk)

This folder is the **canonical rulebook / world wiki** of Staubpfoten, built with MkDocs-Material
and published at https://regelwerk.staubpfoten.de. Project-wide context (world, tone, visual canon,
repo map) is in the root `../CLAUDE.md` – read that too.

## Build & preview

```shell
docker compose up              # http://localhost:8000 (mkdocs serve, live reload)
mkdocs build                   # output in site/ (git-ignored, never edit site/ by hand)
mkdocs gh-deploy               # publish
```

MkDocs is usually **not** installed in WSL – use Docker. `README.md` and `tasks.py` are leftovers
from the mkdocs-material boilerplate, not project docs.

- `mkdocs.yml` – main config, `docs_dir: documentation`
- `mkdocs-archive.yml` – config variant that includes the old archive
- `overrides/` – theme overrides (Material `custom_dir`)
- `TODO.md` – open content todos (keep it updated when you close or find items)

## Content layout (`documentation/`)

| Folder | Content |
|---|---|
| `rules/` | Rules: `rollenspiel.md`, `charaktererstellung.md` (Marser), `charaktererstellung-ki.md`, `charaktererstellung-rueppelgurt.md`, `regeln.md` (Proben, Kampf, Charakter-Tod) |
| `kadettschaft/` | MZ-Kadettschaft, Ausrüstung (suits, helmets, filters), Rangabzeichen |
| `welt/` | Geography, Bromsal + WEL, history, fauna/flora, Kräfte (KI, Gott, Völker …) |
| `technik/`, `kultur/`, `npc/` | Tech, culture (incl. HR-Gladiatoren-Karten), NPCs |
| `abenteuer/` | Schnellstarter, Kampagne, Solo-RPG, Apps |
| `_downloads/` | PDFs offered for download (Charakterbögen) |
| `_archive-ichbinnand/` | Old "Ich bin Nand" version – **archive, do not edit or extend** |
| `_skizzen/` | Sketches |

## Rules canon

- The **Schnellstarter PDF** (`../_schnellstarter/pdf/`) is the reference for the core rules.
  `rules/*.md` must not contradict it. Material that only exists on the site (extra
  Fähigkeiten/Einschränkungen, Questen, Stufenanstieg) is fine, marked as
  "nicht im Schnellstarter enthalten" where it sits next to PDF tables.
- Key values: Alter 1W6+6 · Lebenspunkte 2W6+5 · 15 Punkte auf 6 Grundeigenschaften (je 1–5) ·
  **genau 3 Fähigkeiten** (also for KI characters) · mind. 3 Einschränkungen mit mind. gleicher
  Punktsumme · Probe: 1W6 ≤ Wert, 1 gelingt immer, 6 = Fehlschlag + Nachwurf, Doppelsechs =
  Katastrophe · 0 LP = bewusstlos, Rettung in 3 Runden (KL/GE) · 2 Gladiatorenkarten per 1W20.
- If a rule changes, update all rule pages consistently (Marser, KI, Rüppelgurt).

## Writing style (German content)

- **"ss" instead of "ß"** (Spass, draussen, heisst, grösste).
- **Generic masculine, no gender star**: "Spieler", "der Meister" (not "Spieler*innen", "Meister*in").
- Canon spellings: **Zephyr** (not Zephir), **Wehrertüchtigungslager (WEL)**, Hebroboto/HR, Marser,
  Gladiators **Skorr** and **Zylle** (not Scorr/Zyle).
- The underground KI facility is always **TÖLVA** – never "VALIS"/"Vallis" (legal reasons),
  even though old adventure drafts use that name.
- Dice notation: `1W6`, `2W6`, `½W6`, `1W20`.

## Markdown conventions

- Every new page must be added to `nav:` in `mkdocs.yml`; otherwise it is an orphan.
- Includes: `{%include-markdown "./relative/path.md" %}` (paths relative to the including file).
  Suit pages under `kadettschaft/ausruestung/anzuege/` are snippets included into `anzuege.md`.
- Images live in `_images/` next to the page. Absolute paths (`/welt/_images/...`) resolve from
  `documentation/`. `_images%2Ffile.png` (URL-encoded slash) is used in places and works.
- Custom blocks (plugins in `../_plugins-create/`):
  - `::: carousel` … image lines … `:::`
  - `::: dice eigenschaft="…" wert="4"` / `:::`
- `attr_list` + `md_in_html` are on: buttons as `[Text](url){ .md-button .md-button--primary }`.
- **No emoji/icon extension** – `:material-…:` shortcodes do not render; use plain Unicode emoji.
- Placeholder markers in use: `[in Arbeit]`. Download links destined for another webspace use `XXXXX` as href.

## Line endings

Files are edited from Windows and WSL. Don't mass-convert line endings; check real changes with
`git diff --ignore-cr-at-eol`.
