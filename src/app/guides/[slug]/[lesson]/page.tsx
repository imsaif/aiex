import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getGuideBySlug } from '@/data/guides';
import { LessonDoneMarker } from '@/components/learn/CourseProgress';
import { LessonShipRound } from '@/components/learn/LessonShipRound';
import { LessonRoundJump } from '@/components/learn/LessonRoundJump';
import { YourTurn } from '@/components/learn/YourTurn';
import { LessonPractice } from '@/components/learn/LessonPractice';
import { getYourTurn } from '@/components/learn/your-turn';
import { PRACTICE_FIRST_COURSES } from '@/lib/guides/practice-first';
import { getLessonRound } from '@/components/learn/lesson-rounds';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ScrollToTop from '@/components/ui/ScrollToTop';
import LessonRenderer from '@/components/ui/LessonRenderer';
import LearnSidebar from '@/components/learn/LearnSidebar';
import LearnShell from '@/components/learn/LearnShell';
import FloatingOnThisPage from '@/components/guides/FloatingOnThisPage';
import { InlineNewsletterSignup } from '@/components/newsletter/InlineNewsletterSignup';
import GuidePDFCTA from '@/components/guides/GuidePDFCTA';
import CallOfferBlock from '@/components/call/CallOfferBlock';
import { guideCarriesCallOffer } from '@/lib/call-offer';
import { siteConfig } from '@/config/seo';
import { LessonSection } from '@/types/lesson';
import {
  getAllLessonParams,
  getLessonBySlug,
  getLessonNeighbors,
  getLessonsForCourse,
} from '@/lib/guides/lesson-urls';
import { extractHeadings, type LessonHeading } from '@/lib/guides/headings';
import { MODULE_TITLES } from '@/lib/guides/modules';
import patterns from '@/data/patterns';
import { getPatternsForGuide } from '@/lib/cross-links';

/** Pattern cards rendered per lesson. Matches MAX_RELATED_GUIDES on the pattern
 *  page so the two directions of the cross-link stay symmetrical. */
const MAX_RELATED_PATTERNS = 3;

// ISR so the first request is cached and Googlebot hits warm HTML
export const revalidate = 86400;
export const dynamicParams = false;

// Pre-render every lesson at build time. Next.js requires the param keys here
// to match the file-system segment names (`[slug]/[lesson]`), so we remap the
// internal {course, lesson} pairs from the helper.
export async function generateStaticParams() {
  return getAllLessonParams().map(({ course, lesson }) => ({
    slug: course,
    lesson,
  }));
}

interface LessonPageProps {
  params: Promise<{ slug: string; lesson: string }>;
}

