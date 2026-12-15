# Lesson Ship Rounds (Conversational UI) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** End each of the first 11 Conversational UI lessons with one "Which screen would you ship?" round, with a phone slider, and record picks on lessons and on the homepage game.

**Architecture:** Pull the two-screen picker out of the homepage `ShipRound` into a shared `ShipPair` (side by side from `md`, a snap slider below it). `ShipRound` (homepage, multi-round) and a new `LessonShipRound` (one round, no score) both use it. Rounds for lessons live in TSX keyed by lesson slug; the lesson page looks one up and renders it between the lesson-finished marker and Previous / Up next. Picks go through the existing `trackAuditEvent` beacon.

**Tech Stack:** Next.js 15 app router, React 19, Tailwind with the repo's tokens, Jest + Testing Library.

**Spec:** `docs/superpowers/specs/2026-12-14-lesson-ship-rounds-design.md`

## Global Constraints

- Screens use the `demo-*` tokens only (made-up product, teal `--demo-brand`); UI chrome uses semantic tokens. `npm run brand:check` must pass on every commit.
- No em dashes in any copy. Plain words, no jargon (audience: designers and founders).
- Every round: two screens differing in one visible detail; `good` varies between 0 and 1 across the set; `pattern.slug` is a real directory in `src/data/patterns/patterns/`.
- A lesson round never blocks Up next and has no Skip button.
- Events: `ship_round_picked` `{ surface: 'home' | 'lesson', round, course?, lesson?, correct, attempt }` once per pick; `ship_round_skipped` `{ surface: 'home', round }` on homepage Skip. Never on view.
- Plain CSS transitions only; every motion has a `motion-reduce:` override; smooth scrolling off under reduced motion.
- WCAG AA: keyboard pick, `labels` as accessible names, visible focus, tab state announced.
- Type-check with `npx tsc --noEmit`, never `npm run build` while a dev server runs.
- Never commit `src/generated`, `node_modules`, `jest.setup.js`, `.env.local`. Add tests under `__tests__` with `git add -f`.

## Review Focus

- A reader on a phone swipes between screens: no pick happens until "Ship this one" is tapped. Test in Task 2 (swipe region has no click handler; only the buttons pick).
- A reader picks, taps Try again, picks again: the second event has `attempt: 2` and the reveal resets. Test in Task 4.
- A lesson with no round (lesson 12, or any other course): nothing renders and no gap is left. Test in Task 4.
- A lesson is renamed later: the registry test fails rather than the round silently vanishing. Test in Task 3.
- The homepage game behaves exactly as before on desktop (cursor events, score screen, Change answer). Existing `ShipRound.test.tsx` stays green in Task 2.

---

### Task 1: Record picks and skips

**Files:**
- Modify: `src/lib/audit/analytics.ts` (add to `AUDIT_EVENT_NAMES` after `'course_continue_clicked'`)
- Modify: `src/lib/analytics/growth.ts` (`SCANNER_REACHABLE_EVENTS`, with a one-line comment: scanners press buttons)
- Modify: `src/components/home/ShipRound.tsx` (`choose`, Skip path in `next`)
- Test: `src/components/home/__tests__/ShipRound.test.tsx`

**Interfaces:**
- Produces: event names `'ship_round_picked'`, `'ship_round_skipped'` accepted by `trackAuditEvent`.

- [ ] **Step 1: Write failing tests** in `ShipRound.test.tsx`, mocking `@/lib/audit/analytics`:
  - `it('records a pick with surface home, round id, correct and attempt 1')`: click the good option of round 0; expect `trackAuditEvent` called with `('ship_round_picked', { surface: 'home', round: SHIP_ROUNDS[0].id, correct: true, attempt: 1 })`.
  - `it('counts attempts after Change answer')`: pick, click "Change answer", pick the other; second call has `attempt: 2`, `correct: false`.
  - `it('records a skip')`: click Skip on round 0; expect `('ship_round_skipped', { surface: 'home', round: SHIP_ROUNDS[0].id })`.
- [ ] **Step 2: Run** `npx jest src/components/home/__tests__/ShipRound.test.tsx` → the three new tests FAIL.
- [ ] **Step 3: Implement.** Add both names to the allowlist and to `SCANNER_REACHABLE_EVENTS`. In `ShipRound`, keep `attempts: Record<string, number>` state; `choose` increments it and fires the pick event; `next` fires skip when the current round has no pick.
- [ ] **Step 4: Run** the same command plus `npx jest src/lib/analytics` → all PASS.
- [ ] **Step 5: Commit** `Ship rounds: record picks and skips`.

### Task 2: Shared `ShipPair` with a phone slider

**Files:**
- Create: `src/components/ship/ShipPair.tsx`
- Create: `src/components/ship/types.ts` (move `ShipNote`, `ShipRoundData` here; `home/ship-rounds.tsx` re-imports them)
- Modify: `src/components/home/ShipRound.tsx` (render `ShipPair` instead of its own `Option` grid)
- Test: `src/components/ship/__tests__/ShipPair.test.tsx`

