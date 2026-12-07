/**
 * The newsletter's RSS sources and their tiers.
 *
 * Moved out of the generate-newsletter route (2026-12-07) so /news/[slug] can
 * label stories exactly as the email does. A route.ts file may not export
 * arbitrary values, so anything the web page shares with the generator lives here.
 */

// Source tiers drive the relevance baseline (see SOURCE_TIER_BASELINE below).
// Adding a new tier? Update the baseline map AND the DESIGN_NATIVE_TIERS list.
export type SourceTier =
  | 'design-pub'      // research / news / case studies (NN/g, Smashing, A List Apart, TLDR Design)
  | 'design-opinion'  // think-piece / opinion essays (UX Collective, UX Planet, Lenny's). Worth less per item — see prompt cap.
  | 'design-tool'     // companies whose product IS the designer's tool (Figma, Framer)
  | 'ai-lab'          // AI model/product companies (OpenAI, Anthropic, Google AI)
  | 'curator'         // synthesis/aggregator newsletters (Latent Space)
  | 'community'       // user-voice forums (Reddit subs)
  | 'designer-voice'  // individual practitioner X/Twitter feeds via RSS.app bridge
  | 'dev-platform'    // infra/devtool companies (Vercel, GitHub, Supabase)
  | 'tech-news';      // generic tech news (The Verge, TechCrunch, etc.)

export interface RssSource {
  name: string;
  url: string;
  color: string;
  tier: SourceTier;
}

