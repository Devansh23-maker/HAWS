# HAWS · High-altitude electronics lab

**[Open the v1.1.0 interactive preview ↗](https://devansh23-maker.github.io/HAWS/preview/)** &nbsp; · &nbsp; **[Explore the 3D CAD model ↗](https://devansh23-maker.github.io/HAWS/preview/cad/)**

Team GeoResQ built HAWS to explore a question about simulated electronics. When do changes in temperature, humidity, pressure and voltage trigger a software alert?

**Simulation mode · Archived results only.** The public preview runs in your browser. You can replay six synthetic scenarios and inspect the enclosure concept. New simulations, custom inputs and Python-generated exports are unavailable while the backend is offline.

[Original study](https://devansh23-maker.github.io/HAWS/) · [v1.0.0 release](https://github.com/Devansh23-maker/HAWS/releases/tag/v1.0.0) · [MIT license](LICENSE)

## Explore the six pages

| Page | What you can do |
| --- | --- |
| [Overview](https://devansh23-maker.github.io/HAWS/preview/) | Choose a scenario from normal conditions through combined stress. |
| [Simulation lab](https://devansh23-maker.github.io/HAWS/preview/lab/) | Play, pause, change speed or jump to a sample. Inspect four saved readings, risk class, score and recorded override reasons. |
| [Historical analytics](https://devansh23-maker.github.io/HAWS/preview/analytics/) | Compare two scenarios at the same step and switch between recorded measurements. |
| [Validation](https://devansh23-maker.github.io/HAWS/preview/validation/) | Examine the model’s synthetic test results and generalization limits. |
| [Architecture](https://devansh23-maker.github.io/HAWS/preview/architecture/) | See which steps run in the browser and which require the private Python service. |
| [3D CAD explorer](https://devansh23-maker.github.io/HAWS/preview/cad/) | Orbit, pan, zoom, select and isolate meshes, reset the camera or inspect the model in fullscreen. |

## A guided replay

[![HAWS simulation lab showing the Combined stress timeline at sample 300 with an archived score of 79.87](docs/screenshots/lab.png)](https://devansh23-maker.github.io/HAWS/preview/lab/)

Open **Combined stress** and move the timeline to sample **300**. The saved score is **79.87**. The recorded override identifies low temperature and low pressure. Switch to **Normal conditions** and compare the same step. Each scenario contains 300 observations spaced five simulated seconds apart, for 1,800 observations in total.

## Inspect the CAD concept

[![Read-only HAWS enclosure model in the 3D explorer with camera controls and a mesh list](docs/screenshots/cad.png)](https://devansh23-maker.github.io/HAWS/preview/cad/)

Select a mesh in the viewport or list, choose **Isolate**, then use **Show all** to restore the scene. The [original GLB](https://github.com/Devansh23-maker/HAWS-CAD-Viewer/blob/main/models/HAWS_realistic.glb) contains 22 meshes. Mesh boundaries do not establish physical component identities. The enclosure is an unvalidated design concept. Interactive rendering requires WebGL.

## What the model results mean

**The Isolation Forest flagged 62.12% of fresh synthetic NORMAL samples (5,591 of 9,000).** The composite policy classified all 9,000 as SAFE. This high flag rate on new synthetic trajectories limits generalization. A forest flag alone does not determine the software class.

The [original comparison chart](https://devansh23-maker.github.io/HAWS/#bars) uses a separate experiment with 30 seeded trajectories per profile and 54,000 observations overall. The scoring policy uses a fixed ±0.20 decision-function interval. Samples within a trajectory share history. The percentages cannot establish model accuracy or physical failure probability.

SAFE, WARNING and CRITICAL are educational labels. HAWS has no hardware connection or equipment controls. No field validation, safety assurance or certification is claimed.

## Technology stack

| Layer | Implementation |
| --- | --- |
| Public preview | Next.js static export, React, TypeScript, Tailwind CSS and Recharts |
| CAD | Three.js, WebGL and glTF 2.0 binary geometry |
| Original study | HTML, CSS, JavaScript and SVG |
| Public hosting | GitHub Pages serves static files and archived results |
| Private workflow | Python, FastAPI and scikit-learn Isolation Forest. The backend and trained model stay outside this repository. |

## Run the original study offline

Download and extract the [v1.0.0 release source](https://github.com/Devansh23-maker/HAWS/releases/tag/v1.0.0). Keep `index.html`, `study.css`, `archive.js` and `study.js` together. Open `index.html` in a browser with JavaScript enabled. The six-page preview is available through the online links above.

## Credits and licensing

**Team GeoResQ and contributors** created HAWS. The [HAWS CAD Viewer repository](https://github.com/Devansh23-maker/HAWS-CAD-Viewer) provides the original model. Both screenshots show the public v1.1.0 preview.

Copyright (c) 2026 Team GeoResQ and contributors

The original showcase and embedded synthetic results are distributed under the [MIT License](LICENSE). See the [third-party notices](preview/THIRD_PARTY_NOTICES.txt) for the preview dependencies.
