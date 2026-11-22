import { z } from "zod";

// Shared field rules: used by both schemas so create and update can't drift apart.
const requiredText = (field: string) =>
  z
    .string({ error: `${field} must be a string` })
    .trim()
    .min(1, { error: `${field} is required and cannot be empty` });

const bookFields = {
  title: requiredText("title"),
  author: requiredText("author"),
  genre: requiredText("genre"),
  available: z.boolean({ error: "available must be a boolean" }),
};

// POST /books: title, author and genre are required; available defaults to true.
// strictObject rejects unknown keys, including "id" (the server generates it).
export const createBookSchema = z.strictObject({
  title: bookFields.title,
  author: bookFields.author,
  genre: bookFields.genre,
  available: bookFields.available.default(true),
});

// PATCH /books/:id: every field is optional, but any field that is sent must
// pass the same rules, and at least one field must be sent.
// No default on available here: leaving it out must not reset it to true.
export const updateBookSchema = z
  .strictObject({
    title: bookFields.title.optional(),
    author: bookFields.author.optional(),
    genre: bookFields.genre.optional(),
    available: bookFields.available.optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    error: "At least one field must be provided to update a book",
  });

// Types after parsing (trimmed strings, available filled in on create).
export type CreateBookInput = z.infer<typeof createBookSchema>;
export type UpdateBookInput = z.infer<typeof updateBookSchema>;
