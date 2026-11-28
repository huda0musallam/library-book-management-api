import { prisma } from "../lib/prisma.js";
import type { Book } from "../generated/prisma/client.js";
import { createBookSchema, updateBookSchema } from "../schemas/book.schema.js";
import type { z } from "zod";

type CreateBookInput = z.infer<typeof createBookSchema>;
type UpdateBookInput = z.infer<typeof updateBookSchema>;

export class BookNotFoundError extends Error {
  readonly bookId: string;

  constructor(bookId: string) {
    super(`Book with id "${bookId}" was not found`);
    this.name = "BookNotFoundError";
    this.bookId = bookId;
  }
}

export async function getAllBooks(): Promise<Book[]> {
  return prisma.book.findMany({
    orderBy: { title: "asc" },
  });
}

export async function getBookById(id: string): Promise<Book> {
  const book = await prisma.book.findUnique({
    where: { id },
  });

  if (!book) {
    throw new BookNotFoundError(id);
  }

  return book;
}

export async function createBook(data: CreateBookInput): Promise<Book> {
  return prisma.book.create({
    data,
  });
}

export async function updateBook(
  id: string,
  data: UpdateBookInput,
): Promise<Book> {
  const existingBook = await prisma.book.findUnique({
    where: { id },
  });

  if (!existingBook) {
    throw new BookNotFoundError(id);
  }

  return prisma.book.update({
    where: { id },
    data,
  });
}

export async function deleteBook(id: string): Promise<Book> {
  const existingBook = await prisma.book.findUnique({
    where: { id },
  });

  if (!existingBook) {
    throw new BookNotFoundError(id);
  }

  return prisma.book.delete({
    where: { id },
  });
}
