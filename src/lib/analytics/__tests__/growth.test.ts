import { classifyVisit, decodeVisit, encodeVisit } from '../visit-source';
import { isSyntheticUserAgent } from '../bots';
import { buildChannelTable, buildFormTable, buildSourceWeeks, buildPostTable, emailClickStats, emailDeviceStats, formLabel, inScannerWindow, pickFocus, withoutPostSendReadings, withoutScannerEventsWhere } from '../growth';
import { deviceFromUserAgent, toEmailEventRow } from '../email-events';

const HOST = 'www.aiuxdesign.guide';

describe('classifyVisit', () => {
  it('reads common referrers', () => {
    expect(classifyVisit('https://www.google.com/', '', HOST)).toEqual({ channel: 'search', ref: null, from: 'google.com' });
    expect(classifyVisit('https://www.linkedin.com/feed/', '', HOST)?.channel).toBe('linkedin');
    expect(classifyVisit('https://lnkd.in/abc', '', HOST)?.channel).toBe('linkedin');
    expect(classifyVisit('https://t.co/xyz', '', HOST)?.channel).toBe('x');
    expect(classifyVisit('https://old.reddit.com/r/UXDesign', '', HOST)?.channel).toBe('reddit');
    expect(classifyVisit('https://l.instagram.com/', '', HOST)?.channel).toBe('instagram');
    expect(classifyVisit('https://chatgpt.com/', '', HOST)?.channel).toBe('ai');
    expect(classifyVisit('https://news.ycombinator.com/', '', HOST)?.channel).toBe('other');
  });

  it('treats Gemini as an AI assistant, not search', () => {
    expect(classifyVisit('https://gemini.google.com/app', '', HOST)?.channel).toBe('ai');
  });

  it('lets a utm tag win over the referrer, and keeps the post name', () => {
    expect(classifyVisit('', '?utm_source=linkedin&utm_campaign=agent-oversight', HOST)).toEqual({
      channel: 'linkedin',
      ref: 'agent-oversight',
      from: 'linkedin',
    });
    expect(classifyVisit('https://www.google.com/', '?utm_source=newsletter&utm_medium=email', HOST)?.channel).toBe('newsletter');
  });

  it('returns null for an internal click so the visit keeps its source', () => {
    expect(classifyVisit('https://www.aiuxdesign.guide/patterns', '', HOST)).toBeNull();
    expect(classifyVisit('https://aiuxdesign.guide/', '', HOST)).toBeNull();
  });

  it('ignores a newsletter tag on a link clicked from inside the site', () => {
    expect(classifyVisit('https://www.aiuxdesign.guide/news/ai-ux-daily-oct-13', '?utm_source=newsletter&utm_medium=email', HOST)).toBeNull();
  });

  it('calls a bare arrival direct', () => {
    expect(classifyVisit('', '', HOST)).toEqual({ channel: 'direct', ref: null, from: null });
  });

  it('keeps who sent a newsletter link, so a mention can be traced', () => {
    expect(
      classifyVisit('', '?utm_source=someones-letter.beehiiv.com&utm_medium=newsletter&utm_campaign=the-next-step', HOST),
    ).toEqual({ channel: 'newsletter', ref: 'the-next-step', from: 'someones-letter.beehiiv.com' });
    expect(classifyVisit('https://news.ycombinator.com/', '', HOST)?.from).toBe('news.ycombinator.com');
  });

  it('round-trips through the cookie and rejects junk', () => {
    const v = { channel: 'reddit' as const, ref: 'my post', from: 'reddit.com' };
    expect(decodeVisit(encodeVisit(v))).toEqual(v);
    // A cookie written before `from` existed still reads.
    expect(decodeVisit(encodeURIComponent('linkedin|a-post'))).toEqual({ channel: 'linkedin', ref: 'a-post', from: null });
    expect(decodeVisit('nonsense|x')).toBeNull();
    expect(decodeVisit(undefined)).toBeNull();
  });
});

