import type { NextFunction, Request, Response } from "express";
import { ZodError } from "zod";

import { BookNotFoundError } from "../services/book.service.js";
import { AuthError } from "../auth/auth.service.js";

type ErrorBody = {
  error: {
    message: string;
    details?: { path: string; message: string }[];
  };
};

function isMalformedJsonError(err: unknown): boolean {
  return (
    err instanceof SyntaxError &&
    "type" in err &&
    err.type === "entity.parse.failed"
  );
}

export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response<ErrorBody>,
  next: NextFunction,
): void {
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
    res.status(400).json({
      error: { message: "Request body must be valid JSON" },
    });
    return;
  }

  if (err instanceof AuthError) {
    res.status(err.statusCode).json({
      error: { message: err.message },
    });
    return;
  }

  if (err instanceof BookNotFoundError) {
    res.status(404).json({
      error: { message: err.message },
    });
    return;
  }

  console.error("Unexpected error:", err);

  res.status(500).json({
    error: { message: "Internal server error" },
  });
}
