import express, { type Express, type Request, type Response } from "express";

import authRoutes from "./routes/auth.routes.js";
import bookRoutes from "./routes/book.routes.js";
import { errorHandler } from "./middleware/error-handler.js";

const app: Express = express();

app.use(express.json());

app.get("/health", (_req, res) => {
  res.status(200).json({
    message: "Library Book Management API is running",
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/books", bookRoutes);

app.use((req: Request, res: Response) => {
  res.status(404).json({
    error: {
      message: `Route ${req.method} ${req.originalUrl} not found`,
    },
  });
});

app.use(errorHandler);

export default app;
