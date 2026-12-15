# Lesson explainers: touchable UI instead of tables

Approved direction: Imran, 2026-12-15. Course: Building Conversational UI (`conversational-ui-guide`).

## Why

The courses still read as theory. The tables in each lesson describe parts of a screen in words. Imran wants the relevant UI shown at the moment the idea is taught, and wants the reader to touch it: "we should always aim for engagement". Reference: Claude Academy lesson pages, which put an interactive figure mid-lesson.

## Goals

- Replace each table or step list that describes something on a screen with a small interactive explainer, placed where it was. Lessons 4, 5 and 8 are step lists today; they are in scope.
- Keep "Which screen would you ship?" at the end of every lesson as the test. Explainers teach; the round tests.
- Plain words for designers and founders. No jargon.

## Non-goals

- Checklists stay as they are: lesson 9's accessibility list, lesson 10's "two questions" table.
- Other courses. This course first; others later.
- Lesson 12 (evals) stays untouched, as in #209.

## Anti-goals

- An explainer that gives away the lesson's ship-round answer. Explainers use a different product scenario from that lesson's round.
- Decoration. If tapping it teaches nothing the table didn't, keep the table.
- A dead click, a one-shot state with no way back, or anything that fails WCAG AA.

## The five kinds (found by going through all 12 lessons)

| Kind | What the reader does | Where |
|---|---|---|
| Tap the screen | Tap a part of one screen; its note appears | L2 six parts, L3 bubble decisions |
| Tap the words | Tap a phrase in one message; its job appears | L2 three jobs, L6 what it remembers |
| Switch it | Same task; flip between versions, the screen changes | L1 four ways in, L4 wait-time indicators, L5 suggestion kinds, L11 who decides |
| Play it out | Step through a short chat as it unfolds | L6 context moments, L7 four failures, L8 voice loop, L11 four moments of an action |
| Answer it | Yes/no questions leading to a verdict | L1 three questions, L11 three checks (both become a short list pointing to Your turn, see below) |

Imran was unsure one shared frame suits all of these, so there is no single shared component up front. Each kind is its own component, built when the first lesson needs it. Shared behaviour (Reset, focus, recording) is pulled out only once two kinds actually repeat it.

## Approaches considered

1. One shared frame for everything. Rejected by Imran: may not suit every kind.
2. One fixed template (a chat window with markers). Rejected: doesn't fit "switch it" or "play it out".
3. A component per kind, data per lesson (chosen). Each kind gets its own look; lessons supply the content.

## Order

1. Pilot: lessons 1 and 2. Covers switch it, answer it, tap the screen, tap the words. Imran reviews on the preview before anything else is built.
2. Then lessons 3 to 11, adding "play it out".

One pull request per step.

## Pilot content

**L1 "Four ways in" → Switch it.** One task, "Book a meeting room for 2pm", shown four ways: a one-click "Book Room 4 at 2pm" button; a typed command; three guided steps (day, time, room); an open chat box. Four switch buttons labelled One click, Command, Guided steps, Open chat, with the existing icons. Under the screen, one line on when that way fits (today's table text). Starts on One click.

**L1 "Three questions" → cut (decided 2026-12-15).** Lesson 1 had too many things to do. The table is gone; Your turn carries the three questions on the reader's own product. Lesson 1 is now: try it (Four ways), test it (Which screen), apply it (Your turn).

**L2 "The six parts" → Find it (decided 2026-12-15).** A gym membership help chat. The card beside it asks one need at a time, worded as a need, never the part's name ("Tap where it tells you what it's looking at"). A right tap shows "Found it", the part's name as a heading and its note; a wrong tap shows "Not quite." and a hint. "n of 6 found", then Next question, Finish, Start again. Markers-and-list was tried and read as messy.

**L2 "First message has three jobs" → Tap the words.** One gym greeting (the Lisbon trip repeated the home page): "I help with your membership and class bookings. I can see your membership. Try: can I pause it for a month?" Each of the three phrases is a button; tapping one marks it and shows its job (today's table text). A "Show all three" option reveals every note at once.

## Behaviour every explainer has

- Real buttons, keyboard reachable, visible focus, `aria-pressed` or `aria-current` on the selected item; the note changes in a polite live region.
- A Reset control returning to the starting state.
- Every element that looks tappable responds; the rest is `pointer-events-none`.
- Transitions on change (120-200ms, ease-out), none with reduced motion.
- Works at 390px with no sideways scroll.
- Design tokens only; `brand:check` clean.
- Planned, not yet built: one `lesson_explainer_used {course, lesson, explainer}` event the first time a reader interacts with each explainer per page view. Left out of the lessons 1 and 2 pull request; add it before lessons 3 to 11.

## Where the content lives (builder check, my call)

The text stays in `guides.ts`, as a new `explainer` section type (one shape per kind) that replaces the table section. The guidebot search reads it like any other section. The download never rendered tables, so it loses nothing. Built this way rather than as a field on the table: each kind needs text the table never had (the question, the hint, the mock screen's words).

## Lesson 11 (builder check, my call)

Lesson 11 gets two explainers, not three: "who decides" (switch it) and "four moments" (play it out). Its "three checks" overlap its Your turn questions (undo, who it touches, preview), so they get the same treatment as lesson 1's three questions: a short list with a link down to Your turn.

## Look: reuse the pattern pages' demos (Imran's pointer)

The pattern pages' Implementation sections already have polished interactive demos (`src/components/examples/`, e.g. the Conversational UI guided chatbot with its header, bubbles, prompt chips and input bar). Explainers borrow those pieces and that look so the course and the pattern pages feel like one product. They don't embed a whole demo: a full demo teaches the pattern, an explainer teaches one point of one lesson. If a lesson's point is already exactly what a demo shows, the builder may embed it and say so.

## Left to the builder

Exact copy inside the mock screens, marker placement, and the data shape of each kind, within the above.

## Page layout (decided 2026-12-15)

The lesson page read as unstructured. Chosen after five sketches (option E):

- No Learn / Practice / Apply step labels on the lesson itself.
- The end-of-lesson activities sit together on one lightly tinted block under a small "Practice" label. The activities lose their own "Try it" and "Your turn" labels.
- The app's course sidebar stays on the left unchanged. The right-hand "On this page" list includes the activities, in place of the separate Try it and Your turn cards.
- "Your turn" stays only where checking your own product decides something: lessons 1 (button, steps or chat), 8 (voice at all?), 10 (ready to launch?) and 11 (safe to act on its own?). The other seven repeated the lesson's rules, which "Which screen would you ship?" already tests.
