# HAWS · Educational electronics simulation

[Explore the interactive study](https://devansh23-maker.github.io/HAWS/) · [v1.0.0 release](https://github.com/Devansh23-maker/HAWS/releases/tag/v1.0.0) · [MIT license](LICENSE)

**Team GeoResQ** · Simulation only · Archived results

HAWS lets you explore how a prototype electronics simulation classifies changing temperature, humidity, pressure and voltage. Follow a saved trajectory through time, then compare how often the anomaly model flagged an observation with how often the software issued an alert.

## Try it

1. Choose **Combined stress** and move the timeline to sample 300. The archived score is **79.87**. The display identifies low temperature and low pressure as reasons for a critical override.
2. Switch to **Normal** and return to sample 1. Compare the score, class and four recorded inputs. You can focus the slider and use the arrow keys, Home or End.
3. Scroll to the comparison chart. The two bars for each profile show the forest flag rate and the share of observations classified as WARNING or CRITICAL.

## What the results mean

**The Isolation Forest flagged 62.12% of fresh synthetic NORMAL samples** (5,591 of 9,000). The composite policy classified all 9,000 as SAFE. The high flag rate on new synthetic trajectories shows a generalization limitation. A model flag alone does not determine the software class.

| View | Archived evidence |
| --- | --- |
| Timeline | Six profiles with 300 observations each, sampled every five simulated seconds |
| Comparison chart | A separate experiment with 30 seeded trajectories per profile, 9,000 observations per profile and 54,000 overall |

The comparison uses a fixed ±0.20 decision-function interval for score interpretation. Observations within a trajectory share history. The percentages cannot establish model accuracy, physical failure probability or operational safety. SAFE, WARNING and CRITICAL are simulation labels.

## Run locally

Download and extract the [release source](https://github.com/Devansh23-maker/HAWS/releases/tag/v1.0.0). Keep the four showcase files together and open `index.html` in a browser with JavaScript enabled. No installation, server or account is required.

| File | Purpose |
| --- | --- |
| `index.html` | Educational narrative and controls |
| `study.css` | Responsive layout |
| `archive.js` | Saved synthetic readings, classifications and aggregate percentages |
| `study.js` | Timeline navigation and SVG charts |

This static showcase reads saved results. It runs no inference, connects to no physical equipment and sends no control commands. It provides no field validation or certification.

## Credits and license

Created by **Team GeoResQ and contributors**.

Copyright (c) 2026 Team GeoResQ and contributors

The showcase and its embedded synthetic results are distributed under the [MIT License](LICENSE).
