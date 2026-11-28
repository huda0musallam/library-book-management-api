import { Router } from "express";

import {
  registerController,
  loginController,
  refreshController,
  logoutController,
  meController,
} from "../controllers/auth.controller.js";

import { authenticate } from "../middleware/authenticate.js";

const router = Router();

router.post("/register", registerController);
router.post("/login", loginController);
router.post("/refresh", refreshController);
router.post("/logout", logoutController);

router.get("/me", authenticate, meController);

export default router;
