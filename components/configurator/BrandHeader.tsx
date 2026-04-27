"use client";

import Link from "next/link";

interface BrandHeaderProps {
  pageTitle?: string;
  onTutorialClick?: () => void;
}

export default function BrandHeader({ pageTitle, onTutorialClick }: BrandHeaderProps) {
  return (
    <div className="flex items-center justify-between gap-6">
      <div className="flex items-center gap-4">
        <Link
          href="https://www.mobles114.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-stone-700 tracking-[0.3em] text-sm font-medium hover:text-stone-900 transition-colors"
          aria-label="Mobles 114 — back to main site"
        >
          MOBLES 114
        </Link>
        {pageTitle && (
          <span className="text-stone-300">|</span>
        )}
        {pageTitle && (
          <span className="text-stone-500 text-sm tracking-wide">{pageTitle}</span>
        )}
      </div>
      {onTutorialClick && (
        <button
          onClick={onTutorialClick}
          className="text-xs uppercase tracking-wider text-stone-500 hover:text-stone-800 transition-colors"
        >
          View video tutorial
        </button>
      )}
    </div>
  );
}