describe('isSyntheticUserAgent', () => {
  it('catches the speed tests, old and new', () => {
    expect(isSyntheticUserAgent('Mozilla/5.0 (Linux; Android 11; moto g power (2022)) AppleWebKit/537.36 Chrome/136 Mobile Safari/537.36')).toBe(true);
    expect(isSyntheticUserAgent('... Mobile Safari/537.36 aiux-speedtest')).toBe(true);
    expect(isSyntheticUserAgent('Mozilla/5.0 (compatible; Googlebot/2.1)')).toBe(true);
  });

  it('lets real browsers through', () => {
    expect(isSyntheticUserAgent('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 Version/18.0 Safari/605.1.15')).toBe(false);
    expect(isSyntheticUserAgent('Mozilla/5.0 (iPhone; CPU iPhone OS 18_7 like Mac OS X) Mobile/15E148')).toBe(false);
    expect(isSyntheticUserAgent(null)).toBe(false);
  });
});

const view = (channel: string, vid: string, ref: string | null = null) => ({ name: 'page_viewed', properties: { channel, vid, ref } });
const signup = (channel: string, ref: string | null = null) => ({ name: 'newsletter_subscribed', properties: { channel, ref } });

describe('buildChannelTable', () => {
  it('counts visitors once however many pages they read, and ranks by signups', () => {
    const views = [view('linkedin', 'a'), view('linkedin', 'a'), view('linkedin', 'b'), view('search', 'c'), view('search', 'd'), view('search', 'e')];
    const conv = [signup('linkedin'), signup('linkedin'), signup('search'), { name: 'skill_pack_downloaded', properties: { channel: 'search' } }];
    const t = buildChannelTable(views, conv);
    expect(t.map((r) => r.channel)).toEqual(['linkedin', 'search']);
    expect(t[0]).toMatchObject({ visitors: 2, signups: 2, signupsPer100: 100 });
    expect(t[1]).toMatchObject({ visitors: 3, signups: 1, skillPacks: 1, signupsPer100: 33.3 });
  });

  it('leaves out events logged before tracking began, rather than calling them direct', () => {
    expect(buildChannelTable([], [{ name: 'skill_pack_downloaded', properties: { count: 3 } }])).toEqual([]);
    const t = buildChannelTable([], [signup('direct')]);
    expect(t[0]).toMatchObject({ channel: 'direct', signups: 1, visitors: 0, signupsPer100: null });
  });
});

describe('pickFocus', () => {
  it('names nothing until a channel has enough signups', () => {
    const t = buildChannelTable([view('linkedin', 'a')], [signup('linkedin')]);
    const f = pickFocus(t);
    expect(f.ready).toBe(false);
    expect(f.text).toMatch(/Not enough data yet\. 1 signup tracked/);
  });

  it('names the best converting channel once the data can bear it', () => {
    const views = [
      ...Array.from({ length: 400 }, (_, i) => view('search', `s${i}`)),
      ...Array.from({ length: 120 }, (_, i) => view('linkedin', `l${i}`)),
    ];
    const conv = [...Array.from({ length: 6 }, () => signup('search')), ...Array.from({ length: 6 }, () => signup('linkedin'))];
    const f = pickFocus(buildChannelTable(views, conv));
    expect(f.ready).toBe(true);
    expect(f.text).toBe('LinkedIn turns visitors into subscribers best: 5 signups per 100 visitors, against 1.5 from Google and search, your biggest source.');
  });
});

describe('buildPostTable', () => {
  it('groups tagged visits and signups by post', () => {
    const rows = buildPostTable([view('linkedin', 'a', 'weekly'), view('linkedin', 'b', 'weekly'), view('x', 'c', 'states')], [signup('linkedin', 'weekly')]);
    expect(rows).toEqual([
      { ref: 'weekly', channel: 'linkedin', visitors: 2, signups: 1 },
      { ref: 'states', channel: 'x', visitors: 1, signups: 0 },
    ]);
  });
});

