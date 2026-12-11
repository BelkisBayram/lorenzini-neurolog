import { useMemo, useState } from 'react'
import samples from '../model/samples.json'
import { predict, CLASSES, HELD_OUT_ACCURACY, RANDOM_SPLIT_ACCURACY } from '../lib/mlp.js'

const COLORS = ['#2dd4bf', '#f87171', '#fbbf24', '#818cf8']

function ChannelChart({ values }) {
  const w = 420, h = 120, pad = 8
  const max = Math.max(60, ...values.map((v) => Math.abs(v)))
  const bw = (w - pad * 2) / values.length
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="chart" role="img" aria-label="16 EEG channel values">
      <line x1={pad} x2={w - pad} y1={h / 2} y2={h / 2} stroke="#1c3a4f" />
      {values.map((v, i) => {
        const bh = (Math.abs(v) / max) * (h / 2 - 6)
        return (
          <rect key={i} x={pad + i * bw + 2} y={v >= 0 ? h / 2 - bh : h / 2} width={bw - 4} height={Math.max(bh, 1)}
            rx="2" fill={v >= 0 ? '#2dd4bf' : '#38bdf8'} opacity="0.85" />
        )
      })}
    </svg>
  )
}

export default function SegmentAnalyzer({ analyses, onSave, onDelete }) {
  const [index, setIndex] = useState(0)
  const [note, setNote] = useState('')
  const sample = samples[index]
  const probs = useMemo(() => predict(sample.x), [sample])
  const best = probs.indexOf(Math.max(...probs))
  const correct = best === sample.label

  function next() { setIndex((i) => (i + 1) % samples.length); setNote('') }
  function random() { setIndex(Math.floor(Math.random() * samples.length)); setNote('') }

  function handleSave(e) {
    e.preventDefault()
    onSave({
      sampleId: sample.id, predicted: best, actual: sample.label,
      confidence: probs[best], note: note.trim(),
    })
    setNote('')
  }

  return (
    <div className="grid">
      <section className="col">
        <div className="card">
          <div className="card-head">
            <div>
              <h2>Segment Analyzer</h2>
              <p className="muted">A small neural network (16-64-32-4) from the Week 2 project runs here in your browser.</p>
            </div>
            <div className="row-btns">
              <button className="btn small ghost" onClick={random}>Random</button>
              <button className="btn small" onClick={next}>Next</button>
            </div>
          </div>

          <p className="muted">Sample #{sample.id} · 16 channels (µV) · {index + 1} / {samples.length}</p>
          <ChannelChart values={sample.x} />

          <h3 className="sub">Model output</h3>
          <ul className="probs">
            {CLASSES.map((c, i) => (
              <li key={c}>
                <span>{c}</span>
                <div className="bar"><div style={{ width: `${probs[i] * 100}%`, background: COLORS[i] }} /></div>
                <strong>{(probs[i] * 100).toFixed(1)}%</strong>
              </li>
            ))}
          </ul>
          <p className={correct ? 'verdict ok' : 'verdict bad'}>
            Prediction: <strong>{CLASSES[best]}</strong> · Recorded label: <strong>{CLASSES[sample.label]}</strong> —{' '}
            {correct ? 'match' : 'mismatch (the model can be wrong)'}
          </p>

          <form className="form" onSubmit={handleSave}>
            <label>
              Note (optional)
              <input value={note} maxLength={120} onChange={(e) => setNote(e.target.value)} placeholder="e.g. looks like the focal examples" />
            </label>
            <button className="btn" type="submit">Save this analysis</button>
          </form>
        </div>

        <div className="card warn">
          <h2>How far can you trust this?</h2>
          <p className="muted">
            On a random train/test split the model scores {(RANDOM_SPLIT_ACCURACY * 100).toFixed(0)}%, but on test segments taken far from the
            training rows it scores about {(HELD_OUT_ACCURACY * 100).toFixed(0)}%. The data has no patient IDs and neighbouring rows look alike,
            so the first number is optimistic. The samples shown here come from the held-out part.
          </p>
          <p className="muted">Research &amp; education demo — not a medical device, not for diagnosis.</p>
        </div>
      </section>

      <section className="col">
        <div className="card">
          <div className="card-head">
            <h2>Saved analyses</h2>
            <span className="muted">{analyses.length} saved</span>
          </div>
          {analyses.length === 0 && <p className="muted">Nothing saved yet. Analyse a segment and press “Save this analysis”.</p>}
          <ul className="sessions">
            {analyses.map((a) => (
              <li key={a.id}>
                <div className="s-top">
                  <strong>Sample #{a.sampleId}</strong>
                  <span className={`pill ${a.predicted === a.actual ? 'reviewed' : 'recorded'}`}>
                    {a.predicted === a.actual ? 'match' : 'mismatch'}
                  </span>
                </div>
                <div className="meta">
                  <span>Predicted: {CLASSES[a.predicted]} ({(a.confidence * 100).toFixed(0)}%)</span>
                  <span>Recorded: {CLASSES[a.actual]}</span>
                </div>
                {a.note && <p className="notes">{a.note}</p>}
                <div className="actions">
                  <button className="btn small danger" onClick={() => onDelete(a.id)}>Delete</button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  )
}
