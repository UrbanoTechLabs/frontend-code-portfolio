# Repository guide

This repository is the public code portfolio for Daniel Urbano and UrbanoTech Labs. Start with the [README](../README.md) or [interactive portfolio](https://urbanotechlabs.github.io/frontend-code-portfolio/).

| Location | Purpose |
| --- | --- |
| `index.html`, `styles.css` | Responsive portfolio page and accessible interface examples |
| `app.js` | Wiring for the fictional browser demonstrations |
| `lib/` | Separate checklist, validation, retry and assignment-conflict models |
| `tests/` | Behavior checks for the public models |
| `docs/DAYSTEER_IMPLEMENTATION.md` | Anonymized paid-customer implementation case study |
| `docs/CASE_STUDIES.md` | Design decisions behind the code examples |
| `assets/` | Approved public branding and fictional demo imagery |
| `assets/daysteer-email/` | Public image files used by the approved DaySteer email design; no recipient lists or personalized email copy |
| `.github/workflows/tests.yml` | Linux/Windows behavior checks with read-only repository permissions |

## Run locally

Use Node 20 or newer. Run `npm test`, then `npm start`. Open `http://127.0.0.1:4173`. No dependency installation is needed. The server binds locally and the browser examples use in-memory fictional data.

## Related work

DaySteer is a separate live product; its production source, permissions and customer records remain private. Other account repositories may contain separate client projects or an explicitly attributed reference fork. They are not dependencies of this portfolio.

## Contributing and use

See [contribution notes](../CONTRIBUTING.md) and [security/privacy boundaries](../SECURITY.md). This work is published for code review. No open-source license is granted for the original portfolio code.
