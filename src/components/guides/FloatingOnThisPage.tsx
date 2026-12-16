'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { Bars3BottomLeftIcon, ChevronDownIcon } from '@heroicons/react/24/outline';
import type { LessonHeading } from '@/lib/guides/headings';
import { useClickOutside } from '@/hooks/useClickOutside';
import { useActiveHeading } from './useActiveHeading';

/**
 * "On this page" as one small pill pinned to the top right of a lesson.
 * Replaces the right-hand column so the lesson can use the full width.
 * Tap to open the list; it shows where you are as "2 of 3".
 */
export default function FloatingOnThisPage({ headings }: { headings: LessonHeading[] }) {
  const { visible, activeId } = useActiveHeading(headings);
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const close = useCallback(() => setOpen(false), []);
  useClickOutside(wrapRef, close, open);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  if (visible.length === 0) return null;

  return (
    <div ref={wrapRef} className="relative">
      <div>
        <button
          ref={buttonRef}
          type="button"
          aria-expanded={open}
          aria-controls="on-this-page-list"
          onClick={() => setOpen((o) => !o)}
          className="inline-flex items-center gap-tight rounded-pill border border-border-primary bg-surface-primary px-default py-tight text-sm font-medium text-text-primary shadow-popover transition-colors hover:bg-surface-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-primary"
        >
          <Bars3BottomLeftIcon className="h-4 w-4" aria-hidden="true" />
          On this page
          <ChevronDownIcon className={`h-4 w-4 transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
        </button>
      </div>
      <nav
        id="on-this-page-list"
        aria-label="On this page"
        className={`absolute right-0 mt-tight w-72 rounded-card border border-border-primary bg-surface-primary p-tight text-sm shadow-popover transition-opacity duration-150 ease-out motion-reduce:transition-none ${
          open ? 'opacity-100' : 'pointer-events-none invisible opacity-0'
        }`}
      >
        <ul>
          {visible.map((h) => {
            const isActive = h.id === activeId;
            return (
              <li key={h.id} className={h.level === 'h3' ? 'pl-default' : ''}>
                <a
                  href={`#${h.id}`}
                  onClick={close}
                  aria-current={isActive ? 'location' : undefined}
                  className={`block rounded-input px-snug py-tight leading-snug transition-colors ${
                    isActive
                      ? 'bg-surface-secondary font-medium text-text-primary'
                      : 'text-text-secondary hover:bg-surface-secondary hover:text-text-primary'
                  }`}
                >
                  {h.text}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
