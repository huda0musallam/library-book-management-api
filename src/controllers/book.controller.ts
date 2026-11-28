import type { NextFunction, Request, Response } from "express";
import type { Book } from "../generated/prisma/client.js";
import { createBookSchema, updateBookSchema } from "../schemas/book.schema.js";
import * as bookService from "../services/book.service.js";

type BookIdParams = {
  id: string;
};

export async function getBooks(
  _req: Request,
  res: Response<Book[]>,
): Promise<void> {
  const books = await bookService.getAllBooks();

  res.status(200).json(books);
}

export async function getBook(
  req: Request<BookIdParams>,
  res: Response<Book>,
): Promise<void> {
  const book = await bookService.getBookById(req.params.id);

  res.status(200).json(book);
}

export async function createBook(
  req: Request,
  res: Response<Book>,
  next: NextFunction,
): Promise<void> {
  const result = createBookSchema.safeParse(req.body);

  if (!result.success) {
    next(result.error);
    return;
  }

  const book = await bookService.createBook(result.data);

  res.status(201).json(book);
}

export async function updateBook(
  req: Request<BookIdParams>,
  res: Response<Book>,
  next: NextFunction,
): Promise<void> {
  const result = updateBookSchema.safeParse(req.body);

  if (!result.success) {
    next(result.error);
    return;
  }

  const book = await bookService.updateBook(req.params.id, result.data);

  res.status(200).json(book);
}

export async function deleteBook(
  req: Request<BookIdParams>,
  res: Response<Book>,
): Promise<void> {
  const book = await bookService.deleteBook(req.params.id);

  res.status(200).json(book);
}
