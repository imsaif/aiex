import { ImageResponse } from '@vercel/og';
import { OG, loadFonts } from '../shared';

export const runtime = 'nodejs';

// The image is drawn outside the browser, so the site's colour tokens are
// not available here. These match the game's own bubbles: user (soft
// violet) and assistant (light grey).
const BUBBLE_USER = 'rgb(237, 233, 254)';
const BUBBLE_AI = 'rgb(242, 242, 245)';

// Preview card for /games: the question, and the two answers it asks you to
// choose between (the first round: one cites its source, one does not).
export async function GET() {
  const fonts = await loadFonts();

  const screen = (letter: string, cited: boolean) => (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        width: '250',
        padding: '20',
        borderRadius: '16',
        backgroundColor: '#ffffff',
        gap: '12',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <div
          style={{
            display: 'flex',
            width: '34',
            height: '34',
            borderRadius: '17',
            backgroundColor: '#0a0a0a',
            color: '#ffffff',
            fontSize: 20,
            fontWeight: 700,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {letter}
        </div>
      </div>
      <div style={{ display: 'flex', padding: '10px 14px', borderRadius: '12', backgroundColor: BUBBLE_USER, color: OG.bg, fontSize: 18, alignSelf: 'flex-end' }}>
        How much sleep do adults need?
      </div>
      <div style={{ display: 'flex', padding: '10px 14px', borderRadius: '12', backgroundColor: BUBBLE_AI, color: OG.bg, fontSize: 18 }}>
        {cited ? 'Most adults need 7+ hours a night. [1]' : 'Most adults need 7+ hours a night.'}
      </div>
      {cited ? (
        <div style={{ display: 'flex', padding: '4px 10px', borderRadius: '8', border: `1px solid ${OG.secondary}`, color: '#525252', fontSize: 16, alignSelf: 'flex-start' }}>
          1 · cdc.gov
        </div>
      ) : (
        <div style={{ display: 'flex', height: '30' }} />
      )}
    </div>
  );

  return new ImageResponse(
    (
      <div
        style={{
          width: '1200',
          height: '630',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 72px',
          backgroundColor: OG.bg,
          fontFamily: 'Satoshi, system-ui, sans-serif',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', width: '520' }}>
          <div style={{ display: 'flex', color: OG.tertiary, fontSize: 28, marginBottom: '20' }}>The AIUX games</div>
          <div style={{ display: 'flex', flexDirection: 'column', color: OG.white, fontSize: 60, fontWeight: 700, lineHeight: 1.05 }}>
            <span>How good is your</span>
            <span>eye for AI design?</span>
          </div>
          <div style={{ display: 'flex', color: OG.secondary, fontSize: 28, marginTop: '28', lineHeight: 1.35 }}>
            Two screens. One gets it right.
          </div>
          <div style={{ display: 'flex', color: OG.tertiary, fontSize: 24, marginTop: '40' }}>aiuxdesign.guide/games</div>
        </div>
        <div style={{ display: 'flex', gap: '24' }}>
          {screen('A', false)}
          {screen('B', true)}
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: 'Satoshi', data: fonts.regular, weight: 400 as const },
        { name: 'Satoshi', data: fonts.bold, weight: 700 as const },
      ],
      headers: { 'Cache-Control': 'public, max-age=86400, s-maxage=604800' },
    },
  );
}
