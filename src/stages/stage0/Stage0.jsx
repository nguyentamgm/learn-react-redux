import { useEffect, useRef } from 'react'

/**
 * STAGE 0 — State without a framework.
 *
 * We do NOT use useState here on purpose. State lives in plain variables and we
 * update the DOM BY HAND, the way you would with vanilla JS. This makes the core
 * truth visible: "state" is just data that changes, and something has to keep the
 * screen in sync with it. Here, that something is you.
 *
 * Notice the bug we left in on purpose (see PAIN below): the counter label and
 * the theme box are updated in different places, and it is entirely up to us to
 * remember to touch every part of the DOM that depends on a piece of state. Miss
 * one, and the data changes but the screen doesn't.
 */
export default function Stage0() {
  const rootRef = useRef(null)

  useEffect(() => {
    const root = rootRef.current

    // --- "state" — just variables ---
    let count = 0
    let theme = 'light'

    // --- grab the DOM nodes we must keep in sync ---
    const countLabel = root.querySelector('[data-count]')
    const preview = root.querySelector('[data-preview]')
    const themeLabel = root.querySelector('[data-theme-label]')

    // --- manual "render" functions: WE own keeping DOM = state ---
    function renderCount() {
      countLabel.textContent = String(count)
    }

    function renderTheme() {
      preview.className = 'themed-preview ' + theme
      // Bug on purpose: we forgot to update themeLabel here. The data (theme)
      // changes, but this part of the screen goes stale. This is the entire
      // pain of Stage 0 in one line.
      // themeLabel.textContent = theme
    }

    // --- wire up events; each handler must remember to re-render ---
    const onInc = () => {
      count += 1
      renderCount()
    }
    const onDec = () => {
      count -= 1
      renderCount()
    }
    const onToggle = () => {
      theme = theme === 'light' ? 'dark' : 'light'
      renderTheme()
    }

    root.querySelector('[data-inc]').addEventListener('click', onInc)
    root.querySelector('[data-dec]').addEventListener('click', onDec)
    root.querySelector('[data-toggle]').addEventListener('click', onToggle)

    // initial paint
    renderCount()
    renderTheme()
    themeLabel.textContent = theme // done once, and now never kept in sync

    return () => {
      root.querySelector('[data-inc]').removeEventListener('click', onInc)
      root.querySelector('[data-dec]').removeEventListener('click', onDec)
      root.querySelector('[data-toggle]').removeEventListener('click', onToggle)
    }
  }, [])

  return (
    <div ref={rootRef}>
      <h2>Stage 0 — State without a framework</h2>
      <p>
        No <code>useState</code>. State is plain variables; we sync the DOM by
        hand. Play with it, then read the pain below.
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
        <div className="themed-preview light" data-preview style={{ marginTop: '1rem' }}>
          This box follows the theme.
        </div>
      </div>

      <p className="pain">
        <strong>The pain:</strong> Toggle the theme a few times and watch the
        words <em>“current theme”</em>. The box changes, but the label stays
        <code>light</code> forever — because we forgot one <code>renderTheme</code>
        line. The bug is always <em>“the data changed but the screen didn’t.”</em>{' '}
        Keeping the DOM in sync with data by hand does not scale.
      </p>

      <p className="tool">
        <strong>What we want next:</strong> the UI should be a <em>function of
        state</em> — change the data once, and every dependent part of the screen
        updates automatically. That is exactly what React gives us in Stage 1.
      </p>
    </div>
  )
}
