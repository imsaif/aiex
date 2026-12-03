'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { ClaudeMark } from '@/components/icons/ClaudeMark';

/**
 * One tool logo at a time, sized to sit inside a sentence on a light surface:
 * "38 free patterns that help [logo] design AI features people trust".
 *
 * The homepage counterpart of SkillFormatMarks (which sits on the navy band and
 * leaves Claude out because the choices beside it name Claude). Here Claude
 * leads, because the skills were tested there (Nov 2026); Cursor, GitHub Copilot
 * and Codex follow because their own docs say they read Agent Skills.
 *
 * Screen readers get the names as text; the logos are decoration.
 */
const TOOLS = [
  { name: 'Claude', logo: null },
  { name: 'Cursor', logo: '/images/logos/simple-icons/cursor.svg' },
  { name: 'GitHub Copilot', logo: '/images/logos/simple-icons/githubcopilot.svg' },
  { name: 'Codex', logo: '/images/logos/simple-icons/openai.svg' },
] as const;

const INTERVAL_MS = 2400;

export const CYCLING_TOOL_NAMES = 'Claude, Cursor, GitHub Copilot and Codex';

export function CyclingToolMark() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    // A loop in the corner of the eye is what reduced motion is for: hold still.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % TOOLS.length), INTERVAL_MS);
    return () => clearInterval(id);
  }, []);

  return (
    <>
      <span className="sr-only">{CYCLING_TOOL_NAMES}</span>
      <span
        aria-hidden="true"
        className="relative mx-1 inline-block h-[1.1em] w-[1.1em] shrink-0 align-[-0.2em]"
      >
        {TOOLS.map((tool, i) => {
          const visibility = `absolute inset-0 h-full w-full transition-opacity duration-500 ${
            i === index ? 'opacity-100' : 'opacity-0'
          }`;
          return tool.logo ? (
            <Image
              key={tool.name}
              src={tool.logo}
              alt=""
              width={24}
              height={24}
              // Flat marks, turned black to match the text around them.
              className={`${visibility} brightness-0`}
            />
          ) : (
            <ClaudeMark key={tool.name} className={`${visibility} text-text-primary`} />
          );
        })}
      </span>
    </>
  );
}

export default CyclingToolMark;
