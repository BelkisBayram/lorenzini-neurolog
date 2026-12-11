// Remote API: openFDA device classification database (free, no key needed).
// We pull every device the FDA classifies under the Neurology panel ("NE").
const URL =
  'https://api.fda.gov/device/classification.json?search=medical_specialty:NE&limit=1000'

// 21 CFR 882.1xxx = neurological *diagnostic* devices (EEG, electrodes, evoked response...)
export const isDiagnostic = (d) => d.regulation.startsWith('882.1')

export async function fetchNeuroDevices() {
  const res = await fetch(URL)
  if (!res.ok) throw new Error(`openFDA responded ${res.status}`)
  const data = await res.json()

  const seen = new Set()
  return data.results
    .map((r) => ({
      code: r.product_code,
      name: r.device_name,
      deviceClass: r.device_class,
      regulation: r.regulation_number || '',
      implant: r.implant_flag === 'Y',
      definition: r.definition || '',
    }))
    .filter((d) => d.code && !seen.has(d.code) && seen.add(d.code))
    .sort((a, b) => a.name.localeCompare(b.name))
}
