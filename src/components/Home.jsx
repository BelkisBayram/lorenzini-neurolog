import { IconUser, IconCalendar, IconSession, IconWave, IconDevice, IconLock } from './Icons.jsx'
function SignalCard() {
  const traces = Array.from({ length: 8 }, (_, r) => {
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
      <div className="sc-head"><span className="dot" /> <span>EEG · illustration</span><img src="/favicon.png" alt="" /></div>
      <div className="sc-body">
        <svg viewBox="0 0 320 220" preserveAspectRatio="none">
          <rect x="120" y="0" width="90" height="220" className="sc-window" />
          <g className="sc-scroll">{traces.map((d, i) => <path key={i} d={d} className={i === 3 || i === 4 ? 'tr hot' : 'tr'} />)}</g>
        </svg>
      </div>
      <div className="sc-foot"><span className="chip">Model reads the window</span><span className="conf">runs in your browser</span></div>
    </div>
  )
}

const FEATURES = [
  { tab: 'participants', icon: <IconUser />, title: 'Participant registry', text: 'Pseudonymous codes, study groups and consent status in one list.' },
  { tab: 'schedule', icon: <IconCalendar />, title: 'Scheduling', text: 'Book recordings, see the week at a glance, catch overdue sessions.' },
  { tab: 'sessions', icon: <IconSession />, title: 'Recording sessions', text: 'Device, task, channels, duration and notes for every EEG session.' },
  { tab: 'signals', icon: <IconWave />, title: 'Signal analysis', text: 'A small neural network classifies EEG segments right in the browser.' },
  { tab: 'devices', icon: <IconDevice />, title: 'Device catalog', text: 'Neurology device types from the U.S. FDA classification database.' },
  { tab: null, icon: <IconLock />, title: 'Privacy first', text: 'No names, no server. Data stays on this device unless you export it.' },
]

export default function Home({ stats, nextSessions, go }) {
  return (
    <>
      <section className="hero">
        <div>
          <p className="eyebrow">Lorenzini · EEG research workspace</p>
          <h2>Hear the brain&apos;s faintest signals.<br /><em>Keep every recording in order.</em></h2>
          <p className="lead">
            Lorenzini brings participants, appointments, EEG sessions and signal analysis together in one calm
            workspace — inspired by the shark&apos;s ampullae of Lorenzini, which sense the weakest electric fields.
          </p>
          <div className="hero-actions">
            <button className="btn big" onClick={() => go('schedule')}>Open the schedule →</button>
            <button className="btn big ghost" onClick={() => go('signals')}>Try signal analysis</button>
          </div>
        </div>
        <div className="hero-art"><SignalCard /></div>
      </section>

      <section className="metrics">
        <div className="metric"><strong>{stats.participants}</strong><span>registered participants</span></div>
        <div className="metric accent"><strong>{stats.upcoming}</strong><span>upcoming recordings</span></div>
        <div className="metric"><strong>{stats.recorded}</strong><span>minutes recorded</span></div>
        <div className="metric"><strong>{stats.analyses}</strong><span>saved signal analyses</span></div>
      </section>

      <div className="insight">
        <div className="card">
          <div className="card-head"><h2>Next recordings</h2><button className="btn small ghost" onClick={() => go('schedule')}>See all</button></div>
          {nextSessions.length === 0 ? <p className="muted">No upcoming sessions.</p> : nextSessions.map((s) => (
            <div key={s.id} className="slot">
              <span className="time">{s.date.slice(5)}<br />{s.time || ''}</span>
              <div><strong>{s.participant}</strong> · {s.task}<span className="meta">{s.deviceCode} · {s.duration} min</span></div>
            </div>
          ))}
        </div>
        <div className="card">
          <h2>How Lorenzini works</h2>
          <ol className="flow">
            <li><strong>Register</strong> a participant with a code and consent status.</li>
            <li><strong>Book</strong> a recording: date, time, task and device.</li>
            <li><strong>Record</strong> and log channels, duration and artifacts.</li>
            <li><strong>Analyse</strong> segments and save the result with a note.</li>
          </ol>
        </div>
      </div>

      <h2 className="section-title">Everything in one place</h2>
      <p className="section-sub">Six modules, one workflow.</p>
      <section className="features">
        {FEATURES.map((f) => (
          <button key={f.title} className="feature" onClick={() => f.tab && go(f.tab)} disabled={!f.tab}>
            <span className="ficon" aria-hidden="true">{f.icon}</span><h3>{f.title}</h3><p>{f.text}</p>
          </button>
        ))}
      </section>

      <div className="disclaimer">
        <strong>Research &amp; education prototype.</strong> Lorenzini is not a medical device and does not diagnose or treat.
        The signal model was trained on the public BEED dataset (UCI, CC BY 4.0); on held-out data it is right about 4 times out of 5.
      </div>
    </>
  )
}