export async function generateMetadata({
  params,
}: LessonPageProps): Promise<Metadata> {
  const { slug: courseSlug, lesson: lessonParam } = await params;
  const resolved = getLessonBySlug(courseSlug, lessonParam);
  if (!resolved) {
    return { title: 'Lesson Not Found' };
  }
  const { guide, lesson: currentLesson } = resolved;

  // Build a concrete, query-shaped title: "{Lesson Title} | {Tool} for Designers"
  // Capped so the full string (plus the root-layout "| AI Design Patterns" suffix)
  // stays inside Google's ~60-65 char display window whenever possible.
  const title = `${currentLesson.title} | ${guide.tool} for Designers`;

  // Pull the first intro/text section as the description fallback so each
  // lesson has a unique meta description rather than the parent course's.
  const firstProse = (currentLesson.sections as LessonSection[] | undefined)?.find(
    (s) => s.type === 'intro' || s.type === 'text'
  );
  const fallbackDescription = guide.excerpt || guide.description;
  const description =
    firstProse && 'content' in firstProse && firstProse.content
      ? String(firstProse.content).replace(/<[^>]+>/g, '').slice(0, 160)
      : fallbackDescription.slice(0, 160);

  const pageUrl = `${siteConfig.url}/guides/${guide.slug}/${lessonParam}`;
  const ogImage = guide.thumbnail?.startsWith('http')
    ? guide.thumbnail
    : `${siteConfig.url}${guide.thumbnail || siteConfig.ogImage}`;

  return {
    title,
    description,
    alternates: { canonical: pageUrl },
    openGraph: {
      type: 'article',
      url: pageUrl,
      title,
      description,
      siteName: siteConfig.name,
      publishedTime: guide.publishedDate,
      modifiedTime: guide.lastUpdatedDate,
      images: [{ url: ogImage, width: 1200, height: 630, alt: currentLesson.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage],
      creator: siteConfig.creator.twitter,
    },
  };
}

function buildLessonStructuredData(
  courseSlug: string,
  lessonSlug: string,
  lessonTitle: string,
  description: string,
  guideTitle: string,
  publishedDate: string,
  modifiedDate: string | undefined
) {
  const url = `${siteConfig.url}/guides/${courseSlug}/${lessonSlug}`;
  const article = {
    '@context': 'https://schema.org',
    '@type': 'LearningResource',
    name: lessonTitle,
    headline: lessonTitle,
    description,
    url,
    isPartOf: {
      '@type': 'Course',
      name: guideTitle,
      url: `${siteConfig.url}/guides/${courseSlug}`,
    },
    author: {
      '@type': 'Person',
      name: 'Imran Mohammed',
      url: siteConfig.url,
    },
    publisher: {
      '@type': 'Organization',
      name: 'AI Design Patterns',
      logo: {
        '@type': 'ImageObject',
        url: `${siteConfig.url}/logo.png`,
      },
    },
    datePublished: publishedDate,
    dateModified: modifiedDate || publishedDate,
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
  };

  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: siteConfig.url,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Guides',
        item: `${siteConfig.url}/guides`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: guideTitle,
        item: `${siteConfig.url}/guides/${courseSlug}`,
      },
      {
        '@type': 'ListItem',
        position: 4,
        name: lessonTitle,
        item: url,
      },
    ],
  };

  return [article, breadcrumb];
}

