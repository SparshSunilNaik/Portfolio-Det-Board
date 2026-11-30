# Sparsh Sunil Naik — CASE 000

**An engineering portfolio styled as a detective's evidence board.**

### [▶ Open the live case file](https://sparshsunilnaik.github.io/Portfolio-Det-Board/)

[![CASE 000 investigation board](docs/screenshots/board-1440.png)](https://sparshsunilnaik.github.io/Portfolio-Det-Board/)

I'm an AI engineer and B.E. Computer Science (Artificial Intelligence) student at KLE Technological University. My work spans autonomous robots, cloud and edge infrastructure, AI agents and retrieval systems, and machine-learning research. Each project on the board is a case file. Red threads link projects that share methods or build on each other.

[Résumé](https://drive.google.com/file/d/15UN1z4oPUHHgRHgBR304ekByyrhwGFF0/view?usp=drive_link) · [LinkedIn](https://www.linkedin.com/in/sparsh-naik-032362267/) · [GitHub](https://github.com/SparshSunilNaik)

## Featured case files

| Case | Project | What it is |
| --- | --- | --- |
| E-002 | **Elma Labs** (current) | SmartGlass OS: ESP32-S3 firmware, deterministic HUD rendering, QEMU/SDL3 simulation, YOLOv8n in the browser |
| E-001 | **Entropy Systems** (internship) | Polaris autonomy and Polaris Ground operator software, computer vision, integration testing |
| P-01 | [**Vaani**](https://vaani-2gz.pages.dev/) | Voice-first form filling in Kannada, Hindi and English. Live app, 93% accuracy on spoken critical numbers |
| B-01 | [**LedgerCore**](https://github.com/SparshSunilNaik/loan-account-and-ledger-service) | Loan servicing on an immutable double-entry ledger. A 5,000-event replay with 0 unbalanced journals |
| B-02 | [**Code Atlas**](https://github.com/SparshSunilNaik/Ingestion-Pipeline) | Codebase map and assistant that cites exact lines. 1.000 precision/recall on benchmark fixtures |
| A-03 | [**SAGE**](https://github.com/SparshSunilNaik/sage) | Control plane for autonomous coding agents: crash-safe journal, policy on every tool call, verification before merge |
| R-03 | **COBOT** | Faculty-controlled academic assessment with adaptive vivas grounded in project evidence (Next.js, FastAPI, Ollama) |
| R-01 | [**EgoNav VLA**](https://github.com/SparshSunilNaik/EgoNav) | Zero-shot object-goal robot navigation: Qwen2.5-VL deliberation and a YOLO safety veto at 12.5 Hz |
| R-02 | [**Polaris**](https://github.com/SparshSunilNaik/Polaris) + [**Ground**](https://sparshsunilnaik.github.io/Polaris-ground/app/) | RGB-only, GPS-denied drone navigation on PX4 and a Tauri ground control station |
| I-01 | **5G Edge Orchestrator** | QoS-aware network slicing on Kubernetes MEC: 40%+ lower tail latency |
| M-01 | **RL Dynamic Pricing** | Multi-agent SAC pricing research. **Best Paper, COMSIA 2026** |

The board holds 35 case files across six zones: autonomy, infrastructure, agents and retrieval, ML research, products and voice, and backend and tooling. Other projects include Local Interviewer, Prashnopatra, a multi-domain web VLA agent, Sentinel, the Speech API QA harness, React X-Ray, RepVault, StillVoice, Voice Prompt Builder, OpenStack automation and more. Open the live site to browse them by zone, search by technology, or press <kbd>G</kbd> for the recruiter briefing.

![Products and voice interfaces zone](docs/screenshots/annex-1440.png)

## How to explore

| Action | Desktop | Touch |
| --- | --- | --- |
| Pan the board | Drag empty space | Drag |
| Zoom | Scroll wheel or the `+` / `−` controls | Pinch |
| Inspect a case | Click a card, or <kbd>Enter</kbd> when it's focused | Tap a card or use the index |
| Search | <kbd>/</kbd> | Index → search |
| Guided briefing | <kbd>G</kbd> | Start guided briefing |
| Close panels | <kbd>Esc</kbd> | × |

You can link straight to a case: `…/Portfolio-Det-Board/#project=cobot`.

## Built with

React, TypeScript, and Vite. The board uses no canvas or graphics libraries: it's a single 5900×3100 coordinate space moved by a CSS transform camera, with an SVG layer for the threads. All portfolio content and relationships live in [`src/data/projects.ts`](src/data/projects.ts), and Vitest checks that the graph is valid (unique IDs, no broken edges, no overlapping cards). The site respects `prefers-reduced-motion`, supports keyboard navigation, and traps focus in its dialogs. The soundtrack is an original piano recording and never autoplays.

## Run it locally

```bash
npm install
npm run dev        # http://localhost:5173/Portfolio-Det-Board/
```

```bash
npm run lint       # type-check
npm test           # Vitest suite
npm run build      # production build to dist/
```

Every push to `main` is tested, built, and deployed to GitHub Pages by [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).

More detail: [architecture](docs/architecture.md) · [content inventory](docs/content-inventory.md) · [deployment](docs/deployment.md) · [QA checklist](docs/qa.md)
