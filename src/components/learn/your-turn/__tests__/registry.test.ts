import fs from 'fs';
import path from 'path';
import { YOUR_TURNS } from '..';
import { getLessonsForCourse } from '@/lib/guides/lesson-urls';

const COURSE = 'conversational-ui-guide';
const lessons = getLessonsForCourse(COURSE).map((l) => l.url.split('/').pop() as string);
const entries = Object.entries(YOUR_TURNS).flatMap(([course, byLesson]) =>
  Object.entries(byLesson).map(([lesson, data]) => ({ course, lesson, data })),
);

function combos(n: number): boolean[][] {
  return Array.from({ length: 2 ** n }, (_, k) => Array.from({ length: n }, (_, i) => Boolean((k >> i) & 1)));
}

describe('Your turn data', () => {
  // Only where checking your own product decides something (2026-12-15):
  // lesson 1 (button, steps or chat), 8 (voice at all?), 10 (ready to launch?)
  // and 11 (safe to act on its own?). The rest repeated the lesson's rules.
  it('covers only lessons 1, 8, 10 and 11 of Conversational UI', () => {
    expect(Object.keys(YOUR_TURNS[COURSE]).sort()).toEqual([0, 7, 9, 10].map((i) => lessons[i]).sort());
  });

  it('keys every entry by a real lesson and names it course/lesson', () => {
    for (const { course, lesson, data } of entries) {
      expect(getLessonsForCourse(course).map((l) => l.url.split('/').pop())).toContain(lesson);
      expect(data.id).toBe(`${course}/${lesson}`);
    }
  });

  it('maps every answer combination to a known outcome', () => {
    for (const { data } of entries) {
      expect(data.questions.length).toBeGreaterThanOrEqual(2);
      expect(data.questions.length).toBeLessThanOrEqual(4);
      const ids = new Set(data.outcomes.map((o) => o.id));
      for (const c of combos(data.questions.length)) expect(ids).toContain(data.decide(c));
    }
  });

  it('links real patterns and has no em dashes', () => {
    for (const { data } of entries) {
      const copy = [data.prompt, ...data.questions];
      for (const o of data.outcomes) {
        expect(fs.existsSync(path.join(process.cwd(), 'src/data/patterns/patterns', o.pattern.slug))).toBe(true);
        copy.push(o.title, o.body, o.pattern.name);
      }
      expect(copy.join(' ')).not.toMatch(/—/);
    }
  });

  it('knows the course lessons', () => {
    expect(lessons).toHaveLength(12);
  });
});
