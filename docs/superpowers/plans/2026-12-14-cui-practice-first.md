# Conversational UI: Practice First Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Cut Building Conversational UI lessons 1 to 11 to about 300 words of essentials each, add a "Your turn" check per lesson, and fold code into a closed "For your developer" block.

**Architecture:** A new `YourTurn` client component reads per-lesson data (questions + an outcome rule) from a registry beside the lesson rounds and sits between the round and Up next. `LessonRenderer` gains a `collapseCode` option that gathers `code` sections into one `<details>` after the essentials; the lesson page turns it on for courses listed as practice-first. Lesson text is rewritten in `src/data/guides.ts`, guarded by a word-budget test.

**Tech Stack:** Next.js 15, React 19, TypeScript, Tailwind v4 tokens, Jest + RTL, Prisma (Growth page).

**Spec:** `docs/superpowers/specs/2026-12-14-cui-practice-first-design.md`

**Base:** master after the lesson rounds PR (`worktree-lesson-ship-rounds`) has merged. New worktree `cui-practice-first`.

## Global Constraints

- Lesson shape: idea (intro) → essentials (~300 words; lesson 11 up to ~450) → round → Your turn → Up next.
- Lesson titles unchanged (slugs come from titles; the round registry test enforces it).
- Lesson 12 untouched; no Your turn on it.
- `further-reading` sections kept as they are.
- No scores or "wrong" states in Your turn; it gives advice.
- The typed moment is never sent anywhere. Event: `lesson_your_turn_completed {course, lesson, outcome}`, once per page view, in `AUDIT_EVENT_NAMES` and `SCANNER_REACHABLE_EVENTS`.
- Design tokens only; no em dashes in copy; no jargon in prose ("component", "state", "render").
- Tests force-added with `git add -f`.

## Review Focus

1. Reader leaves the moment blank: the outcome still reads as a complete sentence (no "for ''").
2. Reader changes an answer after the outcome shows: the outcome updates; the event is not sent again.
3. Keyboard only: every yes/no is reachable and its pressed state is announced.
4. A `code-preview` inside the closed developer block still works once opened.
5. A lesson that brings search clicks loses the phrase people searched for.

Tests for 1 to 4 are in Tasks 1 and 2; 5 is a manual check in Task 4.

---

### Task 1: Your turn

**Files:**
- Create: `src/components/learn/your-turn/types.ts`, `src/components/learn/your-turn/index.ts`, `src/components/learn/your-turn/conversational-ui-guide.ts`, `src/components/learn/YourTurn.tsx`
- Modify: `src/lib/audit/analytics.ts`, `src/lib/analytics/growth.ts`, `src/app/guides/[slug]/[lesson]/page.tsx` (after `LessonShipRound`, before the lesson `<nav>`)
- Test: `src/components/learn/__tests__/YourTurn.test.tsx`, `src/components/learn/your-turn/__tests__/registry.test.ts`

**Interfaces:**
- Produces:
  - `type YourTurnOutcome = { id: string; title: (moment: string) => string; body: string; pattern: { slug: string; name: string } }`
  - `type YourTurnData = { id: string; prompt: string; placeholder: string; questions: string[]; outcomes: YourTurnOutcome[]; decide: (answers: boolean[]) => string /* outcome id */ }`
  - `getYourTurn(course: string, lesson: string): YourTurnData | null`, `YOUR_TURNS: Record<string, Record<string, YourTurnData>>`
  - `YourTurn({ course, lesson }: { course: string; lesson: string }): JSX.Element | null` (looks the data up itself, like `LessonShipRound`)

- [ ] **Step 1: Write failing tests** with a test entry injected by `jest.mock('../your-turn')`:
  - `it('shows no outcome until every question is answered')`
  - `it('shows the outcome and records it once')`: answer all; `trackAuditEvent` called once with `('lesson_your_turn_completed', { course: 'c', lesson: 'l', outcome: '<id>' })`; change one answer; outcome text changes; still called once.
  - `it('never sends the typed moment')`: type "secret thing"; no `trackAuditEvent` argument contains it.
  - `it('reads well with the moment left blank')`: outcome title has no `''` and no double space.
  - `it('Check another clears answers and text')`.
  - `it('marks yes/no as pressed buttons')`: each answer button has `aria-pressed`.
  - Registry test: every lesson 1 to 11 of `conversational-ui-guide` has an entry keyed by its real slug (via `getLessonsForCourse`); lesson 12 has none; for every entry, `decide` over all `2^questions.length` answer combinations returns an id present in `outcomes`; 2 to 4 questions; every outcome pattern slug is a real directory under `src/data/patterns/patterns/`; no em dash in any copy (call `title('')` and `title('x')`).
- [ ] **Step 2: Run** `npx jest src/components/learn` → new tests FAIL.
- [ ] **Step 3: Implement.** Card styling matches `LessonShipRound` (eyebrow "Your turn", heading "Check one of yours"). Labelled text field; each question a pair of Yes/No buttons with `aria-pressed`; outcome in an `aria-live="polite"` region; "Check another" resets. Data file starts empty; the registry test's per-lesson coverage is `it.todo` until Task 5 to 7 fill it (switch to `it` in Task 7). Add the event to both lists. Render on the page only when `getYourTurn` returns data.
- [ ] **Step 4: Run** the same → PASS; `npx tsc --noEmit` clean for changed files.
- [ ] **Step 5: Commit** `Lessons: Your turn check`.