**Interfaces:**
- Consumes: `ShipRoundData` (unchanged shape).
- Produces: `ShipPair({ round, pick, onPick }: { round: ShipRoundData; pick: 0 | 1 | null; onPick: (i: 0 | 1) => void }): JSX.Element`. Desktop (`md` and up): the existing whole-card option buttons, same classes and `aria-label="Option A: <label>"`, same notes and verdict rows. Below `md`: a row with `overflow-x-auto snap-x snap-mandatory` (`motion-reduce:scroll-auto`), one screen per snap point at full width; a tablist above with tabs "A" and "B" (after a pick: "A: ships" / "B: doesn't ship") that scroll their screen into view and mark `aria-selected` for the screen in view (IntersectionObserver); under each screen a button "Ship this one" with `aria-label="Ship option A"` that calls `onPick`. On phones the card itself is not a button (`pointer-events-none md:pointer-events-auto`, no hover styles).

- [ ] **Step 1: Write failing tests:**
  - `it('picks only from a ship button or a card, never from the slider row')`: render with `pick={null}`; fire `click` on the slider container (`data-testid="ship-slider"`); `onPick` not called. Click `Ship option B`; `onPick` called with `1`.
  - `it('shows verdicts on both screens after a pick')`: render with `pick={0}`; both `round.verdicts` texts are visible; both ship buttons are disabled.
  - `it('labels the tabs with the outcome after a pick')`: `pick={round.good}`; the good tab's name matches `/ships$/`, the other `/doesn.t ship$/`.
- [ ] **Step 2: Run** `npx jest src/components/ship` → FAIL (module missing).
- [ ] **Step 3: Implement `ShipPair`** by moving `Option` from `ShipRound.tsx` and adding the slider layer. Reserve the height of one screen plus tabs so the reveal causes no layout shift.
- [ ] **Step 4: Run** `npx jest src/components/ship src/components/home` → all PASS, including the untouched existing `ShipRound` tests.
- [ ] **Step 5: Commit** `Ship rounds: shared picker with a phone slider`.

### Task 3: Lesson round registry

**Files:**
- Create: `src/components/learn/lesson-rounds/index.ts`
- Create: `src/components/learn/lesson-rounds/conversational-ui-guide.tsx` (empty map for now; filled in Tasks 6 and 7)
- Test: `src/components/learn/lesson-rounds/__tests__/registry.test.ts`

**Interfaces:**
- Produces: `getLessonRound(courseSlug: string, lessonSlug: string): ShipRoundData | null` and `LESSON_ROUNDS: Record<string, Record<string, ShipRoundData>>` (course slug → lesson slug → round). Round ids are `<course>/<lesson>`.

- [ ] **Step 1: Write failing tests**, iterating every entry of `LESSON_ROUNDS`:
  - `it('keys every round by a real lesson of its course')`: for each course, the lesson slugs from `getLessonLinks(guide).map(l => l.url.split('/').pop())` contain every key.
  - `it('links every round to a real pattern')`, `it('varies the good side within each course')` (skip when a course has fewer than 2 rounds), `it('has no em dashes')` (same copy fields as the homepage test), `it('gives each round an id of course/lesson')`.
  - `it('returns null for a lesson without a round')`: `getLessonRound('conversational-ui-guide', 'not-a-lesson')` is `null`; `getLessonRound('claude-code-learning-path', 'anything')` is `null`.
- [ ] **Step 2: Run** `npx jest src/components/learn/lesson-rounds` → FAIL.
- [ ] **Step 3: Implement** the index and the empty course map.
- [ ] **Step 4: Run** → PASS.
- [ ] **Step 5: Commit** `Lesson rounds: registry and checks`.

### Task 4: `LessonShipRound` on the lesson page

**Files:**
- Create: `src/components/learn/LessonShipRound.tsx` (`'use client'`)
- Modify: `src/app/guides/[slug]/[lesson]/page.tsx` (after `<LessonDoneMarker … />`, before the lesson navigation `<nav>`)
- Test: `src/components/learn/__tests__/LessonShipRound.test.tsx`

**Interfaces:**
- Consumes: `ShipPair` (Task 2), `getLessonRound` (Task 3), `trackAuditEvent`.
- Produces: `LessonShipRound({ course, lesson }: { course: string; lesson: string }): JSX.Element | null`. The page calls `getLessonRound` server-side only to decide whether to render; the component imports the round itself (rounds hold JSX, so they cannot be passed as props across the server/client boundary).

Layout: a `section` with `aria-labelledby`, eyebrow "Try it", heading "Which screen would you ship?" (`type-h3`), the round's `setup` line, `ShipPair`, then after a pick: "Good call." or "That one has a problem.", a link "The pattern: <name>" to `/patterns/<slug>`, and a "Try again" button. No progress dots, no score, no Skip. Does not dispatch `cursors:point` / `cursors:release`. `mb-12`, and the card styling matches `ShipRound`'s outer card at a smaller padding.

