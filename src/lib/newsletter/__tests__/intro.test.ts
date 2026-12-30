import { renderDailyEmail, syncIntro } from '../daily-email';

const base = {
  siteUrl: 'https://www.aiuxdesign.guide',
  dateLabel: 'WED 12.30.26',
  headline: 'AI UX Daily: Test issue',
  bandSlug: 'human-in-the-loop',
  bandAlt: 'icon',
  stories: [],
  cta: null,
  pollHtml: '',
};

describe('summary line above the stories', () => {
  it('renders the summary before the stories label', () => {
    const html = renderDailyEmail({ ...base, intro: 'What Arc tells us & more.' });
    expect(html).toContain('What Arc tells us &amp; more.');
    expect(html.indexOf('What Arc tells us')).toBeLessThan(html.indexOf("Today's stories"));
  });

  it('renders nothing visible without a summary but keeps the markers', () => {
    const html = renderDailyEmail(base);
    expect(html).toContain('<!--aiux:intro--><!--/aiux:intro-->');
  });

  it('syncIntro replaces the line with an edited summary', () => {
    const html = renderDailyEmail({ ...base, intro: 'Old summary' });
    const out = syncIntro(html, 'New summary');
    expect(out).toContain('New summary');
    expect(out).not.toContain('Old summary');
  });

  it('syncIntro removes the line when the summary is cleared', () => {
    const html = renderDailyEmail({ ...base, intro: 'Old summary' });
    expect(syncIntro(html, '  ')).toContain('<!--aiux:intro--><!--/aiux:intro-->');
  });

  it('leaves older issues without markers untouched', () => {
    const old = '<div>no markers here</div>';
    expect(syncIntro(old, 'Anything')).toBe(old);
  });

  it('uses sentence case for the stories label', () => {
    expect(renderDailyEmail(base)).not.toContain("TODAY'S STORIES");
  });
});
