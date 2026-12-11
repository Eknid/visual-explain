# Diagram selection guide

Pick the visual grammar that answers the question. These 54 categories are adapted
from [Diagram Design's type guide](https://github.com/cathrynlavery/diagram-design/blob/main/skills/diagram-design/SKILL.md)
(MIT); see its [gallery](https://cathrynlavery.github.io/diagram-design/) and linked
reference pages for additional examples and details. This is a selection guide, not
a claim that the kit contains 54 ready-made templates. Build the chosen grammar with
HTML/SVG when needed. Offline, the rules below and the local examples are sufficient.

## Systems, relationships and process

| Question / type | Essential encoding |
|---|---|
| Architecture | Components and connections grouped by real runtime or trust boundaries. |
| Architecture delta | Aligned before/after topologies; label added, removed and changed relations. |
| IT current-state | Existing systems grouped by department or phase; distinguish actual from planned. |
| Flowchart | Decisions as branches, with conditions on outgoing edges and reachable outcomes. |
| Sequence | Actors and lifelines across; time down; labeled calls and dashed returns, explicit branch guards. |
| State machine | States, initial/terminal markers and labeled transitions with events and guards. |
| ER / data model | Entities and relationships with cardinality and optionality. |
| Steps | Small ordered set of actions, each with a concise result. |
| Timeline | Events placed on a consistent time axis with dates. |
| Git graph | Commits on branches, merge parents and branch labels; avoid implying linear history. |
| Swimlane | Roles or systems in lanes, actions and handoffs across them. |
| Loop | Feedback cycle with a named relationship on each link; show the accumulated effect if relevant. |
| Nested | Containment expresses scope or ownership; distinguish it from a dependency. |
| Tree | One parent per child, hierarchy clear; use dependency graph for multiple parents. |
| Org chart | People or teams and reporting/ownership edges; label exceptional relations. |
| Layer stack | Ordered abstraction levels; label dependencies or allowed crossings. |
| High-level data stack | Data stack grouped by actual platform and deployment boundaries. |
| Process | Ordered stages and handoffs, including relevant inputs and outputs. |
| Medallion | Data tiers, transformations, quality and access rules; use actual layer names. |
| Data flow | Sources, transformations and stores with labeled data on links. |
| Data-platform integration | Sources, platform services and consumers with integration mechanisms. |
| Data-platform security matrix | Principals × resources; show permitted, denied and unknown explicitly. |
| Kanban | Work items by state; include WIP limits and blockers only when known. |
| User journey | Stages, user actions and evidence-backed pain points or sentiment. |
| Service blueprint | Journey aligned with frontstage, backstage and support actions; mark visibility boundary. |
| Deployment | Runtime nodes, artifacts, replicas, ports and network boundaries from evidence. |
| Dependency graph | Directed dependencies including fan-in and cycles; label direction. |
| UML class | Classes, operations, inheritance and composition with correct relationship notation. |
| Story map | User activities and tasks arranged by narrative order and release slices. |
| Database schema | Physical table columns, types, keys and constraints; connect FK columns to target columns. |
| SBGN | Species and processes as distinct node types; use appropriate biological notation. |
| Requirement traceability | Stable requirement, design and test IDs linked; expose missing links. |
| Event modeling | Commands, events and read models arranged in time; distinguish their roles. |
| Schedule network | Precedence and durations; identify critical path and float only when calculated. |
| Packet structure | Fields positioned and sized according to bit offsets and widths. |
| Procedure chart | Administrative operations, handoffs, inspections and delays with a defined symbol key. |

## Spatial, comparison and quantitative views

| Question / type | Essential encoding |
|---|---|
| Quadrant | Two named, directional axes and defensible item positions. |
| Radar / spider | Shared quantitative scales across axes; compare a small number of series. |
| Polar chart | Cyclic category angle and quantitative radius; label units and baseline. |
| Exploded axonometric | Parts separated along a consistent axis, with assembly order or alignment. |
| Axonometric plan | Site or floor in consistent projection with labeled rooms or areas. |
| Venn | Set membership and overlap; don't imply area represents quantity unless scaled. |
| Pyramid / funnel | Ordered levels or stages; distinguish hierarchy from numeric drop-off. |
| Bar chart | Common scale and zero baseline for lengths; include units. |
| Waterfall | Starting value, signed contributions, ending value; totals reconcile. |
| Treemap | Nested rectangles proportional to a stated additive measure. |
| Heatmap | Row/column labels, numerical values or key, ordered colour scale, missing distinct from zero. |
| Line chart | Consistent numeric/time axes; slopegraph, ridgeline or bump when appropriate. |
| Gantt | Tasks positioned by actual dates/durations; mark dependencies only when known. |
| Scatter plot | Two quantitative axes; bubble size, beeswarm or box-plot variants when appropriate. |
| Sankey | Band width proportional to quantity; reconcile splits and merges. |
| Fishbone | One observed effect with categorized, evidence-backed potential causes. |
| Wardley map | Value chain against evolution, with axes and component positions explained. |
| Unit grid | Equal units with a stated denominator; count units accurately. |

Also use **layer matrices** for layer × source and **BPMN** for operational handoffs
when their semantics fit. `example-static-types.html` shows original state-machine and
sequence examples. `kit.html` includes matrix, pipeline and BPMN primitives. For
upstream type-specific examples, open Diagram Design's `skills/diagram-design/assets/`
`example-<type>.html` and its `references/type-<type>.md`; the type guide above links
the exact names. Do not copy upstream example files without preserving their license.

Use a table when the relationship is simply a lookup. Prefer a static complete view;
animation is appropriate only when it reveals a meaningful transformation, as in
`example-row-merge.html`.
