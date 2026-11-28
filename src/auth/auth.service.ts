import "dotenv/config";

import bcrypt from "bcryptjs";
import jwt, { type JwtPayload, type SignOptions } from "jsonwebtoken";
import { createHash, randomUUID } from "node:crypto";

import { prisma } from "../lib/prisma.js";
import type {
  AuthResponse,
  AuthTokens,
  AuthUser,
  UserRole,
} from "./auth.types.js";
import type { RegisterInput, LoginInput } from "./auth.schema.js";

const ACCESS_SECRET = process.env.JWT_ACCESS_SECRET;
const REFRESH_SECRET = process.env.JWT_REFRESH_SECRET;

const ACCESS_EXPIRES_IN = (process.env.ACCESS_TOKEN_EXPIRES_IN ??
  "15m") as SignOptions["expiresIn"];

const REFRESH_EXPIRES_IN = (process.env.REFRESH_TOKEN_EXPIRES_IN ??
  "7d") as SignOptions["expiresIn"];

if (!ACCESS_SECRET || !REFRESH_SECRET) {
  throw new Error("JWT secrets are not configured");
}

export class AuthError extends Error {
  constructor(
    message: string,
    public statusCode: number,
  ) {
    super(message);
    this.name = "AuthError";
  }
}

function toPublicUser(user: {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}): AuthUser {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
  };
}

function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

function getTokenExpiry(token: string): Date {
  const decoded = jwt.decode(token) as JwtPayload | null;

  if (!decoded?.exp) {
    throw new AuthError("Invalid token expiration", 401);
  }

  return new Date(decoded.exp * 1000);
}

function createTokens(user: AuthUser): AuthTokens {
  const accessToken = jwt.sign(
    {
      email: user.email,
      role: user.role,
      tokenType: "access",
    },
    ACCESS_SECRET!,
    {
      subject: user.id,
      expiresIn: ACCESS_EXPIRES_IN,
    },
  );

  const refreshToken = jwt.sign(
    {
      tokenType: "refresh",
    },
    REFRESH_SECRET!,
    {
      subject: user.id,
      jwtid: randomUUID(),
      expiresIn: REFRESH_EXPIRES_IN,
    },
  );

  return { accessToken, refreshToken };
}

async function saveRefreshToken(
  userId: string,
  refreshToken: string,
): Promise<void> {
  await prisma.refreshToken.create({
    data: {
      userId,
      tokenHash: hashToken(refreshToken),
      expiresAt: getTokenExpiry(refreshToken),
    },
  });
}

export async function register(input: RegisterInput) {
  const existingUser = await prisma.user.findUnique({
    where: { email: input.email },
  });

  if (existingUser) {
    throw new AuthError("Email is already registered", 409);
  }

  const hashedPassword = await bcrypt.hash(input.password, 12);

  const user = await prisma.user.create({
    data: {
      name: input.name,
      email: input.email,
      password: hashedPassword,
      role: "USER",
    },
  });

  return toPublicUser(user);
}

export async function login(input: LoginInput): Promise<AuthResponse> {
  const user = await prisma.user.findUnique({
    where: { email: input.email },
  });

  if (!user) {
    throw new AuthError("Invalid email or password", 401);
  }

  const passwordMatches = await bcrypt.compare(input.password, user.password);

  if (!passwordMatches) {
    throw new AuthError("Invalid email or password", 401);
  }

  const publicUser = toPublicUser(user);
  const tokens = createTokens(publicUser);

  await saveRefreshToken(user.id, tokens.refreshToken);

  return {
    user: publicUser,
    tokens,
  };
}

export async function refreshTokens(refreshToken: string): Promise<AuthTokens> {
  let payload: JwtPayload;

  try {
    const verified = jwt.verify(refreshToken, REFRESH_SECRET!);

    if (
      typeof verified === "string" ||
      verified.tokenType !== "refresh" ||
      !verified.sub
    ) {
      throw new AuthError("Invalid refresh token", 401);
    }

    payload = verified;
  } catch {
    throw new AuthError("Invalid or expired refresh token", 401);
  }

  const tokenHash = hashToken(refreshToken);

  return prisma.$transaction(async (tx) => {
    const storedToken = await tx.refreshToken.findUnique({
      where: { tokenHash },
    });

    if (
      !storedToken ||
      storedToken.userId !== payload.sub ||
      storedToken.revokedAt ||
      storedToken.expiresAt <= new Date()
    ) {
      throw new AuthError("Refresh token is invalid or revoked", 401);
    }

    const user = await tx.user.findUnique({
      where: { id: storedToken.userId },
    });

    if (!user) {
      throw new AuthError("User not found", 401);
    }

    const revoked = await tx.refreshToken.updateMany({
      where: {
        id: storedToken.id,
        revokedAt: null,
      },
      data: {
        revokedAt: new Date(),
      },
    });

    if (revoked.count !== 1) {
      throw new AuthError("Refresh token has already been used", 401);
    }

    const publicUser = toPublicUser(user);
    const tokens = createTokens(publicUser);

    await tx.refreshToken.create({
      data: {
        userId: user.id,
        tokenHash: hashToken(tokens.refreshToken),
        expiresAt: getTokenExpiry(tokens.refreshToken),
      },
    });

    return tokens;
  });
}

export async function logout(refreshToken: string): Promise<void> {
  try {
    const verified = jwt.verify(refreshToken, REFRESH_SECRET!);

    if (typeof verified === "string" || verified.tokenType !== "refresh") {
      throw new Error("Invalid token type");
    }
  } catch {
    throw new AuthError("Invalid or expired refresh token", 401);
  }

  await prisma.refreshToken.updateMany({
    where: {
      tokenHash: hashToken(refreshToken),
      revokedAt: null,
    },
    data: {
      revokedAt: new Date(),
    },
  });
}

export async function getCurrentUser(userId: string): Promise<AuthUser> {
  const user = await prisma.user.findUnique({
    where: { id: userId },
  });

  if (!user) {
    throw new AuthError("User not found", 404);
  }

  return toPublicUser(user);
}
