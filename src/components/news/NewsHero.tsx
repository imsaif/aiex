import Image from 'next/image';
import type { ReactNode } from 'react';
import { PRODUCT_ICONS } from '@/lib/newsletter/product-icons';
import styles from './NewsHero.module.css';

interface NewsHeroProps {
  /** Products covered in the last 30 days, most covered first. */
  recentProducts: string[];
  /** Stories across every published issue, or null to hide the tile. */
  totalStories: number | null;
  onPickProduct: (product: string) => void;
  /** The signup form, passed in so the list page keeps its lazy import. */
  signup: ReactNode;
}

function LogoTile({ product }: { product: string }) {
  const icon = PRODUCT_ICONS[product];
  return (
    <span className="h-14 w-14 inline-flex flex-shrink-0 items-center justify-center rounded-input border border-primary bg-surface-primary">
      {icon ? (
        <Image src={icon} alt="" width={26} height={26} className="dark:invert" />
      ) : (
        <span className="type-caption font-semibold text-text-primary">{product.charAt(0)}</span>
      )}
    </span>
  );
}

/**
 * Top of /news: what this is and the signup, then a logo wall of the companies
 * covered in the last 30 days (real data; each logo filters the list below)
 * beside the issue count.
 */
export default function NewsHero({ recentProducts, totalStories, onPickProduct, signup }: NewsHeroProps) {
  const wall = recentProducts.slice(0, 15);

  return (
    <section className="relative isolate pt-10 md:pt-14 pb-8 md:pb-12">
      <div className={styles.backdrop} aria-hidden="true">
        <div className={styles.dots} />
        <div className={styles.glow} />
      </div>
      <div className="max-w-7xl mx-auto px-6">
        {/* The H1 is the LCP element, so nothing here animates in. */}
        <div className="max-w-2xl mx-auto text-center">
          <span className="inline-block px-3 py-1.5 rounded-pill type-caption font-medium bg-accent-subtle text-accent-primary border border-info mb-loose">
            Daily AI product design updates
          </span>
          <h1 className="type-display text-text-primary mb-default">AIUX News</h1>
          <p className="type-lead text-text-secondary mb-loose">
            What&apos;s new in AI products and what it means for design. One email a day with what
            matters most for designers.
          </p>
          <div className="max-w-md mx-auto">{signup}</div>
          <p className="type-body font-medium text-text-secondary mt-default">
            46,000+ reads · 50+ products analyzed daily
          </p>
        </div>

        <div className="mt-roomy md:mt-16 grid gap-default md:grid-cols-3">
          {wall.length > 0 && (
            <div className={`min-w-0 ${totalStories ? 'md:col-span-2' : 'md:col-span-3'} rounded-card border border-primary bg-background-secondary p-loose md:p-roomy`}>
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
                        <LogoTile product={product} />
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

          {totalStories ? (
            <div className="hidden md:flex flex-col justify-between gap-loose rounded-card border border-primary bg-surface-primary p-loose md:p-roomy">
              {/* Heading at the top, like the companies card beside it, so the
                  two cards line up instead of this one opening on empty space. */}
              <div>
                <p className="type-display text-text-primary mb-snug">{totalStories.toLocaleString('en-US')}</p>
                <h2 className="type-h3 text-text-primary mb-tight">Stories so far</h2>
                <p className="type-body text-text-secondary">
                  Every AI product story we&apos;ve covered, each with a designer&apos;s takeaway.
                </p>
              </div>
              <a href="#browse-issues" className="type-caption font-medium text-accent-primary hover:underline">
                Browse the archive ↓
              </a>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
