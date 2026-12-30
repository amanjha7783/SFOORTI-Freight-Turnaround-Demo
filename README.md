# SFOORTI Freight Turnaround — Public Demo

An independent static portfolio demonstration based on the synthetic example in the project documentation. It includes only 40 explicitly synthetic rows from the documented demo fixture, never railway operational data. The frontend runs locally in the browser: a small regression tree learns from the synthetic count and exam severity. This tree is illustrative and is not the original internship estimator or a validated operational model.

## Run locally

Open `index.html` in a browser; no server, dependencies, credentials, network, or installation required. Alternatively run `python -m http.server 8000` in this directory.

## GitHub Pages

In a **fresh repository** containing only these reviewed demo files, select Settings → Pages → Deploy from a branch → main → / (root). Never deploy the original repository or copy its Git history, models, data, reports, or credentials.

## Test

`node test.js` runs dataset and prediction checks.
