import { render, screen, fireEvent, within, act } from '@testing-library/react';
import { LessonExplainer } from '..';
import { getGuideBySlug } from '@/data/guides';
import type { ExplainerSection } from '@/types/lesson';

// Real lesson data, so the tests also catch a lesson that loses its explainer.
const course = getGuideBySlug('conversational-ui-guide');
const explainers = (course?.lessons ?? []).flatMap((l) =>
  (l.sections ?? []).filter((s): s is ExplainerSection => s.type === 'explainer'),
);
const byId = <K extends ExplainerSection['explainer']>(id: K) => {
  const s = explainers.find((e): e is Extract<ExplainerSection, { explainer: K }> => e.explainer === id);
  if (!s) throw new Error(`No ${id} explainer in the course`);
  return s;
};

describe('Lesson explainers', () => {
  it('lessons 1 to 12 carry the fifteen explainers', () => {
    expect(explainers.map((e) => e.explainer).sort()).toEqual(['five-decisions', 'follows-along', 'four-moments', 'four-ways-in', 'launch-check', 'mark-answers', 'other-ways', 'read-aloud', 'six-parts', 'suggestions-in-use', 'three-jobs', 'voice-loop', 'watch-the-wait', 'when-it-fails', 'who-decides']);
  });

  it('five decisions: Next fixes one step at a time, Back undoes it, an icon jumps, Reset starts over', () => {
    const section = byId('five-decisions');
    const n = section.decisions.length;
    const [first, second, third] = section.decisions;
    render(<LessonExplainer section={section} />);
    const back = screen.getByRole('button', { name: 'Back' });
    const next = () => screen.getByRole('button', { name: /^Fix / });

    // Start: nothing fixed, the first problem is shown, Back does nothing yet.
    expect(screen.getByText(`0 of ${n} fixed`)).toBeInTheDocument();
    expect(screen.getByText(first.wrong)).toBeInTheDocument();
    expect(screen.queryByText(first.right)).toBeNull();
    expect(back).toBeDisabled();
    expect(next()).toHaveAccessibleName(`Fix ${first.name.toLowerCase()}`);

    // Next: the first is fixed; the panel shows its problem and its rule.
    fireEvent.click(next());
    expect(screen.getByText(`1 of ${n} fixed`)).toBeInTheDocument();
    expect(screen.getByText(first.right)).toBeInTheDocument();
    expect(next()).toHaveAccessibleName(`Fix ${second.name.toLowerCase()}`);
    expect(back).toBeEnabled();

    // Back: undone.
    fireEvent.click(back);
    expect(screen.getByText(`0 of ${n} fixed`)).toBeInTheDocument();
    expect(screen.queryByText(first.right)).toBeNull();

    // Tapping an icon jumps there, fixing everything up to it.
    fireEvent.click(screen.getByRole('button', { name: third.name }));
    expect(screen.getByText(`3 of ${n} fixed`)).toBeInTheDocument();
    expect(screen.getByText(third.right)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: third.name })).toHaveAttribute('aria-current', 'step');

    // All the way through.
    while (screen.queryByRole('button', { name: /^Fix / })) fireEvent.click(next());
    expect(screen.getByText(section.doneStatus)).toBeInTheDocument();
    expect(screen.getByText(section.decisions[n - 1].right)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Reset' }));
    expect(screen.getByText(`0 of ${n} fixed`)).toBeInTheDocument();
    expect(back).toBeDisabled();
  });

  it('five decisions: the fixed card keeps the lesson text, so search still finds it', () => {
    const section = byId('five-decisions');
    expect(section.decisions.map((d) => d.name)).toEqual(['Side', 'Colour', 'Width', 'Spacing', 'Rich replies']);
    expect(section.decisions[2].right).toMatch(/75%/);
  });

  it('four ways in: each way tried is counted, and Reset starts over', () => {
    const section = byId('four-ways-in');
    render(<LessonExplainer section={section} />);
    expect(screen.getByText(`1 of ${section.modes.length} tried`)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: section.modes[3].label }));
    expect(screen.getByRole('button', { name: section.modes[3].label })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByText(section.modes[3].fit)).toBeInTheDocument();
    expect(screen.getByText(`2 of ${section.modes.length} tried`)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Reset' }));
    expect(screen.getByText(`1 of ${section.modes.length} tried`)).toBeInTheDocument();
  });

  it('six parts: a wrong tap gives a hint, the right one is found, and Reset clears it', () => {
    const section = byId('six-parts');
    render(<LessonExplainer section={section} />);
    expect(screen.getByText(section.parts[0].ask)).toBeInTheDocument();
    expect(screen.getByText(`0 of ${section.parts.length} found`)).toBeInTheDocument();

    const screenButtons = () =>
      within(screen.getByRole('figure')).getAllByRole('button').filter((b) => !/Reset|Next question|Finish|Start again/.test(b.textContent ?? ''));

    // Tap every part on the screen: all but one are wrong for the first question.
    let wrongTaps = 0;
    for (const b of screenButtons()) {
      fireEvent.click(b);
      if (screen.queryByText('Found it')) break;
      expect(screen.getByText('Not quite.')).toBeInTheDocument();
      expect(screen.getByText(section.parts[0].hint)).toBeInTheDocument();
      wrongTaps += 1;
    }
    // The first question's answer is not the first part on the screen.
    expect(wrongTaps).toBeGreaterThan(0);
    expect(screen.getByText('Found it')).toBeInTheDocument();
    expect(screen.getByText(section.parts[0].name)).toBeInTheDocument();
    expect(screen.getByText(`1 of ${section.parts.length} found`)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Reset' }));
    expect(screen.getByText(`0 of ${section.parts.length} found`)).toBeInTheDocument();
  });

  it('three jobs: tapping words shows their job, Show all three shows every job, Reset empties it', () => {
    const section = byId('three-jobs');
    render(<LessonExplainer section={section} />);
    expect(screen.getByText(section.emptyNote)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: section.jobs[1].words }));
    expect(screen.getByText(`${section.jobs[1].job}.`)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Show all three' }));
    for (const j of section.jobs) expect(screen.getByText(`${j.job}.`)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Reset' }));
    expect(screen.getByText(section.emptyNote)).toBeInTheDocument();
  });
  it('follows along: one tap sends to both chats; the one that remembers points back, the one that forgets loses the thread', () => {
    const section = byId('follows-along');
    const n = section.followUps.length;
    render(<LessonExplainer section={section} />);
    const chip = (say: string) =>
      within(screen.getByRole('group', { name: 'Follow-ups' })).getByRole('button', { name: new RegExp(say.replace(/[.?]/g, '')) });
    const good = screen.getByTestId('chat-remembers');
    const bad = screen.getByTestId('chat-forgets');
    expect(good).toHaveTextContent(section.modes.remembers);
    expect(bad).toHaveTextContent(section.modes.forgets);
    // No switch any more: both chats are always on screen.
    expect(screen.queryByRole('button', { name: section.modes.forgets })).toBeNull();
    expect(document.querySelector('[data-referred]')).toBeNull();
    expect(screen.getByText(section.scenario)).toBeInTheDocument();
    expect(screen.getByText(section.chipsHint)).toBeInTheDocument();
    expect(screen.getByTestId('follow-card')).toHaveTextContent(section.card.idle);

    section.followUps.forEach((f, i) => {
      fireEvent.click(chip(f.say));
      // Both chats get the same message.
      expect(within(good).getByTestId('follow-up-sent')).toHaveTextContent(f.say);
      expect(within(bad).getByTestId('follow-up-sent')).toHaveTextContent(f.say);
      // Only the chat that remembers links the word to an earlier message.
      expect(within(good).getByTestId('follow-up-sent').querySelector('mark')).toHaveTextContent(f.word);
      expect(within(bad).getByTestId('follow-up-sent').querySelector('mark')).toBeNull();
      expect(within(good).getAllByText(f.points)).toHaveLength(1);
      expect(within(bad).queryByText(f.points)).toBeNull();
      expect(bad.querySelector('[data-referred]')).toBeNull();
      // The replies differ.
      expect(within(good).getByTestId('follow-up-reply').textContent).not.toBe(within(bad).getByTestId('follow-up-reply').textContent);
      // The card on top says what happened in each.
      const card = screen.getByTestId('follow-card');
      expect(card).toHaveTextContent(f.word);
      expect(card).toHaveTextContent(f.linksTo);
      expect(card).toHaveTextContent(f.lost);
      expect(card).toHaveTextContent(f.rule);
      expect(screen.getByText(`${i + 1} of ${n} tried`)).toBeInTheDocument();
    });
    const marked = section.followUps.map((f) => {
      fireEvent.click(chip(f.say));
      return good.querySelector('[data-referred="true"]')?.textContent;
    });
    expect(new Set(marked).size).toBe(n);

    fireEvent.click(within(screen.getByTestId('follow-card')).getByRole('button', { name: 'Reset' }));
    expect(screen.queryByTestId('follow-up-sent')).toBeNull();
    expect(screen.getByTestId('follow-card')).toHaveTextContent(section.card.idle);
    expect(screen.getByText(`0 of ${n} tried`)).toBeInTheDocument();
  });

  it('suggestions in use: starters when empty, follow-ups that change, quick actions always there, Reset', () => {
    const section = byId('suggestions-in-use');
    render(<LessonExplainer section={section} />);
    const showing = () => screen.getByText('Showing now').closest('[data-kind]')?.getAttribute('data-kind');

    // Empty chat: starters, and the panel says starters are in play.
    const starters = within(screen.getByRole('group', { name: 'Starters' })).getAllByRole('button');
    expect(starters.length).toBeGreaterThanOrEqual(3);
    expect(starters.length).toBeLessThanOrEqual(4);
    expect(showing()).toBe('starters');
    expect(screen.getByRole('button', { name: 'New conversation' })).toBeInTheDocument();

    // A starter is sent and answered; starters give way to follow-ups.
    fireEvent.click(starters[0]);
    expect(screen.getAllByTestId('suggest-reply')).toHaveLength(1);
    expect(screen.queryByRole('group', { name: 'Starters' })).toBeNull();
    expect(showing()).toBe('follow-ups');
    const first = within(screen.getByRole('group', { name: 'Follow-ups' })).getAllByRole('button').map((b) => b.textContent);

    // A follow-up continues it, and the follow-ups change with the conversation.
    fireEvent.click(within(screen.getByRole('group', { name: 'Follow-ups' })).getAllByRole('button')[0]);
    expect(screen.getAllByTestId('suggest-reply')).toHaveLength(2);
    const next = screen.queryByRole('group', { name: 'Follow-ups' });
    if (next) expect(within(next).getAllByRole('button').map((b) => b.textContent)).not.toEqual(first);

    // The quick action works at any point: back to an empty chat.
    fireEvent.click(screen.getByRole('button', { name: 'New conversation' }));
    expect(screen.queryAllByTestId('suggest-reply')).toHaveLength(0);
    expect(showing()).toBe('starters');
    expect(screen.getByText(`3 of 3 used`)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Reset' }));
    expect(screen.getByText(`0 of 3 used`)).toBeInTheDocument();
  });

  describe('watch the wait', () => {
    beforeEach(() => jest.useFakeTimers());
    afterEach(() => jest.useRealTimers());
    const later = (ms: number) => act(() => { jest.advanceTimersByTime(ms); });

    it('a quick question shows typing dots, then the answer', () => {
      const section = byId('watch-the-wait');
      const quick = section.waits.find((w) => w.id === 'quick')!;
      render(<LessonExplainer section={section} />);
      expect(screen.getByText(section.emptyNote)).toBeInTheDocument();

      fireEvent.click(screen.getByRole('button', { name: new RegExp(quick.label) }));
      expect(screen.getByRole('status', { name: 'Assistant is typing' })).toBeInTheDocument();
      expect(screen.getByText(quick.rule)).toBeInTheDocument();
      later(5000);
      expect(screen.queryByRole('status', { name: 'Assistant is typing' })).toBeNull();
      expect(screen.getByTestId('wait-answer')).not.toBeEmptyDOMElement();
    });

    it('a normal answer streams with a Stop button that stops it part way', () => {
      const section = byId('watch-the-wait');
      const normal = section.waits.find((w) => w.id === 'normal')!;
      render(<LessonExplainer section={section} />);
      fireEvent.click(screen.getByRole('button', { name: new RegExp(normal.label) }));
      later(400);
      const partial = screen.getByTestId('wait-answer').textContent ?? '';
      expect(partial.length).toBeGreaterThan(0);
      fireEvent.click(screen.getByRole('button', { name: 'Stop' }));
      later(10000);
      expect(screen.getByTestId('wait-answer').textContent).toBe(partial);
      expect(screen.getByText('Stopped')).toBeInTheDocument();
      expect(screen.queryByRole('button', { name: 'Stop' })).toBeNull();
    });

    it('a long job names each step before the answer, and Reset clears it', () => {
      const section = byId('watch-the-wait');
      const long = section.waits.find((w) => w.id === 'long')!;
      render(<LessonExplainer section={section} />);
      fireEvent.click(screen.getByRole('button', { name: new RegExp(long.label) }));
      expect(screen.getByText(/Checking your bookings/, { selector: 'li' })).toBeInTheDocument();
      expect(screen.queryByTestId('wait-answer')).toBeNull();
      later(20000);
      expect(screen.getByText(/Writing your plan/, { selector: 'li' })).toBeInTheDocument();
      expect(screen.getByTestId('wait-answer')).not.toBeEmptyDOMElement();
      expect(screen.getByText(`1 of ${section.waits.length} watched`)).toBeInTheDocument();

      fireEvent.click(screen.getByRole('button', { name: 'Reset' }));
      expect(screen.getByText(section.emptyNote)).toBeInTheDocument();
    });
  });
  it('when it fails: pick a failure, see most chats next to done well, the card gives the rule, Reset clears it', () => {
    const section = byId('when-it-fails');
    const n = section.failures.length;
    render(<LessonExplainer section={section} />);
    const picker = screen.getByRole('group', { name: section.pickLabel });
    const pick = (name: string) => within(picker).getByRole('button', { name: new RegExp(name) });
    const bad = screen.getByTestId('fail-bad');
    const good = screen.getByTestId('fail-good');
    expect(bad).toHaveTextContent(section.compare.bad);
    expect(good).toHaveTextContent(section.compare.good);
    expect(screen.getByTestId('fail-card')).toHaveTextContent(section.card.idle);
    expect(screen.queryByTestId('fail-reply')).toBeNull();

    const seenGood: string[] = [];
    section.failures.forEach((f, i) => {
      fireEvent.click(pick(f.name));
      expect(pick(f.name)).toHaveAttribute('aria-pressed', 'true');
      // Both chats show the same moment, handled differently.
      const badReply = within(bad).getByTestId('fail-reply').textContent;
      const goodReply = within(good).getByTestId('fail-reply').textContent;
      expect(goodReply).not.toBe(badReply);
      seenGood.push(goodReply ?? '');
      // The card names the failure and gives the lesson's rule.
      const card = screen.getByTestId('fail-card');
      expect(card).toHaveTextContent(f.name);
      expect(card).toHaveTextContent(f.rule);
      expect(screen.getByText(`${i + 1} of ${n} seen`)).toBeInTheDocument();
    });
    expect(new Set(seenGood).size).toBe(n);

    // Something broke: done well keeps what they typed; most chats lose it.
    fireEvent.click(pick(section.failures.find((f) => f.id === 'broke')!.name));
    expect(within(good).getByTestId('fail-input')).not.toHaveTextContent(/^Message/);
    expect(within(bad).getByTestId('fail-input')).toHaveTextContent(/^Message/);

    fireEvent.click(within(screen.getByTestId('fail-card')).getByRole('button', { name: 'Reset' }));
    expect(screen.queryByTestId('fail-reply')).toBeNull();
    expect(screen.getByText(`0 of ${n} seen`)).toBeInTheDocument();
  });
  it('who decides: one request at three levels; at "acts alone" the three checks show in the chat; Reset clears it', () => {
    const section = byId('who-decides');
    const n = section.levels.length;
    render(<LessonExplainer section={section} />);
    const picker = screen.getByRole('group', { name: section.pickLabel });
    const pick = (name: string) => within(picker).getByRole('button', { name: new RegExp(name) });
    const card = () => screen.getByTestId('decide-card');
    expect(card()).toHaveTextContent(section.card.idle);
    expect(screen.queryByTestId('decide-reply')).toBeNull();

    const replies: string[] = [];
    section.levels.forEach((l, i) => {
      fireEvent.click(pick(l.name));
      expect(pick(l.name)).toHaveAttribute('aria-pressed', 'true');
      replies.push(screen.getByTestId('decide-reply').textContent ?? '');
      expect(card()).toHaveTextContent(l.name);
      expect(card()).toHaveTextContent(l.rule);
      const checksShown = document.querySelectorAll('[data-check]').length;
      if (l.id === 'acts') {
        // The three checks are on screen in the chat, and named in the card.
        expect(checksShown).toBe(section.checks.length);
        for (const c of section.checks) {
          expect(card()).toHaveTextContent(c.name);
          expect(card()).toHaveTextContent(c.rule);
        }
        expect(screen.getByText('Undo')).toBeInTheDocument();
      } else {
        expect(checksShown).toBe(0);
      }
      expect(screen.getByText(`${i + 1} of ${n} seen`)).toBeInTheDocument();
    });
    expect(new Set(replies).size).toBe(n);

    fireEvent.click(within(card()).getByRole('button', { name: 'Reset' }));
    expect(screen.queryByTestId('decide-reply')).toBeNull();
    expect(screen.getByText(`0 of ${n} seen`)).toBeInTheDocument();
  });
  it('voice loop: step through the six moments; What it heard shows the mishearing; Reset clears it', () => {
    const section = byId('voice-loop');
    const n = section.steps.length;
    render(<LessonExplainer section={section} />);
    const picker = screen.getByRole('group', { name: section.pickLabel });
    const card = () => screen.getByTestId('voice-card');
    expect(card()).toHaveTextContent(section.card.idle);

    const screens: string[] = [];
    section.steps.forEach((st, i) => {
      fireEvent.click(within(picker).getByRole('button', { name: new RegExp(st.name) }));
      expect(within(picker).getByRole('button', { name: new RegExp(st.name) })).toHaveAttribute('aria-pressed', 'true');
      expect(card()).toHaveTextContent(st.name);
      expect(card()).toHaveTextContent(st.rule);
      screens.push(screen.getByTestId('voice-screen').textContent ?? '');
      if (st.id === 'heard') expect(screen.getByTestId('voice-screen')).toHaveTextContent('Tuesday');
      expect(screen.getByText(`${i + 1} of ${n} seen`)).toBeInTheDocument();
    });
    expect(new Set(screens).size).toBe(n);

    // Next in the card walks forward from the first step.
    fireEvent.click(within(picker).getByRole('button', { name: new RegExp(section.steps[0].name) }));
    fireEvent.click(within(card()).getByRole('button', { name: /Next/ }));
    expect(card()).toHaveTextContent(section.steps[1].name);

    fireEvent.click(within(card()).getByRole('button', { name: 'Reset' }));
    expect(card()).toHaveTextContent(section.card.idle);
    expect(screen.getByText(`0 of ${n} seen`)).toBeInTheDocument();
  });
  it('four moments: step through one action, Before to After; After shows Undo; Reset clears it', () => {
    const section = byId('four-moments');
    const n = section.moments.length;
    render(<LessonExplainer section={section} />);
    const picker = screen.getByRole('group', { name: section.pickLabel });
    const card = () => screen.getByTestId('moments-card');
    expect(card()).toHaveTextContent(section.card.idle);

    const screens: string[] = [];
    section.moments.forEach((m, i) => {
      fireEvent.click(within(picker).getByRole('button', { name: new RegExp(m.name) }));
      expect(within(picker).getByRole('button', { name: new RegExp(m.name) })).toHaveAttribute('aria-pressed', 'true');
      expect(card()).toHaveTextContent(m.name);
      expect(card()).toHaveTextContent(m.rule);
      screens.push(screen.getByTestId('moments-screen').textContent ?? '');
      if (m.id === 'after') expect(screen.getByTestId('moments-screen')).toHaveTextContent('Undo');
      expect(screen.getByText(`${i + 1} of ${n} seen`)).toBeInTheDocument();
    });
    expect(new Set(screens).size).toBe(n);

    fireEvent.click(within(picker).getByRole('button', { name: new RegExp(section.moments[0].name) }));
    fireEvent.click(within(card()).getByRole('button', { name: /Next/ }));
    expect(card()).toHaveTextContent(section.moments[1].name);

    fireEvent.click(within(card()).getByRole('button', { name: 'Reset' }));
    expect(card()).toHaveTextContent(section.card.idle);
    expect(screen.getByText(`0 of ${n} seen`)).toBeInTheDocument();
  });
  it('read aloud: each moment shows what a screen reader says in both chats; the card gives the rule; Reset clears it', () => {
    const section = byId('read-aloud');
    const n = section.moments.length;
    render(<LessonExplainer section={section} />);
    const picker = screen.getByRole('group', { name: section.pickLabel });
    const card = () => screen.getByTestId('aloud-card');
    const bad = screen.getByTestId('aloud-bad');
    const good = screen.getByTestId('aloud-good');
    expect(bad).toHaveTextContent(section.compare.bad);
    expect(good).toHaveTextContent(section.compare.good);
    expect(card()).toHaveTextContent(section.card.idle);

    section.moments.forEach((m, i) => {
      fireEvent.click(within(picker).getByRole('button', { name: new RegExp(m.name) }));
      expect(within(picker).getByRole('button', { name: new RegExp(m.name) })).toHaveAttribute('aria-pressed', 'true');
      expect(card()).toHaveTextContent(m.name);
      expect(card()).toHaveTextContent(m.rule);
      const badSays = within(bad).getByTestId('aloud-says').textContent;
      const goodSays = within(good).getByTestId('aloud-says').textContent;
      expect(goodSays).not.toBe(badSays);
      expect(screen.getByText(`${i + 1} of ${n} heard`)).toBeInTheDocument();
    });
    // Done well names who said each message.
    fireEvent.click(within(picker).getByRole('button', { name: new RegExp(section.moments[0].name) }));
    expect(within(good).getByTestId('aloud-says')).toHaveTextContent('You said');

    fireEvent.click(within(card()).getByRole('button', { name: 'Reset' }));
    expect(card()).toHaveTextContent(section.card.idle);
    expect(screen.getByText(`0 of ${n} heard`)).toBeInTheDocument();
  });
  it('other ways: each view shows its rules; Press Tab moves focus round the chat; Reset clears it', () => {
    const section = byId('other-ways');
    const n = section.views.length;
    render(<LessonExplainer section={section} />);
    const picker = screen.getByRole('group', { name: section.pickLabel });
    const card = () => screen.getByTestId('ways-card');
    expect(card()).toHaveTextContent(section.card.idle);

    section.views.forEach((v, i) => {
      fireEvent.click(within(picker).getByRole('button', { name: new RegExp(v.name) }));
      expect(within(picker).getByRole('button', { name: new RegExp(v.name) })).toHaveAttribute('aria-pressed', 'true');
      for (const r of v.rules) expect(card()).toHaveTextContent(r);
      expect(screen.getByTestId('ways-screen')).toHaveAttribute('data-view', v.id);
      expect(screen.getByText(`${i + 1} of ${n} tried`)).toBeInTheDocument();
    });

    // Keyboard only: Press Tab walks the focus ring from the message box onwards.
    fireEvent.click(within(picker).getByRole('button', { name: /Keyboard/ }));
    const focus = () => screen.getByTestId('ways-focus').textContent;
    const first = focus();
    fireEvent.click(within(card()).getByRole('button', { name: /Press Tab/ }));
    expect(focus()).not.toBe(first);

    fireEvent.click(within(card()).getByRole('button', { name: 'Reset' }));
    expect(card()).toHaveTextContent(section.card.idle);
    expect(screen.getByText(`0 of ${n} tried`)).toBeInTheDocument();
  });
  it('launch check: ticking an item marks it, lights its part of the chat and shows its rule; Reset clears it', () => {
    const section = byId('launch-check');
    const n = section.items.length;
    render(<LessonExplainer section={section} />);
    const list = screen.getByRole('group', { name: section.pickLabel });
    const card = () => screen.getByTestId('launch-card');
    const chat = screen.getByTestId('launch-screen');
    expect(card()).toHaveTextContent(section.card.idle);
    expect(screen.getByText(`0 of ${n} checked`)).toBeInTheDocument();

    section.items.forEach((item, i) => {
      const button = within(list).getByRole('button', { name: new RegExp(item.name) });
      fireEvent.click(button);
      expect(button).toHaveAttribute('aria-pressed', 'true');
      expect(card()).toHaveTextContent(item.rule);
      expect(chat).toHaveAttribute('data-lit', item.id);
      expect(screen.getByText(`${i + 1} of ${n} checked`)).toBeInTheDocument();
    });
    // Picking a checked item again shows it without unchecking anything.
    fireEvent.click(within(list).getByRole('button', { name: new RegExp(section.items[0].name) }));
    expect(screen.getByText(`${n} of ${n} checked`)).toBeInTheDocument();

    fireEvent.click(within(card()).getByRole('button', { name: 'Reset' }));
    expect(card()).toHaveTextContent(section.card.idle);
    expect(chat).toHaveAttribute('data-lit', 'none');
    expect(screen.getByText(`0 of ${n} checked`)).toBeInTheDocument();
  });
  it('mark the answers: a wrong mark gives a hint, the right one moves on, the end groups and counts; Reset starts over', () => {
    const section = byId('mark-answers');
    const n = section.answers.length;
    render(<LessonExplainer section={section} />);
    const marks = screen.getByRole('group', { name: section.pickLabel });
    const card = () => screen.getByTestId('mark-card');
    const chat = () => screen.getByTestId('mark-screen');
    const label = (id: string) => (id === 'pass' ? section.passLabel : section.notes.find((x) => x.id === id)!.name);
    for (const r of section.card.rules) expect(card()).toHaveTextContent(r);
    // The facts to grade against are on screen the whole time.
    for (const f of section.facts) expect(screen.getByText(f)).toBeInTheDocument();
    expect(screen.getByText(`0 of ${n} marked`)).toBeInTheDocument();

    section.answers.forEach((a, i) => {
      expect(chat()).toHaveTextContent(a.reply);
      // A wrong mark keeps you on the same answer, with a hint.
      const wrong = a.verdict === 'pass' ? section.notes[0].id : 'pass';
      fireEvent.click(within(marks).getByRole('button', { name: label(wrong) }));
      expect(card()).toHaveTextContent(a.hint);
      expect(screen.getByText(`${i} of ${n} marked`)).toBeInTheDocument();
      // The right mark explains why and offers the next answer.
      fireEvent.click(within(marks).getByRole('button', { name: label(a.verdict) }));
      expect(card()).toHaveTextContent(a.why);
      expect(screen.getByText(`${i + 1} of ${n} marked`)).toBeInTheDocument();
      fireEvent.click(within(card()).getByRole('button', { name: i < n - 1 ? 'Next' : 'Group the notes' }));
    });

    // Grouped and counted: the biggest group is the one to fix first.
    const counts = section.notes.map((x) => ({ x, c: section.answers.filter((a) => a.verdict === x.id).length }));
    const top = counts.sort((p, q) => q.c - p.c)[0];
    expect(card()).toHaveTextContent(section.card.tallyTitle);
    expect(card()).toHaveTextContent(`${top.x.name}${top.c}`);
    expect(card()).toHaveTextContent(section.card.fixFirst);

    fireEvent.click(within(card()).getByRole('button', { name: 'Reset' }));
    expect(card()).toHaveTextContent(section.card.rules[0]);
    expect(chat()).toHaveTextContent(section.answers[0].reply);
    expect(screen.getByText(`0 of ${n} marked`)).toBeInTheDocument();
  });
});
