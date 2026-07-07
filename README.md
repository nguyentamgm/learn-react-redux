# Learning Redux by Feeling the Pain First

> Most tutorials teach Redux **answer-first**: here is a store, here are actions,
> here are reducers, now sprinkle them everywhere. You memorize the ceremony
> without ever feeling the problem it solves. This repo does the opposite.

This is a **problem-first** curriculum. We start with the most trivial piece of
state imaginable and solve it the most trivial way possible. Then we grow the app
— one honest feature at a time — until the current solution *hurts*. Only when the
pain is real and you can name it do we reach for the next tool. Redux is not the
starting point; it is a destination you **earn** by suffering without it first.

## The core idea

Every step in this path follows the same rhythm:

1. **A new requirement** arrives (a realistic one, not a contrived one).
2. **You solve it** with the simplest tool you currently know.
3. **The solution works** — genuinely. Ship it. Feel good.
4. **The app grows**, and that same solution starts to rot. We name the *exact*
   smell: prop drilling, state duplication, unpredictable mutation, "who changed
   this?", impossible debugging, tangled async.
5. **You reach for the next tool** — not because a tutorial told you to, but
   because you can articulate the pain it removes.

By the time you write your first `dispatch`, you will already be able to explain,
from your own scars, why the store, the reducer, and the action exist.

## How this repo works (start here)

Each stage is a **frozen git tag** you check out and build on. You never learn by
reading finished code — you start from a working app, grow it until it hurts, then
compare your answer to the reference.

```bash
git clone <repo> && cd learn-react-redux
git fetch --tags
./scripts/stage.sh 0          # branches my-stage-0 off the stage-0-start tag
npm install && npm run dev

# ...read PROBLEM.md, build it, grow it until it hurts, fill in PAIN.md...

git diff my-stage-0 stage-0-solution   # self-check against the reference
./scripts/stage.sh 1                    # advance when you're ready
```

- `main` is the **authoring source** (curriculum + generator), not an exercise —
  running it shows a "pick a stage" landing page.
- `stage-N-start` / `stage-N-solution` are **generated, immutable tags**. The diff
  between them *is* the lesson.
- `my-stage-N` is **your** branch. Your mess never touches the curriculum.

Because a `-start` tree contains only the stages up to that point, **you can't
peek ahead** — the whole point is to feel each pain before you're shown the tool.

> **Trainers / authors:** see [`docs/TRAINER.md`](docs/TRAINER.md) for running a
> workshop and [`docs/AUTHORING.md`](docs/AUTHORING.md) for adding stages.
> First-time setup: `npm run build:checkpoints && git push --tags`.

## What you should ask at every single step

Pin these to the wall. The goal is not to finish the steps; it's to be able to
answer these honestly:

- What *exactly* hurts right now? Name the smell in one sentence.
- What is the smallest change that removes that specific pain?
- What did I give up to get that relief? (Every tool has a cost.)
- Could I have solved this without adding a library? Why or why not?

---

## The Path

Each stage lives in its own folder with its own tiny app, a `PROBLEM.md`
describing the requirement, and a `PAIN.md` you fill in describing what broke.

### Stage 0 — State without a framework
**Requirement:** A counter and a light/dark toggle on a plain HTML page.

**Tool:** A local variable and a DOM update by hand.

**What you learn:** State is just "data that changes over time" plus "the screen
must reflect it." You do the reflecting manually. It's tedious but *completely
transparent* — you can see every update.

**The pain that ends this stage:** Keeping the DOM in sync with the data by hand
is error-prone. You forget to re-render. The bug is always "the data changed but
the screen didn't." → *We want the UI to be a function of state.*

### Stage 1 — Local component state (`useState`)
**Requirement:** The same counter and toggle, now in React.

**Tool:** `useState` inside one component.

**What you learn:** React re-renders for you. `state -> UI` is automatic. This is
the sweet spot: for state that lives and dies inside one component, `useState` is
perfect and you should **never** reach past it.

**The pain that ends this stage:** A *second* component needs to read the same
value. Suddenly state living in one component isn't enough.

### Stage 2 — Lifting state up
**Requirement:** A `Header` shows the current theme; a `Settings` panel toggles
it. They are siblings.

**Tool:** Lift state to the nearest common parent, pass it down as props.

**What you learn:** The canonical React answer to shared state. It's the *right*
first move and you should always try it before anything fancier.

**The pain that ends this stage:** The common parent is now `App`, but the toggle
button is 4 levels deep. You thread `theme` and `setTheme` through three
components that don't care about them at all. → **Prop drilling.** Name it.

### Stage 3 — Prop drilling gets worse on purpose
**Requirement:** Add a user object, a locale, and a notifications count. Several
deeply-nested components need different subsets.

**Tool:** Still just props. Push it until it hurts.

**What you learn:** This is the *deliberate suffering* stage. Feel how every new
piece of shared state means editing a chain of intermediate components. Refactors
touch files that have nothing to do with the change. You will *want* to escape.

