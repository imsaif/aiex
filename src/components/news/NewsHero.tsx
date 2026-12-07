import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import type { Newsletter } from '@/types';
import { PRODUCT_ICONS } from '@/lib/newsletter/product-icons';
import { PATTERN_COUNT } from '@/data/pattern-count';

interface NewsHeroProps {
  /** Most recent issue with content, shown as the feature card. */
  latest: Newsletter | null;
  /** Products covered in the last 30 days, most covered first. */
  recentProducts: string[];
  /** Issues published in the last 30 days (quiet days excluded). */
  recentIssueCount: number;
  onPickProduct: (product: string) => void;
  /** The signup form, passed in so the list page keeps its lazy import. */
  signup: ReactNode;
}

function formatIssueDate(date: Date | string) {
  return new Date(date).toLocaleDateString('en-US', { month: 'long', day: 'numeric' });
}

function LogoTile({ product, size }: { product: string; size: 'sm' | 'lg' }) {
  const icon = PRODUCT_ICONS[product];
  const box = size === 'lg' ? 'h-14 w-14' : 'h-8 w-8';
  const px = size === 'lg' ? 26 : 16;
  return (
    <span
      className={`${box} inline-flex flex-shrink-0 items-center justify-center rounded-input border border-primary bg-surface-primary`}
    >
      {icon ? (
        <Image src={icon} alt="" width={px} height={px} className="dark:invert" />
      ) : (
        <span className="type-caption font-semibold text-text-primary">{product.charAt(0)}</span>
      )}
    </span>
  );
}

/**
 * Top of /news: the signup beside the latest issue, then a strip of tiles that
 * shows what an issue contains. The logo wall is real data (products covered in
 * the last 30 days) and each logo filters the list below.
 */
export default function NewsHero({
  latest,
  recentProducts,
  recentIssueCount,
  onPickProduct,
  signup,
}: NewsHeroProps) {
  const wall = recentProducts.slice(0, 15);

  return (
    <section className="pt-10 md:pt-14 pb-8 md:pb-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid gap-roomy lg:grid-cols-2 lg:gap-16 items-start">
          {/* Left: what this is, and the signup. The H1 is the LCP element, so
              nothing here animates in. */}
          <div>
            <span className="inline-block px-3 py-1.5 rounded-pill type-caption font-medium bg-accent-subtle text-accent-primary border border-info mb-loose">
              Daily AI product design updates
            </span>
            <h1 className="type-display text-text-primary mb-default">AIUX News</h1>
            <p className="type-lead text-text-secondary mb-loose max-w-xl">
              What&apos;s new in AI products and what it means for design.
            </p>
            <div className="max-w-md">{signup}</div>
          </div>

          {/* Right: the latest issue, so the page opens on news, not a pitch. */}
          {latest && (
            <Link
              prefetch={false}
              href={`/news/${latest.slug}`}
              className="group block rounded-card border border-primary bg-surface-primary shadow-card hover:shadow-card-hover transition-shadow p-loose md:p-roomy"
            >
              <p className="type-caption text-text-secondary mb-snug">
                Latest issue · {formatIssueDate(latest.publishedAt)}
              </p>
              <h2 className="type-h2 text-text-primary group-hover:text-accent-primary transition-colors mb-snug">
                {latest.title}
              </h2>
              {latest.summary && (
                <p className="type-body text-text-secondary line-clamp-3 mb-loose">{latest.summary}</p>
              )}
              <div className="flex items-center justify-between gap-default">
                {(latest.products?.length ?? 0) > 0 ? (
                  <span className="flex items-center gap-tight" aria-label={`Covers ${latest.products!.join(', ')}`}>
                    {latest.products!.slice(0, 5).map((p) => (
                      <LogoTile key={p} product={p} size="sm" />
                    ))}
                  </span>
                ) : (
                  <span />
                )}
                <span className="type-caption font-semibold text-accent-primary whitespace-nowrap">
                  Read the issue →
                </span>
              </div>
            </Link>
          )}
        </div>

        {/* What an issue contains, as tiles. */}
        <div className="mt-roomy md:mt-16 grid gap-default md:grid-cols-3">
          {wall.length > 0 && (
            <div className="min-w-0 md:col-span-2 md:row-span-2 rounded-card border border-primary bg-background-secondary p-loose md:p-roomy">
              <h2 className="type-h3 text-text-primary mb-tight">Companies covered this month</h2>
              <p className="type-body text-text-secondary mb-loose">Pick one to see its issues.</p>
              {/* One sideways-scrolling row on phones so the issues stay near the top. */}
              <ul className="flex flex-nowrap md:flex-wrap gap-snug overflow-x-auto md:overflow-visible list-none p-0 m-0 -mx-loose px-loose md:mx-0 md:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {wall.map((product) => (
                  <li key={product} className="flex-shrink-0">
                    <button
                      type="button"
                      onClick={() => onPickProduct(product)}
                      title={product}
                      aria-label={`Show ${product} issues`}
                      className="group flex flex-col items-center gap-tight cursor-pointer rounded-card"
                    >
                      <span className="rounded-input transition-transform group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0">
                        <LogoTile product={product} size="lg" />
                      </span>
                      <span className="type-caption text-text-secondary group-hover:text-text-primary transition-colors">
                        {product}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="hidden md:block rounded-card border border-primary bg-surface-primary p-loose">
            <p className="type-h1 text-text-primary">{recentIssueCount}</p>
            <p className="type-body text-text-secondary">
              issues in the last 30 days, each story with a designer&apos;s takeaway, plus a
              weekly roundup on Mondays
            </p>
          </div>
          <div className="hidden md:block rounded-card border border-primary bg-surface-primary p-loose">
            <p className="type-h1 text-text-primary">{PATTERN_COUNT}</p>
            <p className="type-body text-text-secondary">
              <Link prefetch={false} href="/patterns" className="text-accent-primary hover:underline">
                AI UX patterns
              </Link>{' '}
              the stories link back to
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
