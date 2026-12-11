import { useState } from 'react'

export const GROUPS = ['Epilepsy cohort', 'Control', 'Pilot study']
export const AGES = ['18–25', '26–40', '41–60', '60+']
export const CONSENTS = ['Signed', 'Pending', 'Withdrawn']

const EMPTY = { code: '', ageGroup: AGES[0], group: GROUPS[0], consent: 'Pending', notes: '' }

export default function Participants({ participants, sessions, onSave, onDelete }) {
  const [form, setForm] = useState(EMPTY)
  const [editingId, setEditingId] = useState(null)
  const [query, setQuery] = useState('')
  const [err, setErr] = useState('')
  const set = (f) => (e) => setForm({ ...form, [f]: e.target.value })

  function submit(e) {
    e.preventDefault()
    const code = form.code.trim().toUpperCase()
    if (!/^[A-Z0-9-]{2,12}$/.test(code)) return setErr('Use an anonymous code (2–12 letters, digits or “-”). Never store real names.')
    if (participants.some((p) => p.code === code && p.id !== editingId)) return setErr('This code already exists.')
    onSave({ ...form, code }, editingId)
    setForm(EMPTY); setEditingId(null); setErr('')
  }

  function edit(p) { setForm(p); setEditingId(p.id); setErr('') }

  const visible = participants.filter((p) => (p.code + p.group + p.notes).toLowerCase().includes(query.toLowerCase()))

  return (
    <div className="grid">
      <section className="col">
        <form className="card form" onSubmit={submit}>
          <h2>{editingId ? `Edit ${form.code}` : 'Register a participant'}</h2>
          <p className="muted">Lorenzini stores pseudonymous codes only. Names and contact details stay in the clinic&apos;s own system.</p>
          <div className="row">
            <label>Participant code<input value={form.code} onChange={set('code')} placeholder="P-004" /></label>
            <label>Age group<select value={form.ageGroup} onChange={set('ageGroup')}>{AGES.map((a) => <option key={a}>{a}</option>)}</select></label>
          </div>
          <div className="row">
            <label>Study group<select value={form.group} onChange={set('group')}>{GROUPS.map((g) => <option key={g}>{g}</option>)}</select></label>
            <label>Consent<select value={form.consent} onChange={set('consent')}>{CONSENTS.map((c) => <option key={c}>{c}</option>)}</select></label>
          </div>
          <label>Notes<textarea rows="2" value={form.notes} onChange={set('notes')} placeholder="e.g. prefers morning sessions, sensitive scalp" /></label>
          {err && <p className="error">{err}</p>}
          <div className="actions">
            <button className="btn" type="submit">{editingId ? 'Save changes' : 'Add participant'}</button>
            {editingId && <button className="btn ghost" type="button" onClick={() => { setForm(EMPTY); setEditingId(null) }}>Cancel</button>}
          </div>
        </form>
      </section>
      <section className="col">
        <div className="card">
          <div className="card-head">
            <h2>Participant registry</h2>
            <span className="muted">{participants.length} registered</span>
          </div>
          <input placeholder="Search code, group or notes…" value={query} onChange={(e) => setQuery(e.target.value)} style={{ marginBottom: 12 }} />
          {visible.length === 0 && <p className="muted">No participants match.</p>}
          <ul className="sessions">
            {visible.map((p) => {
              const n = sessions.filter((s) => s.participant === p.code).length
              return (
                <li key={p.id} className={p.id === editingId ? 'editing' : ''}>
                  <div className="s-top">
                    <strong>{p.code}</strong>
                    <span className={`pill ${p.consent === 'Signed' ? 'reviewed' : p.consent === 'Pending' ? 'planned' : 'withdrawn'}`}>Consent: {p.consent}</span>
                  </div>
                  <div className="meta"><span>{p.group}</span><span>Age {p.ageGroup}</span><span>{n} session{n === 1 ? '' : 's'}</span></div>
                  {p.notes && <p className="notes">{p.notes}</p>}
                  <div className="actions">
                    <button className="btn small ghost" onClick={() => edit(p)}>Edit</button>
                    <button className="btn small danger" onClick={() => window.confirm(`Delete participant ${p.code}?`) && onDelete(p.id)}>Delete</button>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
      </section>
    </div>
  )
}