- [ ] **Step 1: Write failing tests:**
  - `it('renders nothing for a lesson without a round')`: `container` is empty.
  - `it('records a lesson pick with course, lesson and attempt')`: with a test round injected via `jest.mock` of the registry, click `Ship option A` → `('ship_round_picked', { surface: 'lesson', round: 'c/l', course: 'c', lesson: 'l', correct: <bool>, attempt: 1 })`.
  - `it('Try again resets the reveal and counts the next pick as attempt 2')`.
  - `it('links the pattern after a pick')`: link `The pattern: <name>` has `href="/patterns/<slug>"`.
  - `it('has no skip button')`: `queryByRole('button', { name: /skip/i })` is null.
- [ ] **Step 2: Run** `npx jest src/components/learn/__tests__/LessonShipRound.test.tsx` → FAIL.
- [ ] **Step 3: Implement** the component and add it to the page.
- [ ] **Step 4: Run** the test file and `npx tsc --noEmit` (no errors in changed files) → PASS.
- [ ] **Step 5: Commit** `Lessons: a ship round before Up next`.

### Task 5: Rounds on the Growth page

**Files:**
- Modify: `src/lib/analytics/courses.ts`, `src/lib/analytics/growth-data.ts`, `src/app/admin/growth/page.tsx`
- Test: `src/lib/analytics/__tests__/courses.test.ts`

**Interfaces:**
- Produces: `CourseRow` gains `roundPlayers: number` (distinct readers with a lesson pick in that course) and `roundRightFirst: number` (distinct readers whose `attempt: 1` pick was correct at least once). New `buildCourseTable(rows, courses, picks?)` third argument `picks: Array<{ properties: unknown; ipHash: string | null }>` of `ship_round_picked` rows with `surface: 'lesson'`; defaults to `[]`.

- [ ] **Step 1: Write failing tests:** two readers pick in course A, one correct on attempt 1, the other wrong on attempt 1 then right on attempt 2 → `roundPlayers: 2`, `roundRightFirst: 1`; home-surface picks are ignored; existing tests unchanged.
- [ ] **Step 2: Run** `npx jest src/lib/analytics/__tests__/courses.test.ts` → FAIL.
- [ ] **Step 3: Implement.** Query `ship_round_picked` with the same `realPeople`, scanner and 4-week filters as the lesson query. Add a column "Played the round" showing `roundPlayers` and "(n right first time)" to the Course completions table, and a homepage line under it: homepage picks and skips over 4 weeks.
- [ ] **Step 4: Run** `npx jest src/lib/analytics` → PASS.
- [ ] **Step 5: Commit** `Growth: who plays the lesson rounds`.

### Task 6: Conversational UI rounds, lessons 1 to 6

**Files:**
- Modify: `src/components/learn/lesson-rounds/conversational-ui-guide.tsx`

Lesson slug → pattern (from the spec): what-is-conversational-ui-and-what-it-isnt → conversational-ui; anatomy-of-a-chat-interface → contextual-assistance; building-message-bubbles-in-react → trust-calibration; typing-indicators-and-streaming-responses → agent-status-monitoring; suggested-prompts-and-conversation-starters → guided-learning; managing-conversation-context → selective-memory. Confirm each slug with `getLessonLinks`; the registry test fails if one is wrong.

Each round: read the lesson first and test its main idea with a human scenario (a travel booking, a bank, a recipe app, a clinic, not "the model"). Reuse the `Frame`, `User`, `Ai` building blocks from `home/ship-rounds.tsx` (export them). Verdicts: one sentence each, saying what the person would feel or do. Notes: 1 to 2 per screen pinned on the deciding detail. Good side alternates.

- [ ] **Step 1: Write the six rounds.**
- [ ] **Step 2: Run** `npx jest src/components/learn` → PASS.
- [ ] **Step 3: Look:** on the dev server, open each of the six lessons at 1440px and at 390px (phone); the difference between A and B is visible without reading the verdicts. Save screenshots to the job tmp folder.
- [ ] **Step 4: Commit** `Conversational UI: rounds for lessons 1 to 6`.

### Task 7: Conversational UI rounds, lessons 7 to 11

Same as Task 6 for: error-handling-and-fallback-design → error-recovery; voice-interface-design-patterns → multimodal-interaction; accessibility-in-conversational-ui → universal-access-patterns; putting-it-all-together-architecture-checklist → feedback-loops; agentic-conversational-ui-when-ai-takes-actions → intent-preview. Lesson 12 gets no round. The voice round shows its screens as a phone with spoken lines as captions, since voice has no chat window.

- [ ] **Step 1: Write the five rounds.** **Step 2: Run** tests. **Step 3: Look** at 1440px and 390px. **Step 4: Commit** `Conversational UI: rounds for lessons 7 to 11`.

### Task 8: Final checks and pull request

- [ ] Run `npx jest src/components/home src/components/ship src/components/learn src/lib/analytics src/data/__tests__ src/lib/guides` → all PASS.
- [ ] `npx tsc --noEmit` clean for changed files; `npm run brand:check` passes.
- [ ] Keyboard-only run through one lesson round on desktop and phone width: tab to the tabs and the ship buttons, pick, Try again.
- [ ] Homepage game on desktop unchanged (cursors fly in, score screen works); on phone it uses the slider.
- [ ] Push and open the pull request; body lists the 11 lesson-to-pattern pairs and the new events.
