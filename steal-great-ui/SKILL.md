---
name: steal-great-ui
description: >
  Get inspired before you design. Before building any screen, component, page or user flow,
  browse how great real products and design systems already solved it and steal the best
  ideas, instead of designing from your own head. Use whenever building or redesigning a UI,
  dashboard, landing page, settings page, onboarding, checkout, chat interface, or any user
  flow, or when the user says the UI looks bad, generic, "AI-looking", or wants it
  "Linear-level", polished, or well designed.
  context_cost: minimal ~400 words | skill_type: process
---

# Steal Great UI

What you design from your own head comes out generic. The best ideas already exist in real
products that thousands of designers iterated on. **Your job is to go find them first.**
Get inspired, then steal shamelessly: layouts, hierarchy, density, color, empty states,
interactions, microcopy, whole flows. The bar is Linear / Stripe / Vercel / Adobe level.

## Where to get inspired

**Astryx (Meta's design system)**: https://astryx.atmeta.com/
The favorite. Browse it for ideas even when the project doesn't use it.
- Templates (dashboards, tables, wizards, settings, login, AI chat, kanban, IDE, file explorer, galleries): https://astryx.atmeta.com/templates
- Components: https://astryx.atmeta.com/components
- Themes: https://astryx.atmeta.com/themes
- Playground: https://astryx.atmeta.com/playground
- MCP (free): `claude mcp add --transport http astryx https://astryx.atmeta.com/mcp`

**Mobbin**: https://mobbin.com
600k+ screens and flows from real shipped web and mobile apps. Use it to answer "how do the best apps do X?"
MCP: `https://api.mobbin.com/mcp` (paid plan). Use it if it's connected; otherwise browse.

**Refero**: https://refero.design
125k+ real product screens and 8k+ flows, searchable by pattern. MCP: https://doc.refero.design/mcp

**Page Flows**: https://pageflows.com
Recorded end-to-end user flows (onboarding, checkout, cancel subscription). Use it for flow
ideas: which steps there are, in what order, and what happens when something goes wrong.

## How to get inspired

1. **Name the pattern.** What is this, really? "Settings page", "filterable table",
   "onboarding", "empty state", "command palette", "AI chat".
2. **Look wide before you look deep.** Pull several references from more than one source,
   and favor products known for craft. Spend real effort here: this is the important part, not a formality.
3. **Collect the best ideas.** For each reference, note the one or two things it does
   unusually well, such as "Linear's dense rows with hover actions", "Astryx Filterable
   Table toolbar", or "Stripe's one-column checkout with inline validation". Show this list
   to the user.
4. **Combine and steal.** Build from the strongest ideas rather than averaging them. If your
   result looks worse than the references, go back and look again.

## Rules

- Steal ideas, patterns and structure. Don't copy logos, brand assets or proprietary copy.
- Steal flows, not just screens.
- If the user names a site they like (for example "the murmur website"), that's reference #1.
- For big UIs, send subagents to gather references in parallel.
