import type { Request, Response } from "express";

import {
  registerSchema,
  loginSchema,
  refreshSchema,
} from "../auth/auth.schema.js";

import {
  register,
  login,
  refreshTokens,
  logout,
  getCurrentUser,
} from "../auth/auth.service.js";

export async function registerController(
  req: Request,
  res: Response,
): Promise<void> {
  const input = registerSchema.parse(req.body);

  const user = await register(input);

  res.status(201).json({
    message: "Account created successfully",
    user,
  });
}

export async function loginController(
  req: Request,
  res: Response,
): Promise<void> {
  const input = loginSchema.parse(req.body);

  const result = await login(input);

  res.status(200).json({
    message: "Login successful",
    ...result,
  });
}

export async function refreshController(
  req: Request,
  res: Response,
): Promise<void> {
  const input = refreshSchema.parse(req.body);

  const tokens = await refreshTokens(input.refreshToken);

  res.status(200).json({
    message: "Tokens refreshed successfully",
    tokens,
  });
}

export async function logoutController(
  req: Request,
  res: Response,
): Promise<void> {
  const input = refreshSchema.parse(req.body);

  await logout(input.refreshToken);

  res.status(200).json({
    message: "Logout successful",
  });
}

export async function meController(req: Request, res: Response): Promise<void> {
  if (!req.currentUser) {
    res.status(401).json({
      error: { message: "Authentication required" },
    });
    return;
  }

  const user = await getCurrentUser(req.currentUser.id);

  res.status(200).json({ user });
}
