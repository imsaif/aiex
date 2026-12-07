// Chip icons. Keys must match PRODUCT_KEYWORDS in src/lib/newsletter/products.ts;
// a product with no entry here still renders as a text-only chip (the JSX guards
// on presence), so a missing logo degrades rather than breaking.
// Every logo is self-hosted under /public/images/logos/simple-icons/ — do NOT
// hotlink a CDN when adding one; fetch the SVG and commit it alongside the others.
export const PRODUCT_ICONS: Record<string, string> = {
  'ChatGPT': '/images/logos/simple-icons/openai.svg',
  'Claude': '/images/logos/simple-icons/anthropic.svg',
  'Gemini': '/images/logos/simple-icons/googlegemini.svg',
  'Copilot': '/images/logos/simple-icons/githubcopilot.svg',
  'Perplexity': '/images/logos/simple-icons/perplexity.svg',
  'Figma': '/images/logos/simple-icons/figma.svg',
  'OpenAI': '/images/logos/simple-icons/openai.svg',
  'Google': '/images/logos/simple-icons/google.svg',
  'Apple': '/images/logos/simple-icons/apple.svg',
  'Microsoft': '/images/logos/simple-icons/microsoft.svg',
  'GitHub': '/images/logos/simple-icons/github.svg',
  'Adobe': '/images/logos/simple-icons/adobe.svg',
  'Slack': '/images/logos/simple-icons/slack.svg',
  'Canva': '/images/logos/simple-icons/canva.svg',
  'Vercel': '/images/logos/simple-icons/vercel.svg',
  'Atlassian': '/images/logos/simple-icons/atlassian.svg',
  'Reddit': '/images/logos/simple-icons/reddit.svg',
  'Replit': '/images/logos/simple-icons/replit.svg',
};
