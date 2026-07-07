# Stage 0 — Pain (fill this in yourself)

Before moving to Stage 1, write in your own words:

1. **What exactly hurt?** (One sentence. Name the smell.)
   - _e.g. "When a value changed, I had to manually find and update every DOM node
     that depended on it — and I forgot one, so the label went stale."_

2. **What was the smallest change that would remove that specific pain?**
   -

3. **What will I give up by moving to React?** (Every tool has a cost.)
   -

---

<details>
<summary>My take (peek only after you've written yours)</summary>

The pain is **manual DOM synchronization**. State and screen are two separate
things you must keep equal by hand, and nothing enforces it. Every new piece of
UI that depends on a value is one more place you can forget to update. The bug is
always the same shape: *the data changed but the screen didn't.*

The fix we want: make the UI a **pure function of state**, so we describe *what the
screen should look like for a given state* once, and the framework re-runs that
description whenever state changes. That is React (Stage 1). The cost: we hand
control of the DOM to React and stop touching it directly.

</details>
