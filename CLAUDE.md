# CLAUDE.md – Staubpfoten

Staubpfoten ("dust paws") is a German-language tabletop RPG set on Mars (year 2045).
Players are **Marser**: anthropomorphic cat people (Felinen) in protective suits. The mad
ruler **Marsianischer Zephyr** has started a war; the player characters are children forced
into the **MZ-Kadettschaft** (a military youth camp, the *Wehrertüchtigungslager / WEL*) near
the city **Bromsal**. Tone: warm, hand-drawn retro sci-fi on the surface, slowly turning
into the realisation that "this is not a game". Every character has a disability or
limitation that shapes play.

Author/maintainer: hoochicken. Rulebook site: https://regelwerk.staubpfoten.de

## Language

- All game content (rules, world, adventures, songs, image prompts' scene descriptions) is **German**.
- The user often talks to Claude in English. Answer in the language the user writes in;
  write content files in German unless told otherwise.
- Keep established in-world terms exactly as spelled (Marser, Kadett, Strämmling, Rüppelgurt,
  Hebroboto/HR, Leichtatmer, Brom, Bromsal, WEL, Zephyr/Zephyr, Lyra 7 …). Look them up in
  `dictionary/documentation/` before inventing anything.

## Repository map

| Path | What it is |
|---|---|
| `dictionary/` | **Canonical source of truth.** MkDocs-Material site (`mkdocs.yml`, `docs_dir: documentation`). Rules, world, NPCs, tech, culture. |
| `dictionary/documentation/` | Markdown content: `rules/`, `kadettschaft/`, `welt/`, `technik/`, `npc/`, `kultur/`, `abenteuer/`, `assets/` |
| `_abenteuer/` | Adventure drafts (`.odt` originals + `markdown/` versions), campaign outline in `abenteuer.md` |
| `_schnellstarter/` | Quickstart booklet (Affinity `.af`, A5 print) |
| `_trailer/` | Trailer projects: shot images (numbered `NNN-description.png`), Ableton projects |
| `_images/` | Loose screenshots, maps, scans |
| `lieder/` | Songs + an ABCjs/Vite music editor (Docker) |
| `_apps/staubpfoten-dungeon-crawler/` | Separate web game (own docs in `.atoms/`) |
| `_plugins-create/` | Custom MkDocs plugins (dice, product gallery) |
| `NAND_MASTER_UEBERGABEPROMPT.md` | **Binding master prompt for image AIs** (style, colours, suit/helmet/filter construction, backgrounds, resolution). NAND = former project name. |
| `index.php` | Old timeline generator (legacy) |

## Visual canon (summary – full rules in `NAND_MASTER_UEBERGABEPROMPT.md`)

- Style: retro-technical, hand-drawn-looking handbook illustration; matte, no gloss, no cinematic drama (for handbook images).
- Palette: ochre, dust yellow, Mars orange/rust, terracotta, muted brown, warm grey, matte comet silver.
  Nature exceptions: coral-red soil, **blue/azure grass**, blue-green ferns, **muted green sky**.
- Marser have real cat heads (no human faces, no mascot eyes). Standard cadet: one-piece
  Mars-orange suit, **spherical glass helmet enclosing both ears**, neck ring, **one** filter
  box centred under the snout. No radio – cadets communicate by sign language outside safe zones.
- Special suits (EVA, pilot, diving, armour …) only when explicitly asked.

When writing prompts for image/video AIs, always respect these rules and reference the
master prompt rather than restating it inconsistently.

## Working with the docs site

```shell
cd dictionary
docker compose up            # serves on http://localhost:8000
# or: py -m mkdocs serve
mkdocs gh-deploy             # publish (GitHub Pages)
```

New pages must be added to `nav:` in `dictionary/mkdocs.yml`. Includes use
`{%include-markdown "../path.md" %}` (relative paths).

## Conventions

- Shot/image files: `NNN-short-description.png`, numbered in steps of 5 or 10 so inserts fit.
- Do not touch binary originals (`.odt`, `.xcf`, `.af`, `.als`) – treat them as read-only.
- Line endings: the repo is edited from Windows and WSL; `git status` often shows every file
  as modified because of CRLF/LF or file-mode noise only. Check `git diff --ignore-cr-at-eol --stat`
  before assuming real changes, and do not "fix" line endings unasked.
- Commit only when asked. Commit style: `feat (area) description`, e.g. `feat (lieder) kadettenlied`.

## Skills

Project skills live in `.claude/skills/<name>/SKILL.md` (see `.claude/skills/README.md`).
