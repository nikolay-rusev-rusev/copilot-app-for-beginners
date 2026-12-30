import React from "react";
import type { Book } from "../data/books";

type BookCardProps = {
  book: Book;
  onToggleRead: () => void;
};

export function BookCard({ book, onToggleRead }: BookCardProps) {
  const statusLabel = book.isRead ? "Read" : "Unread";
  const nextStatus = book.isRead ? "unread" : "read";

  return (
    <article className="book-card" aria-label={`${book.title} by ${book.author}`}>
      <div className="book-card__header">
        <div>
          <p className="book-card__genre">{book.genre}</p>
          <h2>{book.title}</h2>
        </div>
        {book.isFavorite && (
          <span className="book-card__favorite" aria-label="Favorite book">
            ★
          </span>
        )}
      </div>
      <p className="book-card__author">by {book.author}</p>
      <div className="book-card__meta">
        <span>{book.rating}/5 rating</span>
        <button
          type="button"
          className={book.isRead ? "status status--read" : "status status--unread"}
          aria-label={`${statusLabel}: mark ${book.title} as ${nextStatus}`}
          onClick={onToggleRead}
        >
          {statusLabel}
        </button>
      </div>
    </article>
  );
}
