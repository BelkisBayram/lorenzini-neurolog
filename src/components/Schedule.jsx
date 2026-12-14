const iso = (d) => d.toISOString().slice(0, 10)
const DAY = new Intl.DateTimeFormat('en', { weekday: 'short' })
const LONG = new Intl.DateTimeFormat('en', { weekday: 'long', day: 'numeric', month: 'long' })

export default function Schedule({ sessions, onMarkRecorded, onNew }) {
  const today = iso(new Date())
  const planned = sessions
    .filter((s) => s.status === 'Planned')
    .sort((a, b) => (a.date + (a.time ?? '')).localeCompare(b.date + (b.time ?? '')))
  const upcoming = planned.filter((s) => s.date >= today)
  const overdue = planned.filter((s) => s.date < today)

  const week = Array.from({ length: 7 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() + i); return d })
  const byDate = upcoming.reduce((m, s) => ((m[s.date] ??= []).push(s), m), {})

  return (
    <>
      <div className="week">
        {week.map((d) => {
          const k = iso(d); const n = byDate[k]?.length ?? 0
          return (
            <div key={k} className={`day ${k === today ? 'today' : ''} ${n ? 'busy' : ''}`}>
              <span>{DAY.format(d)}</span><strong>{d.getDate()}</strong><em>{n ? `${n} session${n > 1 ? 's' : ''}` : 'free'}</em>
            </div>
          )
        })}
      </div>
      <div className="grid">
        <section className="col">
          <div className="card">
            <div className="card-head">
              <h2>Upcoming recordings</h2>
              <button className="btn small" onClick={onNew}>+ Book a session</button>
            </div>
            {upcoming.length === 0 && <p className="muted">Nothing booked. Use “Book a session” to plan a recording.</p>}
            {Object.entries(byDate).map(([date, list]) => (
              <div key={date} className="agenda">
                <h3>{LONG.format(new Date(date + 'T12:00'))}</h3>
                {list.map((s) => (
                  <div key={s.id} className="slot">
                    <span className="time">{s.time || '—'}</span>
                    <div><strong>{s.participant}</strong> · {s.task}<span className="meta">{s.deviceCode} · {s.channels} ch · {s.duration} min</span></div>
                    <button className="btn small ghost" onClick={() => onMarkRecorded(s.id)}>Mark recorded</button>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </section>
        <section className="col">
          <div className="card">
            <h2>Needs attention</h2>
            <p className="muted">Planned sessions whose date has passed.</p>
            {overdue.length === 0 ? <p className="muted" style={{ marginTop: 10 }}>All clear.</p> : overdue.map((s) => (
              <div key={s.id} className="slot">
                <span className="time warn-t">{s.date.slice(5)}</span>
                <div><strong>{s.participant}</strong> · {s.task}</div>
                <button className="btn small ghost" onClick={() => onMarkRecorded(s.id)}>Mark recorded</button>
              </div>
            ))}
          </div>
          <div className="card">
            <h2>Session checklist</h2>
            <ul className="checklist">
              <li>Consent signed and on file</li>
              <li>Electrode impedance checked</li>
              <li>Task instructions read to participant</li>
              <li>Artifacts noted (blinks, movement)</li>
              <li>Recording file backed up</li>
            </ul>
          </div>
        </section>
      </div>
    </>
  )
}
