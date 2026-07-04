import { useState } from 'react'
import Stage0 from './stages/stage0/Stage0.jsx'
import Stage1 from './stages/stage1/Stage1.jsx'

// Each stage is intentionally self-contained. Later stages will be added as you
// grow the app and feel the pain that justifies the next tool. See README.md.
const STAGES = [
  { id: 0, title: 'State without a framework', Component: Stage0 },
  { id: 1, title: 'Local state (useState)', Component: Stage1 },
]

export default function App() {
  const [activeId, setActiveId] = useState(0)
  const active = STAGES.find((s) => s.id === activeId)
  const Active = active.Component

  return (
    <div className="app">
      <aside className="sidebar">
        <h1>Learn Redux</h1>
        <p className="tagline">by feeling the pain first</p>
        <nav className="stage-nav">
          {STAGES.map((s) => (
            <button
              key={s.id}
              className={s.id === activeId ? 'active' : ''}
              onClick={() => setActiveId(s.id)}
            >
              <span className="num">{s.id}</span>
              {s.title}
            </button>
          ))}
        </nav>
      </aside>
      <main className="content">
        <Active />
      </main>
    </div>
  )
}
