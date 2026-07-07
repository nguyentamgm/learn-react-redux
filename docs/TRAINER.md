# Trainer's Guide

How to run this repo as a workshop, and how the pieces fit.

## Mental model

- **`main`** is the *authoring source*, not an exercise. It holds `curriculum/`,
  the generator, docs, and a landing page. Running it (`npm run dev`) shows a
  "pick a stage" screen.
- **Checkpoint tags** (`stage-N-start`, `stage-N-solution`, `complete`) are frozen
  snapshots *generated* from `curriculum/`. These are what learners check out.
- **Learner branches** (`my-stage-N`) are where each person does their work,
  branched off a `-start` tag. The tags are never touched by learners.

```
main (source) ──build:checkpoints──▶ stage-0-start ─▶ stage-0-solution
                                          │                 ≡
                                          │           stage-1-start ─▶ stage-1-solution ─▶ complete
                                          ▼
                              learner: my-stage-0 (their work)
```

## First-time setup (once, by you)

```bash
npm install
npm run build:checkpoints     # create the stage-* tags locally
git push --tags               # publish them so learners can fetch
```

If you change curriculum content later, re-run `build:checkpoints` and
`git push --tags --force` (tags move to the new commits).

## What a learner does

```bash
git clone <repo> && cd learn-react-redux
git fetch --tags
./scripts/stage.sh 0          # -> creates my-stage-0 from stage-0-start
npm install && npm run dev
# ...build it, grow it, fill in PAIN.md...
git diff my-stage-0 stage-0-solution   # self-check against the reference
./scripts/stage.sh 1          # move on when ready
```

Peeking at a reference without committing to it:

```bash
./scripts/stage.sh 1 solution   # detached HEAD at stage-1-solution
git switch -                    # back to where you were
```

## Running it as a live session

- **Compare side by side:** `git worktree add ../peek stage-1-solution` lets you
  open the reference next to a learner's branch without switching.
- **Teach from the diff:** the single most useful asset is
  `git diff stage-N-start stage-N-solution`. Walk it line by line — that diff *is*
  the lesson. On GitHub you can open it as a PR (`stage-N-start` ← `stage-N-solution`).
- **Keep the pain honest:** don't reveal the next stage. Because future stages
  don't exist in a `-start` tree, there's nothing to spoil.

## Health check

`npm run build:checkpoints` is safe to run anytime — it only writes commit objects
and moves tags; it never touches your working tree, index, or current branch. CI
(`.github/workflows/checkpoints.yml`) builds every checkpoint on push so a stage
can't silently rot.

## Adding or editing stages

See [AUTHORING.md](./AUTHORING.md).
