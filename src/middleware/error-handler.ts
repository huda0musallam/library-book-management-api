import type { NextFunction, Request, Response } from "express";
import { ZodError } from "zod";
import { BookNotFoundError } from "../services/book.service.js";

type ErrorBody = {
  error: {
    message: string;
    details?: { path: string; message: string }[];
  };
};

// express.json() throws a SyntaxError tagged with this type when the body isn't valid JSON.
function isMalformedJsonError(err: unknown): boolean {
  return err instanceof SyntaxError && "type" in err && err.type === "entity.parse.failed";
}

// Express recognizes error-handling middleware by its four parameters,
// so all four must be declared even if some are unused.
export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response<ErrorBody>,
  next: NextFunction,
): void {
  // If a response is already being streamed, let Express's default handler
  // close the connection instead of trying to send a second response.
  if (res.headersSent) {
    next(err);
    return;
  }

  if (err instanceof ZodError) {
    res.status(400).json({
      error: {
        message: "Validation failed",
        details: err.issues.map((issue) => ({
          path: issue.path.join("."),
          message: issue.message,
        })),
      },
    });
    return;
  }

  if (isMalformedJsonError(err)) {
    res.status(400).json({ error: { message: "Request body must be valid JSON" } });
    return;
  }

  if (err instanceof BookNotFoundError) {
    res.status(404).json({ error: { message: err.message } });
    return;
  }

  // Anything else is a bug or an unexpected failure: log the full error on
  // the server, but send only a generic message to the client.
  console.error("Unexpected error:", err);
  res.status(500).json({ error: { message: "Internal server error" } });
}
