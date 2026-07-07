# Stage 1 — Pain (fill this in yourself)

Before moving to Stage 2, write in your own words:

1. **What exactly hurt?** (One sentence.)
   - _e.g. "Two separate components need the same value, but useState locks it
     inside one component with no way to share."_

2. **What is the smallest change that removes that specific pain?**
   -

3. **What did useState give me that Stage 0 didn't?** (Name the win before you
   move on — you keep this win forever.)
   -

---

<details>
<summary>My take (peek only after you've written yours)</summary>

The win of Stage 1 is huge and permanent: **UI = f(state)**. You never sync the
DOM again. For state scoped to a single component, this is the correct final
answer — do not add anything.

The pain is **scope**. `useState` puts state *inside* one component. The instant a
sibling needs the same value, there's no path between them — siblings can't reach
into each other. The smallest fix: move the state to their nearest common parent
and pass it down as props. That's **lifting state up**, Stage 2 — the canonical
React answer, and the one you should always try before anything heavier.

</details>
