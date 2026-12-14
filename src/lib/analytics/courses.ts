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
}

export interface CourseInfo {
  slug: string;
  title: string;
  lessons: Array<{ slug: string; title: string }>;
}

export function buildCourseTable(rows: LessonDoneRow[], courses: CourseInfo[]): CourseRow[] {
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
    });
  });
  return table.sort((a, b) => b.readers - a.readers || a.title.localeCompare(b.title));
}
