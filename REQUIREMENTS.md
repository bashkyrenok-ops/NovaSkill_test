# NovaSkill sales team decision report

## Authority and scope

Implement Task 1 from the [user-provided assignment](https://docs.google.com/document/d/16hpFsfGvCshvciyXi9YDTtH08Ld8LyjvkUxwPNRaM44/edit?tab=t.0). The document was read through the browser. The user explicitly requested a working result, Manrope, a neutral palette with bright accents where needed, and supplied Phosphor, Kibo UI and shadcn/ui references. No further design concept or inputs will be supplied. The UI language is Russian.

The setup source files describe preparation-only stages. Complete documentation, local Git and future testing policy first, then implement the explicitly requested Task 1. Do not run a redundant interview: product scope is supplied by the assignment and technical choices belong to the agent. This sequencing is an interpretation of the direct request, not an additional user answer. No remote repository, external accounts or publication is authorized by the setup instructions. Prepare a local reviewable result; ask separately before publishing.

## Product and audience

A fictional EdTech company, NovaSkill, sells online programs through webinars and currently outsources sales. A commercial director needs to decide whether to build an internal sales team and determine staffing. The report must communicate the decision in approximately 30–40 seconds, supported by detail. Use no external business research. All assignment data is fictional.

Build one responsive page with no more than 5–7 substantive blocks: executive conclusion/KPIs, lead dynamics, response speed and timing, conversion funnel, current team activity, and a staffing calculator with an expandable recommendation. No backend, authentication, database, payments or real integrations.

## Source data

Observation period: June–August 2026. Sales operates seven days per week. Sources in the fictional case: CRM, telephony and course platform.

| Month | New warm contacts/day | Hot applications/day |
| --- | ---: | ---: |
| June | 92 | 9 |
| July | 127 | 14 |
| August | 176 | 18 |

- Live-launch day: average 420 new contacts; maximum 690.
- Peak hot applications/day: 86. August has approximately 9.8 warm contacts per hot application (176/18).
- 64% of contacts arrive between 18:30 and 22:30. Peak load usually lasts two days. The source does not supply an hourly distribution or monthly timing breakdown.
- Contractor headcount: 12. Average managers in a shift: 9.2.
- Per manager/day: 96 call attempts, 118 messages, 128 minutes on the phone including ringing, 6.2 hours of recorded activity.
- Median first contact: 8 hours 40 minutes. 6% receive a reply within 15 minutes; 34% within three working hours. Automation replies first to 65% of incoming messages; human involvement is later or absent. Do not conflate first automated response with human first contact or assume timing buckets are additive.

| Funnel stage | Per 100 warm contacts | Per 100 hot applications |
| --- | ---: | ---: |
| Started a dialogue | 64 | 82 |
| Placed an order or paid something | 18 | 61 |
| Fully paid within 14 days | 7 | 43 |

The two cohorts are separate and must not be added or treated as successive stages. Conversion percentages are relative to the original 100, not the previous stage. No monthly conversion breakdown is supplied.

Staffing assumptions from the assignment: current demand is approximately 48 useful labor hours/day; one manager supplies approximately 7 useful hours/shift; sales operates 7 days/week; each employee works 5 shifts/week. Calculate shift need, baseline headcount and headcount with reserve.

## Required behavior and acceptance

1. Month selector for June, July and August updates the warm/hot KPIs and highlights the selected month in the chart. The chart uses only the three supplied observations; do not invent daily points.
2. Funnel selector changes all stages and the full-payment conversion between warm and hot cohorts.
3. A slider or scenario buttons change managers per shift and recompute useful hours per person, utilization, capacity gap and deficit/balance/reserve status. Show assumptions and distinguish scenario staffing from recommended staffing.
4. A button labeled `Показать рекомендацию` opens a modal, disclosure or final-decision section with a substantive management recommendation.
5. All controls perform an actual action. Navigation links target real sections. No decorative actions implying nonexistent exports, accounts or integrations.
6. Desktop and approximately 360px mobile layouts work without horizontal page overflow. Keyboard controls, focus and reduced motion are supported.

## Agent decisions and assumptions

### Confirmed copy and typography revision

The user requested concise analytical copy with no decorative subtitles, repeated context labels or invented slogans. Remove the introductory tagline, the educational-data badge, repeated audience/date/source captions, generic commentary beneath panels and rhetorical headings. Use factual section titles: lead dynamics, evening load, sales funnel, contractor team and staffing calculation. The recommendation disclosure is titled simply `Рекомендация`.

Create a clear hierarchy between the page title, section headings, large numeric results, body text and supporting units/assumptions. Keep meaningful data, units, cohort denominators, staffing assumptions and financial limitations. Do not reintroduce deleted phrases or add motivational or editorial catchphrases. The month/funnel/scenario interactions and calculation rules remain unchanged.

### Month selector scope and response-time block

The month selector belongs only to `Контакты и заявки`: it updates warm/hot counts and the lead chart. The first-contact median and 15-minute response rate must appear in a separate sibling panel titled `Скорость обработки`, outside the month-controlled region. They remain fixed because the source has no monthly response-time breakdown. Do not add explanatory captions to compensate for ambiguous grouping. The user also requested removal of the bottom `К началу` action; do not restore it.

### Implementation decisions

- Visual direction: compact light report, Manrope, neutral surfaces and a single vivid blue data accent; semantic amber/red/green only where status requires it. This is the agent's implementation choice under the user's supplied constraints, not a separately approved design concept.
- Staffing model uses fixed current demand of 48 hours/day, independent of selected historical month. No evidence supports deriving workload per lead or peak FTE from launch volume. Explain peak risk without inventing precise staffing.
- Reserve planning assumption: 20% above the rounded baseline headcount; this percentage is chosen by the agent, not supplied by the source. It is not proof of peak coverage or absence rates.
- Recommendation: pilot an internal evening-oriented team, measure response/quality and keep contractor overflow during transition. A financial go/no-go remains unknown without payroll, contractor cost, revenue and margin data. Do not claim proven savings, revenue lift or optimal staffing.
- Assignment submission asks for a public page, optional source archive, a 2–4-sentence conclusion, elapsed time and AI tools in a Google Sheet. The user has now explicitly requested uploading the website to bashkyrenok-ops/NovaSkill_test and publishing a URL accessible to anyone. GitHub Pages satisfies that scope. External submission artifacts and recruiter communication are not requested.

## Open items

No product input blocks local implementation. Task 1's local implementation is complete. The earlier local-only decision was superseded by the user's request to publish the website in the supplied GitHub repository, followed by explicit approval of the publication commits. The site is now published and verified without authentication at https://bashkyrenok-ops.github.io/NovaSkill_test/. An external Google Sheet is outside the task. Future commits continue to require explicit confirmation of concrete contents. Financial inputs remain open. Real-device touch testing and real-world staffing validation cannot be established from this fictional dataset.
