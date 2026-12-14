import { CONVERSATIONAL_UI_YOUR_TURNS as T } from '../conversational-ui-guide';

describe('Conversational UI Your turn advice', () => {
  it('lesson 1: a clear but rare and costly job still gets a check before it acts', () => {
    const l1 = T['what-is-conversational-ui-and-what-it-isnt'];
    const id = l1.decide([true, false, true]);
    expect(id).toBe('guided-confirm');
    const o = l1.outcomes.find((x) => x.id === id)!;
    expect(o.body).toMatch(/confirm/i);
  });
});
