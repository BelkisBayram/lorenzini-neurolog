import { HELD_OUT_ACCURACY, RANDOM_SPLIT_ACCURACY } from '../lib/mlp.js'

const STEPS = [
  { n: 1, title: 'Read the signal', text: 'Cleaned 8,000 EEG measurements (BEED, 16 channels) and built a first decision tree that flags seizure-like activity.', tag: 'Python basics' },
  { n: 2, title: 'Test it honestly', text: 'Four-class models (Random Forest, neural net). Found that a random split inflates accuracy by about 20 points.', tag: 'ML / DL' },
  { n: 3, title: 'Run it in the browser', text: 'The small neural network (28 KB of weights) runs here in JavaScript. No server, no data leaves your device.', tag: 'Web + AI' },
  { n: 4, title: 'Tell the story', text: 'A one-week content plan that explains the project in plain words, with no medical claims.', tag: 'AI content' },
]

function HeroArt() {
  const rows = 8
  const traces = Array.from({ length: rows }, (_, r) => {
    let d = ''
    for (let x = 0; x <= 640; x += 8) {
      const amp = r === 3 || r === 4 ? 9 : 4
      const y = 22 + r * 26 + Math.sin(x * (0.05 + r * 0.007) + r) * amp + Math.sin(x * 0.19 + r * 2) * (amp / 3)
      d += (x === 0 ? 'M' : 'L') + x + ' ' + y.toFixed(1) + ' '
    }
    return d
  })
  return (
    <div className="signal-card" aria-hidden="true">
      <div className="sc-head">
        <span className="dot" /> <span>EEG · illustration</span>
        <img src="/favicon.png" alt="" />
      </div>
      <div className="sc-body">
        <svg viewBox="0 0 320 220" preserveAspectRatio="none">
          <rect x="120" y="0" width="90" height="220" className="sc-window" />
          <g className="sc-scroll">
            {traces.map((d, i) => <path key={i} d={d} className={i === 3 || i === 4 ? 'tr hot' : 'tr'} />)}
          </g>
        </svg>
      </div>
      <div className="sc-foot">
        <span className="chip">Model reads the window</span>
        <span className="conf">runs in your browser</span>
      </div>
    </div>
  )
}

export default function Overview({ onTry }) {
  const rand = Math.round(RANDOM_SPLIT_ACCURACY * 100)
  const held = Math.round(HELD_OUT_ACCURACY * 100)
  return (
    <>
      <section className="hero">
        <div>
          <p className="eyebrow">Lorenzini · research demo</p>
          <h2>A shark hears the faintest signal.<br /><em>We are learning to hear the brain.</em></h2>
          <p className="lead">
            Sharks sense tiny electric fields through the ampullae of Lorenzini. EEG listens to the brain&apos;s
            microvolt signals in the same spirit. This demo shows a small AI model that sorts EEG measurements
            into healthy and seizure-related classes — and is honest about how far it can be trusted.
          </p>
          <div className="hero-actions">
            <button className="btn big" onClick={onTry}>Try the Segment Analyzer →</button>
            <a className="btn big ghost" href="https://github.com/BelkisBayram/lorenzini-neurolog" target="_blank" rel="noreferrer">View code</a>
          </div>
          <svg className="wave" viewBox="0 0 600 46" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 23 C40 23 50 23 70 23 S95 5 105 23 S125 40 140 23 S160 23 200 23 C230 23 240 4 255 23 S270 44 290 23 S330 23 360 23 C390 23 400 10 415 23 S440 36 455 23 S520 23 600 23" />
          </svg>
        </div>
        <div className="hero-art"><HeroArt /></div>
      </section>

      <section className="metrics">
        <div className="metric"><strong>8,000</strong><span>EEG measurements · 16 channels</span></div>
        <div className="metric"><strong>{rand}%</strong><span>accuracy, random split (optimistic)</span></div>
        <div className="metric accent"><strong>~{held}%</strong><span>accuracy, held-out blocks (honest)</span></div>
        <div className="metric"><strong>28 KB</strong><span>model weights, runs in your browser</span></div>
      </section>

      <h2 className="section-title">Four weeks, one product</h2>
      <p className="section-sub">Each week of the Software Persona AI program built one layer on top of the last.</p>
      <section className="journey">
        {STEPS.map((s) => (
          <div className="step" key={s.n}>
            <div className="num">{s.n}</div>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
            <span className="tag">Week {s.n} · {s.tag}</span>
          </div>
        ))}
      </section>

      <section className="insight">
        <div className="card">
          <h2>The key finding</h2>
          <p className="muted">Neighbouring rows in the dataset look alike. When test rows are mixed with training rows, the model looks far better than it is.</p>
          <div className="compare" style={{ marginTop: 16 }}>
            <div className="row-bar"><span>Random split</span><div className="track"><div className="fill" style={{ width: `${rand}%`, background: '#94a3b8' }} /></div><strong>{rand}%</strong></div>
            <div className="row-bar"><span>Held-out blocks</span><div className="track"><div className="fill" style={{ width: `${held}%`, background: '#0d9488' }} /></div><strong>{held}%</strong></div>
            <div className="row-bar"><span>Chance (4 classes)</span><div className="track"><div className="fill" style={{ width: '25%', background: '#e2e8f0' }} /></div><strong>25%</strong></div>
          </div>
        </div>
        <div className="card">
          <h2>Why it matters</h2>
          <p className="muted">
            Wearable EEG and on-device AI are moving neurology outside the hospital. Small models that fit on a chip
            and honest, patient-wise evaluation are both required before any real use. This project is a first,
            student-sized step in that direction and a rehearsal for a graduation study on seizure detection.
          </p>
        </div>
      </section>

      <div className="disclaimer">
        <strong>Research &amp; education demo.</strong> Not a medical device, not for diagnosis or treatment.
        Data: BEED, UCI Machine Learning Repository, CC BY 4.0. The dataset has no patient IDs, so results are not patient-wise.
      </div>
    </>
  )
}
