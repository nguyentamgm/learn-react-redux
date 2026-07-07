import { useState } from 'react'

/**
 * STAGE 1 — Local component state.  (START — your job to complete)
 *
 * Rebuild the Stage 0 app in React. No DOM juggling — describe the UI as a
 * function of state and let React render it. Use `useState` for `count` and
 * `theme`. See PROBLEM.md.
 *
 * When it works, push on the boundary: make `SiblingThatWantsTheTheme` show the
 * current theme. Notice you *can't* with local state alone — that's the pain.
 */
export default function App() {
  // TODO: const [count, setCount] = useState(0)
  // TODO: const [theme, setTheme] = useState('light')

  return (
    <div className="page">
      <span className="stage-badge">Stage 1 · useState</span>
      <h1>Local state (useState)</h1>
      <p className="lede">Rebuild Stage 0 in React. Fill in the TODOs.</p>

      <div className="demo">
        <div className="row">
          {/* TODO: wire onClick to decrement count */}
          <button className="action secondary">−</button>
          {/* TODO: render count here */}
          <span className="count">0</span>
          {/* TODO: wire onClick to increment count */}
          <button className="action">+</button>
        </div>

        <div className="row" style={{ marginTop: '1rem' }}>
          {/* TODO: wire onClick to toggle theme */}
          <button className="action">Toggle theme</button>
          {/* TODO: render the current theme in the label AND the box below */}
          <span>
            current theme: <strong>light</strong>
          </span>
        </div>

        <div className="themed-preview light" style={{ marginTop: '1rem' }}>
          This box should follow the theme.
        </div>
      </div>

      <p className="pain">
        <strong>Your task:</strong> make counter and theme work with{' '}
        <code>useState</code>. Then try to share <code>theme</code> with the
        sibling below — and feel why you can't.
      </p>

      <SiblingThatWantsTheTheme />
    </div>
  )
}

function SiblingThatWantsTheTheme() {
  return (
    <div className="demo" style={{ borderStyle: 'dashed' }}>
      <strong>A sibling component:</strong>
      <p style={{ margin: '0.5rem 0 0' }}>
        “I want to show the current theme too… but that state lives in my sibling.
        How do I read it?” — write your answer in PAIN.md.
      </p>
    </div>
  )
}
