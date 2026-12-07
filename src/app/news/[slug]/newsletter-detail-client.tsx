'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import Link from 'next/link';
import ScrollToTop from '@/components/ui/ScrollToTop';
import dynamic from 'next/dynamic';
import { Newsletter } from '@/types';

const InlineNewsletterSignup = dynamic(
  () => import('@/components/newsletter/InlineNewsletterSignup').then(mod => ({ default: mod.InlineNewsletterSignup })),
  {
    ssr: false,
    loading: () => <div className="h-24 bg-background-secondary rounded-lg animate-pulse" />,
  }
);

interface NewsletterDetailClientProps {
  newsletter: Newsletter;
  previousNewsletter: Newsletter | null;
  nextNewsletter: Newsletter | null;
  /** Server-rendered web layout of the stories. When set, the email HTML is not used. */
  body?: ReactNode;
}

export default function NewsletterDetailClient({
  newsletter,
  previousNewsletter,
  nextNewsletter,
  body,
}: NewsletterDetailClientProps) {
  const contentRef = useRef<HTMLDivElement>(null);
  const [sanitizedContent, setSanitizedContent] = useState(newsletter.content || '');

  const formattedDate = new Date(newsletter.publishedAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  // Precomputed at write time by the same helper the /news list uses, so the two
  // pages agree. The old inline count split raw HTML on whitespace, so every tag
  // and attribute counted as a word and inflated this by roughly 3x.
  const readingTime = newsletter.readMinutes ?? 0;

  // Lazy-load DOMPurify and sanitize content. Outbound links open in a new
  // tab; pattern auto-linking happens AFTER that pass so internal /patterns/
  // links stay same-tab navigation.
  useEffect(() => {
    if (!newsletter.content) return;
    Promise.all([
      import('dompurify'),
      import('@/lib/pattern-linkify'),
    ]).then(([purifyMod, linkifyMod]) => {
      const DOMPurify = purifyMod.default;
      // `content` is optional on the shared Newsletter type because the /news
      // LIST no longer fetches it; the detail route always does.
      const sanitized = DOMPurify.sanitize(newsletter.content ?? '', {
        ADD_TAGS: ['style'],
        ADD_ATTR: ['target', 'rel'],
      });
      // The email marks inline colours `!important` so beehiiv's render pass
      // cannot rewrite them. On the page that lock beats the dark-mode rules
      // in globals.css (inline !important outranks any stylesheet), leaving
      // navy text on dark cards, so drop it from style attributes here.
      const unlocked = sanitized.replace(/style="[^"]*"/g, (attr) =>
        attr.replace(/\s*!important/g, '')
      );
      const withTargets = unlocked.replace(
        /<a /g,
        '<a target="_blank" rel="noopener noreferrer" '
      );
      setSanitizedContent(linkifyMod.linkifyPatternsInHtml(withTargets));
    });
  }, [newsletter.content]);

  return (
    <main className="text-text-primary">

      {/* Header */}
      <section className="pt-10 md:pt-12 pb-8">
        <div className={`${body ? 'max-w-3xl' : 'max-w-4xl'} mx-auto px-6`}>
          {/* Back link */}
          <Link prefetch={false}
            href="/news"
            className="inline-flex items-center gap-2 text-text-secondary hover:text-text-primary transition-colors mb-8"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Archive
          </Link>

          {/* Products covered in this issue. Each links back to the archive with
              that filter applied, so the chips are navigation rather than the
              inert, identical-on-every-issue decoration they replaced. */}
          {(newsletter.products?.length ?? 0) > 0 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {newsletter.products!.map((product) => (
                <Link prefetch={false}
                  key={product}
                  href={`/news?product=${encodeURIComponent(product)}`}
                  className="px-3 py-1 rounded-full text-xs font-medium bg-accent-subtle text-accent-primary border border-info hover:border-accent-primary transition-colors"
                >
                  {product}
                </Link>
              ))}
            </div>
          )}

          {/* Title — no animate-fade-in: this H1 is the LCP element and an
              opacity:0→1 entrance defers the credited LCP paint under throttling. */}
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-semibold mb-6 text-text-primary">
            {newsletter.title}
          </h1>

          {/* Meta */}
          <div className="flex items-center gap-4 text-text-secondary text-sm">
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
              <time dateTime={new Date(newsletter.publishedAt).toISOString()}>{formattedDate}</time>
            </div>
            <span className="text-text-tertiary">•</span>
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <span>{readingTime} min read</span>
            </div>
          </div>

          {body && newsletter.summary && (
            <p className="type-lead text-text-secondary mt-loose">{newsletter.summary}</p>
          )}
        </div>
      </section>

      {/* Content: the web layout when the issue has stored stories, otherwise
          the email HTML (issues from before February 2026). */}
      {body ? (
        <article className="max-w-3xl mx-auto px-6 pb-12 md:pb-16">{body}</article>
      ) : (
        <article className="max-w-4xl mx-auto px-6 py-12 md:py-16">
          <div
            ref={contentRef}
            className="max-w-none [&>*]:max-w-none newsletter-content newsletter-dark-mode animate-fade-in"
            style={{ animationDelay: '100ms' }}
            dangerouslySetInnerHTML={{ __html: sanitizedContent }}
          />
        </article>
      )}

      {/* Newsletter Subscription CTA */}
      <section className={`${body ? 'max-w-3xl' : 'max-w-4xl'} mx-auto px-6 py-12 md:py-16`}>
        <div className="bg-surface-primary border border-primary rounded-2xl p-8 md:p-12 shadow-card">
          <InlineNewsletterSignup
            variant="news"
            customHeading="Enjoyed this issue?"
            customSubheading="Get AIUX News delivered to your inbox every week"
            customButtonText="Subscribe →"
            source="news"
          />
        </div>
      </section>

      {/* Navigation */}
      <div className={`${body ? 'max-w-3xl' : 'max-w-4xl'} mx-auto px-6 pb-16`}>
        <div className="border-t border-primary pt-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Previous */}
            {previousNewsletter ? (
              <Link prefetch={false}
                href={`/news/${previousNewsletter.slug}`}
                className="group p-4 rounded-xl border border-primary hover:border-secondary transition-colors"
              >
                <div className="flex items-center gap-2 text-text-tertiary text-sm mb-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 19l-7-7 7-7"
                    />
                  </svg>
                  Previous Issue
                </div>
                <p className="font-medium text-text-primary group-hover:text-accent-primary transition-colors line-clamp-2">
                  {previousNewsletter.title}
                </p>
              </Link>
            ) : (
              <div />
            )}

            {/* Next */}
            {nextNewsletter ? (
              <Link prefetch={false}
                href={`/news/${nextNewsletter.slug}`}
                className="group p-4 rounded-xl border border-primary hover:border-secondary transition-colors md:text-right"
              >
                <div className="flex items-center gap-2 text-text-tertiary text-sm mb-2 md:justify-end">
                  Next Issue
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </div>
                <p className="font-medium text-text-primary group-hover:text-accent-primary transition-colors line-clamp-2">
                  {nextNewsletter.title}
                </p>
              </Link>
            ) : (
              <div />
            )}
          </div>
        </div>
      </div>

      <ScrollToTop />
    </main>
  );
}
