import { Router } from "express";

import {
  getBooks,
  getBook,
  createBook,
  updateBook,
  deleteBook,
} from "../controllers/book.controller.js";

import { authenticate } from "../middleware/authenticate.js";
import { authorize } from "../middleware/authorize.js";

const router = Router();

// Every book route requires a valid access token.
router.use(authenticate);

// Both USER and ADMIN can read books.
router.get("/", getBooks);
router.get("/:id", getBook);

// Only ADMIN can modify books.
router.post("/", authorize("ADMIN"), createBook);
router.patch("/:id", authorize("ADMIN"), updateBook);
router.delete("/:id", authorize("ADMIN"), deleteBook);

export default router;