### Task 2: For your developer

**Files:**
- Create: `src/lib/guides/practice-first.ts`
- Modify: `src/components/ui/LessonRenderer.tsx`, `src/app/guides/[slug]/[lesson]/page.tsx`
- Test: `src/components/ui/__tests__/LessonRendererDevBlock.test.tsx`

**Interfaces:**
- Produces: `PRACTICE_FIRST_COURSES: ReadonlySet<string>` (`'conversational-ui-guide'`); `LessonRenderer` prop `collapseCode?: boolean`.

- [ ] **Step 1: Failing tests:** with `collapseCode`, `code` sections render inside one `<details>` whose `<summary>` reads "For your developer", placed after all other body sections; it is closed by default; without `collapseCode` output is unchanged; a lesson with no code sections renders no `<details>`; a `code-preview` marked to stay (default) renders outside the block.
- [ ] **Step 2: Run** `npx jest src/components/ui` → FAIL.
- [ ] **Step 3: Implement.** Page passes `collapseCode={PRACTICE_FIRST_COURSES.has(courseSlug)}`. Opening is a height/opacity transition with `motion-reduce` off; summary keyboard-operable (native).
- [ ] **Step 4: Run** → PASS.
- [ ] **Step 5: Commit** `Lessons: code folds into For your developer`.

### Task 3: Growth count

**Files:** Modify `src/lib/analytics/courses.ts`, `src/lib/analytics/growth-data.ts`, `src/app/admin/growth/page.tsx`. Test: `src/lib/analytics/__tests__/courses.test.ts`.

**Interfaces:** `CourseRow.yourTurnDone: number` (distinct readers with a `lesson_your_turn_completed` in that course); `buildCourseTable(rows, courses, picks?, yourTurns?)` with `yourTurns: LessonDoneRow[]` defaulting to `[]`.

- [ ] **Step 1: Failing test:** two readers, three events in course A → `yourTurnDone: 2`; default `0`.
- [ ] **Step 2: Run** `npx jest src/lib/analytics` → FAIL.
- [ ] **Step 3: Implement**; query with the same `realPeople`, scanner and 4-week filters; column "Did Your turn".
- [ ] **Step 4: Run** → PASS. **Step 5: Commit** `Growth: Your turn per course`.

### Task 4: Word budget and search check

**Files:** Test: `src/data/__tests__/cui-practice-first.test.ts`. Write: `.superpowers/sdd/cui-search-phrases.md` (not committed).

- [ ] **Step 1:** Read the 2026-10-19 Search Console export; list each `/guides/conversational-ui-guide/*` URL with clicks and its top queries into the notes file. Lessons without clicks: note "no clicks".
- [ ] **Step 2: Write the budget test** (counts words of every section except `code`, `code-preview` and `further-reading`): lessons 1 to 10 ≤ 400, lesson 11 ≤ 550, lesson 12 unchanged in count from today (assert its current count), titles equal today's 12 titles (hard-coded list). Run → FAIL (today's counts).
- [ ] **Step 3: Commit** the test as `it.skip` blocks per lesson, each switched on by the task that rewrites that lesson.

### Task 5: Lessons 1 to 4 (content + Your turn)

**Files:** Modify `src/data/guides.ts` (lessons 1 to 4 of `conversational-ui-guide`), `src/components/learn/your-turn/conversational-ui-guide.ts`, `src/data/__tests__/cui-practice-first.test.ts`.

- [ ] **Step 1:** Unskip the budget tests for lessons 1 to 4; run → FAIL.
- [ ] **Step 2:** Rewrite each lesson to the shape in the spec, keeping its main rule (spec list) and every search phrase from the notes. Lesson 1: keep the four-modes table, merge the spectrum and chat-vs-traditional sections into it, move "text vs voice vs multimodal" to lesson 8's data (append to lesson 8 now, trimmed in Task 6). Lessons 3 and 4: the prose is about the design decision; code stays in `code` sections (folded by Task 2). Update `duration`.
- [ ] **Step 3:** Write Your turn for lessons 1 to 4 (lesson 1's questions are the spec's three).
- [ ] **Step 4: Run** `npx jest src/data src/components/learn` → PASS. **Look:** each lesson at 1440px and 390px on the dev server.
- [ ] **Step 5: Commit** `Conversational UI: lessons 1 to 4, practice first`.

### Task 6: Lessons 5 to 8

Same as Task 5 for lessons 5 to 8. Commit `Conversational UI: lessons 5 to 8, practice first`.

### Task 7: Lessons 9 to 11

Same as Task 5 for lessons 9 to 11. Switch the registry coverage `it.todo` to `it`. Commit `Conversational UI: lessons 9 to 11, practice first`.

### Task 8: Final checks and PR

- [ ] `npx jest` for changed areas, `npx tsc --noEmit`, `npm run brand:check`; whole-branch review; push; open the PR with before/after word counts per lesson and the search-phrase notes summarised.
