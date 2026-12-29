'use client';

/**
 * Collaborator-style cursors that follow the reader down the homepage
 * (2026-12-08). They are the same four people who sketch in the hero
 * (HomeHero's `.hero-pen` cursors): when the reader scrolls out of the hero,
 * each cursor takes over from its hero twin at the exact spot it sits, and
 * glides down to the section nearest the middle of the screen (marked
 * `data-cursor-stop`), settling around its edges. Scrolling back up sends
 * them back to their sketches. The names are made up and nothing about them
 * is live: decoration, as on a shared design canvas.
 *
 * While they wait, they review: one or two at a time, a cursor makes a short
 * round of two or three spots, resting on each as if reading it, then goes
 * back to where it started and stays a while (the way uxuiopen.com's cursors
 * behave). Hero cursors check real parts of their sketch, the spots listed in
 * their `data-checks` (a word, a button, a link); the followers check real
 * things in the section in view (its heading, buttons, links, cards and
 * pictures), each taking the ones nearest to where it waits. Rounds move the inner
 * `.cursor-hop` element, the glide moves the outer one, so the two never
 * fight over one transform.
 *
 * Intro (2026-12-29): once the hero sketches have finished drawing, they fade
 * and the four hero cursors gather round the hero's "Get your skills" button
 * (`[data-cursor-hero-cta]`), one at each corner with tags showing, and stay
 * there like a team reviewing it. Scrolling down, the followers take over
 * from those spots as before. Under reduced motion the sketches stay and the
 * cursors do not gather. The visitor's own "You" cursor is untouched.
 *
 * When the "which screen would you ship?" game reveals an answer it fires
 * `cursors:point`: the followers stop reviewing, fly to the notes it pinned
 * (`[data-cursor-point]`), the nearest free cursor to each, and point at them
 * with their name tags hidden. `cursors:release` sends them back.
 *
 * Purely visual: aria-hidden, no pointer events, shown only on screens 1280px
 * and wider, as the hero sketches are. Transform only, set directly on the
 * elements, so nothing re-renders. Under reduced motion they jump instead of
 * gliding and never hop.
 */

import { useEffect, useRef, useState } from 'react';
import { CURSOR_TOOLS, CursorTag } from './CursorTag';

const NAMES: readonly string[] = CURSOR_TOOLS;
const GLIDE_MS = 700;
const STAGGER_MS = 70;
/** Hero cursors finish drawing by about this time after load. */
const HERO_SETTLE_MS = 4000;
/** Hero cursors start gathering at the button this long after load: the last
 * sketch is drawn by about 3.7s, and a short pause lets it be seen finished. */
const HERO_GATHER_MS = 4300;
/** At most this many cursors are on a round at once; the rest stay put. */
const MAX_REVIEWING = 2;

type Point = { x: number; y: number };

/** What a follower may check in a section. */
const CHECKABLE = 'h2, h3, a[href], button, img, video, [data-cursor-check]';

/** A spot to visit, worked out when the cursor sets off, as an offset from
 * where the cursor rests (the page may have moved since the round began). */
type Spot = () => Point;
const HOME: Spot = () => ({ x: 0, y: 0 });

/** One cursor's round: the spots still to visit, and when to take the next. */
type Round = { todo: Spot[]; nextAt: number };

// Where each cursor settles, outside the section's box so it never covers
// text: above the top edge, beside the right edge, beside the left edge,
// below the bottom edge.
function spots(r: DOMRect, base: DOMRect): Point[] {
  const left = r.left - base.left;
  const top = r.top - base.top;
  return [
    { x: left + r.width * 0.28, y: top - 48 },
    { x: left + r.width + 18, y: top + r.height * 0.3 },
    { x: left - 78, y: top + r.height * 0.62 },
    { x: left + r.width * 0.64, y: top + r.height + 10 },
  ];
}

