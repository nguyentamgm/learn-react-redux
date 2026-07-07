#!/usr/bin/env bash
#
# stage.sh — start (or resume) a stage as a learner.
#
#   ./scripts/stage.sh 1            # begin Stage 1 from stage-1-start
#   ./scripts/stage.sh 1 solution   # inspect the reference solution instead
#
# Creates/switches to a personal work branch `my-stage-<id>` off the frozen tag,
# so the curriculum tags are never disturbed. Refuses to run with a dirty tree.

set -euo pipefail

id="${1:-}"
kind="${2:-start}"

if [[ -z "$id" ]]; then
  echo "usage: ./scripts/stage.sh <id> [start|solution]"
  exit 1
fi
if [[ "$kind" != "start" && "$kind" != "solution" ]]; then
  echo "second argument must be 'start' or 'solution' (got: $kind)"
  exit 1
fi

tag="stage-$id-$kind"
branch="my-stage-$id"

if ! git rev-parse -q --verify "refs/tags/$tag" >/dev/null; then
  echo "Tag '$tag' not found."
  echo "Generate the checkpoints first:  npm run build:checkpoints"
  exit 1
fi

# safety: don't clobber uncommitted work
if ! git diff --quiet || ! git diff --cached --quiet; then
  echo "You have uncommitted changes. Commit or stash them first, then retry."
  exit 1
fi

if [[ "$kind" == "solution" ]]; then
  # detach so nobody accidentally commits onto the reference
  git switch --detach "$tag"
  echo "Detached at $tag (read-only reference). 'git switch -' to go back."
elif git rev-parse -q --verify "refs/heads/$branch" >/dev/null; then
  git switch "$branch"
  echo "Resumed your existing work on '$branch'."
else
  git switch -c "$branch" "$tag"
  echo "Created '$branch' from '$tag'. Have at it."
fi

echo
echo "Next:  npm install && npm run dev"
echo "Self-check when done:  git diff $branch stage-$id-solution"
