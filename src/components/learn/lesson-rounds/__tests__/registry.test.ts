import fs from 'fs';
import path from 'path';
import { LESSON_ROUNDS, getLessonRound } from '..';
import { getLessonsForCourse } from '@/lib/guides/lesson-urls';

const courses = Object.entries(LESSON_ROUNDS);

describe('lesson rounds', () => {
  it('keys every round by a real lesson of its course', () => {
    for (const [course, rounds] of courses) {
      const lessons = getLessonsForCourse(course).map((l) => l.url.split('/').pop());
      expect(lessons.length).toBeGreaterThan(0);
      for (const lesson of Object.keys(rounds)) expect(lessons).toContain(lesson);
    }
  });

  it('links every round to a real pattern', () => {
    for (const [, rounds] of courses) {
      for (const r of Object.values(rounds)) {
        expect(fs.existsSync(path.join(process.cwd(), 'src/data/patterns/patterns', r.pattern.slug))).toBe(true);
      }
    }
  });

  it('varies the good side within each course', () => {
    for (const [, rounds] of courses) {
      const list = Object.values(rounds);
      if (list.length < 2) continue;
      expect(new Set(list.map((r) => r.good)).size).toBe(2);
    }
  });

  it('has no em dashes', () => {
    for (const [, rounds] of courses) {
      const copy = Object.values(rounds)
        .flatMap((r) => [r.topic, r.setup, r.scene.place, r.scene.moment, ...r.notes.flat().map((n) => n.text), ...r.labels, ...r.verdicts, r.pattern.name])
        .join(' ');
      expect(copy).not.toMatch(/—/);
    }
  });

  it('gives each round an id of course/lesson', () => {
    for (const [course, rounds] of courses) {
      for (const [lesson, r] of Object.entries(rounds)) expect(r.id).toBe(`${course}/${lesson}`);
    }
  });

  it('returns null for a lesson without a round', () => {
    expect(getLessonRound('conversational-ui-guide', 'not-a-lesson')).toBeNull();
    expect(getLessonRound('claude-code-learning-path', 'anything')).toBeNull();
  });
});
