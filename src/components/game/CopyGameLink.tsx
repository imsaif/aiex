'use client';

import { useState } from 'react';

/** Copies the bare /games link, so it pastes anywhere as a link with the game's preview card. */
export function CopyGameLink() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`${window.location.origin}/games`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // No clipboard access: leave the button as it is.
    }
  };
  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex items-center gap-tight rounded-pill bg-text-primary px-loose py-snug text-base font-semibold text-background-primary transition-opacity duration-200 ease-out hover:opacity-90 motion-reduce:transition-none"
    >
      <svg aria-hidden width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7" />
        <path d="M12 3v13" />
        <path d="m7 8 5-5 5 5" />
      </svg>
      {copied ? 'Link copied' : 'Copy link to this game'}
    </button>
  );
}
