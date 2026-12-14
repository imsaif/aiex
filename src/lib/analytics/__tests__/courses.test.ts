import { buildCourseTable } from '../courses';

const course = {
  slug: 'demo-course',
  title: 'Demo Course',
  lessons: [
    { slug: 'one', title: 'One' },
    { slug: 'two', title: 'Two' },
  ],
};
const row = (ipHash: string | null, lesson: string, c = 'demo-course') => ({ ipHash, properties: { course: c, lesson } });

describe('buildCourseTable', () => {
  it('counts readers, lessons and full finishes, ignoring re-reads', () => {
    const [t] = buildCourseTable(
      [row('a', 'one'), row('a', 'one'), row('a', 'two'), row('b', 'one')],
      [course],
    );
    expect(t).toMatchObject({ readers: 2, lessonsFinished: 3, finishedCourse: 1, lessonCount: 2 });
    expect(t.byLesson.map((l) => l.readers)).toEqual([2, 1]);
  });

  it('drops unknown courses, unknown lessons and malformed rows', () => {
    const t = buildCourseTable(
      [row('a', 'gone'), row('a', 'one', 'removed-course'), { ipHash: 'a', properties: null }],
      [course],
    );
    expect(t).toHaveLength(1);
    expect(t[0]).toMatchObject({ readers: 1, lessonsFinished: 0, finishedCourse: 0 });
  });

  it('treats rows without an IP hash as separate readers', () => {
    const [t] = buildCourseTable([row(null, 'one'), row(null, 'one')], [course]);
    expect(t.readers).toBe(2);
  });
});
