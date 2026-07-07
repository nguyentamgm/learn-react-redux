# Stage 1 — Local state (useState)

**You are on `stage-1-start`.** You begin from the finished Stage 0 app.

## The loop

1. Read `PROBLEM.md`.
2. Build it with only the tools introduced so far (now including `useState`).
3. Grow it until it hurts. Write `PAIN.md`.
4. Self-check:
   ```bash
   git diff my-stage-1 stage-1-solution
   ```

## Run it

```bash
npm install
npm run dev
```

## Goal in one line

Enjoy the sweet spot of local state — then feel it break the instant a *second,
separate* component needs the same value. That pain sets up Stage 2 (lift state
up).
