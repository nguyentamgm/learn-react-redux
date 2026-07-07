/**
 * LANDING PAGE — shown only on the `main` branch.
 *
 * `main` is the AUTHORING SOURCE, not a stage you work through directly. The
 * actual exercises live in git tags (stage-0-start, stage-1-start, ...) that are
 * generated from the `curriculum/` folder. Check one out to begin.
 *
 * This file is intentionally NOT shipped into the generated checkpoints — each
 * stage overlays its own App.jsx. See docs/AUTHORING.md.
 */

const STAGES = [
  { id: 0, title: 'State without a framework' },
  { id: 1, title: 'Local state (useState)' },
]

export default function App() {
  return (
    <div className="page">
      <span className="stage-badge">main · authoring source</span>
      <h1>Learn Redux by Feeling the Pain First</h1>
      <p className="lede">
        You’re on <code>main</code>. This branch holds the curriculum source and
        the checkpoint generator — not a runnable exercise. Pick a stage and check
        out its branch to start doing the work.
      </p>

      <div className="callout">
        <strong>Start a stage:</strong>
        <pre style={{ margin: '0.5rem 0 0', overflowX: 'auto' }}>
          <code>./scripts/stage.sh 0        # begin Stage 0{'\n'}npm install &amp;&amp; npm run dev</code>
        </pre>
      </div>

      <ul className="stage-list">
        {STAGES.map((s) => (
          <li key={s.id}>
            <span className="num">{s.id}</span>
            <span>{s.title}</span>
            <span className="cmd">./scripts/stage.sh {s.id}</span>
          </li>
        ))}
      </ul>

      <p className="tool">
        <strong>How it works:</strong> each stage begins from a frozen tag
        (<code>stage-N-start</code>). You do the work on your own branch, grow the
        app until it hurts, write <code>PAIN.md</code>, then compare your answer to
        <code>stage-N-solution</code>. See <code>README.md</code> and{' '}
        <code>docs/TRAINER.md</code>.
      </p>
    </div>
  )
}