// RSS feed sources. Source budget note: ~30 concurrent fetches at a 3s timeout
// fit well within the 25s Claude window via Promise.allSettled. Don't 5x this
// list without re-checking timing.
export const RSS_SOURCES: RssSource[] = [
  // Design publications — research / news / case studies (URLs verified against
  // rss-parser locally Apr 20 2026). These get the +50 baseline because their
  // items are concrete and actionable.
  { name: 'Nielsen Norman Group', url: 'https://www.nngroup.com/feed/rss/', color: '#ffcc02', tier: 'design-pub' },
  { name: 'Smashing Magazine', url: 'https://www.smashingmagazine.com/feed/', color: '#d33a2c', tier: 'design-pub' },
  { name: 'A List Apart', url: 'https://alistapart.com/main/feed/', color: '#bf3f3f', tier: 'design-pub' },
  { name: 'TLDR Design', url: 'https://tldr.tech/api/rss/design', color: '#1a73e8', tier: 'design-pub' },
  { name: 'Design Systems Collective', url: 'https://designsystemscollective.substack.com/feed', color: '#2563eb', tier: 'design-pub' }, // design systems x AI (added Jul 15 2026)

  // Design opinion — Medium-style think-pieces and strategy essays. Lower
  // baseline (+28) and capped to 1-2 per issue via the prompt: opinion is
  // valuable but should not crowd out concrete news.
  { name: 'UX Collective', url: 'https://uxdesign.cc/feed', color: '#000000', tier: 'design-opinion' },
  { name: 'UX Planet', url: 'https://uxplanet.org/feed', color: '#0066cc', tier: 'design-opinion' },
  { name: "Lenny's Newsletter", url: 'https://www.lennysnewsletter.com/feed', color: '#ff6900', tier: 'design-opinion' },
  { name: 'Jim Nielsen', url: 'https://blog.jim-nielsen.com/feed.xml', color: '#005a9c', tier: 'design-opinion' }, // near-daily design-engineering craft (added Jul 15 2026)
  { name: 'The Looking Glass', url: 'https://lg.substack.com/feed', color: '#7c3aed', tier: 'design-opinion' }, // Julie Zhuo (ex-FB VP Design)
  { name: 'One Useful Thing', url: 'https://www.oneusefulthing.org/feed', color: '#16a34a', tier: 'design-opinion' }, // Ethan Mollick, practical AI
  { name: 'The Shape of AI', url: 'https://shapeofai.substack.com/feed', color: '#db2777', tier: 'design-opinion' }, // Emily Campbell, AI-UX pattern reference

  // Design tools
  // NOTE: Framer has no public RSS feed at any of the standard paths
  // (verified Apr 20 2026: /blog/rss.xml, /blog/feed/, /blog/atom.xml all 404).
  // Revisit if they ship one or via an aggregator.
  { name: 'Figma', url: 'https://www.figma.com/blog/feed/atom.xml', color: '#f24e1e', tier: 'design-tool' },
  // Added 2026-08-18. The Aug-18 "no AI product news" complaint traced to this:
  // for the tools designers actually use, the CHANGELOG is the designer-relevant
  // feed and the BLOG is the corporate one — and we were subscribed only to blogs.
  // Verified live the same day: 444 entries, near-daily, and squarely on-topic
  // (Figma agent skills, Figma MCP/Weave, responsive text wrap). This is the feed
  // the Aug-18 pool most obviously lacked.
  { name: 'Figma Release Notes', url: 'https://www.figma.com/release-notes/feed/atom.xml', color: '#f24e1e', tier: 'design-tool' },
  // First-party design-tool blogs with real RSS (added Jul 15 2026 to thicken this tier — was Figma-only)
  { name: 'UXPin', url: 'https://www.uxpin.com/studio/feed/', color: '#00c9a7', tier: 'design-tool' }, // AI-native design tool, near-daily
  { name: 'Dovetail', url: 'https://dovetail.com/blog/rss.xml', color: '#6b4eff', tier: 'design-tool' }, // AI UX-research platform

  // Design tools (Google News searches — no direct RSS feeds)
  // Queries are scoped to avoid generic-word collisions (e.g. "arc" → many false hits).
  { name: 'Mobbin', url: 'https://news.google.com/rss/search?q=Mobbin+design+OR+Mobbin+MCP+OR+Mobbin+app&hl=en-US&gl=US&ceid=US:en', color: '#000000', tier: 'design-tool' },
  { name: 'Loom', url: 'https://news.google.com/rss/search?q=%22Loom%22+video+OR+%22Loom%22+AI+OR+%22Loom%22+screen+recording&hl=en-US&gl=US&ceid=US:en', color: '#625df5', tier: 'design-tool' },
  { name: 'Raycast', url: 'https://news.google.com/rss/search?q=Raycast+app+OR+Raycast+AI+OR+Raycast+extension&hl=en-US&gl=US&ceid=US:en', color: '#ff6363', tier: 'design-tool' },
  { name: 'Arc Browser', url: 'https://news.google.com/rss/search?q=%22Arc+browser%22+OR+%22Browser+Company%22+OR+%22Arc+Max%22&hl=en-US&gl=US&ceid=US:en', color: '#fa5b3e', tier: 'design-tool' },

  // AI labs (direct blogs)
  { name: 'OpenAI', url: 'https://openai.com/blog/rss.xml', color: '#10a37f', tier: 'ai-lab' },
  { name: 'Google AI', url: 'https://blog.google/technology/ai/rss/', color: '#4285f4', tier: 'ai-lab' },
  { name: 'Microsoft AI', url: 'https://www.microsoft.com/en-us/ai/blog/feed/', color: '#00a4ef', tier: 'ai-lab' }, // blogs.microsoft.com/ai/feed 410 Gone (Jul 15 2026)
  { name: 'Hugging Face', url: 'https://huggingface.co/blog/feed.xml', color: '#ffd21e', tier: 'ai-lab' }, // very active open-model/product feed (added Jul 15 2026)
  { name: 'Apple Newsroom', url: 'https://www.apple.com/newsroom/rss-feed.rss', color: '#000000', tier: 'ai-lab' }, // added Aug 8 2026: Apple had no feed, so iOS 27 AI features only ever reached us via TLDR Design. `ai-lab` is deliberate: it makes Apple launches count toward the product-news floor. Feed also carries retail/finance items; the relevance threshold is expected to drop those, verify after a week.

  // AI labs (Google News searches for AI products)
  { name: 'Cursor', url: 'https://news.google.com/rss/search?q=Cursor+AI+editor+OR+Cursor+code+editor&hl=en-US&gl=US&ceid=US:en', color: '#7c3aed', tier: 'ai-lab' },
  // First-party changelogs, added 2026-08-18 alongside Figma Release Notes. Both
  // products were previously reachable ONLY via the Google News searches above,
  // which is why Cursor's Origin launch arrived on Aug-17 as a VentureBeat piece
  // framed around a GitHub outage rather than as the release itself. The Google
  // News entries stay — they catch acquisitions and third-party coverage a
  // changelog never mentions — and MAX_ITEMS_PER_COMPANY caps the pair at 2.
  { name: 'Cursor Changelog', url: 'https://cursor.com/changelog/rss.xml', color: '#7c3aed', tier: 'ai-lab' },
  { name: 'Notion Releases', url: 'https://www.notion.so/releases/rss.xml', color: '#000000', tier: 'ai-lab' }, // interface-level changes (model picker, Custom Agents, high-contrast mode), not coverage of them
  { name: 'Notion', url: 'https://news.google.com/rss/search?q=Notion+AI+OR+Notion+app+update&hl=en-US&gl=US&ceid=US:en', color: '#000000', tier: 'ai-lab' },
  { name: 'Linear', url: 'https://news.google.com/rss/search?q=Linear+app+OR+Linear+project+management&hl=en-US&gl=US&ceid=US:en', color: '#5e6ad2', tier: 'ai-lab' },
  { name: 'Perplexity', url: 'https://news.google.com/rss/search?q=Perplexity+AI&hl=en-US&gl=US&ceid=US:en', color: '#20808d', tier: 'ai-lab' },
  { name: 'Claude AI', url: 'https://news.google.com/rss/search?q=Claude+AI+OR+Anthropic+Claude&hl=en-US&gl=US&ceid=US:en', color: '#d97706', tier: 'ai-lab' },
  { name: 'Windsurf', url: 'https://news.google.com/rss/search?q=Windsurf+AI+editor+OR+Codeium+Windsurf&hl=en-US&gl=US&ceid=US:en', color: '#09b6a2', tier: 'ai-lab' },

  // Curators / aggregators (do the X-recap and AI-synthesis work for us)
  { name: 'Latent Space', url: 'https://www.latent.space/feed', color: '#7c3aed', tier: 'curator' },
  // Added Jul 15 2026 (verified live via rss-parser) — high signal-per-item design/AI digests
  { name: 'Sidebar', url: 'https://sidebar.io/feed.xml', color: '#0b0b0b', tier: 'curator' }, // daily hand-picked 5-link design digest
  { name: 'TLDR AI', url: 'https://tldr.tech/api/rss/ai', color: '#1a73e8', tier: 'curator' }, // daily AI digest (distinct from TLDR Design)
  { name: 'Import AI', url: 'https://jack-clark.net/feed/', color: '#111111', tier: 'curator' }, // weekly high-signal model/research roundup
  { name: 'Pixels of the Week', url: 'https://stephaniewalter.design/feed/', color: '#d6336c', tier: 'curator' }, // weekly design + a11y + AI digest
  { name: 'Exponential View', url: 'https://www.exponentialview.co/feed', color: '#f59e0b', tier: 'curator' }, // Azeem Azhar, top-tier AI analysis
  { name: 'Interconnects', url: 'https://www.interconnects.ai/feed', color: '#7c3aed', tier: 'curator' }, // added Aug 8 2026: substantive AI analysis, closest in kind to Latent Space. Substack on a custom domain: exempt from the /p/ ghosthost opinion rule automatically via SUBSCRIBED_FEED_HOSTS.

  // Designer voices — the X/Twitter/rss.app bridges were RETIRED Jul 15 2026 (both
  // live bridges went 402, the other 6 handles never bridged). Replaced with durable
  // first-party RSS feeds from named practitioners (verified live via rss-parser
  // Jul 15 2026). These are the AI-meets-craft voices the old tier was meant to carry.
  { name: 'Jakob Nielsen (UX Tigers)', url: 'https://jakobnielsenphd.substack.com/feed', color: '#f57c00', tier: 'designer-voice' }, // NN/g co-founder, now all AI interfaces
  { name: 'LukeW', url: 'https://www.lukew.com/ff/rss.asp', color: '#0a66c2', tier: 'designer-voice' }, // veteran product designer on AI product UX
  { name: 'Addy Osmani', url: 'https://addyosmani.com/rss.xml', color: '#4285f4', tier: 'designer-voice' }, // agentic engineering + AI craft
  { name: 'Amelia Wattenberger', url: 'https://wattenberger.com/rss.xml', color: '#e91e63', tier: 'designer-voice' }, // novel AI UIs / tools-for-thought
  { name: 'Geoffrey Litt', url: 'https://www.geoffreylitt.com/feed.xml', color: '#2d6cdf', tier: 'designer-voice' }, // canonical AI-interface essays
  { name: 'AI/UX Playground', url: 'https://aiuxplayground.substack.com/feed', color: '#7c3aed', tier: 'designer-voice' }, // practical AI-UX patterns
  { name: 'Dive Club', url: 'https://media.rss.com/diveclub/feed.xml', color: '#00b4d8', tier: 'designer-voice' }, // deep product-designer interviews (podcast)
  // Substack practitioner voices (added Jul 15 2026; verified live + predominantly free via rss-parser; paywalled items dropped by isPaywalled)
  { name: 'Proof of Concept', url: 'https://www.proofofconcept.pub/feed', color: '#111111', tier: 'designer-voice' }, // David Hoang, design leader
  { name: 'Behind the Craft', url: 'https://creatoreconomy.so/feed', color: '#ff6b35', tier: 'designer-voice' }, // Peter Yang, product+AI craft
  { name: 'UX + AI', url: 'https://ileanamarcut.substack.com/feed', color: '#6d28d9', tier: 'designer-voice' }, // Ileana Marcut
  { name: 'Design with AI', url: 'https://designwithai.substack.com/feed', color: '#0ea5e9', tier: 'designer-voice' }, // Xinran Ma, ~20k subs
  { name: 'UX Movement', url: 'https://uxmovement.substack.com/feed', color: '#e11d48', tier: 'designer-voice' }, // Anthony Tseng, UX craft
  { name: 'Christine Vallaure', url: 'https://christinevallaure.substack.com/feed', color: '#0891b2', tier: 'designer-voice' }, // Figma-to-code AI
  { name: 'Simon Willison', url: 'https://simonwillison.net/atom/everything/', color: '#ff6600', tier: 'designer-voice' }, // added Aug 8 2026: near-daily AI tooling coverage. `designer-voice` is already capped at 1/day by MAX_ITEMS_PER_SOURCE_BY_TIER, so no extra cap is needed.

  // NOTE: Reddit dropped Apr 20 2026. All 4 candidate subreddits
  // (r/UXDesign, r/userexperience, r/web_design, r/Figma) returned 403 from
  // rss-parser even with a descriptive User-Agent. Reddit's bot detection
  // gates on IP reputation as well as UA, and Vercel egress is datacenter.
  // Revisit via an aggregator (Feedly bridge, RSS.app, or a static-feed
  // GitHub Action) — file follow-up if community voice is still missing.

  // Dev platforms (kept but down-tiered: their posts are mostly infra/DX)
  { name: 'Replit', url: 'https://blog.replit.com/feed.xml', color: '#f26207', tier: 'dev-platform' },
  { name: 'Vercel', url: 'https://vercel.com/atom', color: '#000000', tier: 'dev-platform' },
  { name: 'GitHub', url: 'https://github.blog/feed/', color: '#333333', tier: 'dev-platform' },
  { name: 'Supabase', url: 'https://supabase.com/rss.xml', color: '#3ecf8e', tier: 'dev-platform' }, // /blog/rss.xml 404 (Jul 15 2026)
  // Added 2026-08-18. AI app builder designers actually touch; near-daily, and the
  // writing is design-shaped ("The model picker is a dead end"). Deliberately
  // `dev-platform`, NOT `design-tool`: dev-platform product-news status is gated by
  // the infra test, so a funding round ("we raised $400M Series C") can't march
  // into the issue as a product launch the way a design-tool item would.
  { name: 'Lovable', url: 'https://lovable.dev/blog/rss.xml', color: '#f97316', tier: 'dev-platform' },

  // Tech news (keyword-only scoring — no source baseline)
  { name: 'The Verge', url: 'https://www.theverge.com/rss/ai-artificial-intelligence/index.xml', color: '#e5127d', tier: 'tech-news' }, // old path 404 (Jul 15 2026)
  { name: 'TechCrunch', url: 'https://techcrunch.com/category/artificial-intelligence/feed/', color: '#0a9e01', tier: 'tech-news' },
  { name: 'Ars Technica', url: 'https://feeds.arstechnica.com/arstechnica/technology-lab', color: '#ff4e00', tier: 'tech-news' },
  { name: 'Wired', url: 'https://www.wired.com/feed/tag/ai/latest/rss', color: '#000000', tier: 'tech-news' },
  { name: 'MIT Tech Review', url: 'https://www.technologyreview.com/feed/', color: '#a31d35', tier: 'tech-news' },
  { name: 'VentureBeat', url: 'https://venturebeat.com/category/ai/feed/', color: '#930c10', tier: 'tech-news' },
];

