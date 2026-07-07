#!/usr/bin/env bash
#
# build-checkpoints.sh — generate the per-stage git tags from curriculum/.
#
# Single source of truth: you edit curriculum/ (+ the shell files listed below)
# on `main`, run this, and it (re)creates the immutable checkpoint tags:
#
#     stage-0-start   stage-0-solution
#     stage-1-start   stage-1-solution   ...   complete
#
# How it works: each checkpoint is a CUMULATIVE overlay. Starting from the shell
# files, we layer each stage's solution on top of the previous, so a file a stage
# doesn't touch simply persists. For every stage we snapshot two trees:
#
#     start    = (previous solution)          + this stage's start/ overlay
#     solution = (start)                       + this stage's solution/ overlay
#
# Commits are written with plumbing (write-tree / commit-tree), so this NEVER
# touches your working tree, index, HEAD, or current branch. It only creates new
# commit objects and moves tags. Safe to run anytime, on any branch.
#
# See docs/AUTHORING.md for the authoring model and its limitations.

set -euo pipefail

ROOT="$(git rev-parse --show-toplevel)"
GITDIR="$(git rev-parse --absolute-git-dir)"
CURR="$ROOT/curriculum"
STAGES_FILE="$CURR/stages.txt"

# Files copied into every checkpoint from the repo shell (single source of truth).
# The landing-page src/App.jsx is intentionally NOT here — each stage supplies it.
SHELL_FILES=(
  package.json
  vite.config.js
  index.html
  .gitignore
  src/main.jsx
  src/styles.css
)

command -v git >/dev/null || { echo "git not found"; exit 1; }
[[ -f "$STAGES_FILE" ]] || { echo "missing $STAGES_FILE"; exit 1; }

STAGING="$(mktemp -d)"
trap 'rm -rf "$STAGING"' EXIT

# --- seed staging with the shell files ---
for f in "${SHELL_FILES[@]}"; do
  [[ -f "$ROOT/$f" ]] || { echo "shell file missing: $f"; exit 1; }
  mkdir -p "$STAGING/$(dirname "$f")"
  cp "$ROOT/$f" "$STAGING/$f"
done

# snapshot <message> <parent-or-empty>  -> prints the new commit sha
snapshot() {
  local msg="$1" parent="${2:-}" idx tree commit
  idx="$(mktemp -u)"
  GIT_INDEX_FILE="$idx" git --git-dir="$GITDIR" --work-tree="$STAGING" add -A
  tree="$(GIT_INDEX_FILE="$idx" git --git-dir="$GITDIR" write-tree)"
  rm -f "$idx"
  if [[ -n "$parent" ]]; then
    commit="$(git --git-dir="$GITDIR" commit-tree "$tree" -p "$parent" -m "$msg")"
  else
    commit="$(git --git-dir="$GITDIR" commit-tree "$tree" -m "$msg")"
  fi
  printf '%s' "$commit"
}

# overlay a directory onto staging (no-op if the dir is absent)
apply_overlay() {
  local dir="$1"
  [[ -d "$dir" ]] && cp -R "$dir/." "$STAGING/"
  return 0
}

# copy this stage's docs to the checkpoint root
place_docs() {
  local dir="$1" doc
  for doc in README.md PROBLEM.md PAIN.md; do
    [[ -f "$dir/$doc" ]] && cp "$dir/$doc" "$STAGING/$doc"
  done
  return 0
}

prev_solution=""
created=()

while IFS='|' read -r id title; do
  id="${id//[[:space:]]/}"
  [[ -z "$id" || "${id:0:1}" == "#" ]] && continue
  title="$(printf '%s' "$title" | sed 's/^ *//; s/ *$//')"
  sdir="$CURR/stage-$id"
  [[ -d "$sdir" ]] || { echo "missing stage dir: $sdir"; exit 1; }

  # ---- START ----
  apply_overlay "$sdir/start"
  place_docs "$sdir"
  start_commit="$(snapshot "checkpoint: stage $id start — $title" "$prev_solution")"
  git --git-dir="$GITDIR" tag -f "stage-$id-start" "$start_commit" >/dev/null
  created+=("stage-$id-start")

  # ---- SOLUTION ----
  apply_overlay "$sdir/solution"
  place_docs "$sdir"
  solution_commit="$(snapshot "checkpoint: stage $id solution — $title" "$start_commit")"
  git --git-dir="$GITDIR" tag -f "stage-$id-solution" "$solution_commit" >/dev/null
  created+=("stage-$id-solution")

  prev_solution="$solution_commit"
done < "$STAGES_FILE"

# convenience tag pointing at the final solution (the whole app, latest stage)
if [[ -n "$prev_solution" ]]; then
  git --git-dir="$GITDIR" tag -f "complete" "$prev_solution" >/dev/null
  created+=("complete")
fi

echo "Regenerated ${#created[@]} checkpoint tag(s):"
printf '  %s\n' "${created[@]}"
echo
echo "Start a stage with:  ./scripts/stage.sh <id>"
echo "Push tags with:      git push --tags --force"
