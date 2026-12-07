import Link from 'next/link';
import type { WebIssue } from '@/lib/newsletter/web-issue';

/**
 * The stories of one newsletter issue, laid out for the site rather than the
 * inbox. Server-rendered: no client JS, no sanitising, nothing to overflow on
 * a phone. Built from structuredData by toWebIssue; issues without that shape
 * keep the email HTML view in newsletter-detail-client.
 */
export default function WebIssueStories({ issue }: { issue: WebIssue }) {
  const ideaLabel = issue.kind === 'weekly' ? "This week's idea" : "Today's idea";

  return (
    <div className="text-text-primary">
      <ol className="list-none p-0 m-0">
        {issue.stories.map((story, i) => (
          <li
            key={`${i}-${story.sourceUrl}`}
            className={`py-roomy ${i > 0 ? 'border-t border-primary' : 'pt-0'}`}
          >
            <article>
              <p className="type-caption text-text-secondary mb-tight flex items-center gap-tight">
                <span
                  aria-hidden="true"
                  className="inline-flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-input border border-primary bg-surface-primary type-caption font-semibold text-text-primary"
                >
                  {story.logo ? (
                    // eslint-disable-next-line @next/next/no-img-element -- tiny static SVG mark
                    <img src={story.logo} alt="" width={14} height={14} className="dark:invert" />
                  ) : (
                    story.label.replace(/[^A-Za-z0-9]/g, '').charAt(0).toUpperCase() || '•'
                  )}
                </span>
                <span>
                  <span className="font-medium text-text-primary">{story.label}</span>
                  {story.dateLabel && <span> · {story.dateLabel}</span>}
                </span>
              </p>

              <h2 className="type-h3 text-text-primary mb-snug">
                {story.sourceUrl ? (
                  <a
                    href={story.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-accent-primary transition-colors"
                  >
                    {story.headline}
                  </a>
                ) : (
                  story.headline
                )}
              </h2>

              {story.description && (
                <p className="type-body text-text-secondary mb-default">{story.description}</p>
              )}

              <div className="rounded-input bg-background-secondary px-default py-snug">
                <p className="type-caption font-semibold text-text-secondary mb-tight">Designer&apos;s takeaway</p>
                <p className="type-body text-text-primary">{story.takeaway}</p>
              </div>

              {(story.sourceUrl || story.pattern) && (
                <p className="type-caption mt-default flex flex-wrap gap-x-loose gap-y-tight">
                  {story.sourceUrl && (
                    <a
                      href={story.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-accent-primary hover:underline"
                    >
                      Read the story<span className="sr-only"> (opens in a new tab)</span> ↗
                    </a>
                  )}
                  {story.pattern && (
                    <Link
                      prefetch={false}
                      href={`/patterns/${story.pattern.slug}`}
                      className="text-accent-primary hover:underline"
                    >
                      Pattern: {story.pattern.title} →
                    </Link>
                  )}
                </p>
              )}
            </article>
          </li>
        ))}
      </ol>

      {issue.idea && (
        <section
          aria-labelledby="issue-idea"
          className="mt-roomy bg-background-secondary border border-primary rounded-card p-loose md:p-roomy"
        >
          <p className="type-caption font-semibold text-text-secondary mb-tight">{ideaLabel}</p>
          <h2 id="issue-idea" className="type-h3 text-text-primary mb-snug">
            {issue.idea.title}
          </h2>
          <p className="type-body text-text-primary">{issue.idea.body}</p>
          {issue.idea.pattern && (
            <p className="type-caption mt-default">
              <Link
                prefetch={false}
                href={`/patterns/${issue.idea.pattern.slug}`}
                className="text-accent-primary hover:underline"
              >
                Pattern: {issue.idea.pattern.title} →
              </Link>
            </p>
          )}
        </section>
      )}
    </div>
  );
}
