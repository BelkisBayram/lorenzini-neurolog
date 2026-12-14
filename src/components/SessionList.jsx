import { useState } from 'react'
import { STATUSES } from './SessionForm.jsx'

export default function SessionList({ sessions, editingId, onEdit, onDelete }) {
  const [status, setStatus] = useState('All')
  const visible = status === 'All' ? sessions : sessions.filter((s) => s.status === status)

  return (
    <div className="card">
      <div className="card-head">
        <h2>Sessions</h2>
        <div className="tabs">
          {['All', ...STATUSES].map((s) => (
            <button key={s} className={s === status ? 'tab on' : 'tab'} onClick={() => setStatus(s)}>{s}</button>
          ))}
        </div>
      </div>

      {visible.length === 0 && <p className="muted">No sessions yet — add your first recording above.</p>}

      <ul className="sessions">
        {visible.map((s) => (
          <li key={s.id} className={s.id === editingId ? 'editing' : ''}>
            <div className="s-top">
              <strong>{s.participant}</strong>
              <span className={`pill ${s.status.toLowerCase()}`}>{s.status}</span>
            </div>
            <div className="s-task">{s.task}</div>
            <div className="meta">
              {s.date}{s.time ? ` ${s.time}` : ''} · {s.channels} ch · {s.duration} min · <span title={s.deviceName}>{s.deviceCode}</span>
            </div>
            {s.notes && <p className="notes">{s.notes}</p>}
            <div className="actions">
              <button className="btn small ghost" onClick={() => onEdit(s)}>Edit</button>
              <button
                className="btn small danger"
                onClick={() => window.confirm(`Delete session ${s.participant}?`) && onDelete(s.id)}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
