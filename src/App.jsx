import { IconSun, IconMoon, IconPause } from './components/Icons.jsx'
import { useEffect, useMemo, useState } from 'react'
import { fetchNeuroDevices } from './api.js'
import { KEYS, load, save } from './storage.js'
import DeviceCatalog from './components/DeviceCatalog.jsx'
import SessionForm from './components/SessionForm.jsx'
import SessionList from './components/SessionList.jsx'
import SegmentAnalyzer from './components/SegmentAnalyzer.jsx'
import Participants from './components/Participants.jsx'
import Schedule from './components/Schedule.jsx'
import Home from './components/Home.jsx'

const dayOffset = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10) }
const FDA_EEG = { deviceCode: 'GWQ', deviceName: 'Full-Montage Standard Electroencephalograph' }

const DEMO_SESSIONS = [
  { participant: 'P-001', ...FDA_EEG, channels: 32, task: 'N-back (working memory)', duration: 25, date: dayOffset(-6), time: '10:00', status: 'Reviewed', notes: 'Clean frontal channels; strong theta during 2-back.' },
  { participant: 'P-002', ...FDA_EEG, channels: 32, task: 'Go/No-Go (inhibition)', duration: 18, date: dayOffset(-3), time: '14:30', status: 'Recorded', notes: 'Re-gel Fp1 next time.' },
  { participant: 'P-003', ...FDA_EEG, channels: 19, task: 'Resting state (eyes closed)', duration: 20, date: dayOffset(1), time: '09:30', status: 'Planned', notes: '' },
  { participant: 'P-001', ...FDA_EEG, channels: 32, task: 'Stroop (cognitive control)', duration: 20, date: dayOffset(3), time: '11:00', status: 'Planned', notes: 'Follow-up session.' },
].map((s, i) => ({ ...s, id: `demo-${i + 1}`, createdAt: Date.now() - i * 1000 }))

const DEMO_PARTICIPANTS = [
  { code: 'P-001', ageGroup: '26–40', group: 'Epilepsy cohort', consent: 'Signed', notes: 'Prefers morning sessions.' },
  { code: 'P-002', ageGroup: '18–25', group: 'Control', consent: 'Signed', notes: '' },
  { code: 'P-003', ageGroup: '41–60', group: 'Epilepsy cohort', consent: 'Pending', notes: 'Consent form to be signed before first recording.' },
].map((p, i) => ({ ...p, id: `demo-p${i + 1}` }))

const TABS = [['home', 'Home'], ['participants', 'Participants'], ['schedule', 'Schedule'], ['sessions', 'Sessions'], ['signals', 'Signal analysis'], ['devices', 'Devices']]

