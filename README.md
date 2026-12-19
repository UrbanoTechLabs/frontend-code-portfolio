# UrbanoTech Labs · Frontend code portfolio

![UrbanoTech Labs — Websites, web apps and practical software](assets/urbanotech-labs-banner.png)

Original code examples and a customer implementation case study from my work building websites and web applications.

I’m Daniel Urbano, founder of UrbanoTech Labs and creator of [DaySteer](https://daysteer.app). DaySteer is a live scheduling product with a paid customer implementation. I work with JavaScript, HTML/CSS, Firebase and GitHub, supported by a B.S. in Computer Network Security and more than ten years supervising field crews.

**[Explore the live portfolio](https://urbanotechlabs.github.io/frontend-code-portfolio/)** · **[Read the customer implementation](docs/DAYSTEER_IMPLEMENTATION.md)** · **[Send a project brief](https://contra.com/daniel_urbano_mdei6gve/work)**

## Start here

| If you want to… | Open |
| --- | --- |
| See the product I created | [DaySteer website and fictional demo](https://daysteer.app/) |
| Review real customer delivery | [Anonymized implementation case study](docs/DAYSTEER_IMPLEMENTATION.md) |
| Try the public interface examples | [Interactive portfolio](https://urbanotechlabs.github.io/frontend-code-portfolio/#examples) |
| Inspect the code and decisions | [Example index](#what-is-here), [engineering notes](docs/CASE_STUDIES.md) and [tests](tests/) |

## DaySteer: paid customer implementation

I adapted DaySteer for a field-service business that assigns individual operators and rotating helpers to changing job sites. The work covered requirements, job-planning changes, employee visibility, validation, testing and onboarding. The first annual subscription payment was confirmed in December 2026.

Payment and implementation are verified milestones. Full-team adoption, time savings and business impact have not been independently measured. The [case study](docs/DAYSTEER_IMPLEMENTATION.md) separates those outcomes and explains the testing boundaries.

## What is here

These examples were **written separately for this public portfolio**. They demonstrate patterns used in my product work; they are not an export of DaySteer’s production source. All job names and records in the interactive examples are fictional. This demonstration has no account connection, upload service, analytics or backend; DaySteer is a separate live product.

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

- [Customer implementation case study](docs/DAYSTEER_IMPLEMENTATION.md)
- [Code examples and design tradeoffs](docs/CASE_STUDIES.md)
- [Repository guide](docs/REPOSITORY_GUIDE.md)
- [Assignment conflict example](lib/assignment-conflicts.js) and [its tests](tests/assignment-conflicts.test.js)
- [Contribution and review process](CONTRIBUTING.md)
- [Security and privacy boundaries](SECURITY.md)
- [Automated behavior checks](https://github.com/UrbanoTechLabs/frontend-code-portfolio/actions/workflows/tests.yml) run on standard Linux and Windows runners. See the latest run for actual status.

The conflict model is a source-level example, not an additional interactive screen. Existing browser examples still run without a backend or account.

## Boundaries

The portfolio deliberately excludes production credentials, infrastructure configuration, customer records, photos, private messages, payment logic and authorization rules. The browser examples do not implement real authentication or persistence. Production work needs the appropriate server-side validation, authorization and storage for its agreed scope.

For current live product design, see [DaySteer](https://daysteer.app). For project enquiries, see [my Contra profile](https://contra.com/daniel_urbano_mdei6gve/work). I focus on written briefs, scoped builds, review, revisions and a clear handover.

Copyright © 2026 UrbanoTech Labs. Published for code review; no open-source license is granted in this repository.