**The pain that ends this stage:** Intermediate components are polluted with props
they only pass along. Adding state = editing 5 files. → *We want to hand data
directly to the component that needs it.*

### Stage 4 — Escaping drilling with Context
**Requirement:** Same app, but stop threading `theme`, `user`, `locale` through
the middle.

**Tool:** React Context (+ `useContext`), still holding state with `useState`.

**What you learn:** Context solves *delivery*. Any component can read shared state
without its parents relaying it. For many apps, **this is where you stop** — and
that's a legitimate, important conclusion.

**The pain that ends this stage:** Two new problems appear that Context alone does
**not** solve:
- Every consumer re-renders when *any* part of the context value changes.
- **Updates are a free-for-all.** Anyone with the context can call any setter, in
  any order. There's no vocabulary for *what happened* — only *what the new value
  is.* → *We want structured, intentional, describable changes.*

### Stage 5 — Taming updates with a reducer
**Requirement:** The state now has real rules. A cart: add item, remove item,
change quantity, apply coupon (which can fail), clear cart. Updates depend on
previous state and on each other.

**Tool:** `useReducer` (still plain React, no library).

**What you learn:** THIS is the conceptual heart of Redux, discovered *before*
Redux. Scattered setters become a single reducer: `(state, action) => newState`.
You now describe changes as **actions** ("what happened"), and one function owns
**how** state transitions. Updates become predictable, centralized, testable.

**The pain that ends this stage:** `useReducer` + Context together get you
shockingly far — say so out loud. But as the app scales you hit friction:
- Passing `dispatch` around and splitting reducers by feature gets manual.
- Re-render performance needs hand-tuned memoization.
- No standard way to inspect *the sequence of actions* that led to a bug.
- Async (fetching the cart, submitting an order) has no home in a pure reducer.

→ *We want reducer semantics, plus tooling, structure, and an async story, as a
first-class system.*

### Stage 6 — Redux (finally, and on purpose)
**Requirement:** Everything from Stage 5, now with time-travel debugging, a
predictable single source of truth across a large app, and clean async.

**Tool:** Redux Toolkit (`configureStore`, `createSlice`, `useSelector`,
`useDispatch`), then `createAsyncThunk`.

**What you learn:** Redux is the reducer pattern from Stage 5, *industrialized*:
- One **store** = your single source of truth (the `useReducer` state, app-wide).
- **Slices** = your feature reducers, organized and combined for you.
- **`useSelector`** = Context consumption, but you subscribe to *just the slice
  you read*, fixing the Stage 4 re-render problem.
- **DevTools** = the "sequence of actions" inspector you wished for in Stage 5.
- **Thunks/RTK Query** = the async home a pure reducer never had.

Every Redux concept maps onto a pain you already felt. Nothing is ceremony
anymore — each part has a scar it heals.

### Stage 7 — When NOT to use Redux
**Requirement:** Reflect across all the apps you built.

**Tool:** Judgment.

**What you learn:** The most valuable lesson. Go back through Stages 1–6 and, for
each, decide the *lightest* tool that would have been correct. Learn to recognize
that a lot of "global state" is really **server cache** (better handled by React
Query / RTK Query), and that plenty of apps should stop at `useState`, lifting,
or Context and never install Redux at all. Knowing when *not* to reach for Redux
is the mark of actually understanding it.

---

## The pain → tool map (the whole course on one screen)

| Pain you can name | Tool that removes it | Stage |
|---|---|---|
| Manually syncing DOM to data | React (`useState`) | 0 → 1 |
| A sibling needs the same value | Lift state up | 1 → 2 |
| Threading props through uninterested middle components | React Context | 2/3 → 4 |
| Uncontrolled, unstructured updates from everywhere | `useReducer` (actions) | 4 → 5 |
| No tooling, structure, async story, or fine-grained subscriptions | Redux Toolkit | 5 → 6 |
| Reaching for Redux when you didn't need to | Restraint + server-cache tools | 6 → 7 |

## How to work through this

1. Read the stage's `PROBLEM.md`. **Don't peek ahead.**
2. Implement the requirement with only the tools introduced so far.
3. Grow it until it hurts, then write the smell in your own words in `PAIN.md`.
4. Only *then* read how the next stage resolves it — and check whether the fix
   matches the pain you actually felt.

> If a stage's solution ever feels like ceremony, stop. That means the pain
> wasn't real enough yet. Grow the app more until the tool feels like *relief*.
> That feeling — relief, not obligation — is the entire point of this repo.

## Suggested tech

- React + Vite (fast, minimal ceremony to spin up each stage).
- Redux Toolkit for Stages 6–7 (the modern, recommended Redux; not hand-rolled
  boilerplate).
- No CSS framework needed — this is about state, not styling.

---

Built to answer one question: **"What pain, exactly, does Redux take away?"**
Everything else follows from that.
