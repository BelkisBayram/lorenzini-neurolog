import { useState } from 'react'
import { isDiagnostic } from '../api.js'

export const TASKS = [
  'Resting state (eyes closed)',
  'Resting state (eyes open)',
  'N-back (working memory)',
  'Stroop (cognitive control)',
  'Go/No-Go (inhibition)',
  'Task switching (flexibility)',
  'Sustained attention',
]
export const STATUSES = ['Planned', 'Recorded', 'Reviewed']

const today = () => new Date().toISOString().slice(0, 10)

export default function SessionForm({ devices, participants = [], initial, preselect, onSubmit, onCancel }) {
  const [form, setForm] = useState(
    initial ?? {
      participant: '',
      deviceCode: preselect?.code ?? '',
      channels: 32,
      task: TASKS[0],
      duration: 20,
      date: today(),
      time: '10:00',
      status: 'Planned',
      notes: '',
    },
  )
  const [err, setErr] = useState('')

  const options = devices.filter(isDiagnostic)
  // keep a preselected / previously saved device selectable even if it isn't "diagnostic"
  const extra = [preselect, initial && { code: initial.deviceCode, name: initial.deviceName }]
    .filter((d) => d && d.code && !options.some((o) => o.code === d.code))

  const set = (field) => (e) => setForm({ ...form, [field]: e.target.value })

  function submit(e) {
    e.preventDefault()
    if (!/^[A-Za-z0-9-]{2,12}$/.test(form.participant.trim())) {
      return setErr('Use an anonymous participant code (2–12 letters, digits or “-”), never a real name.')
    }
    if (!form.deviceCode) return setErr('Pick a device.')
    const device = [...options, ...extra].find((d) => d.code === form.deviceCode)
    onSubmit({
      ...form,
      participant: form.participant.trim().toUpperCase(),
      channels: Number(form.channels),
      duration: Number(form.duration),
      deviceName: device?.name ?? form.deviceName ?? form.deviceCode,
    })
    setErr('')
  }

  return (
    <form id="session-form" className="card form" onSubmit={submit}>
      <h2>{initial ? 'Edit session' : 'New recording session'}</h2>

      <div className="row">
        <label>Participant code
          <input list="participant-codes" value={form.participant} onChange={set('participant')} placeholder="P-003" />
          <datalist id="participant-codes">{participants.map((p) => <option key={p.id} value={p.code} />)}</datalist>
        </label>
        <label>Date
          <input type="date" value={form.date} onChange={set('date')} />
        </label>
        <label>Time
          <input type="time" value={form.time ?? ''} onChange={set('time')} />
        </label>
      </div>

      <label>Device
        <select value={form.deviceCode} onChange={set('deviceCode')}>
          <option value="">— select an FDA device type —</option>
          {[...extra, ...options].map((d) => (
            <option key={d.code} value={d.code}>{d.name} ({d.code})</option>
          ))}
        </select>
      </label>

      <label>Task
        <select value={form.task} onChange={set('task')}>
          {TASKS.map((t) => <option key={t}>{t}</option>)}
        </select>
      </label>

      <div className="row three">
        <label>Channels
          <input type="number" min="1" max="256" value={form.channels} onChange={set('channels')} />
        </label>
        <label>Duration (min)
          <input type="number" min="1" max="600" value={form.duration} onChange={set('duration')} />
        </label>
        <label>Status
          <select value={form.status} onChange={set('status')}>
            {STATUSES.map((s) => <option key={s}>{s}</option>)}
          </select>
        </label>
      </div>

      <label>Notes
        <textarea rows="2" value={form.notes} onChange={set('notes')} placeholder="Impedance, artifacts, observations…" />
      </label>

      {err && <p className="error">{err}</p>}

      <div className="actions">
        <button className="btn" type="submit">{initial ? 'Save changes' : 'Add session'}</button>
        {(initial || preselect) && <button className="btn ghost" type="button" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  )
}
