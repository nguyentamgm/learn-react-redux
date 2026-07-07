import { useEffect, useRef } from 'react'

/**
 * STAGE 0 — State without a framework.  (START — your job to complete)
 *
 * Rules: NO useState. Hold state in plain variables and update the DOM by hand.
 * The markup is provided. Your task is to wire it up inside the useEffect below.
 *
 * See PROBLEM.md. When it hurts, write PAIN.md.
 */
export default function App() {
  const rootRef = useRef(null)

  useEffect(() => {
    // const root = rootRef.current   // uncomment once you start querying nodes

    // 1) Declare your "state" as plain variables:
    //    let count = 0
    //    let theme = 'light'

    // 2) Grab the DOM nodes you must keep in sync:
    //    const countLabel = root.querySelector('[data-count]')
    //    const preview = root.querySelector('[data-preview]')
    //    const themeLabel = root.querySelector('[data-theme-label]')

    // 3) Write render functions that copy state -> DOM.

    // 4) Add click listeners for [data-inc], [data-dec], [data-toggle].
    //    Each handler must change a variable AND call the right render fn.

    // 5) Paint once initially, and return a cleanup that removes the listeners.

    // TODO: implement the above. Then grow it and feel the pain in PAIN.md.
  }, [])

  return (
    <div className="page" ref={rootRef}>
      <span className="stage-badge">Stage 0 · no framework</span>
      <h1>State without a framework</h1>
      <p className="lede">
        No <code>useState</code>. State is plain variables; sync the DOM by hand.
      </p>

      <div className="demo">
        <div className="row">
          <button className="action secondary" data-dec>
            −
          </button>
          <span className="count" data-count>
            0
          </span>
          <button className="action" data-inc>
            +
          </button>
        </div>
        <div className="row" style={{ marginTop: '1rem' }}>
          <button className="action" data-toggle>
            Toggle theme
          </button>
          <span>
            current theme: <strong data-theme-label>light</strong>
          </span>
        </div>
        <div
          className="themed-preview light"
          data-preview
          style={{ marginTop: '1rem' }}
        >
          This box follows the theme.
        </div>
      </div>

      <p className="pain">
        <strong>Your task:</strong> wire up the counter and theme toggle in the
        <code> useEffect</code> above — by hand, no framework state. Then read
        <code> PROBLEM.md</code> for the twist that makes this hurt.
      </p>
    </div>
  )
}