describe('email events', () => {
  const base = { data: { broadcast_id: 'b1', email_id: 'e1', to: ['Reader@Example.com'], subject: 'AI UX Daily', created_at: '2026-10-14T03:30:00.000Z' } };

  it('stores a hash, never the address', () => {
    const row = toEmailEventRow({ type: 'email.delivered', ...base });
    expect(row?.name).toBe('email_delivered');
    expect(row?.sessionId).toBe('b1');
    expect(JSON.stringify(row)).not.toMatch(/example\.com/i);
  });

  it('drops unsubscribe clicks and opens, and times other clicks', () => {
    const click = (link: string, ts: string) => toEmailEventRow({ type: 'email.clicked', data: { ...base.data, click: { link, timestamp: ts } } });
    expect(click('https://aiuxdesign.guide/unsubscribe?t=1', '2026-10-14T05:00:00.000Z')).toBeNull();
    expect(click('https://www.aiuxdesign.guide/news', '2026-10-14T03:30:04.000Z')?.properties.secondsAfterSend).toBe(4);
    expect(toEmailEventRow({ type: 'email.opened', ...base })).toBeNull();
  });

  it('counts unique clickers and ignores link scanners', () => {
    const ev = (name: string, recipient: string, secondsAfterSend?: number) => ({ name, properties: { recipient, secondsAfterSend } });
    const stats = emailClickStats([
      ev('email_delivered', 'r1'), ev('email_delivered', 'r2'), ev('email_delivered', 'r3'), ev('email_delivered', 'r4'),
      ev('email_clicked', 'r1', 600), ev('email_clicked', 'r1', 900), ev('email_clicked', 'r2', 3),
    ]);
    expect(stats).toEqual({ delivered: 4, clickers: 1, rate: 25 });
  });
});

describe('withoutPostSendReadings', () => {
  const sent = new Date('2026-11-04T05:45:00.000Z');
  const at = (iso: string) => ({ createdAt: new Date(iso) });

  it('drops readings in the 10 minutes after a send and keeps the rest', () => {
    const before = at('2026-11-04T05:44:59.000Z');
    const inside = at('2026-11-04T05:46:30.000Z');
    const lastInside = at('2026-11-04T05:54:59.000Z');
    const after = at('2026-11-04T05:55:00.000Z');
    expect(withoutPostSendReadings([before, inside, lastInside, after], [sent])).toEqual([before, after]);
  });

  it('keeps everything when nothing was sent', () => {
    const rows = [at('2026-11-04T05:46:30.000Z')];
    expect(withoutPostSendReadings(rows, [])).toEqual(rows);
  });
});

describe('scanner window', () => {
  const sent = new Date('2026-11-04T05:45:00.000Z');

  it('covers the 10 minutes after a send, for votes and events alike', () => {
    expect(inScannerWindow(new Date('2026-11-04T05:44:59.000Z'), [sent])).toBe(false);
    expect(inScannerWindow(new Date('2026-11-04T05:54:59.000Z'), [sent])).toBe(true);
    expect(inScannerWindow(new Date('2026-11-04T05:55:00.000Z'), [sent])).toBe(false);
    expect(inScannerWindow(sent, [])).toBe(false);
  });

  it('filters view events only, and adds nothing when nothing was sent', () => {
    expect(withoutScannerEventsWhere([])).toEqual({});
    const { NOT } = withoutScannerEventsWhere([sent]) as { NOT: { name: { in: string[] }; OR: { createdAt: { gte: Date; lt: Date } }[] } };
    expect(NOT.name.in).toContain('audit_upload_viewed');
    expect(NOT.name.in).not.toContain('audit_session_completed');
    expect(NOT.OR[0].createdAt).toEqual({ gte: sent, lt: new Date('2026-11-04T05:55:00.000Z') });
  });
});

describe('buildFormTable', () => {
  it('groups forms the way they read on the site, unrecorded last', () => {
    const rows = buildFormTable(
      [
        { source: null, count: 9 },
        { source: 'guides', count: 7 },
        { source: 'guides-hero', count: 2 },
        { source: 'news', count: 8 },
        { source: 'pattern-skills-pack', count: 3 },
        { source: 'homepage-skills-pack', count: 2 },
      ],
      [
        { source: 'guides', count: 6 },
        { source: 'news', count: 7 },
      ],
    );
    expect(rows.map((r) => [r.label, r.joined, r.stillSubscribed])).toEqual([
      ['Courses', 9, 6],
      ['News issues', 8, 7],
      ['Skill packs', 5, 0],
      ['Not recorded', 9, 0],
    ]);
  });

  it('shows an unknown form under its own name', () => {
    expect(formLabel('brand-new-form')).toBe('brand-new-form');
    expect(formLabel('audit-report')).toBe('Audit');
    expect(formLabel('beehiiv')).toBe('beehiiv (recommendations)');
  });
});

