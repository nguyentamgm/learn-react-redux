# Stage 1 — Problem

## Requirement

Rebuild the exact Stage 0 app — counter + theme toggle + a theme label — but in
React, using `useState`.

## Constraints

- **Never touch the DOM directly.** Describe the UI as a function of state and let
  React render it.
- All state stays **local** to this one component.

## Your job

1. Recreate the counter and the theme toggle with `useState`.
2. Read `theme` in *every* place that displays it (the box AND the label). Confirm
   the Stage 0 bug is now impossible — you can't forget to update a node, because
   there are no nodes to update by hand.

## What to watch for

This is the sweet spot — enjoy it. Then push on the boundary: imagine a *second,
separate* component that also needs to know the theme (a header, a footer, a
settings summary elsewhere). Try to share the value with it using only local
`useState`. When you find you **can't**, you've hit the pain of Stage 1. Write it
in `PAIN.md`.