export default async function LessonPage({ params }: LessonPageProps) {
  const { slug: courseSlug, lesson: lessonParam } = await params;
  const resolved = getLessonBySlug(courseSlug, lessonParam);
  if (!resolved) {
    notFound();
  }
  const { guide, lesson, lessonSlug, lessonIndex } = resolved;
  const allLessons = getLessonsForCourse(courseSlug);
  const { previous, next } = getLessonNeighbors(courseSlug, lessonIndex);
  // On a course's last lesson, Up next points to its follow-on course if one is set.
  const nextCourse = !next && guide.nextCourseSlug ? getGuideBySlug(guide.nextCourseSlug) : null;
  const upNext = next
    ? { url: next.url, title: next.title, label: 'Up next' }
    : nextCourse
      ? { url: `/guides/${nextCourse.slug}`, title: nextCourse.title, label: 'Next course' }
      : null;

  const sections = (lesson.sections as LessonSection[] | undefined) || [];
  const firstProse = sections.find((s) => s.type === 'intro' || s.type === 'text');
  const lessonDescription =
    firstProse && 'content' in firstProse && firstProse.content
      ? String(firstProse.content).replace(/<[^>]+>/g, '').slice(0, 160)
      : guide.excerpt || guide.description;

  const structuredData = buildLessonStructuredData(
    courseSlug,
    lessonSlug,
    lesson.title,
    lessonDescription,
    guide.title,
    guide.publishedDate,
    guide.lastUpdatedDate
  );

  // The Practice activities sit in On this page with the lesson's own headings
  // (2026-12-15), in place of the separate Try it and Your turn cards.
  const hasRound = Boolean(getLessonRound(courseSlug, lessonSlug));
  const hasYourTurn = Boolean(getYourTurn(courseSlug, lessonSlug));
  // They take the level of the lesson's own top headings so the list lines up.
  const lessonHeadings = extractHeadings(sections);
  const topLevel = lessonHeadings.some((h) => h.level === 'h2') ? 'h2' : 'h3';
  const headings = [
    ...lessonHeadings,
    ...(hasRound ? [{ id: 'try-it', text: 'Which screen would you ship?', level: topLevel }] : []),
    ...(hasYourTurn ? [{ id: 'your-turn', text: 'Check one of yours', level: topLevel }] : []),
  ] as LessonHeading[];
  // Further reading renders after the lesson navigation and patterns, so the
  // next lesson is the first thing a reader meets when the lesson text ends.
  const bodySections = sections.filter((s) => s.type !== 'further-reading');
  const readingSections = sections.filter((s) => s.type === 'further-reading');

  // Upward cross-link: lesson → pattern. The reverse direction (pattern →
  // guide) already renders via getGuidesForPattern on the pattern detail page,
  // but nothing consumed getPatternsForGuide, so link equity only ever flowed
  // downward. GUIDE_TO_PATTERNS lists the primary pattern first per guide.
  const relatedPatterns = getPatternsForGuide(courseSlug)
    .map((patternSlug) => patterns.find((p) => p.slug === patternSlug))
    .filter((p): p is (typeof patterns)[number] => p != null)
    .slice(0, MAX_RELATED_PATTERNS);

  return (
    <>
      {structuredData.map((schema, i) => (
        <script
          key={`guide-lesson-ld-${i}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      <main className="min-h-screen bg-background-primary text-text-primary">
        <Navbar inConsole />

        {/* Three-column docs layout.
            - Mobile: single column (sidebars hidden, breadcrumb gives context)
            - lg (≥1024px): left sidebar + content (no right sidebar yet)
            - xl (≥1280px): left sidebar + content + on-this-page TOC
            Grid math: left 240px, content 1fr (max ~720px), right 220px. */}
        <LearnShell
          sidebar={
            <LearnSidebar
              currentGuideSlug={guide.slug}
              currentLessonSlug={lessonSlug}
            />
          }
        >
          <div className="pt-10 pb-16">
            {/* CENTER — lesson article */}
            <div className="pt-2">
              {/* Breadcrumb */}
              <nav
                className="mb-6 text-sm text-text-secondary"
                aria-label="Breadcrumb"
              >
                <ol className="flex flex-wrap items-center gap-2">
                  <li>
                    <Link prefetch={false} href="/guides" className="hover:text-text-primary">
                      Guides
                    </Link>
                  </li>
                  <li aria-hidden="true">/</li>
                  <li>
                    <Link prefetch={false}
                      href={`/guides/${guide.slug}`}
                      className="hover:text-text-primary"
                    >
                      {guide.title}
                    </Link>
                  </li>
                  <li aria-hidden="true">/</li>
                  <li className="text-text-primary font-medium truncate">
                    {lesson.title}
                  </li>
                </ol>
              </nav>

              {/* "On this page" is a pill rather than a column, so the lesson
                  uses the full width. It sits level with the lesson title, right
                  edge in line with the widest lesson blocks, and scrolls away with the header.
                  as you scroll. Zero height, so it moves nothing. */}
              <div className="relative z-sticky hidden h-0 max-w-[1120px] justify-end lg:flex">
                <div className="translate-y-[47px]">
                  <FloatingOnThisPage headings={headings} />
                </div>
              </div>
              {/* Lesson header — accent divider, module + lesson counter chips,
                  H1, and iconified meta pill row */}
              <header className="mb-10">
                <div
                  className="hidden"
                  aria-hidden="true"
                />
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  {lesson.module && (
                    <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-accent-primary/10 text-accent-primary text-xs font-semibold uppercase tracking-wide">
                      {MODULE_TITLES[lesson.module] || lesson.module}
                    </span>
                  )}
                  <span className="text-xs text-text-secondary tabular-nums">
                    Lesson {lessonIndex + 1} of {allLessons.length}
                  </span>
                </div>
                <h1 className="text-4xl md:text-5xl font-semibold mb-5 leading-tight lg:pr-72">
                  {lesson.title}
                </h1>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-surface-primary border border-border-primary text-xs text-text-secondary">
                    {lesson.duration} min read
                  </span>
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-surface-primary border border-border-primary text-xs text-text-secondary">
                    {guide.tool} for Designers
                  </span>
                  {guide.lastUpdatedDate && (
                    <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-surface-primary border border-border-primary text-xs text-text-secondary">
                      Updated{' '}
                      {new Date(guide.lastUpdatedDate).toLocaleDateString(
                        'en-US',
                        {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric',
                        }
                      )}
                    </span>
                  )}
                </div>
              </header>

              <div>
                {/* The article fills its track; the measure is capped on the
                    text itself (see `.lesson-prose` in globals.css). Capping
                    the whole article instead meant figures could never be wider
                    than a paragraph, and the earlier attempt to let them break
                    out had to guess the track width from the viewport, which
                    put screenshots underneath the On this page rail. */}
                <article className="w-full">

              {/* Lesson body — fully expanded, server-rendered for crawlers.
                  `lesson-prose` must sit on the element whose DIRECT children
                  are the rendered sections: the rule caps each block at the
                  reading measure and exempts figures, and on any ancestor it
                  would cap this wrapper instead, squeezing the figures with
                  everything else. That is exactly the bug it was written to
                  fix. */}
              <div className="mb-12">
                <LessonRenderer
                  sections={bodySections}
                  collapseCode={PRACTICE_FIRST_COURSES.has(courseSlug)}
                  afterIntro={
                    getLessonRound(courseSlug, lessonSlug) ? <LessonRoundJump course={courseSlug} lesson={lessonSlug} /> : undefined
                  }
                />
              </div>

              {/* End of the lesson text: reaching it marks the lesson finished
                  (reader's browser only). Sits before the navigation so a reader
                  who goes straight on still counts as having finished. */}
              <LessonDoneMarker course={courseSlug} lesson={lessonSlug} total={guide.lessons?.length ?? 0} />

              {/* Practice, before Up next: one "which would you ship?" round on
                  the lesson's idea (2026-12-14) and, only where it decides
                  something, Your turn on the reader's own product. One tinted
                  block under one label (2026-12-15). */}
              <LessonPractice>
                {hasRound && <LessonShipRound course={courseSlug} lesson={lessonSlug} />}
                {hasYourTurn && <YourTurn course={courseSlug} lesson={lessonSlug} />}
              </LessonPractice>

              {/* Lesson navigation, straight after the lesson text so the next
                  step sits where reading ends, above the patterns and further
                  reading (most readers left after one lesson when it sat at the
                  very bottom). Two panels rather than two bordered cards: Previous is where you came
                  from, Up next is the one you are meant to take — so it carries
                  the tint and the filled arrow. */}
              <nav
                className="mb-12 grid grid-cols-1 border-y border-border-primary sm:grid-cols-2"
                aria-label="Lesson navigation"
              >
                {previous ? (
                  <Link prefetch={false}
                    href={previous.url}
                    className="group flex items-center gap-4 border-b border-border-primary py-8 pr-8 sm:border-b-0 sm:border-r"
                  >
                    <span
                      aria-hidden="true"
                      className="type-lead text-text-secondary transition-colors group-hover:text-accent-primary"
                    >
                      ←
                    </span>
                    <span className="min-w-0">
                      <span className="type-caption block text-text-secondary">
                        Previous
                      </span>
                      <span className="type-lead block font-semibold text-text-primary transition-colors group-hover:text-accent-primary">
                        {previous.title}
                      </span>
                    </span>
                  </Link>
                ) : (
                  <div className="hidden sm:block" />
                )}

                {upNext ? (
                  <Link prefetch={false}
                    href={upNext.url}
                    className="group flex items-center justify-between gap-4 bg-background-rail py-8 pl-8 pr-6"
                  >
                    <span className="min-w-0">
                      <span className="type-caption block text-text-secondary">
                        {upNext.label}
                      </span>
                      <span className="type-lead block font-semibold text-text-primary transition-colors group-hover:text-accent-primary">
                        {upNext.title}
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-pill bg-accent-primary text-text-on-accent"
                    >
                      →
                    </span>
                  </Link>
                ) : (
                  <div className="hidden sm:block" />
                )}
              </nav>

              {/* Inline PDF email-capture CTA. Component self-gates: only renders
                  on configured guide+lesson pairs and hides post-submit via
                  localStorage. */}
              <GuidePDFCTA
                guideSlug={guide.slug}
                guideTitle={guide.title}
                lessonOrder={lesson.order}
              />

              {/* Newsletter signup — only on the last lesson of each course.
                  Peak-affinity moment: the reader just finished a 10-23 lesson
                  course. One ask per course (5 total across the site), auto-
                  hidden after first subscribe via localStorage. */}
              {!next && (
                <div className="mb-12 p-6 md:p-8 rounded-2xl border border-border-primary bg-surface-primary">
                  <InlineNewsletterSignup
                    variant="pattern-detail"
                    source="guides"
                    customHeading={`You finished ${guide.tool}.`}
                    customSubheading="Get new guides and daily AI UX patterns in your inbox. No spam, unsubscribe anytime."
                    customButtonText="Subscribe"
                    customSuccessMessage="Subscribed! Watch for the next issue."
                  />
                </div>
              )}

              {/* Paid 1:1 call offer, quiet one-line variant. On every lesson of
                  the two Claude learning paths rather than only the last one:
                  someone hits a blocker mid-course, which is exactly the moment
                  the offer answers. Kept to a single line so a free course does
                  not read as an advert. */}
              {guideCarriesCallOffer(guide.slug) && (
                <CallOfferBlock
                  variant="compact"
                  source={`lesson:${guide.slug}`}
                  className="mb-12"
                />
              )}

              {/* Related patterns — the upward half of the guide/pattern
                  cross-link. Anchor text is the pattern title so the target
                  page receives the term it is trying to rank for. */}
              {relatedPatterns.length > 0 && (
                <section className="mb-12" aria-labelledby="related-patterns-heading">
                  <h2
                    id="related-patterns-heading"
                    className="text-xs font-semibold uppercase tracking-wide text-text-secondary mb-4"
                  >
                    The patterns behind this lesson
                  </h2>
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {relatedPatterns.map((pattern) => (
                      <Link prefetch={false}
                        key={pattern.slug}
                        href={`/patterns/${pattern.slug}`}
                        className="block p-5 rounded-xl border border-border-primary hover:border-accent-primary/40 hover:bg-surface-primary transition-colors group"
                      >
                        <span className="block font-medium text-text-primary group-hover:text-accent-primary transition-colors">
                          {pattern.title}
                        </span>
                        <span className="block mt-1 text-sm text-text-secondary line-clamp-2">
                          {pattern.description}
                        </span>
                      </Link>
                    ))}
                  </div>
                </section>
              )}

              {/* Further reading last: optional depth, after the next step and
                  the patterns. */}
              {readingSections.length > 0 && (
                <div className="mb-12">
                  <LessonRenderer sections={readingSections} />
                </div>
              )}
                </article>
              </div>


              <div className="border-t border-border-primary py-8 text-center">
                <Link prefetch={false}
                  href={`/guides/${guide.slug}`}
                  className="type-caption inline-flex items-center gap-2 text-text-secondary hover:text-text-primary"
                >
                  ← Back to {guide.title} overview
                </Link>
              </div>
            </div>

          </div>
        </LearnShell>

        <Footer />
        <ScrollToTop />
      </main>
    </>
  );
}
