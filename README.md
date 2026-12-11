# visual-explain

A Claude Code plugin that answers "explain X" with **one self-contained HTML page of
diagrams** instead of a wall of text. Motion is reserved for meaningful changes,
such as rows joining, filtering, or reorganizing. Optionally, it adds rendered
explainer films made with [3b1b manim](https://github.com/3b1b/manim) (`manimgl`).

| Piece                  | What it is                                                             |
|------------------------|------------------------------------------------------------------------|
| `visual-explain` skill | How to research, lay out, animate (SVG + JS) and verify the page       |
| `reference/kit.html`   | The visual language: CSS + JS kit and five worked figures (incl. BPMN) |
| `tools/ve-check`       | Script syntax, kit layout report, light/dark/phone screenshots         |
| `manim/` toolkit       | `ve-manim` CLI, house-style scene template, film player, playbook      |
| SessionStart hook      | Installs the manim renderer in the background, once                    |
| Worked examples        | Static state and sequence diagrams, a row-level join animation, the kit, and Manim examples |
| Diagram selection      | `reference/diagram-types.md` covers 54 diagram categories and links to examples |

**Static by default.** Arrows already show a route, so the plugin does not add a
step player just to highlight it. Motion shows how actual objects or data change.
[See the static examples](skills/visual-explain/reference/example-static-types.html)
and [the animated row join](skills/visual-explain/reference/example-row-merge.html).
Rendered Manim films are opt-in: request Manim, 3b1b, or a rendered video.

The diagram selection guide was informed by [Diagram Design](https://github.com/cathrynlavery/diagram-design)
(MIT). Visual Explain retains its own visual style, source verification, and motion policy.

## Install (local, nothing published)

```bash
claude plugin marketplace add ~/Codes/visual-explain-plugin
claude plugin install visual-explain@visual-explain-local
```

Or inside Claude Code: `/plugin marketplace add ~/Codes/visual-explain-plugin`, then
`/plugin install visual-explain@visual-explain-local`.

At the **first session start**, the hook installs the renderer in the background (about
1–2 min, ~500 MB) into the plugin's data directory, `~/.claude/plugins/data/<id>/`:

- `ve-manim-venv/`: an isolated venv with `manimgl==1.7.2`, `imageio-ffmpeg` (a bundled
  ffmpeg, so no Homebrew or apt needed) and `setuptools<81` (manimgl still imports
  `pkg_resources`)
- `install.log`: progress and the result of a headless render check

The venv is built with `uv` when it's available (uv can also download a Python),
otherwise with a local Python 3.9–3.13. Uninstalling the plugin deletes the data directory.

Opt out of the automatic install with `VE_AUTO_INSTALL=0` in your environment. Claude
will then ask before running `ve-manim install` the first time you want films.

> If you also have the skill as a plain user skill (`~/.claude/skills/visual-explain`),
> remove that copy after installing the plugin so there's only one `visual-explain`.

## Use

```text
/visual-explain:visual-explain how does the ingestion pipeline in this repo work
/visual-explain:visual-explain https://example.com/some-paper with manim films
```

Plain requests also trigger it: "explain me X", "show me how Y works".

## `ve-manim`

The skill drives this; you can run it by hand too
(`~/.claude/plugins/cache/…/skills/visual-explain/manim/ve-manim`, or from this repo):

| Command                                       | Does                                                 |
|-----------------------------------------------|------------------------------------------------------|
| `ve-manim status` / `doctor`                  | readiness / full report (venv, ffmpeg, LaTeX, fonts) |
| `ve-manim install [--background] [--force]`   | (re)install the renderer                             |
| `ve-manim new <dir>`                          | scaffold `<dir>/scenes/` from the template           |
| `ve-manim render <dir> <file.py> [Scene] [--hd]` | headless render (480p draft by default)           |
| `ve-manim sheet <dir> <Scene>`                | one contact-sheet PNG of 6 frames for review         |
| `ve-manim frames <dir> <Scene> 3.5,12`        | single frames                                        |
| `ve-manim embed page.html index.html [--external]` | inline the films (base64) into one HTML file    |

Environment: `VE_DATA` (data dir override), `VE_MANIMGL_SPEC` (pip spec),
`VE_PYTHON` (uv Python version, default 3.11), `VE_WRAP` (e.g. `xvfb-run -a` on
headless Linux), `VE_FONT_SANS` / `VE_FONT_MONO`, `VE_AUTO_INSTALL=0`.

## Requirements

macOS or Linux with bash. Apple Silicon and Intel Macs work out of the box. Linux
needs an OpenGL context: on a headless box install `xvfb` and set `VE_WRAP='xvfb-run -a'`.
LaTeX is optional; without it, avoid `Tex`/`Brace` (the playbook says how). Windows is
not supported.

## Develop

```bash
claude plugin validate .        # manifest + marketplace
tests/check.sh                  # static checks: bash -n, py_compile, JSON
tests/smoke.sh                  # end to end: install → new → render → sheet → embed (temp dir)
claude --plugin-dir .           # try the plugin without installing it
```

Layout:

```text
.claude-plugin/plugin.json        manifest
.claude-plugin/marketplace.json   local marketplace (source "./")
hooks/hooks.json                  SessionStart → scripts/ensure-manim.sh
skills/visual-explain/SKILL.md    the skill
skills/visual-explain/reference/  diagram-types.md, static and row-merge examples, kit.html
skills/visual-explain/tools/      ve-check
skills/visual-explain/manim/      MANIM.md playbook, ve-manim, install.sh, vetools.py,
                                  template/, film-player.html, examples/
tests/                            check.sh, smoke.sh
```
