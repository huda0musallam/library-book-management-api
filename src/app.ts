import express, { type Express, type Request, type Response } from "express";
import bookRoutes from "./routes/book.routes.js";
import { errorHandler } from "./middleware/error-handler.js";

const app: Express = express();

// 1. Parse JSON request bodies into req.body (must run before the routes).
app.use(express.json());

// 2. Feature routes.
app.use("/api/books", bookRoutes);

// 3. Nothing above matched: unknown route, answer with the same error shape.
app.use((req: Request, res: Response) => {
  res.status(404).json({
    error: { message: `Route ${req.method} ${req.originalUrl} not found` },
  });
});

// 4. Centralized error handler: must be registered last.
app.use(errorHandler);

export default app;
