import { prisma } from '@/lib/prisma';
import type { Prisma } from '@/generated/prisma';
import { SYNTHETIC_UA_SUBSTRINGS } from './bots';
import { SIGNUP_EVENT } from './signup-event';
import {
  AUDIT_DONE_EVENT,
  SKILL_PACK_EVENTS,
  buildChannelTable,
  buildSourceWeeks,
  type SourceWeeksRow,
  buildPostTable,
  emailClickStats,
  pickFocus,
  type ChannelRow,
  type EmailClickStats,
  type Focus,
  type PostRow,
  type FormRow,
  buildFormTable,
  type DeviceRow,
  emailDeviceStats,
  withoutScannerEventsWhere,
} from './growth';
import { sendTimesSince } from './send-times';
import { LESSON_DONE_EVENT, SHIP_PICK_EVENT, SHIP_SKIP_EVENT, YOUR_TURN_EVENT, buildCourseTable, countHomeRounds, type CourseRow } from './courses';
import { guides } from '@/data/guides';
import { getLessonLinks } from '@/lib/guides/lesson-urls';

const DAY = 86_400_000;
const WINDOW_DAYS = 28;

/** Real people only: not the owner, not test sessions, not robots logged before the filter. */
export const realPeople: Prisma.UiEventWhereInput = {
  AND: [
    { OR: [{ role: null }, { role: { notIn: ['admin', 'test', 'monitor'] } }] },
    // Server-written rows (signups) have no user agent; a bare NOT would drop
    // them, because NOT (NULL ILIKE ...) is NULL, not true.
    {
      OR: [
        { userAgent: null },
        { NOT: { OR: SYNTHETIC_UA_SUBSTRINGS.map((s) => ({ userAgent: { contains: s, mode: 'insensitive' as const } })) } },
      ],
    },
  ],
};

export interface GrowthData {
  since: Date;
  /** Real page views per week, oldest first. */
  weeks: Array<{ start: Date; views: number }>;
  subscribers: { joined: number; left: number; active: number };
  skillPacks: number;
  auditsFinished: number;
  email: EmailClickStats & { subject: string | null; sentAt: Date | null };
  channels: ChannelRow[];
  /** Weekly visitors for the biggest sources, last 4 weeks, oldest week first. */
  sources: SourceWeeksRow[];
  focus: Focus;
  posts: PostRow[];
  trackingSince: Date | null;
  /** Which signup form people used, from the subscriber list itself. */
  byForm: FormRow[];
  /** Newsletter readers by device, from clicks in the last 4 weeks. */
  emailDevices: DeviceRow[];
  /** Lessons read to the end, per course, last 4 weeks. */
  courses: CourseRow[];
  /** The homepage "which would you ship?" game, last 4 weeks. */
  homeRounds: { picks: number; skips: number; players: number };
}

