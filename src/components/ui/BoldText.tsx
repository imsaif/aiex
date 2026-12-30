import React from 'react';

/**
 * Renders **double asterisk** phrases in data-file copy as bold text.
 * Unpaired asterisks are left as written.
 */
export default function BoldText({ text }: { text: string }) {
  // split() with a capture group puts the bold phrases at the odd indexes
  return (
    <>
      {text.split(/\*\*(.+?)\*\*/g).map((part, i) =>
        i % 2 === 1 ? (
          <strong key={i} className="font-semibold text-text-primary">
            {part}
          </strong>
        ) : (
          part
        )
      )}
    </>
  );
}
