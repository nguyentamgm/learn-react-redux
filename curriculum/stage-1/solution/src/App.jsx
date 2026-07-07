import { useState } from 'react'

/**
 * STAGE 1 — Local component state with useState.
 *
 * The same counter + theme toggle, but now the UI is a FUNCTION of state. We
 * never touch the DOM. We describe what the screen looks like for a given state,
 * and React keeps it in sync for us. The Stage 0 bug (a label going stale) is now
 * impossible: `theme` is read in every place that shows it, so all of them update
 * together, every time.
 *
 * This is the sweet spot. For state that lives and dies inside ONE component,
 * useState is perfect and you should never reach past it.
 *
 * The pain arrives at the bottom: a SECOND component needs the theme.
 */
export default function App() {
  const [count, setCount] = useState(0)
  const [theme, setTheme] = useState('light')

  return (
    <div className="page">
      <span className="stage-badge">Stage 1 · useState</span>
      <h1>Local state (useState)</h1>
      <p className="lede">
        Same app, in React. No DOM juggling — every part of the screen reads{' '}
        <code>theme</code>/<code>count</code> directly, so nothing can go stale.
      </p>

      <div className="demo">
        <div className="row">
          <button className="action secondary" onClick={() => setCount((c) => c - 1)}>
            −
          </button>
          <span className="count">{count}</span>
          <button className="action" onClick={() => setCount((c) => c + 1)}>
            +
          </button>
        </div>

        <div className="row" style={{ marginTop: '1rem' }}>
          <button
            className="action"
            onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
          >
            Toggle theme
          </button>
          {/* This label reads `theme` too, so it can never go stale like Stage 0 */}
          <span>
            current theme: <strong>{theme}</strong>
          </span>
        </div>

        <div className={`themed-preview ${theme}`} style={{ marginTop: '1rem' }}>
          This box follows the theme — and so does the label, automatically.
        </div>
      </div>

      <p className="tool">
        <strong>The relief:</strong> UI is now a function of state. Change{' '}
        <code>theme</code> once and <em>every</em> place that reads it re-renders.
        The Stage 0 class of bug is gone.
      </p>

      <p className="pain">
        <strong>The pain that ends this stage:</strong> the theme is trapped inside
        this one component. The moment a <em>sibling</em> component (say a page
        header elsewhere) needs to read or change the same theme, local{' '}
        <code>useState</code> has no way to share it. → Stage 2: lift the state up.
      </p>

      <SiblingThatWantsTheTheme />
    </div>
  )
}

/**
 * A second component that WISHES it knew the current theme, to foreshadow Stage 2.
 * It can't reach the `theme` state above — that's the whole point.
 */
function SiblingThatWantsTheTheme() {
  return (
    <div className="demo" style={{ borderStyle: 'dashed' }}>
      <strong>A sibling component:</strong>
      <p style={{ margin: '0.5rem 0 0' }}>
        “I’d love to show the current theme too… but I’m a separate component and
        that <code>theme</code> state lives inside my sibling. I have no way to
        read it. 🤷”
      </p>
    </div>
  )
}
