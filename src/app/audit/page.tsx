import { Metadata } from 'next';
import Navbar from '@/components/layout/Navbar';
import ScrollToTop from '@/components/ui/ScrollToTop';
import AuditClient from '@/components/audit/AuditClient';
import LearnShell from '@/components/learn/LearnShell';
import LearnSidebar from '@/components/learn/LearnSidebar';
import { PATTERN_COUNT } from '@/data/pattern-count';

export const revalidate = 86400;

// The tool itself, separated from the marketing page at `/`.
//
// Every entry point that expresses "I want to audit my design" lands here:
// the homepage CTA and both pattern-page InlineAuditCTA placements. Before
// this, all of them pointed at `/`, so a pattern reader who had already
// decided still had to find and click "Audit your design" on a marketing
// page to reach the upload screen they'd asked for.
//
// noindex on purpose: `/` already ranks for "AI UX audit tool" and this page
// is near-identical in intent, so indexing it risks cannibalising the page
// that earns the traffic. This URL exists to serve intent that is already
// on-site, not to win search.
export const metadata: Metadata = {
  title: `Audit your design and get Claude skills`,
  description: `Upload a screenshot, see which of ${PATTERN_COUNT} AI UX patterns your design is missing, and download them as Claude skills. Free, no signup.`,
  // noindex alone, deliberately without a canonical pointing at `/`. Those two
  // are contradictory signals: a canonical says "index the other URL instead",
  // noindex says "index nothing here". noindex is the one we actually want.
  robots: { index: false, follow: true },
};

export default function AuditPage() {
  return (
    <>
      {/* The tool lives inside the console (2026-10-28), the same shell as
          Patterns, Skills and Courses, so it reads as part of one app instead
          of a page floating on a dotted background. */}
      <Navbar inConsole />
      <LearnShell sidebar={<LearnSidebar active="audit" />}>
        {/* The page's main heading, for screen readers: the visible "Audit your
            design" title inside the tool is an h2, and the page had no h1.
            (QA finding on PR #212.) */}
        <h1 className="sr-only">AI UX audit</h1>
        {/* initialStep="screenshot" drops straight into upload. The demo step
            is the homepage's marketing view and has no place here. */}
        <AuditClient initialStep="screenshot" showSocialProof={false} layout="console" />
      </LearnShell>
      <ScrollToTop />
    </>
  );
}
