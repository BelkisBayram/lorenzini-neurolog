# Lorenzini NeuroLog

**EEG research workspace** — participants, scheduling, recording sessions and in-browser signal analysis in one place.

Live demo: https://lorenzi.netlify.app

> Named after the *ampullae of Lorenzini*, the organs that let sharks sense the faintest electric fields.
> Lorenzini listens to the brain's microvolt signals in the same spirit.

## Modules

| Module | What it does |
|---|---|
| **Participants** | Register participants with pseudonymous codes, age group, study group and consent status (create, edit, delete, search). |
| **Schedule** | Seven-day overview, upcoming recordings by date, overdue sessions, pre-session checklist. |
| **Sessions** | Log each EEG recording: participant, date and time, device, task, channels, duration, status, notes. |
| **Signal analysis** | A small neural network (16-64-32-4, ~28 KB) classifies EEG segments into four classes directly in the browser. Results can be saved with a note. |
| **Devices** | Neurology device types from the U.S. FDA classification database (openFDA), cached locally. |

## Privacy

- No names or contact details are stored — only pseudonymous codes.
- No backend: all data stays in the browser's LocalStorage.

## Signal model

Trained on the public BEED dataset (Bangalore EEG Epilepsy Dataset, UCI Machine Learning Repository, CC BY 4.0,
https://doi.org/10.24432/C5K33B). About 96% accuracy on a random split and about 79% on held-out blocks.
The dataset has no patient IDs, so results are not patient-wise.

## Run locally

```bash
npm install
npm run dev
```

Deploy: Netlify builds with `npm run build` and publishes `dist` (see `netlify.toml`).

## Disclaimer

Research and education prototype. **Not a medical device**; not for diagnosis or treatment.

---

Developed by **Belkıs Bayram**. AI tools (Claude) were used as a coding and writing assistant.
