# Staubpfoten – das Rollenspiel

Ein deutschsprachiges Pen-&-Paper-Rollenspiel auf dem Mars, 2045.
Ihr spielt **Marser** – Katzenwesen auf zwei Beinen im Schutzanzug –, die zwangsweise in die
**MZ-Kadettschaft** des wahnsinnigen Marsianischen Zephyrs eingezogen werden. Irgendwann merkt
ihr, dass das alles kein Spiel ist.

- Regelwerk online: <https://regelwerk.staubpfoten.de>
- Repository: <https://github.com/hoochicken/staubpfoten>

## Inhalt

| Ordner | Inhalt |
|---|---|
| `dictionary/` | Regelwerk & Weltbeschreibung (MkDocs Material) – die maßgebliche Quelle |
| `_abenteuer/` | Abenteuer und Kampagne (`.odt` + Markdown) |
| `_schnellstarter/` | Schnellstarter-Heft (A5, Affinity) |
| `_trailer/` | Trailer: Einstellungsbilder, Musikprojekte |
| `lieder/` | Lieder und ABCjs-Notensatz-Editor |
| `_apps/` | Staubpfoten Dungeon Crawler (Web-App) |
| `_plugins-create/` | Eigene MkDocs-Plugins (Würfel, Galerie) |
| `NAND_MASTER_UEBERGABEPROMPT.md` | Verbindlicher Stil-Prompt für Bild-KIs |
| `CLAUDE.md` | Projektwissen für Claude Code; Skills unter `.claude/skills/` |

## Regelwerk lokal ansehen

~~~shell
cd dictionary
docker compose up          # http://localhost:8000
~~~

Ohne Docker:

~~~shell
py -m pip install mkdocs mkdocs-material mkdocs-include-markdown-plugin markdown-include
py -m mkdocs serve
~~~

Alternativ der PHP/Apache-Container im Hauptordner (`docker compose up`) – liefert
`dictionary/site` auf <http://127.0.0.1:9098> aus.

## Veröffentlichen (GitHub Pages)

~~~shell
git add .
git commit -m "feat (bereich) beschreibung"
git push
cd dictionary
mkdocs gh-deploy
~~~

Falls GitHub Pages die eigene Domain verliert: unter *Settings → Pages* die Custom Domain
`regelwerk.staubpfoten.de` neu eintragen (siehe `dictionary/documentation/CNAME`).

## Markdown einbinden

- Plugin: <https://github.com/mondeja/mkdocs-include-markdown-plugin>, konfiguriert in `mkdocs.yml`
- Relative Pfade: `{%include-markdown "../welt/karten/bromsal-und-umgebung.md" %}`
- Neue Seiten in `nav:` der `dictionary/mkdocs.yml` eintragen.

## Ideen

- Slides: <https://www.piwheels.org/project/mkdocs-slides/>

## Python / MkDocs einrichten (Dictionary bauen)

~~~shell
python get-pip.py
python.exe -m pip install --upgrade pip
pip --version
pip install mkdocs
# markdown_extensions:
#   - markdown_include.include
# markdown_include.include
pip install markdown-include
~~~

~~~shell
py get-pip.py
py -m pip install --upgrade pip
py -m pip --version
py -m pip install mkdocs
# markdown_extensions:
#   - markdown_include.include
# markdown_include.include
py -m pip install markdown-include
py -m pip install markdown-material
py -m pip install include-markdown
py -m mkdocs build
py -m mkdocs serve
~~~

Deploy aus PyCharm:

~~~shell
cd dictionary
# mkdocs gh-deploy -d dictionary
mkdocs gh-deploy
~~~
