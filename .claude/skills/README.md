# Staubpfoten – Claude Code Skills

Jeder Skill ist ein eigener Ordner mit einer `SKILL.md`:

```text
.claude/skills/
└── <skill-name>/
    ├── SKILL.md        # Frontmatter (name, description) + Anleitung
    └── ...             # optionale Vorlagen, Beispiele, Skripte
```

Minimales `SKILL.md`:

```markdown
---
name: skill-name
description: Wann Claude diesen Skill benutzen soll (ein Satz, konkrete Auslöser).
---

# Anleitung
...
```

Aufruf in Claude Code: `/skill-name` oder automatisch, wenn die Beschreibung passt.

## Geplante Skills

- `trailer-shot` – Bildprompt (ChatGPT) + Animationsprompt (Video-KI) für eine Trailer-Einstellung
- `trailer-music` – Musikprompt für die Musik-KI
