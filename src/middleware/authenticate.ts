import type { Request, Response, NextFunction } from "express";
import jwt, { type JwtPayload } from "jsonwebtoken";

import { prisma } from "../lib/prisma.js";
import type { UserRole } from "../auth/auth.types.js";

const ACCESS_SECRET = process.env.JWT_ACCESS_SECRET;

if (!ACCESS_SECRET) {
  throw new Error("JWT_ACCESS_SECRET is not configured");
}

export async function authenticate(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  const authorization = req.headers.authorization;

  // Check whether the Authorization header exists.
  if (!authorization?.startsWith("Bearer ")) {
    res.status(401).json({
      error: { message: "Authentication required" },
    });
    return;
  }

  const token = authorization.slice(7);

  // Step 1: Verify the JWT token.
  let decoded: string | JwtPayload;

  try {
    decoded = jwt.verify(token, ACCESS_SECRET!);
  } catch {
    res.status(401).json({
      error: { message: "Invalid or expired access token" },
    });
    return;
  }

  // Step 2: Validate the token payload.
  if (
    typeof decoded === "string" ||
    !decoded.sub ||
    decoded.tokenType !== "access"
  ) {
    res.status(401).json({
      error: { message: "Invalid access token" },
    });
    return;
  }

  // Step 3: Find the user in the database.
  try {
    const user = await prisma.user.findUnique({
      where: { id: decoded.sub },
    });

    if (!user) {
      res.status(401).json({
        error: { message: "User no longer exists" },
      });
      return;
    }

    req.currentUser = {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role as UserRole,
    };

    next();
  } catch (error) {
    // Forward database errors to the centralized error handler.
    next(error);
  }
}
