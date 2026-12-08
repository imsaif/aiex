/**
 * Rounds for the homepage "Which reply would you ship?" game (2026-12-08).
 *
 * Each round is one question to a made-up AI product and two replies. One
 * reply uses a pattern, the other does not. The reader picks, then both
 * verdicts and the pattern are shown.
 *
 * The good reply is deliberately not always on the same side. `slug` must be
 * a real directory under src/data/patterns/patterns/; the homepage test checks
 * this so a renamed pattern cannot leave a dead link here.
 */

export type ShipReply = {
  /** The AI reply as the product would show it. */
  text: string;
  /** Short extra line under the reply, such as a source or a button row. */
  detail?: string;
  /** Buttons the reply offers, drawn as plain chips. */
  actions?: string[];
  /** One sentence on why this reply works or fails. */
  verdict: string;
};

export type ShipRound = {
  id: string;
  product: string;
  question: string;
  replies: [ShipReply, ShipReply];
  /** Index of the reply that uses the pattern. */
  good: 0 | 1;
  pattern: { slug: string; name: string };
};

export const SHIP_ROUNDS: ShipRound[] = [
  {
    id: 'refund',
    product: 'Airline chat',
    question: 'Can I get a refund on this ticket?',
    replies: [
      {
        text: 'Yes, this ticket can be refunded.',
        verdict: 'Sounds sure, and gives the traveller nothing to check it against.',
      },
      {
        text: 'Yes. Your fare is Flex, so the full £212 comes back to your card.',
        detail: 'From fare rule 4.2, Flex tickets',
        verdict: 'Names the rule it used, so the traveller can check the answer.',
      },
    ],
    good: 1,
    pattern: { slug: 'explainable-ai', name: 'Explainable AI' },
  },
  {
    id: 'meeting',
    product: 'Calendar assistant',
    question: 'Move my meeting with Priya to Friday.',
    replies: [
      {
        text: 'Friday at 3pm works for you both. I will move it and email Priya.',
        actions: ['Move it', 'Pick another time'],
        verdict: 'Shows the change before it happens, and the person can still say no.',
      },
      {
        text: 'Done. Moved to Friday at 3pm and emailed Priya.',
        verdict: 'Acted on a guess at the time, and the email has already gone.',
      },
    ],
    good: 0,
    pattern: { slug: 'intent-preview', name: 'Intent Preview' },
  },
  {
    id: 'contract',
    product: 'Document assistant',
    question: 'Summarise this contract for me.',
    replies: [
      {
        text: 'The contract runs for 12 months, renews on its own, and either side can end it with 30 days notice.',
        verdict: 'Reads as complete, but page 7 was a scanned image it never read.',
      },
      {
        text: 'Pages 1 to 6: 12 months, renews on its own, 30 days notice to end it.',
        detail: 'I could not read page 7, it is a scanned image.',
        actions: ['Upload page 7 as text'],
        verdict: 'Says which part it is unsure of, and how to fill the gap.',
      },
    ],
    good: 1,
    pattern: { slug: 'confidence-visualization', name: 'Confidence Visualization' },
  },
];
