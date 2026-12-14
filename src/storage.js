// Small, safe wrappers around LocalStorage (it can be full, disabled or blocked).
export const KEYS = {
  devices: 'lorenzini.devices.v1',
  sessions: 'lorenzini.sessions.v2',
  seeded: 'lorenzini.seeded.v2',
  analyses: 'lorenzini.analyses.v1',
  participants: 'lorenzini.participants.v1',
  pseeded: 'lorenzini.pseeded.v1',
}

export function load(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

export function save(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* storage unavailable – app keeps working in memory */
  }
}
