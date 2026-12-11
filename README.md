# Lorenzini · NeuroLog

> *Sharks sense the faintest electric fields through their ampullae of Lorenzini. EEG listens to the brain's faintest signals.*

NeuroLog is a small React app for managing EEG recording sessions — the first building block of **Lorenzini**, a neurotechnology project focused on brain signals and executive functions.

![screenshot](screenshot.png)

## Features
- **Remote API:** pulls every FDA-classified neurology device type from [openFDA](https://open.fda.gov/apis/device/classification/) (no API key), filterable to diagnostic devices (21 CFR 882.1xxx: EEG, electrodes, evoked response…).
- **LocalStorage cache:** the device list and all sessions are kept in the browser and survive page refreshes.
- **Full CRUD on recording sessions:** anonymous participant code, device, cognitive task (N-back, Stroop, Go/No-Go…), channel count, duration, status, notes.
- Status filters and live stats (sessions, participants, minutes recorded).

## Tech stack
React 19 · Vite · plain CSS · openFDA REST API · LocalStorage · Netlify

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:5173

## Deploy
Connected to Netlify via GitHub (`netlify.toml` sets build command `npm run build` and publish folder `dist`).

## Disclaimer
Research & education prototype. Not a medical device and not intended for diagnosis. openFDA data is unvalidated.

---
Built by Belkıs Bayram — Electrical & Electronics Engineering, Istanbul Kültür University.


## Week 3 addition — Segment Analyzer (web + AI)

A second tab runs the small neural network from the Week 2 project (16-64-32-4 MLP, trained on the
BEED EEG dataset) **in the browser**. No server and no API key are needed: the weights are in
`src/model/mlp.json` (about 28 KB) and the forward pass is plain JavaScript in `src/lib/mlp.js`.

- **Read:** choose a held-out EEG segment (`src/model/samples.json`), see the 16 channel values and the four class probabilities.
- **Create:** save an analysis with an optional note.
- **Delete:** remove a saved analysis. Saved analyses persist in LocalStorage.
- Honest accuracy: ~96% on a random split, ~79% on held-out blocks (data has no patient IDs; see the Week 2 report).

> Research & education prototype — not a medical device, not for diagnosis.

Data: BEED, UCI Machine Learning Repository, CC BY 4.0, https://doi.org/10.24432/C5K33B
