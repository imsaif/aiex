'use client';

import { useEffect, useMemo, useState } from 'react';
import type { LessonHeading } from '@/lib/guides/headings';

/**
 * The h2/h3 headings worth listing, and which one the reader is in now.
 * A heading becomes active once it scrolls into the top 30% of the viewport
 * (below the ~80px navbar). Shared by the sidebar list and the pinned pill.
 */
export function useActiveHeading(headings: LessonHeading[]) {
  const visible = useMemo(() => headings.filter((h) => h.level === 'h2' || h.level === 'h3'), [headings]);
  const [activeId, setActiveId] = useState<string | null>(visible[0]?.id ?? null);

  useEffect(() => {
    if (visible.length === 0) return;
    const inZone = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) inZone.add(entry.target.id);
          else inZone.delete(entry.target.id);
        }
        const topmost = visible.find((h) => inZone.has(h.id));
        if (topmost) setActiveId(topmost.id);
      },
      { rootMargin: '-80px 0px -70% 0px', threshold: 0 }
    );
    for (const h of visible) {
      const el = document.getElementById(h.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [visible]);

  return { visible, activeId };
}
