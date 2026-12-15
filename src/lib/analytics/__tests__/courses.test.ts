import { buildCourseTable, countHomeRounds } from '../courses';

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

const pickRow = (ipHash: string, correct: boolean, attempt: number, surface = 'lesson') => ({
  ipHash,
  properties: { surface, round: 'demo-course/one', course: 'demo-course', lesson: 'one', correct, attempt },
});

describe('lesson rounds in the course table', () => {
  it('counts players and readers right first time', () => {
    const [t] = buildCourseTable(
      [row('a', 'one'), row('b', 'one')],
      [course],
      [pickRow('a', true, 1), pickRow('b', false, 1), pickRow('b', true, 2)],
    );
    expect(t).toMatchObject({ roundPlayers: 2, roundRightFirst: 1 });
  });

  it('ignores homepage picks', () => {
    const [t] = buildCourseTable([row('a', 'one')], [course], [pickRow('a', true, 1, 'home')]);
    expect(t).toMatchObject({ roundPlayers: 0, roundRightFirst: 0 });
  });

  it('defaults to no players without picks', () => {
    const [t] = buildCourseTable([row('a', 'one')], [course]);
    expect(t.roundPlayers).toBe(0);
  });
});

describe('countHomeRounds', () => {
  it('counts homepage picks, skips and players', () => {
    const r = (name: string, ipHash: string, surface = 'home') => ({ name, ipHash, properties: { surface } });
    expect(
      countHomeRounds([
        r('ship_round_picked', 'a'),
        r('ship_round_picked', 'a'),
        r('ship_round_skipped', 'b'),
        r('ship_round_picked', 'c', 'lesson'),
      ]),
    ).toEqual({ picks: 2, skips: 1, players: 2 });
  });
});

describe('Your turn in the course table', () => {
  it('counts readers who did Your turn', () => {
    const yt = (ipHash: string) => ({ ipHash, properties: { course: 'demo-course', lesson: 'one', outcome: 'x' } });
    const [t] = buildCourseTable([row('a', 'one')], [course], [], [yt('a'), yt('a'), yt('b')]);
    expect(t.yourTurnDone).toBe(2);
  });

  it('defaults to none', () => {
    const [t] = buildCourseTable([row('a', 'one')], [course]);
    expect(t.yourTurnDone).toBe(0);
  });
});