export default function App() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'dark')
  const [motion, setMotion] = useState(() => document.documentElement.dataset.motion || 'full')
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try { localStorage.setItem('lorenzini.theme', theme) } catch { /* storage blocked */ }
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#142B3A' : '#F5F8F7')
  }, [theme])
  useEffect(() => {
    document.documentElement.dataset.motion = motion
    try { localStorage.setItem('lorenzini.motion', motion) } catch { /* storage blocked */ }
  }, [motion])

  const cache = load(KEYS.devices, null)
  const [devices, setDevices] = useState(cache?.items ?? [])
  const [fetchedAt, setFetchedAt] = useState(cache?.fetchedAt ?? null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [tab, setTab] = useState('home')

  const [sessions, setSessions] = useState(() => {
    if (!load(KEYS.seeded, false)) { save(KEYS.seeded, true); return DEMO_SESSIONS }
    return load(KEYS.sessions, [])
  })
  const [participants, setParticipants] = useState(() => {
    if (!load(KEYS.pseeded, false)) { save(KEYS.pseeded, true); return DEMO_PARTICIPANTS }
    return load(KEYS.participants, [])
  })
  const [analyses, setAnalyses] = useState(() => load(KEYS.analyses, []))
  const [editing, setEditing] = useState(null)
  const [preselect, setPreselect] = useState(null)
  const [formKey, setFormKey] = useState(0)

  async function refreshDevices() {
    setLoading(true); setError('')
    try {
      const items = await fetchNeuroDevices()
      const at = new Date().toISOString()
      setDevices(items); setFetchedAt(at); save(KEYS.devices, { items, fetchedAt: at })
    } catch (e) {
      setError(`Could not reach openFDA (${e.message}). Showing cached data if available.`)
    } finally { setLoading(false) }
  }

  useEffect(() => { if (!cache) refreshDevices() // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  useEffect(() => save(KEYS.sessions, sessions), [sessions])
  useEffect(() => save(KEYS.participants, participants), [participants])
  useEffect(() => save(KEYS.analyses, analyses), [analyses])

  function go(t) { setTab(t); window.scrollTo({ top: 0, behavior: 'smooth' }) }

  function handleSubmit(data) {
    if (editing) {
      setSessions((l) => l.map((s) => (s.id === editing.id ? { ...s, ...data, updatedAt: Date.now() } : s)))
      setEditing(null)
    } else {
      setSessions((l) => [{ ...data, id: crypto.randomUUID(), createdAt: Date.now() }, ...l])
    }
    setPreselect(null); setFormKey((k) => k + 1)
  }
  function handleDelete(id) { setSessions((l) => l.filter((s) => s.id !== id)); if (editing?.id === id) setEditing(null) }
  function markRecorded(id) { setSessions((l) => l.map((s) => (s.id === id ? { ...s, status: 'Recorded' } : s))) }
  function pickDevice(device) { setEditing(null); setPreselect(device); go('sessions') }

  function saveParticipant(p, id) {
    if (id) setParticipants((l) => l.map((x) => (x.id === id ? { ...x, ...p } : x)))
    else setParticipants((l) => [{ ...p, id: crypto.randomUUID() }, ...l])
  }
  function deleteParticipant(id) { setParticipants((l) => l.filter((p) => p.id !== id)) }
  function saveAnalysis(a) { setAnalyses((l) => [{ ...a, id: crypto.randomUUID(), createdAt: Date.now() }, ...l]) }
  function deleteAnalysis(id) { setAnalyses((l) => l.filter((a) => a.id !== id)) }

  const today = new Date().toISOString().slice(0, 10)
  const nextSessions = useMemo(() => sessions
    .filter((s) => s.status === 'Planned' && s.date >= today)
    .sort((a, b) => (a.date + (a.time ?? '')).localeCompare(b.date + (b.time ?? ''))).slice(0, 4), [sessions, today])
  const stats = useMemo(() => ({
    participants: participants.length,
    upcoming: sessions.filter((s) => s.status === 'Planned' && s.date >= today).length,
    recorded: sessions.filter((s) => s.status !== 'Planned').reduce((a, s) => a + Number(s.duration || 0), 0),
    analyses: analyses.length,
  }), [participants, sessions, analyses, today])

  return (
    <div className="app">
      <header className="topbar">
        <button className="brand plain" onClick={() => go('home')}>
          <img src="/logo.png" alt="" width="42" height="37" />
          <div><h1>Lorenzini <span>NeuroLog</span></h1><p>EEG research workspace</p></div>
        </button>
        <div className="top-right">
          <nav className="main-tabs" aria-label="Main">
            {TABS.map(([k, label]) => <button key={k} className={tab === k ? 'tab on' : 'tab'} aria-current={tab === k ? 'page' : undefined} onClick={() => go(k)}>{label}</button>)}
          </nav>
          <div className="a11y">
            <button type="button" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}>
              {theme === 'dark' ? <IconSun /> : <IconMoon />}<span>{theme === 'dark' ? 'Light' : 'Dark'}</span>
            </button>
            <button type="button" aria-pressed={motion === 'reduce'} onClick={() => setMotion(motion === 'reduce' ? 'full' : 'reduce')}>
              <IconPause /><span>Reduce motion</span>
            </button>
          </div>
        </div>
      </header>

      {tab === 'home' && <Home stats={stats} nextSessions={nextSessions} go={go} />}
      {tab === 'participants' && <Participants participants={participants} sessions={sessions} onSave={saveParticipant} onDelete={deleteParticipant} />}
      {tab === 'schedule' && <Schedule sessions={sessions} onMarkRecorded={markRecorded} onNew={() => { setEditing(null); go('sessions') }} />}
      {tab === 'signals' && <SegmentAnalyzer analyses={analyses} onSave={saveAnalysis} onDelete={deleteAnalysis} />}
      {tab === 'devices' && (
        <DeviceCatalog devices={devices} fetchedAt={fetchedAt} loading={loading} error={error} onRefresh={refreshDevices} onUse={pickDevice} />
      )}
      {tab === 'sessions' && (
        <main className="grid">
          <section className="col">
            <SessionForm key={editing?.id ?? preselect?.code ?? `new-${formKey}`} devices={devices} participants={participants}
              initial={editing} preselect={preselect} onSubmit={handleSubmit} onCancel={() => { setEditing(null); setPreselect(null) }} />
          </section>
          <section className="col">
            <SessionList sessions={sessions} editingId={editing?.id} onEdit={setEditing} onDelete={handleDelete} />
          </section>
        </main>
      )}

      <footer className="footer">
        Device data: U.S. FDA <a href="https://open.fda.gov/" target="_blank" rel="noreferrer">openFDA</a> (unvalidated).
        Research &amp; education prototype — not a medical device, not for diagnosis.<br />
        © 2026 Belkıs Bayram · Lorenzini
      </footer>
    </div>
  )
}
