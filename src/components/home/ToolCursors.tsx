/**
 * Decorative cursors that drift over the lower homepage (2026-12-08), drawn
 * like collaborator cursors in a design file. Each is named after an AI tool
 * the skills work with, so nothing suggests other visitors are on the page.
 *
 * Purely visual: aria-hidden, no pointer events, hidden on screens narrower than
 * 1440px, where the side margins are too narrow to hold them, and still under
 * prefers-reduced-motion (see .tool-cursor in globals.css). Transform-only
 * CSS animation, so no layout work and no script.
 */

const CURSORS = [
  // Kept in the side margins so they never sit on top of text.
  { name: 'Claude', top: '6%', left: '1.5%', anim: 'tool-cursor-a', delay: '0s' },
  { name: 'Cursor', top: '18%', left: '93%', anim: 'tool-cursor-b', delay: '-3s' },
  { name: 'Copilot', top: '52%', left: '1.5%', anim: 'tool-cursor-a', delay: '-7s' },
  { name: 'Codex', top: '80%', left: '93%', anim: 'tool-cursor-b', delay: '-11s' },
];

export function ToolCursors() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 hidden overflow-hidden min-[1440px]:block">
      {CURSORS.map((c) => (
        <span
          key={c.name}
          className={`tool-cursor ${c.anim} absolute flex items-start`}
          style={{ top: c.top, left: c.left, animationDelay: c.delay }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" className="text-text-primary">
            <path
              d="M4 3l16 7-7 2-2 7z"
              fill="currentColor"
              stroke="var(--background-primary)"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
          </svg>
          <span className="mt-4 -ml-1 rounded-pill bg-text-primary px-tight py-0.5 text-sm font-semibold text-background-primary shadow-card">
            {c.name}
          </span>
        </span>
      ))}
    </div>
  );
}
