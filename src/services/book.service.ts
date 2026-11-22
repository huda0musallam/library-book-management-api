import { randomUUID } from "node:crypto";
import type { Book } from "../types/book.js";
import type { CreateBookInput, UpdateBookInput } from "../schemas/book.schema.js";

// Thrown whenever an operation targets an ID that isn't in the store.
// Callers (e.g. a controller) can check `instanceof BookNotFoundError` to send a 404.
export class BookNotFoundError extends Error {
  readonly bookId: string;

  constructor(bookId: string) {
    super(`Book with id "${bookId}" was not found`);
    this.name = "BookNotFoundError";
    this.bookId = bookId;
  }
}

// In-memory store. Data resets every time the server restarts.
const books: Book[] = [];

// Returns the array index of a book, or throws if it doesn't exist.
function findIndexOrThrow(id: string): number {
  const index = books.findIndex((book) => book.id === id);
  if (index === -1) {
    throw new BookNotFoundError(id);
  }
  return index;
}

// Books are returned as copies so callers can't change the store by accident.
export function getAllBooks(): Book[] {
  return books.map((book) => ({ ...book }));
}

export function getBookById(id: string): Book {
  const book = books[findIndexOrThrow(id)];
  return { ...book };
}

export function createBook(data: CreateBookInput): Book {
  const book: Book = {
    id: randomUUID(),
    title: data.title,
    author: data.author,
    genre: data.genre,
    available: data.available,
  };
  books.push(book);
  return { ...book };
}

export function updateBook(id: string, data: UpdateBookInput): Book {
  const index = findIndexOrThrow(id);
  const current = books[index];

  // Copy only fields that were actually provided, so missing fields keep their
  // current values. The id is never taken from the input.
  const updated: Book = {
    ...current,
    ...(data.title !== undefined && { title: data.title }),
    ...(data.author !== undefined && { author: data.author }),
    ...(data.genre !== undefined && { genre: data.genre }),
    ...(data.available !== undefined && { available: data.available }),
  };

  books[index] = updated;
  return { ...updated };
}

export function deleteBook(id: string): Book {
  const index = findIndexOrThrow(id);
  const [deleted] = books.splice(index, 1);
  return { ...deleted };
}