describe('signups per post', () => {
  it('divides a channel\'s signups by its distinct tagged posts', () => {
    const t = buildChannelTable(
      [view('linkedin', 'a', 'post-1'), view('linkedin', 'b', 'post-1'), view('linkedin', 'c', 'post-2'), view('search', 'd')],
      [signup('linkedin'), signup('linkedin'), signup('linkedin'), signup('search')],
    );
    expect(t.find((r) => r.channel === 'linkedin')).toMatchObject({ posts: 2, signupsPerPost: 1.5 });
    expect(t.find((r) => r.channel === 'search')).toMatchObject({ posts: 0, signupsPerPost: null });
  });
});

describe('newsletter links are not posts', () => {
  it('leaves newsletter tags out of post counts and the posts list', () => {
    const views = [view('newsletter', 'a', 'daily-banner'), view('linkedin', 'b', 'weekly')];
    const t = buildChannelTable(views, []);
    expect(t.find((r) => r.channel === 'newsletter')).toMatchObject({ posts: 0, signupsPerPost: null });
    expect(buildPostTable(views, []).map((r) => r.ref)).toEqual(['weekly']);
  });
});

describe('newsletter readers by device', () => {
  it('reads the device from a click user agent', () => {
    expect(deviceFromUserAgent('Mozilla/5.0 (iPhone; CPU iPhone OS 18_7 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148')).toBe('phone');
    expect(deviceFromUserAgent('Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 Chrome/141 Mobile Safari/537.36')).toBe('phone');
    expect(deviceFromUserAgent('Mozilla/5.0 (iPad; CPU OS 18_0 like Mac OS X) AppleWebKit/605.1.15')).toBe('tablet');
    expect(deviceFromUserAgent('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/141 Safari/537.36')).toBe('desktop');
    expect(deviceFromUserAgent(undefined)).toBe('unknown');
  });

  it('stores the device on click rows', () => {
    const row = toEmailEventRow({
      type: 'email.clicked',
      data: { broadcast_id: 'b', to: ['a@b.com'], created_at: '2026-10-20T03:30:00Z', click: { link: 'https://x.com', timestamp: '2026-10-20T08:00:00Z', userAgent: 'Mozilla/5.0 (iPhone) Mobile/15E148' } },
    });
    expect(row?.properties.device).toBe('phone');
  });

  it('counts unique readers per device, skipping scanners', () => {
    const c = (recipient: string, device: string, secondsAfterSend = 600) => ({ name: 'email_clicked', properties: { recipient, device, secondsAfterSend } });
    const rows = emailDeviceStats([c('r1', 'phone'), c('r1', 'phone'), c('r2', 'phone'), c('r3', 'desktop'), c('r4', 'desktop', 2), c('r5', 'unknown')]);
    expect(rows).toEqual([
      { device: 'phone', label: 'Phone', readers: 2, share: 67 },
      { device: 'desktop', label: 'Desktop', readers: 1, share: 33 },
    ]);
  });
});

describe('buildSourceWeeks', () => {
  const d = (day: number) => new Date(Date.UTC(2026, 11, day));
  const weeks = [{ start: d(1), end: d(8) }, { start: d(8), end: d(15) }];
  const pv = (channel: string, vid: string, day: number) => ({ name: 'page_viewed', properties: { channel, vid }, createdAt: d(day) });

  it('counts distinct visitors per week and overall, biggest source first', () => {
    const rows = buildSourceWeeks([pv('search', 'a', 2), pv('search', 'a', 3), pv('search', 'a', 9), pv('search', 'b', 9), pv('linkedin', 'c', 10)], weeks);
    expect(rows).toEqual([
      { key: 'search', label: 'Google and search', weeks: [1, 2], total: 2 },
      { key: 'linkedin', label: 'LinkedIn', weeks: [0, 1], total: 1 },
    ]);
  });

  it('ignores views outside the weeks and folds small sources into one row', () => {
    const views = [pv('search', 'a', 2), pv('search', 'b', 2), pv('direct', 'c', 2), pv('x', 'd', 9), pv('reddit', 'e', 9), pv('ai', 'f', 20)];
    const rows = buildSourceWeeks(views, weeks, 2);
    expect(rows.map((r) => r.key)).toEqual(['search', 'direct', 'rest']);
    expect(rows[2]).toEqual({ key: 'rest', label: 'Everything else', weeks: [0, 2], total: 2 });
  });
});
