import { useMemo, useState } from 'react'
import { isDiagnostic } from '../api.js'

export default function DeviceCatalog({ devices, fetchedAt, loading, error, onRefresh, onUse }) {
  const [query, setQuery] = useState('')
  const [diagnosticOnly, setDiagnosticOnly] = useState(true)

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    return devices.filter(
      (d) =>
        (!diagnosticOnly || isDiagnostic(d)) &&
        (!q || d.name.toLowerCase().includes(q) || d.code.toLowerCase().includes(q)),
    )
  }, [devices, query, diagnosticOnly])

  return (
    <div className="card">
      <div className="card-head">
        <div>
          <h2>Neuro device catalog</h2>
          <p className="muted">
            {devices.length} FDA neurology device types
            {fetchedAt && ` · synced ${new Date(fetchedAt).toLocaleString()}`}
          </p>
        </div>
        <button className="btn ghost" onClick={onRefresh} disabled={loading}>
          {loading ? 'Syncing…' : '↻ Sync'}
        </button>
      </div>

      {error && <p className="error">{error}</p>}

      <div className="filters">
        <input
          type="search"
          placeholder="Search e.g. electroencephalograph, electrode, GWQ"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <label className="check">
          <input type="checkbox" checked={diagnosticOnly} onChange={(e) => setDiagnosticOnly(e.target.checked)} />
          Diagnostic only
        </label>
      </div>

      <ul className="devices">
        {loading && devices.length === 0 && <li className="muted">Loading devices from openFDA…</li>}
        {!loading && visible.length === 0 && <li className="muted">No devices match.</li>}
        {visible.map((d) => (
          <li key={d.code} title={d.definition}>
            <div>
              <span className="name">{d.name}</span>
              <span className="meta">
                <code>{d.code}</code> · Class {d.deviceClass} · 21 CFR {d.regulation}
                {d.implant && <em> · implant</em>}
              </span>
            </div>
            <button className="btn small" onClick={() => onUse(d)}>Use</button>
          </li>
        ))}
      </ul>
    </div>
  )
}
