import { useEffect, useMemo, useState } from 'react'
import { fetchNeuroDevices } from './api.js'
import { KEYS, load, save } from './storage.js'
import DeviceCatalog from './components/DeviceCatalog.jsx'
import SessionForm from './components/SessionForm.jsx'
import SessionList from './components/SessionList.jsx'
import SegmentAnalyzer from './components/SegmentAnalyzer.jsx'
import Overview from './components/Overview.jsx'

const DEMO_SESSIONS = [
  {
    participant: 'P-001', deviceCode: 'GWQ', deviceName: 'Full-Montage Standard Electroencephalograph',
    channels: 32, task: 'N-back (working memory)', duration: 25, date: '2026-11-20',
    status: 'Reviewed', notes: 'Clean frontal channels; strong theta during 2-back.',
  },
  {
    participant: 'P-002', deviceCode: 'GWQ', deviceName: 'Full-Montage Standard Electroencephalograph',
    channels: 32, task: 'Go/No-Go (inhibition)', duration: 18, date: '2026-11-24',
    status: 'Recorded', notes: 'Re-gel Fp1 next time.',
  },
].map((s, i) => ({ ...s, id: `demo-${i + 1}`, createdAt: Date.now() - i * 1000 }))

export default function App() {
  const cache = load(KEYS.devices, null)
  const [devices, setDevices] = useState(cache?.items ?? [])
  const [fetchedAt, setFetchedAt] = useState(cache?.fetchedAt ?? null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const [sessions, setSessions] = useState(() => {
    if (!load(KEYS.seeded, false)) {
      save(KEYS.seeded, true)
      return DEMO_SESSIONS
    }
    return load(KEYS.sessions, [])
  })
  const [tab, setTab] = useState('overview')
  const [analyses, setAnalyses] = useState(() => load(KEYS.analyses, []))
  const [editing, setEditing] = useState(null)
  const [preselect, setPreselect] = useState(null)
  const [formKey, setFormKey] = useState(0)

  // READ: remote list -> LocalStorage -> screen
  async function refreshDevices() {
    setLoading(true)
    setError('')
    try {
      const items = await fetchNeuroDevices()
      const at = new Date().toISOString()
      setDevices(items)
      setFetchedAt(at)
      save(KEYS.devices, { items, fetchedAt: at })
    } catch (e) {
      setError(`Could not reach openFDA (${e.message}). Showing cached data if available.`)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (!cache) refreshDevices()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => save(KEYS.sessions, sessions), [sessions])
  useEffect(() => save(KEYS.analyses, analyses), [analyses])

  // CREATE + UPDATE
  function handleSubmit(data) {
    if (editing) {
      setSessions((list) => list.map((s) => (s.id === editing.id ? { ...s, ...data, updatedAt: Date.now() } : s)))
      setEditing(null)
    } else {
      setSessions((list) => [{ ...data, id: crypto.randomUUID(), createdAt: Date.now() }, ...list])
    }
    setPreselect(null)
    setFormKey((k) => k + 1) // reset the form
  }

  function saveAnalysis(a) {
    setAnalyses((list) => [{ ...a, id: crypto.randomUUID(), createdAt: Date.now() }, ...list])
  }
  function deleteAnalysis(id) {
    setAnalyses((list) => list.filter((a) => a.id !== id))
  }

  // DELETE
  function handleDelete(id) {
    setSessions((list) => list.filter((s) => s.id !== id))
    if (editing?.id === id) setEditing(null)
  }

  function pickDevice(device) {
    setEditing(null)
    setPreselect(device)
    document.getElementById('session-form')?.scrollIntoView({ behavior: 'smooth' })
  }

  const stats = useMemo(() => {
    const minutes = sessions.reduce((sum, s) => sum + Number(s.duration || 0), 0)
    const participants = new Set(sessions.map((s) => s.participant.trim().toUpperCase())).size
    return { count: sessions.length, minutes, participants }
  }, [sessions])

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <img src="/logo.png" alt="" width="42" height="37" />
          <div>
            <h1>Lorenzini <span>NeuroLog</span></h1>
            <p>Sensing the brain&apos;s faintest signals</p>
          </div>
        </div>
        <nav className="main-tabs">
          <button className={tab === 'overview' ? 'tab on' : 'tab'} onClick={() => setTab('overview')}>Overview</button>
          <button className={tab === 'analyzer' ? 'tab on' : 'tab'} onClick={() => setTab('analyzer')}>Segment Analyzer</button>
          <button className={tab === 'sessions' ? 'tab on' : 'tab'} onClick={() => setTab('sessions')}>Sessions</button>
        </nav>
      </header>

      {tab === 'overview' && <Overview onTry={() => { setTab('analyzer'); window.scrollTo({ top: 0, behavior: 'smooth' }) }} />}

      {tab === 'analyzer' && <SegmentAnalyzer analyses={analyses} onSave={saveAnalysis} onDelete={deleteAnalysis} />}

      {tab === 'sessions' && (
      <>
      <div className="stats" style={{ marginBottom: 16 }}>
        <div><strong>{stats.count}</strong><span>sessions</span></div>
        <div><strong>{stats.participants}</strong><span>participants</span></div>
        <div><strong>{stats.minutes}</strong><span>minutes</span></div>
      </div>
      <main className="grid">
        <section className="col">
          <SessionForm
            key={editing?.id ?? preselect?.code ?? `new-${formKey}`}
            devices={devices}
            initial={editing}
            preselect={preselect}
            onSubmit={handleSubmit}
            onCancel={() => { setEditing(null); setPreselect(null) }}
          />
          <SessionList sessions={sessions} editingId={editing?.id} onEdit={setEditing} onDelete={handleDelete} />
        </section>

        <section className="col">
          <DeviceCatalog
            devices={devices}
            fetchedAt={fetchedAt}
            loading={loading}
            error={error}
            onRefresh={refreshDevices}
            onUse={pickDevice}
          />
        </section>
      </main>
      </>
      )}

      <footer className="footer">
        Device data: U.S. FDA <a href="https://open.fda.gov/" target="_blank" rel="noreferrer">openFDA</a> (unvalidated).
        Research &amp; education prototype — not a medical device, not for diagnosis.<br />
        Built by Belkıs Bayram · Software Persona AI Program, 2026
      </footer>
    </div>
  )
}
