# Lesson "Which would you ship?" rounds: design

Date: 2026-12-14. Status: draft for approval.

## Intent and why

The site reads as theory. Imran wants learners to feel why a pattern matters by making a choice, not only reading about it. The homepage already has a game for this ("Which screen would you ship?", `src/components/home/ShipRound.tsx`): two small screens from a made-up product, one using a pattern, the reader picks, then both verdicts and the pattern appear.

Traffic decided where it goes first (28 days to 2026-12-14, real visitors): courses are 33% of page views and 1,167 visitors, patterns 18% and 672. Of the courses, the two biggest (Claude Code, Claude Design) are how-to tutorials where a design-judgment choice does not fit. The next three are design courses: AI Evals for Designers, Building Conversational UI, and the new Designing AI Agents. Lesson data since 28 Oct shows most readers finish one lesson and leave (Conversational UI: 108 of 134 readers finished only one).

So: **one round at the end of every lesson in those three courses** (Conversational UI 11, Agents 6, Evals 5 if it gets a variant), starting with Conversational UI.

## Goals

- Each of the 23 lessons ends with one round that tests the lesson's main idea, placed after the lesson text and before Previous / Up next (the order from PR #207).
- Answering takes under 20 seconds: look, pick, see why.
- The reveal names the pattern and links to it, so pattern pages benefit too.
- We can tell whether people play: picks are recorded, on lessons and on the homepage game (which records nothing today).

## Non-goals

- Pattern pages, the how-to courses (Claude Code, Claude Design, Cursor, GitHub, Copilot, Claude Docs/Slides/Explore), and Using AI UX Skills. Later, if the data says rounds work.
- Scoring across lessons, streaks, badges or leaderboards.
- Saving answers anywhere but the visitor's browser session.

## Anti-goals (would make this a failure even if it works)

- A round that blocks Up next or has to be answered to continue. It is optional, and Up next stays one scroll below.
- A quiz about wording ("which sentence is true"). Every round is two screens that differ in one visible detail, as on the homepage.
- Jargon. Audience is designers and founders: human scenarios, plain words (see the demo rules: no dead clicks, reset, WCAG AA).
- A round whose "right" answer the lesson did not teach.

## Constraints