// Four tip positions round a button (r), in the coordinates of base: one per
// side, each tag hanging below-right of its tip, so the left pair stands well
// off the button and nothing covers its label. A short link is treated like a
// full-height button, so the cursors above and below it do not stack.
function aroundButton(r: DOMRect, base: { left: number; top: number }): Point[] {
  const pad = Math.max(0, (56 - r.height) / 2);
  const L = r.left - base.left;
  const T = r.top - base.top - pad;
  const H = r.height + pad * 2;
  return [
    { x: L - 112, y: T - 10 },
    { x: L + r.width + 20, y: Math.max(T - 22, r.top - base.top - 12) },
    { x: L + r.width - 4, y: T + H + 6 },
    { x: L - 96, y: T + H + 2 },
  ];
}

// The hero version: two cursors each side of the button and none below it,
// since the logo line sits close under the hero button on short screens.
// Each tag hangs below-right of its tip, so the left pair stands far enough
// off that its tags end before the button.
// The pair on each side sits on a diagonal, one above the button's top edge
// and one below its bottom edge, so no arrow lands on the other's tag.
function besideButton(r: DOMRect): Point[] {
  return [
    { x: r.left - 150, y: r.top - 30 },
    { x: r.right + 14, y: r.top - 30 },
    { x: r.right + 46, y: r.top + 34 },
    { x: r.left - 112, y: r.top + 34 },
  ];
}

/** For each spot in turn, the nearest cursor not yet given one, so nobody crosses the button. */
function nearestFor(spotsList: Point[], from: (Point | null)[]): number[] {
  const free = from.map((_, i) => i);
  return spotsList.map((tip) => {
    let best = 0;
    free.forEach((i, j) => {
      const a = from[i];
      const b = from[free[best]];
      if (a && b && Math.hypot(a.x - tip.x, a.y - tip.y) < Math.hypot(b.x - tip.x, b.y - tip.y)) best = j;
    });
    return free.splice(best, 1)[0];
  });
}

const rand = (min: number, max: number) => min + Math.random() * (max - min);

