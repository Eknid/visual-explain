---
name: visual-explain
description: Use when the user asks to explain, show, walk through or help them understand something visually — a project, codebase, architecture, system, pipeline, workflow, data flow, paper, concept or process. Produce a self-contained HTML page with clear, mostly static diagrams; animate meaningful transformations when requested or when they materially improve understanding. Rendered 3b1b manim films are opt-in.
user-invocable: true
argument-hint: <what to explain — a repo, a component, a flow, a paper, a concept> [with manim films]
---

# Visual Explain

The user learns from pictures. Produce a self-contained HTML page with clear visual
explanations and few words. Choose the simplest view that explains each point; a
complete static diagram is the default. Do not force a fixed number of views or an
animated replay into every page.

## 1. Research before drawing

Read the relevant source material: documentation, entry points, implementation,
configuration, and tests, or the full paper/article. For each element establish what it
is, its actual relationship to other elements, and where/how it runs when relevant.
Use real identifiers and cite the source near factual claims. Never invent components,
behaviour, quantities, or infrastructure. Mark unknowns and label illustrative data.

## 2. Choose the visual grammar

Read `reference/diagram-types.md` and select the diagram for the question, not the
other way around. The catalog covers the 54 categories in Diagram Design, as well as
Visual Explain's matrix and BPMN. It includes selection rules, type-specific semantics,
and links to upstream examples. Use a table or short text when a diagram adds nothing.
Combine views only when each teaches a distinct point. For complex subjects split an
overview and focused details; don't discard source facts just to meet a node limit.

Use `reference/kit.html` as a source of reusable styles, grid layout and connector
mechanics, not a restriction to its five examples. Static figures need no `data-replay`,
controls, travelling tokens, or step highlighting. The kit's older replay examples
illustrate API mechanics only and are not a model for choosing motion. For a grammar
that the kit does not support, implement a suitable HTML/SVG figure using the same
visual language; custom layout and custom SVG/JS are allowed. Preserve responsive and
accessibility requirements below. See `reference/example-row-merge.html` for a worked
transformation and `reference/example-static-types.html` for static diagrams.

### Visual language

- Quiet, schematic layout: near-white or near-black background, thin slate outlines,
  restrained radius, sans titles and mono for real technical identifiers. No emoji in
  diagrams, decorative gradients, or one arbitrary colour per component.
- Colour encodes meaning: blue fill for new/starting items, dashed blue for modified,
  grey dotted for links/aliases, grey dashed for optional/off-path, amber for a current
  event when needed. Label meanings and include a legend when encodings are not obvious.
- Arrange meaningful rows, columns, lanes, and boundaries on a grid; vary shapes and
  hierarchy where the diagram grammar requires it. Route connectors clearly with
  distinct attachment points; don't cross unrelated boxes or overlay labels on lines.
- Remove redundant nodes, arrows, and repeated views. Treat about 9 nodes and 12 edges
  as a review prompt, not a hard cap; split dense figures when that improves clarity.

### BPMN

For multi-actor operational processes use a correct BPMN subset when it helps: pools
for participants, lanes for roles, events, tasks, gateways, sequence flows within a
pool, message flows between pools, and data associations. Label branch conditions.
Use appropriate joins and reachable end events; don't apply BPMN to code structure or
data lineage by default.

## 3. Decide whether motion teaches anything

**Static first.** A state machine, architecture, sequence, or process normally needs
no animation: arrows, position, and labels already show relationships and order.
Do not add Next buttons, glowing arrows, travelling dots, progressive highlighting,
or autoplay merely to repeat a flow. This applies even when animation is requested:
find a real change to animate; if none exists, explain briefly and deliver the static
view. A request to animate does not by itself authorize a rendered Manim film.

Use animation when it shows a change a static picture cannot explain as clearly:
objects moving and retaining identity, rows joining or being filtered, data being
reordered or compacted, a quantity accumulating, a shape or representation morphing,
or a mathematical construction evolving. A selected real scenario can accompany a
static state diagram when it exposes changing data or effects beyond state labels.

Before building, make a short storyboard: initial objects and values → meaningful
intermediate changes → final objects and values. Specify what persists, merges,
splits, disappears, or changes and why. If the storyboard only highlights nodes or
arrows in order, use a static diagram instead. Use source-backed rules; explicitly
label illustrative inputs. For file merging, distinguish joins from deduplication and
filtering; animate individual rows into the resulting file and account for every input
and output row. Don't imply rows are removed or combined unless the actual operation
does so.

For inline motion, build a small purpose-made SVG/HTML + JS animation that actually
moves or transforms the relevant objects. Use `reference/example-row-merge.html` as a
starting point, not the kit's route-highlighting player. A replay is optional only
for a meaningful transformation; Play/Pause/Replay or a scrubber may help, but no
Next-button walkthrough is required. Start paused; don't autoplay on scroll. Keep a
complete labelled before/after or equivalent static alternative visible without JS,
in print, and with `prefers-reduced-motion: reduce`; controls must be keyboard
accessible, have names and visible focus, and be scoped to their figure. Avoid motion
that is decorative or that obscures a fact.

## 4. Manim films: explicitly requested only

When the user asks for manim, 3b1b, or a rendered video, read `manim/MANIM.md` and
follow it. Such a request authorizes films, not an installer that requires separate
permission under the environment's rules. Prefer Manim for object transformations,
data operations and mathematical evolution; never render a film of highlighted
arrows merely to show a route. Otherwise use static diagrams or inline motion as
appropriate. Do not initiate films on your own.

## 5. Build and verify

- Create one self-contained `.html` file, inline CSS/JS and no network requests. Manim
  films may be embedded by `ve-manim embed` or external if requested. Use system fonts.
- Use readable labels, meaningful colours and a legend as needed. SVGs need accessible
  names (`<title>`/`<desc>` with `role="img"`), and controls need keyboard access.
  Include a text equivalent for non-visual readers where the visual carries detail.
- Keep diagrams complete in the default view; avoid hiding essential facts behind
  interaction. Let wide figures scroll inside their own container, never the whole page.
- Run `tools/ve-check page.html`: it checks inline JS and, when available, captures
  light/dark/phone screenshots and reports kit layout issues. Custom SVG/JS isn't fully
  covered by the kit's geometry checks: inspect actual rendering, connectors, labels,
  keyboard controls, print, no-JS and reduced-motion behavior manually. Fix issues.
- For a transformation, check each input/output and intermediate state against its
  rules and test playback, pause/replay and end state. For films, review contact sheets
  and, when possible, actual playback. Disclose what you could not verify.
- Verify source claims once more. Save to the requested location or scratchpad, open it
  for the user when possible, and summarize the important findings and limitations.
  Apply corrections consistently to all views of the same concept.
