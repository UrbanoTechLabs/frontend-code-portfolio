# UrbanoTech Labs · Frontend code portfolio

![UrbanoTech Labs — Websites, web apps and practical software](assets/urbanotech-labs-banner.png)

Small, runnable examples of the interface work I offer: responsive pages, useful forms, and predictable save/retry behavior.

I’m Daniel Urbano, founder of UrbanoTech Labs and creator of [DaySteer](https://daysteer.app). My background includes more than ten years supervising landscaping crews. That experience shapes the way I approach software: clear controls, fewer repeated steps, and useful feedback when something goes wrong.

## What is here

These examples were **written separately for this public portfolio**. They demonstrate patterns used in my product work; they are not an export of DaySteer’s production source. All job names and records here are fictional. There is no account connection, upload service, analytics, or backend.

| Example | What to inspect |
| --- | --- |
| Responsive page | Semantic HTML, fluid layout, readable phone controls, keyboard focus, reduced motion |
| Service checklist | Mixed selection, explicit Check all / Uncheck all, atomic save, repeated-tap lock, manual retry |
| Enquiry form | Required fields, field-level errors, focus on the first error, text-safe output |
| Sequential save queue | One item at a time, partial success, retry that skips confirmed saves |
| Assignment conflict model | People and equipment overlap checks, edit handling, adjacent visits and overnight work |

**Run:** use Node 20 or newer. No package install is needed.

```sh
npm test
npm start
```

Open `http://127.0.0.1:4173`. Stop with Ctrl+C. The server binds to the local computer only. The demo holds changes in memory and resets on reload. Form submission and file saves are simulations, clearly labeled in the interface.

## Read the code

- [Page structure](index.html) and [responsive styling](styles.css)
- [UI wiring](app.js)
- [Checklist model and save coordinator](lib/checklist.js)
- [Form validation](lib/validation.js)
- [Retry queue](lib/queue.js)
- [Behavior tests](tests/models.test.js)

## Engineering notes

- [Case studies and design tradeoffs](docs/CASE_STUDIES.md)
- [Assignment conflict example](lib/assignment-conflicts.js) and [its tests](tests/assignment-conflicts.test.js)
- [Contribution and review process](CONTRIBUTING.md)
- [Security and privacy boundaries](SECURITY.md)
- [Automated behavior checks](https://github.com/UrbanoTechLabs/frontend-code-portfolio/actions/workflows/tests.yml) run on standard Linux and Windows runners. See the latest run for actual status.

The conflict model is a source-level example, not an additional interactive screen. Existing browser examples still run without a backend or account.

## Boundaries

The portfolio deliberately excludes production credentials, infrastructure configuration, customer records, photos, private messages, payment logic and authorization rules. The browser examples do not implement real authentication or persistence. Production work needs the appropriate server-side validation, authorization and storage for its agreed scope.

For current live product design, see [DaySteer](https://daysteer.app). For project enquiries, see [my Contra profile](https://contra.com/daniel_urbano_mdei6gve/work). I focus on written briefs, scoped builds, review, revisions and a clear handover.

Copyright © 2026 UrbanoTech Labs. Published for code review; no open-source license is granted in this repository.
