# Stage 0 — State without a framework

**You are on `stage-0-start`.** Welcome. This is where the whole journey begins.

## The loop for every stage

1. Read `PROBLEM.md` — the requirement. **Don't look ahead at other stages.**
2. Build it with only the tools this stage allows.
3. Grow it until it *hurts*. Write what broke, in your own words, in `PAIN.md`.
4. Self-check: compare your work to the reference solution.
   ```bash
   git diff my-stage-0 stage-0-solution
   ```

## Run it

```bash
npm install
npm run dev
```

## Goal in one line

Feel that keeping the screen in sync with your data **by hand** does not scale —
so that React's "UI = f(state)" lands as relief in Stage 1.
