/**
 * Course completions for the admin Growth page (2026-12-14).
 *
 * Built from `course_lesson_completed`, which fires when a reader scrolls to
 * the end of a lesson (LessonDoneMarker). A reader is an IP hash: no accounts,
 * so one person on two devices counts twice and a shared office counts once.
 */

export const LESSON_DONE_EVENT = 'course_lesson_completed';

export interface LessonDoneRow {
  properties: unknown;
  ipHash: string | null;
}

export interface CourseRow {
  slug: string;
  title: string;
  lessonCount: number;
  /** People who finished at least one lesson. */
  readers: number;
  /** Distinct (reader, lesson) pairs: a re-read is not counted twice. */
  lessonsFinished: number;
  /** People who finished every lesson the course has. */
  finishedCourse: number;
  /** For each lesson, in course order: how many people finished it. */
  byLesson: Array<{ slug: string; title: string; readers: number }>;
  /** People who picked a screen in one of the course's lesson rounds. */
  roundPlayers: number;
  /** Of those, people whose first pick on a page view was right at least once. */
  roundRightFirst: number;
  /** People who answered every question of a Your turn check in the course. */
  yourTurnDone: number;
}

export const YOUR_TURN_EVENT = 'lesson_your_turn_completed';

export const SHIP_PICK_EVENT = 'ship_round_picked';
export const SHIP_SKIP_EVENT = 'ship_round_skipped';

/** A `ship_round_picked` row: { surface, round, course?, lesson?, correct, attempt }. */
export type ShipPickRow = LessonDoneRow;

export interface CourseInfo {
  slug: string;
  title: string;
  lessons: Array<{ slug: string; title: string }>;
}

export function buildCourseTable(
  rows: LessonDoneRow[],
  courses: CourseInfo[],
  picks: ShipPickRow[] = [],
  yourTurns: LessonDoneRow[] = [],
): CourseRow[] {
  const didYourTurn = new Map<string, Set<string>>();
  yourTurns.forEach((r, i) => {
    const p = (r.properties ?? {}) as { course?: unknown };
    if (typeof p.course !== 'string') return;
    didYourTurn.set(p.course, (didYourTurn.get(p.course) ?? new Set<string>()).add(r.ipHash ?? `yt-${i}`));
  });

  // course -> readers who played, and readers right on a first attempt
  const players = new Map<string, Set<string>>();
  const rightFirst = new Map<string, Set<string>>();
  picks.forEach((r, i) => {
    const p = (r.properties ?? {}) as { surface?: unknown; course?: unknown; correct?: unknown; attempt?: unknown };
    if (p.surface !== 'lesson' || typeof p.course !== 'string') return;
    const reader = r.ipHash ?? `pick-${i}`;
    players.set(p.course, (players.get(p.course) ?? new Set<string>()).add(reader));
    if (p.attempt === 1 && p.correct === true) {
      rightFirst.set(p.course, (rightFirst.get(p.course) ?? new Set<string>()).add(reader));
    }
  });

  // reader -> lessons finished, per course
  const seen = new Map<string, Map<string, Set<string>>>();
  rows.forEach((r, i) => {
    const p = (r.properties ?? {}) as { course?: unknown; lesson?: unknown };
    if (typeof p.course !== 'string' || typeof p.lesson !== 'string') return;
    // Without an IP hash the row still counts as its own reader.
    const reader = r.ipHash ?? `row-${i}`;
    const course = seen.get(p.course) ?? new Map<string, Set<string>>();
    const lessons = course.get(reader) ?? new Set<string>();
    lessons.add(p.lesson);
    course.set(reader, lessons);
    seen.set(p.course, course);
  });

  const info = new Map(courses.map((c) => [c.slug, c]));
  const table: CourseRow[] = [];
  Array.from(seen.entries()).forEach(([slug, readers]) => {
    const c = info.get(slug);
    if (!c) return; // a course since removed or renamed
    const known = new Set(c.lessons.map((l) => l.slug));
    let lessonsFinished = 0;
    let finishedCourse = 0;
    const perLesson = new Map<string, number>();
    readers.forEach((done) => {
      const valid = Array.from(done).filter((l) => known.has(l));
      lessonsFinished += valid.length;
      if (known.size > 0 && valid.length === known.size) finishedCourse++;
      valid.forEach((l) => perLesson.set(l, (perLesson.get(l) ?? 0) + 1));
    });
    table.push({
      slug,
      title: c.title,
      lessonCount: c.lessons.length,
      readers: readers.size,
      lessonsFinished,
      finishedCourse,
      byLesson: c.lessons.map((l) => ({ slug: l.slug, title: l.title, readers: perLesson.get(l.slug) ?? 0 })),
      roundPlayers: players.get(slug)?.size ?? 0,
      roundRightFirst: rightFirst.get(slug)?.size ?? 0,
      yourTurnDone: didYourTurn.get(slug)?.size ?? 0,
    });
  });
  return table.sort((a, b) => b.readers - a.readers || a.title.localeCompare(b.title));
}

/** Homepage game over the window: picks, skips, and how many people did either. */
export function countHomeRounds(rows: Array<{ name: string; properties: unknown; ipHash: string | null }>): {
  picks: number;
  skips: number;
  players: number;
} {
  let picks = 0;
  let skips = 0;
  const people = new Set<string>();
  rows.forEach((r, i) => {
    const p = (r.properties ?? {}) as { surface?: unknown };
    if (p.surface !== 'home') return;
    if (r.name === SHIP_PICK_EVENT) picks++;
    else if (r.name === SHIP_SKIP_EVENT) skips++;
    else return;
    people.add(r.ipHash ?? `row-${i}`);
  });
  return { picks, skips, players: people.size };
}
