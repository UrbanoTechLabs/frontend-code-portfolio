# DaySteer: from product development to paid implementation

**Daniel Urbano · UrbanoTech Labs**  
**Customer implementation · December 2026 · Client identity withheld**  
Status reviewed December 19, 2026.

## The operational challenge

I adapted DaySteer for a field-service business that assigns operators, rotating helpers and trucks across changing job sites. A fixed crew model did not match the way the company worked. The office needed to assign people directly, keep the customer separate from the job address and give employees access to their own assigned work.

The customer also wanted to retain its existing business tools and the mobile layout it had already approved.

## The product decisions

- **Plan the job in one place.** Keep customer, address, date, people, truck and instructions in the same scheduling flow.
- **Assign individuals rather than permanent teams.** Support a primary operator with a helper who can change from job to job.
- **Limit employee visibility.** Follow the saved assignment when deciding which jobs an employee can open, including after reassignment.
- **Keep the handoff practical.** Preserve the familiar mobile design and provide separate manager and employee instructions.

## What I delivered

I translated the customer's feedback and setup information into a company-specific workspace, revised the job form, corrected a save-validation issue and tested manager create/edit flows and employee visibility. The work also covered repeat dates, booking conflicts, duplicate-customer prevention and recovery from failed saves.

Security checks covered access to assigned work, access removal after reassignment and rejection of unrelated or manager-only actions. Separate live endpoint checks rejected unsigned and forged-role requests. These checks support specific access-control findings; they are not an independent security certification.

I completed the handoff with branded setup materials, manager and employee quick-start guides, self-service account instructions and verification/password-reset delivery checks.

## Confirmed milestones

| Milestone | Evidence and scope |
| --- | --- |
| Revised demo approved | Customer correspondence confirms approval of the adapted workflow. |
| Implementation checks completed | The December 15 update documents manager job creation/editing, employee visibility checks and a published save correction. Supporting QA used private copies and simulated employee identities. |
| Customer desktop confirmation | Subsequent customer feedback confirmed the corrected flow worked on desktop. |
| Paid subscription | The first annual subscription payment was confirmed on December 15, 2026. This supersedes the earlier case-study snapshot in which payment had not yet been verified. |

Full-team onboarding, sustained adoption and measured time savings remain separate outcomes. I have not claimed a quantified return on investment or testing on every employee's own device. Successful email samples do not guarantee delivery to every recipient.

## Review the work

- [Live DaySteer website and fictional demo](https://daysteer.app/)
- [Independent public code examples](../README.md#what-is-here)
- [Engineering decisions and boundaries](CASE_STUDIES.md)
- [Project enquiries](https://contra.com/daniel_urbano_mdei6gve/work)

The source correspondence, payment records and detailed QA evidence remain private. Names, account identifiers, job addresses and private links have been omitted. DaySteer's production code is not included in this repository.
