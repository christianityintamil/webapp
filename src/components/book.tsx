import React from 'react';
import type { Book } from '@site/src/data/books';

type Props = {
  book: Book;
  showDescription?: boolean;
  showButtons?: boolean;     // both Flipbook + Download buttons
  colClasses?: string;
  className?: string;
};

export default function BookCard({
  book,
  showDescription = true,
  showButtons = true,
  colClasses = 'col col--4',
  className = '',
}: Props): JSX.Element {
  return (
    <div className={`${colClasses} ${className}`.trim()}>
      <div className="book-card">
        {/* Cover clicks → Heyzine flipbook */}
        <a
          href={book.heyzineUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${book.title} (Flipbook)`}
          title="Flipbook திறக்க"
        >
          <div className="book-cover-wrap">
            <img className="book-cover" src={book.image} alt={book.title} loading="lazy" />
          </div>
        </a>

        <h3 className="book-title">{book.title}</h3>
        {showDescription && <p className="book-desc">{book.description}</p>}

        {showButtons && (
          <div className="book-actions">
            {/* Primary: open Heyzine flipbook */}
            <a
              className="button button--primary button--sm"
              href={book.heyzineUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Flipbook திறக்க
            </a>

            {/* Secondary: download local PDF (only if provided) */}
            {book.pdf && (
              <a
                className="button button--secondary button--sm"
                href={book.pdf}
                download   // lets the browser download /pdfs/... directly
              >
                PDF பதிவிறக்க
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
