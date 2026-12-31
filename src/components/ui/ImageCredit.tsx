import React from 'react';

interface ImageCreditProps {
  credit?: string;
  url?: string;
  className?: string;
}

/** Visible attribution for example images whose license requires it. */
export default function ImageCredit({ credit, url, className = '' }: ImageCreditProps) {
  if (!credit) return null;
  return (
    <div className={`text-xs text-text-tertiary ${className}`}>
      Image:{' '}
      {url ? (
        <a href={url} target="_blank" rel="noopener noreferrer" className="underline hover:text-text-primary">
          {credit}
        </a>
      ) : (
        credit
      )}
    </div>
  );
}
