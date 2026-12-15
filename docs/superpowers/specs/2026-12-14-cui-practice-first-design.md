# Building Conversational UI: less theory, more practice

Date: 2026-12-14. Approved in conversation by Imran ("seems good lets go ahead").
Builds on: the lesson ship rounds (spec `2026-12-14-lesson-ship-rounds-design.md`, branch `worktree-lesson-ship-rounds`), which must ship first.

## Intent

Imran: the courses are "very theoretical" with "a lot of content"; lesson 1 is "a shit load of content". He wants less theory and more practice, starting with Building Conversational UI (`conversational-ui-guide`), then the other courses.

Evidence: the course is about 7,300 words over 12 lessons (lesson 1: 936, lesson 2: 878, lesson 11: 1,561). Since Oct 28, 134 people finished a lesson in this course and 108 of them finished only one. Lessons 3, 4 and 9 teach React code to an audience of designers.

## Goals

- Every lesson (1 to 11) follows one shape:
  1. The idea, in one or two sentences (the existing `intro` section, rewritten).
  2. The essentials, about 300 words (lesson 11 may run to about 450). Tables kept, trimmed to one line per row.
  3. Which screen would you ship? (the existing lesson round; unchanged position, before Up next).
  4. Your turn: an on-page check the reader applies to their own product (new, below).
  5. Up next (unchanged).
- Course total drops from about 7,300 to about 3,500 words.
- Lessons 3, 4 and 9 are rewritten around the design decision; their code moves into a collapsed "For your developer" block instead of being deleted.
- Lesson durations (`duration`) are updated to match the new length.

## Non-goals

- Other courses (they follow once this one has been read for a few weeks).
- Lesson 12 (the bridge to Evals) keeps its current content; no round, no Your turn.
- A sorting exercise was considered for lesson 1 and dropped by Imran: two practices per lesson, the ship round and Your turn.
- No new course, no reordering of lessons, no URL changes (lesson slugs come from titles: keep titles unchanged so URLs and the round registry keep working).

## Anti-goals

- Losing search traffic. Lesson pages are entry points from Google; a lesson that ranks for a phrase must keep that phrase's content in condensed form.
- Quiz feel: no scores, no "wrong!" states in Your turn. It gives advice, not marks.
- Jargon for designers (no "component", "state", "render" in prose; see the "Demos are for non-developers" memory).
- Blocking Up next, or putting Your turn before the essentials.
- Storing what readers type about their own product.

## Your turn (new)

An on-page check, one per lesson, built from that lesson's checklist.

```
YOUR TURN · Check one of yours

What's the moment?  [ Customer asks where their order is ]

Can we tell what they want without asking?   Yes / No
Will they do this again and again?           Yes / No
Is it costly if it goes wrong?               Yes / No

→ Use a button: "Track order" on the order page.
  Chat only if they ask something the button can't answer.
  Pattern: Conversational UI
```

- One optional free-text field (the moment) and 2 to 4 yes/no questions per lesson, written by the builder from that lesson's main rule (most lessons have no checklist today).
- The answer appears as soon as every question has an answer. It echoes the reader's moment back in its first line where it reads naturally; otherwise it does not depend on the text.
- Answers map to an outcome with a per-lesson rule authored next to the questions (data, not code branches spread through a component). Every answer combination must map to an outcome; a test enforces it.
- Each outcome links the pattern it recommends; by default the lesson round's pattern, and outcomes in one lesson may link different patterns. (My call.)
- A Reset ("Check another") clears it. Accessible: real radio groups or toggle buttons with `aria-pressed`, a labelled text field, the outcome in a polite live region.
- Recording: `lesson_your_turn_completed {course, lesson, outcome}` once per page view, when every question first has an answer (a deliberate action). The typed moment is never sent anywhere. Added to `AUDIT_EVENT_NAMES` and `SCANNER_REACHABLE_EVENTS`.
- Growth page: a "Did Your turn" count per course next to "Played the round".
- Same visual language as the lesson round card (surface card, `type-eyebrow`, tokens only).

## For your developer

- Code sections (`type: 'code'`) in a lesson move into one collapsed block titled "For your developer", placed after the essentials and before the round. Closed by default; opens in place with a transition; keyboard and screen-reader operable (`<details>`/`<summary>` is acceptable).
- `code-preview` sections (visual demos) stay in the essentials if they show the design decision; otherwise they go into the block too. Builder's call per lesson, stated in the PR.

## Content edits, per lesson

The builder rewrites each lesson's content in `src/data/guides.ts` to the shape above. Rules:
- Keep each lesson's main rule:
  1. Use a button or menu when intent is clear; open chat only when it is not.
  2. The first message says what the assistant is for and what it can see.
  3. Who said what is obvious: your messages right and filled, the assistant's left and neutral, about 75% width.
  4. Stream the answer as it arrives instead of a long spinner; typing dots only for short waits.
  5. Three or four short starters in the empty state; follow-ups just above the input.
  6. If it remembers something, a visible line says so, with a way to change it.
  7. Errors appear in the conversation with Try again, and the typed text is kept.
  8. Voice shows listening, a transcript of what was heard, and anything longer than three items on screen.
  9. Each message is labelled with who said it, not told apart by colour alone; new messages are announced.
  10. Before launch: the reader can see what the assistant reads and can report a wrong answer.
  11. Before it sends, deletes or spends, it previews the action with approve and cancel.
- Merge sections that repeat the same idea (lesson 1: the spectrum, chat vs traditional UI and the intent-clarity table say one thing; keep the four-modes table).
- Move content that belongs to another lesson rather than deleting it (lesson 1's "text vs voice vs multimodal" moves to lesson 8).
- Keep `further-reading` sections as they are.
- Plain words, no em dashes, British or American spelling as the course already uses.
- Before cutting, check Google Search Console for the course's lesson URLs and list any query with clicks; the condensed lesson must still answer it. (My call: the 2026-10-19 export on this machine is good enough; not a hard gate. If a lesson has no clicks, cut freely.)

## Measurement

Read 4 weeks after launch, on the Growth page. (My call, from the reviewer:) shorter lessons will raise "lessons finished" on their own, because the marker fires at the end of the text, so that number is not the measure. Judge on: the existing "Readers per lesson" line (do more people reach lesson 2, 3, ...), round plays, and Your turn completions. No new analytics beyond the Your turn count.

## Approaches considered

- **A. Practice on the page** (picked, combined with B's idea): shorter lessons broken up by exercises the reader does on the page. Measurable and self-contained.
- **B. A task on your own product**: a 10-minute homework at the end. Real but unmeasurable and mostly skipped; folded into A as the on-page Your turn.
- **C. One project across the course** (design a bank help chat lesson by lesson): most valuable, heaviest to build and to rewrite; not now.
- A lesson-1 sorting exercise was sketched and dropped to keep two practices per lesson.

## Constraints

- Design tokens only; `npm run brand:check` passes.
- Tests force-added (`git add -f`): `.gitignore` ignores `__tests__/`.
- One pull request for this course, after the lesson rounds PR has merged.

## Left to the builder

- Exact wording of each lesson, each Your turn's questions and outcomes, within the rules above.
- Which `code-preview` sections stay visible.
- Component and file names.
