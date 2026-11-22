import type { NextFunction, Request, Response } from "express";
import type { Book } from "../types/book.js";
import { createBookSchema, updateBookSchema } from "../schemas/book.schema.js";
import * as bookService from "../services/book.service.js";

// Route params for /books/:id
type BookIdParams = { id: string };

// Error flow:
// - Invalid bodies: safeParse never throws, so the ZodError is passed on with next(error).
// - Missing books: the service throws BookNotFoundError. Express 5 catches errors thrown
//   by handlers (sync or async) and forwards them to the error-handling middleware.

// GET /books
export function getBooks(_req: Request, res: Response<Book[]>): void {
  res.status(200).json(bookService.getAllBooks());
}

// GET /books/:id
export function getBook(req: Request<BookIdParams>, res: Response<Book>): void {
  res.status(200).json(bookService.getBookById(req.params.id));
}

// POST /books
export function createBook(req: Request, res: Response<Book>, next: NextFunction): void {
  const result = createBookSchema.safeParse(req.body);
  if (!result.success) {
    next(result.error);
    return;
  }
  res.status(201).json(bookService.createBook(result.data));
}

// PATCH /books/:id
export function updateBook(
  req: Request<BookIdParams>,
  res: Response<Book>,
  next: NextFunction,
): void {
  const result = updateBookSchema.safeParse(req.body);
  if (!result.success) {
    next(result.error);
    return;
  }
  res.status(200).json(bookService.updateBook(req.params.id, result.data));
}

// DELETE /books/:id (responds with the deleted book)
export function deleteBook(req: Request<BookIdParams>, res: Response<Book>): void {
  res.status(200).json(bookService.deleteBook(req.params.id));
}