function hostOf(url: string): string {
  try {
    return new URL(url).hostname.toLowerCase().replace(/^www\./, '');
  } catch {
    return '';
  }
}

// feed host -> tier / publication name. Derived from RSS_SOURCES so they never drift.
export const HOST_TIER: ReadonlyMap<string, SourceTier> = new Map(
  RSS_SOURCES.map((s) => [hostOf(s.url), s.tier] as const).filter(([h]) => h !== ''),
);
export const HOST_NAME: ReadonlyMap<string, string> = new Map(
  RSS_SOURCES.map((s) => [hostOf(s.url), s.name] as const).filter(([h]) => h !== ''),
);

// Practitioner / opinion tiers: badged with their publication, never the subject company.
export const VOICE_TIERS: ReadonlySet<SourceTier> = new Set<SourceTier>(['designer-voice', 'design-opinion', 'curator']);

/** Tier of a stored story: its injected tier, else its article host's feed tier. */
export function storyTier(sourceTier: string | undefined, sourceUrl: string): SourceTier | undefined {
  if (sourceTier) return sourceTier as SourceTier;
  return HOST_TIER.get(hostOf(sourceUrl));
}

/** Publication name of a stored story: its injected name, else its article host's feed name. */
export function storySourceName(sourceName: string | undefined, sourceUrl: string): string | undefined {
  return sourceName || HOST_NAME.get(hostOf(sourceUrl));
}