/** Where a cursor's round has taken it, read back from its own style. */
function hopAt(el: HTMLElement): Point {
  const m = el.style.transform.match(/translate3d\((-?[\d.]+)px, (-?[\d.]+)px/);
  return m ? { x: Number(m[1]), y: Number(m[2]) } : { x: 0, y: 0 };
}

/** Move a cursor to a spot; longer trips take a little longer, as a hand would. */
function setHop(el: HTMLElement, p: Point, animate: boolean): number {
  const from = hopAt(el);
  const ms = animate ? Math.round(Math.min(900, 380 + Math.hypot(p.x - from.x, p.y - from.y) * 2.2)) : 0;
  el.style.transition = ms ? `transform ${ms}ms cubic-bezier(0.45, 0.05, 0.25, 1)` : 'none';
  el.style.transform = p.x || p.y ? `translate3d(${p.x}px, ${p.y}px, 0)` : '';
  return ms;
}

/** Two or three of a cursor's spots, in a random order, then home. */
function planRound(spots: Spot[]): Spot[] {
  const pick = [...spots].sort(() => Math.random() - 0.5).slice(0, Math.random() < 0.5 ? 2 : 3);
  return [...pick, HOME];
}

export function CanvasCursors() {
  const layer = useRef<HTMLDivElement>(null);
  const cursors = useRef<(HTMLSpanElement | null)[]>([]);
  const hops = useRef<(HTMLSpanElement | null)[]>([]);
  // The cursors only show from 1280px, so below that none of the timers,
  // scroll listeners or layout reads run at all (phones and tablets).
  const [wide, setWide] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1280px)');
    const sync = () => setWide(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  // The visitor's own "You" cursor, for as long as the homepage is open
  // (.cursor-you in globals.css).
  useEffect(() => {
    document.documentElement.classList.add('cursor-you');
    return () => document.documentElement.classList.remove('cursor-you');
  }, []);

  useEffect(() => {
    const root = layer.current?.parentElement;
    const box = layer.current;
    if (!wide || !root || !box) return;
    // Page-wide: the airline showcase above this layer is a stop too.
    const stops = Array.from(document.querySelectorAll<HTMLElement>('[data-cursor-stop]'));
    const hero = document.querySelector<HTMLElement>('[data-cursor-hero]');
    const heroPens = NAMES.map((n) => document.querySelector<HTMLElement>(`.hero-pen[data-person="${n}"]`));
    const heroHops = heroPens.map((p) => p?.querySelector<HTMLElement>('.cursor-hop') ?? null);
    const heroChecks = heroPens.map((p): Point[] =>
      (p?.dataset.checks ?? '')
        .split(';')
        .filter(Boolean)
        .map((pair) => {
          const [x, y] = pair.split(',').map(Number);
          return { x, y };
        }),
    );
    if (stops.length === 0) return;

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let active: HTMLElement | 'hero' = 'hero';
    let heroSettled = false;
    let heroGathered = false;
    let frame = 0;
    let timer: number | undefined;
    const rounds = new Map<HTMLElement, Round>();
    /** What each follower has taken to check, so two never pile onto one thing. */
    const claimed = new Map<HTMLElement, HTMLElement[]>();
    let pointing = false;
    let pointTimers: number[] = [];
    /** Where each follower last settled, in this layer's coordinates. */
    let restPts: (Point | null)[] = [];

    const moveTo = (pts: (Point | null)[]) => {
      restPts = pts;
      cursors.current.forEach((el, i) => {
        const p = pts[i];
        if (el && p) el.style.transform = `translate3d(${p.x}px, ${p.y}px, 0)`;
      });
    };

    // Things in the section in view that follower i can check: the four
    // nearest to where it waits, so each cursor reviews its own side.
    const followerSpots = (i: number): Spot[] => {
      const rest = restPts[i];
      if (active === 'hero' || !rest) return [];
      const base = box.getBoundingClientRect();
      const me = hops.current[i];
      const taken = new Set(
        Array.from(claimed.entries())
          .filter(([hop]) => hop !== me)
          .flatMap(([, els]) => els),
      );
      const picked = Array.from(active.querySelectorAll<HTMLElement>(CHECKABLE))
        .filter((el) => !taken.has(el) && !Array.from(taken).some((t) => t.contains(el) || el.contains(t)))
        .map((el) => ({ el, r: el.getBoundingClientRect() }))
        .filter(({ r }) => r.width > 16 && r.height > 10 && r.bottom > 0 && r.top < window.innerHeight)
        .map(({ el, r }) => ({
          el,
          d: Math.hypot(r.left - base.left + r.width / 2 - rest.x, r.top - base.top + r.height / 2 - rest.y),
        }))
        .sort((a, b) => a.d - b.d)
        .slice(0, 3);
      if (me) claimed.set(me, picked.map((p) => p.el));
      return picked.map(({ el }) => {
          // Point into the thing, near its start, as a reviewer would.
          const fx = rand(0.35, 0.8);
          const fy = rand(0.5, 0.85);
          return () => {
            const r = el.getBoundingClientRect();
            const b = box.getBoundingClientRect();
            const home = restPts[i] ?? rest;
            return {
              x: Math.round(r.left - b.left + Math.min(r.width * fx, 180) - home.x),
              y: Math.round(r.top - b.top + Math.min(r.height * fy, 64) - home.y),
            };
          };
        });
    };

    // Where each hero cursor is drawn now (its hop included), in this layer's
    // coordinates. Measured from the layer itself, not its parent: the
    // parent's top border would put every cursor 1px off its hero twin.
    const heroPoints = (): (Point | null)[] => {
      const base = box.getBoundingClientRect();
      return heroHops.map((el) => {
        if (!el) return null;
        const r = el.getBoundingClientRect();
        return { x: r.left - base.left, y: r.top - base.top };
      });
    };

    const showHeroPens = (show: boolean) =>
      heroPens.forEach((pen) => pen && (pen.style.visibility = show ? '' : 'hidden'));

    const resetFollowHops = (animate: boolean) =>
      hops.current.forEach((el) => {
        if (!el) return;
        setHop(el, HOME(), animate);
        el.classList.remove('is-reviewing');
        rounds.delete(el);
        claimed.delete(el);
      });

    const stopPointing = () => {
      pointing = false;
      pointTimers.forEach((t) => window.clearTimeout(t));
      pointTimers = [];
      hops.current.forEach((h) => h?.classList.remove('is-pointing'));
    };

    // Fly to the game's notes, nearest free cursor to each, and point.
    const pointAt = () => {
      if (active === 'hero') return;
      const targets = Array.from(active.querySelectorAll<HTMLElement>('[data-cursor-point]')).slice(0, NAMES.length);
      if (targets.length === 0) return;
      stopPointing();
      pointing = true;
      const free = NAMES.map((_, i) => i);
      const base = box.getBoundingClientRect();
      targets.forEach((t, k) => {
        const r = t.getBoundingClientRect();
        const tip = { x: r.left - base.left + 14, y: r.bottom - base.top - 8 };
        let best = 0;
        free.forEach((i, j) => {
          const a = restPts[i];
          const b = restPts[free[best]];
          if (a && b && Math.hypot(a.x - tip.x, a.y - tip.y) < Math.hypot(b.x - tip.x, b.y - tip.y)) best = j;
        });
        const i = free.splice(best, 1)[0];
        const hop = hops.current[i];
        const home = restPts[i];
        if (!hop || !home) return;
        rounds.delete(hop);
        hop.classList.remove('is-reviewing');
        pointTimers.push(
          window.setTimeout(() => {
            hop.classList.add('is-pointing');
            setHop(hop, { x: tip.x - home.x, y: tip.y - home.y }, true);
          }, 150 + k * 200),
        );
      });
      // Anyone without a note steps back to its place and waits.
      free.forEach((i) => {
        const hop = hops.current[i];
        if (!hop) return;
        rounds.delete(hop);
        hop.classList.remove('is-reviewing');
        setHop(hop, HOME(), true);
      });
    };

    // Gather round the section's main button, the way people crowd a call to
    // action on a shared canvas: one cursor each side, tags showing, and they
    // stay there (no review rounds) until the reader moves on.
    const gather = () => {
      if (active === 'hero') return;
      const cta = active.querySelector<HTMLElement>('[data-cursor-gather]');
      if (!cta) return;
      const r = cta.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight) return;
      const spotsAround = aroundButton(r, box.getBoundingClientRect());
      stopPointing();
      pointing = true;
      const order = nearestFor(spotsAround, restPts);
      spotsAround.forEach((tip, k) => {
        const i = order[k];
        const hop = hops.current[i];
        const home = restPts[i];
        if (!hop || !home) return;
        rounds.delete(hop);
        hop.classList.remove('is-reviewing');
        pointTimers.push(
          window.setTimeout(() => setHop(hop, { x: tip.x - home.x, y: tip.y - home.y }, true), 120 + k * 160),
        );
      });
    };

    // The intro's last step: the hero sketches fade and the hero cursors
    // gather round the hero button, then hold there (no more review rounds).
    // Called again with animate false when the window resizes, so the
    // cursors stay round the button wherever it moves.
    const gatherHero = (animate = true) => {
      if (still || (animate && heroGathered)) return;
      const cta = hero?.querySelector<HTMLElement>('[data-cursor-hero-cta]');
      if (!cta) return;
      heroGathered = true;
      hero?.querySelectorAll<HTMLElement>('.hero-sketch').forEach((sk) => {
        sk.style.transition = 'opacity 400ms ease-out';
        sk.style.opacity = '0';
      });
      // Where each hop rests with no hop of its own, in page terms: the
      // corner of its .hero-pen, which never moves once drawn.
      const rests = heroHops.map((el): Point | null => {
        const pen = el?.parentElement;
        if (!pen) return null;
        const r = pen.getBoundingClientRect();
        return { x: r.left, y: r.top };
      });
      const now = heroHops.map((el): Point | null => {
        if (!el) return null;
        const r = el.getBoundingClientRect();
        return { x: r.left, y: r.top };
      });
      const spotsAround = besideButton(cta.getBoundingClientRect());
      const order = nearestFor(spotsAround, now);
      spotsAround.forEach((tip, k) => {
        const i = order[k];
        const hop = heroHops[i];
        const rest = rests[i];
        if (!hop || !rest) return;
        rounds.delete(hop);
        hop.classList.remove('is-reviewing');
        const to = { x: tip.x - rest.x, y: tip.y - rest.y };
        if (animate) window.setTimeout(() => setHop(hop, to, true), 300 + k * 120);
        else setHop(hop, to, false);
      });
    };

    const release = () => {
      if (!pointing) return;
      stopPointing();
      resetFollowHops(true);
    };

    const goSection = (s: HTMLElement) => {
      window.clearTimeout(timer);
      stopPointing();
      if (active === 'hero') {
        // Take over from the hero twins: jump onto them without a glide,
        // swap which set is visible, then glide from there.
        const from = heroPoints();
        resetFollowHops(false);
        cursors.current.forEach((el, i) => {
          if (!el) return;
          el.style.transition = 'none';
          if (from[i]) el.style.transform = `translate3d(${from[i]!.x}px, ${from[i]!.y}px, 0)`;
          el.style.opacity = '1';
        });
        showHeroPens(false);
        void box.offsetWidth; // commit the jump before the glide starts
        cursors.current.forEach((el) => el && (el.style.transition = ''));
      } else {
        resetFollowHops(true); // drop any round from the last section
      }
      active = s;
      moveTo(spots(s.getBoundingClientRect(), box.getBoundingClientRect()));
      // A section with a main button: once they land, they crowd round it.
      if (s.querySelector('[data-cursor-gather]')) {
        timer = window.setTimeout(() => {
          timer = undefined;
          if (active === s) gather();
        }, GLIDE_MS + STAGGER_MS * NAMES.length);
      }
    };

    const goHero = () => {
      if (active === 'hero') return;
      active = 'hero';
      stopPointing();
      // Land exactly where each hero twin is drawn: the hero hops are paused
      // while the followers are out, so that spot holds still.
      resetFollowHops(true);
      moveTo(heroPoints());
      // Swap in one frame with no fade, as on the way down: a fade would show
      // both copies at once for a moment, which reads as a flicker.
      timer = window.setTimeout(() => {
        cursors.current.forEach((el) => {
          if (!el) return;
          el.style.transition = 'none';
          el.style.opacity = '0';
        });
        showHeroPens(true);
        void box.offsetWidth;
        cursors.current.forEach((el) => el && (el.style.transition = ''));
        timer = undefined;
      }, GLIDE_MS + STAGGER_MS * NAMES.length);
    };

    // Runs a few times a second. Moves along any round in progress, and if
    // fewer than two cursors are on one, may start another. Which set reviews
    // depends on where the reader is; the other set holds still.
    const reviewTick = () => {
      const inHero = active === 'hero';
      if (inHero && (!heroSettled || heroGathered || timer !== undefined)) return; // drawing, gathered, or followers still landing
      if (!inHero && pointing) return; // holding on the game's notes
      const set = inHero ? heroHops : hops.current;
      const now = performance.now();
      let reviewing = 0;
      set.forEach((el) => {
        const r = el && rounds.get(el);
        if (!el || !r) return;
        if (r.todo.length) reviewing++;
        if (now < r.nextAt) return;
        const next = r.todo.shift();
        if (!next) return;
        // A follower hides its tag while it reads something away from its
        // spot, so the tag never covers the words under the thing it checks.
        if (!inHero) el.classList.toggle('is-reviewing', next !== HOME);
        const ms = setHop(el, next(), true);
        // Rest on each spot as if reading it; after coming home, stay a while.
        r.nextAt = now + ms + (r.todo.length ? rand(700, 1500) : rand(2500, 6000));
      });
      if (reviewing >= MAX_REVIEWING || Math.random() < 0.6) return;
      const idle = set
        .map((el, i) => ({ el, i }))
        .filter((c): c is { el: HTMLElement; i: number } => {
          if (!c.el) return false;
          const r = rounds.get(c.el);
          return !r || (!r.todo.length && now >= r.nextAt);
        });
      if (idle.length === 0) return;
      const { el, i } = idle[Math.floor(Math.random() * idle.length)];
      const spots = inHero ? heroChecks[i].map((p): Spot => () => p) : followerSpots(i);
      if (spots.length) rounds.set(el, { todo: planRound(spots), nextAt: now });
    };

    // The block whose middle is nearest the middle of the screen, among those
    // at least partly on screen: the hero, or one of the sections.
    const pick = () => {
      frame = 0;
      const mid = window.innerHeight / 2;
      let best: HTMLElement | null = null;
      let bestDist = Infinity;
      for (const s of hero ? [hero, ...stops] : stops) {
        const b = s.getBoundingClientRect();
        if (b.bottom < 0 || b.top > window.innerHeight) continue;
        const d = Math.abs(b.top + b.height / 2 - mid);
        if (d < bestDist) {
          best = s;
          bestDist = d;
        }
      }
      if (!best) return;
      if (best === hero) goHero();
      else if (best !== active) goSection(best);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(pick);
    };

    pick();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('cursors:point', pointAt);
    window.addEventListener('cursors:release', release);

    // With motion, the hero cursors gather once drawn, and only while the hero
    // is in view (a reader who has scrolled on keeps the followers where they
    // are; the hero cursors then review their sketches as before). Review
    // rounds only start after this moment, so none is mid-hop when they set off.
    const settle = window.setTimeout(() => (heroSettled = true), still ? HERO_SETTLE_MS : HERO_GATHER_MS);
    const gatherTimer = window.setTimeout(() => {
      if (active === 'hero') gatherHero();
    }, HERO_GATHER_MS);
    const hopper = still ? undefined : window.setInterval(reviewTick, 200);

    // The game changes height between rounds, and the window can resize.
    const ro = new ResizeObserver(() => {
      if (active !== 'hero') moveTo(spots(active.getBoundingClientRect(), box.getBoundingClientRect()));
      else if (heroGathered) gatherHero(false);
    });
    ro.observe(root);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('cursors:point', pointAt);
      window.removeEventListener('cursors:release', release);
      stopPointing();
      cancelAnimationFrame(frame);
      window.clearTimeout(timer);
      window.clearTimeout(settle);
      window.clearTimeout(gatherTimer);
      window.clearInterval(hopper);
      ro.disconnect();
      showHeroPens(true);
    };
  }, [wide]);

  return (
    <div ref={layer} aria-hidden className="pointer-events-none absolute inset-0 hidden min-[1280px]:block">
      {NAMES.map((name, i) => (
        <span
          key={name}
          ref={(el) => {
            cursors.current[i] = el;
          }}
          className="canvas-follow absolute left-0 top-0"
          style={{ opacity: 0, transitionDelay: `${i * STAGGER_MS}ms` }}
        >
          <span
            ref={(el) => {
              hops.current[i] = el;
            }}
            className="cursor-hop flex items-start"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" className="text-text-secondary">
              <path
                d="M4 3l16 7-7 2-2 7z"
                fill="currentColor"
                stroke="var(--background-primary)"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
            </svg>
            <CursorTag name={name} />
          </span>
        </span>
      ))}
    </div>
  );
}