export async function getGrowthData(now = new Date()): Promise<GrowthData> {
  const since = new Date(now.getTime() - WINDOW_DAYS * DAY);
  const weekAgo = new Date(now.getTime() - 7 * DAY);
  const sentAt = await sendTimesSince(since);

  const [joined, left, active, conversions, pageViews, firstView, lastDelivery, forms, formsActive, emailClicks, lessonsDone, shipRounds, yourTurns] = await Promise.all([
    prisma.subscriber.count({ where: { subscribedAt: { gte: weekAgo } } }),
    prisma.subscriber.count({ where: { unsubscribedAt: { gte: weekAgo } } }),
    prisma.subscriber.count({ where: { active: true } }),
    prisma.uiEvent.findMany({
      where: { ...realPeople, createdAt: { gte: since }, name: { in: [SIGNUP_EVENT, AUDIT_DONE_EVENT, ...SKILL_PACK_EVENTS] } },
      select: { name: true, properties: true },
    }),
    prisma.uiEvent.findMany({
      where: { ...realPeople, ...withoutScannerEventsWhere(sentAt), createdAt: { gte: since }, name: 'page_viewed' },
      select: { name: true, properties: true, createdAt: true },
    }),
    prisma.uiEvent.findFirst({ where: { name: 'page_viewed' }, orderBy: { createdAt: 'asc' }, select: { createdAt: true } }),
    prisma.uiEvent.findFirst({
      // A daily goes out every morning, so the newest send is usually hours
      // old and still collecting clicks. Read the newest one past a full day.
      where: { name: 'email_delivered', sessionId: { not: null }, createdAt: { lte: new Date(now.getTime() - DAY) } },
      orderBy: { createdAt: 'desc' },
      select: { sessionId: true, properties: true, createdAt: true },
    }),
    prisma.subscriber.groupBy({ by: ['source'], where: { subscribedAt: { gte: since } }, _count: true }),
    prisma.subscriber.groupBy({ by: ['source'], where: { subscribedAt: { gte: since }, active: true }, _count: true }),
    prisma.uiEvent.findMany({ where: { name: 'email_clicked', createdAt: { gte: since } }, select: { name: true, properties: true } }),
    prisma.uiEvent.findMany({
      where: { ...realPeople, ...withoutScannerEventsWhere(sentAt), createdAt: { gte: since }, name: LESSON_DONE_EVENT },
      select: { properties: true, ipHash: true },
    }),
    prisma.uiEvent.findMany({
      where: { ...realPeople, ...withoutScannerEventsWhere(sentAt), createdAt: { gte: since }, name: { in: [SHIP_PICK_EVENT, SHIP_SKIP_EVENT] } },
      select: { name: true, properties: true, ipHash: true },
    }),
    prisma.uiEvent.findMany({
      where: { ...realPeople, ...withoutScannerEventsWhere(sentAt), createdAt: { gte: since }, name: YOUR_TURN_EVENT },
      select: { properties: true, ipHash: true },
    }),
  ]);

  // Counted from page_viewed events, not speed readings: these carry a user
  // agent, so robots are filtered out (a crawler once faked a traffic slump).
  const weeks = [3, 2, 1, 0].map((i) => {
    const start = new Date(now.getTime() - (i + 1) * 7 * DAY);
    const end = new Date(now.getTime() - i * 7 * DAY);
    return { start, views: pageViews.filter((v) => v.createdAt >= start && v.createdAt < end).length };
  });

  let email: GrowthData['email'] = { delivered: 0, clickers: 0, rate: null, subject: null, sentAt: null };
  if (lastDelivery?.sessionId) {
    const events = await prisma.uiEvent.findMany({
      where: { sessionId: lastDelivery.sessionId, name: { in: ['email_delivered', 'email_clicked'] } },
      select: { name: true, properties: true },
    });
    const p = lastDelivery.properties as { subject?: string } | null;
    email = { ...emailClickStats(events), subject: p?.subject ?? null, sentAt: lastDelivery.createdAt };
  }

  const signups = conversions.filter((c) => c.name === SIGNUP_EVENT);
  const channels = buildChannelTable(pageViews, conversions);
  const sources = buildSourceWeeks(pageViews, weeks.map((w, i) => ({ start: w.start, end: weeks[i + 1]?.start ?? now })));

  return {
    since,
    weeks,
    subscribers: { joined, left, active },
    skillPacks: conversions.filter((c) => SKILL_PACK_EVENTS.includes(c.name)).length,
    auditsFinished: conversions.filter((c) => c.name === AUDIT_DONE_EVENT).length,
    email,
    channels,
    sources,
    focus: pickFocus(channels),
    posts: buildPostTable(pageViews, signups).slice(0, 8),
    trackingSince: firstView?.createdAt ?? null,
    emailDevices: emailDeviceStats(emailClicks),
    courses: buildCourseTable(
      lessonsDone,
      guides.map((g) => ({
        slug: g.slug,
        title: g.title,
        lessons: getLessonLinks(g).map((l) => ({ slug: l.url.split('/').pop() ?? '', title: l.title })),
      })),
      shipRounds.filter((r) => r.name === SHIP_PICK_EVENT),
      yourTurns,
    ),
    homeRounds: countHomeRounds(shipRounds),
    byForm: buildFormTable(
      forms.map((f) => ({ source: f.source, count: f._count })),
      formsActive.map((f) => ({ source: f.source, count: f._count })),
    ),
  };
}
