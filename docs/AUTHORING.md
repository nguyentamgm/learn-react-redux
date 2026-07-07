# Authoring Guide

How the checkpoints are generated, and how to add or edit a stage.

## The single source of truth

Everything ships from `main`. You never hand-edit a checkpoint tag; you edit
`curriculum/` (and the shared shell files) and regenerate.

```
curriculum/
  stages.txt              # ordered list:  <id> | <title>
  stage-0/
    README.md             # orientation, copied to the checkpoint root
    PROBLEM.md            # the requirement
    PAIN.md               # the worksheet
    start/                # overlay: the app as the learner receives it
      src/App.jsx
    solution/             # overlay: the reference answer
      src/App.jsx
  stage-1/
    ...
```

Shared **shell files** (same for every checkpoint) live at the repo root and are
listed in `SHELL_FILES` inside `scripts/build-checkpoints.sh`:

```
package.json  vite.config.js  index.html  .gitignore  src/main.jsx  src/styles.css
```

> The root `src/App.jsx` is the *landing page* and is deliberately **not** a shell
> file — each stage supplies its own `src/App.jsx` via an overlay.

## How generation works (cumulative overlays)

Think of it as a layered filesystem. Starting from the shell, each stage layers
its `solution/` on top of the previous one, so any file a stage doesn't touch
persists automatically. For each stage the generator snapshots two trees:

```
stage-N-start    = (stage N-1 solution)  + stage-N/start/     + N's docs
stage-N-solution = (stage-N-start)        + stage-N/solution/  + N's docs
```

Commits are written with git plumbing (`write-tree` / `commit-tree`), so running
the generator never touches your working tree, index, HEAD, or branch.

## Add a new stage

1. Create `curriculum/stage-N/` with `README.md`, `PROBLEM.md`, `PAIN.md`.
2. Add `start/` (what the learner receives) and `solution/` (the reference).
   Only include the files this stage **changes** — everything else is inherited.
3. Append `N | Title` to `curriculum/stages.txt`.
4. `npm run build:checkpoints` and verify (see below).

### Conventions

- Every stage should provide all three docs (`README.md`, `PROBLEM.md`,
  `PAIN.md`) so nothing stale is inherited from the previous stage.
- Keep overlays minimal — the smaller the `solution/` overlay, the sharper the
  `git diff stage-N-start stage-N-solution` teaching moment.
- If a `start/` overlay is omitted, the stage starts exactly from the previous
  solution (fine when the learner edits existing files in place).

## Verify after changes

```bash
npm run build:checkpoints
git ls-tree -r --name-only stage-N-start        # sanity: no curriculum/ or scripts/
git worktree add /tmp/ck stage-N-solution
( cd /tmp/ck && npm install && npm run build )  # it builds standalone
git worktree remove /tmp/ck
```

CI runs this build check for every checkpoint on push.

## Known limitations

- **Overlays add or replace files; they don't delete.** If a later stage must
  *remove* a file that an earlier stage introduced, the generator needs a small
  extension (e.g. a per-overlay `.remove` list). Not needed yet — noted here so
  it isn't a surprise.
