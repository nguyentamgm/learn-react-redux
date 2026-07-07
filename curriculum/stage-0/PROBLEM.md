# Stage 0 — Problem

## Requirement

Build a page with two independent pieces of state:

1. A **counter** with `+` and `−` buttons.
2. A **light/dark theme toggle** that changes a preview box, **and** a text label
   that says which theme is currently active.

## Constraints

- **No framework state.** No `useState`, no reducer, nothing. Hold state in plain
  variables and update the DOM yourself.
- You may only change the screen by directly touching DOM nodes.

## Your job

Get it working. Then grow it slightly — add the theme *label* that must also
reflect the current theme. Keep every part of the screen correct **by hand**.

## What to watch for

Every time state changes, ask: *which parts of the DOM depend on this value, and
did I remember to update all of them?* When the answer becomes "I forgot one,"
you have found the pain of Stage 0. Write it in `PAIN.md`.

> The provided solution leaves a real bug in on purpose: toggle the theme and
> watch the label. Find it, then explain in `PAIN.md` why this class of bug keeps
> happening.
