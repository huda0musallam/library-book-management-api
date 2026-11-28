import type { Request, Response, NextFunction } from "express";
import type { UserRole } from "../auth/auth.types.js";

export function authorize(...allowedRoles: UserRole[]) {
  return (
    req: Request,
    res: Response,
    next: NextFunction,
  ): void => {
    if (!req.currentUser) {
      res.status(401).json({
        error: { message: "Authentication required" },
      });
      return;
    }

    if (!allowedRoles.includes(req.currentUser.role)) {
      res.status(403).json({
        error: { message: "You do not have permission to perform this action" },
      });
      return;
    }

    next();
  };
}