- Reuse `ShipRound` and its `ShipRoundData` shape; do not fork the visuals. It already takes `rounds` as a prop.
- Screens are JSX (ReactNode), so rounds cannot live in `src/data/guides.ts` (JSON-style data). They live in TSX files keyed by course and lesson slug.
- Screens use the existing `demo-*` tokens (the made-up product's teal, `--demo-brand #0f766e`), so they read as someone else's app, not aiux.
- Design tokens are enforced pre-commit (`npm run brand:check`); no raw colours.
- Accessibility: keyboard pick, `labels` for each screen, visible focus, AA contrast, reduced motion respected.
- Lesson pages are server-rendered; the round is a client island and must not move the lesson's LCP or cause layout shift (reserve its height).
- Event names go through the allowlist in `src/app/api/events/route.ts`. A pick is a deliberate tap, but mail scanners press buttons, so the new event joins `SCANNER_REACHABLE_EVENTS` in `src/lib/analytics/growth.ts`.

## Approaches considered

1. **One round per lesson, end of lesson (chosen).** Reaches the most readers, acts as a checkpoint right before Up next, and targets the lesson-1 drop-off. Cost: 23 hand-drawn screen pairs.
2. **Three-round games on pattern pages.** Fewer, clearer units (38) reusing the homepage format, but pattern pages get about half the traffic. Deferred.
3. **A round mid-lesson, after the key idea.** Closer to the teaching moment, but each needs a hand-placed position and splits the reading. Rejected for now.

## Decided

- **Placement:** after the lesson text and the lesson-finished marker, before Previous / Up next. The lesson-finished marker stays at the end of the lesson text, so skipping the round never changes completion counts.
- **Single-round mode:** in a lesson, `ShipRound` shows one round with no "Question 1 of 1", no score screen and no Next button. After a pick: both verdicts, the notes on each screen, and "The pattern: <name>" linking to `/patterns/<slug>`. A "Try again" control resets it (demos need a reset). Heading: "Which screen would you ship?" with the round's `setup` line beneath.
- **Homepage cursor effects** (`cursors:point` / `cursors:release`) only matter on the homepage; harmless elsewhere, but single-round mode should not fire them.
- **Recording:** new event `ship_round_picked` with `{ surface: 'home' | 'lesson', round: <round id>, course?, lesson?, correct: boolean, attempt: number }`, fired once per pick. Also `ship_round_skipped` on the homepage Skip. No event on view (house rule: decisions are recorded on deliberate actions, never on a page load).
- **Where rounds live:** `src/components/learn/lesson-rounds/<course-slug>.tsx`, each exporting a map of lesson slug to `ShipRoundData`, plus an index that looks up `(courseSlug, lessonSlug)`. A lesson with no round renders nothing.
- **Test:** every round's `pattern.slug` is a real pattern directory (as the homepage test already checks), and every key is a real lesson slug of that course, so a renamed lesson cannot orphan a round.
- **Shipping order (revised 2026-12-14, Imran approved):** one pull request per course. First: the shared single-round mode, the phone slider, the recording, and **Building Conversational UI**: 11 rounds, one per lesson except lesson 12 (a short bridge into Evals). Then Designing AI Agents (6). AI Evals last and only if rounds work: its lessons teach a method and link no patterns, so it would need a variant whose reveal names the lesson's idea instead of a pattern.
- **Conversational UI pattern per lesson** (only 3 lessons link patterns inline, so these are Claude's picks, one per round): 1 What Is Conversational UI: conversational-ui. 2 Anatomy of a Chat Interface: contextual-assistance. 3 Message Bubbles: trust-calibration. 4 Typing Indicators and Streaming: agent-status-monitoring. 5 Suggested Prompts: guided-learning. 6 Managing Context: selective-memory. 7 Error Handling: error-recovery. 8 Voice: multimodal-interaction. 9 Accessibility: universal-access-patterns. 10 Architecture Checklist: feedback-loops. 11 Agentic Conversational UI: intent-preview.
- **Growth page:** add plays and right-first-time share per course to the existing "Course completions" card, in the first pull request, so results are visible from day one.

## Settled after the builder check (Claude's calls, for Imran to check)

- **Builds on PR #207.** This work starts from master after #207 (Up next straight after the lesson text) is merged, so placement is not a guess and the two do not conflict on the lesson page.
- **Phones: a slider (Imran's call, 2026-12-14).** Below the tablet breakpoint the two screens do not stack and do not shrink. They sit in a horizontal slider, one full-size screen at a time: swipe between A and B, or tap the "A" / "B" tabs above it (the tabs are the keyboard and screen-reader route, and show which one is in view). Each screen has its own "Ship this one" button, so a pick is never a stray tap during a swipe. After a pick, the slider shows the picked screen with its verdict and notes, and the other screen's verdict is one swipe away (the tabs then read "A: ships" / "B: does not ship"). Snap scrolling with CSS (`scroll-snap`), no animation library; reduced motion turns off smooth scrolling. The round's height is one screen plus the tabs, so Up next stays about one scroll below. Desktop and tablet keep the side-by-side layout. Use the same slider for the homepage game on phones.
- **No Skip in lessons.** The round never blocks anything and Up next is right below it, so a lesson round has no Skip button. Not picking is simply not recorded. The homepage keeps its Skip, now recorded as `ship_round_skipped`.
- **Who counts as a reader:** "share who pick" is picks divided by readers who reached the end of the lesson text (`course_lesson_completed`), the moment the round comes into view.
- **First pick:** every pick fires `ship_round_picked` with an `attempt` number from the component (1 for the first pick on that page view, 2 after Try again, and so on). "Right first time" counts only `attempt: 1`.

## Left to the builder

- Each round's scenario, screens, verdicts and notes, drawn from the lesson's own examples and its "Patterns behind this lesson". One pattern per round; the good screen's position (A or B) varies.
- Exact heading copy, spacing and the reserved height.
- How the single-round mode is implemented inside `ShipRound` (prop, or a thin wrapper).

## Success, and when to look

Read after four weeks live per course: share of lesson readers who pick, share right first time, and whether lesson-2 readership in those courses rises against the 28 Oct to 14 Dec baseline. If almost nobody plays, stop before the other courses rather than finishing all 23.
