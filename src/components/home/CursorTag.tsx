import Image from 'next/image';
import { ClaudeMark } from '@/components/icons/ClaudeMark';

/**
 * The name tag on a homepage cursor (2026-12-09): the AI tool's mark and its
 * name. The cursors are the AI tools that read the skills, checking screens
 * the way a teammate would, so the visitor's own "You" cursor is the one human.
 * Same four tools as the hero's cycling mark (CyclingToolMark).
 */
const LOGOS: Record<string, string | null> = {
  Claude: null,
  Cursor: '/images/logos/simple-icons/cursor.svg',
  Copilot: '/images/logos/simple-icons/githubcopilot.svg',
  Codex: '/images/logos/simple-icons/openai.svg',
};

export const CURSOR_TOOLS = ['Claude', 'Cursor', 'Copilot', 'Codex'] as const;

export function CursorTag({ name }: { name: string }) {
  const logo = LOGOS[name];
  return (
    <span className="mt-4 -ml-1 inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-pill border border-border-primary bg-background-secondary py-0.5 pl-1.5 pr-tight text-sm font-medium text-text-secondary">
      {logo ? (
        <Image src={logo} alt="" width={14} height={14} className="h-3.5 w-3.5 shrink-0 opacity-70 brightness-0" />
      ) : (
        <ClaudeMark className="h-3.5 w-3.5 shrink-0 text-text-secondary" />
      )}
      {name}
    </span>
  );
}
