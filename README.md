# Innovation Atlas

A startup-validation dashboard, built from the Figma design at
`figma.com/file/vE7pbOoAofh4ejSi3iDvH4`. This first pass implements the
**Validate** stage screen: gate criteria, demand evidence, and the AI
Companion panel for a studio ("Fish Planner") moving through a
Discover → Validate → Launch → Scale journey.

## Stack

React + TypeScript + Vite + Tailwind CSS. No backend yet — all studio
content in `src/data/fishPlanner.ts` is mock data matching the design.
Sidebar links other than "Validate" are visually present but not wired to
routes, since only the Validate screen is designed so far.

## Getting started

```sh
npm install
npm run dev
```

## Project structure

```
src/
  components/
    ui/         design-system primitives (Button, Tag, NavItem, GateCard, ...)
    layout/     Sidebar, TopBar, CompanionPanel
    validate/   the Validate stage's sections
  data/         mock studio content
  assets/       hand-built icon components
```
