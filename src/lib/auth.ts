import { cache } from "react";
import jwt from "jsonwebtoken";
import { cookies, headers } from "next/headers";
import { prisma } from "./prisma";

export interface AuthUser {
  id: string;
  email: string;
  username: string;
  firstName: string | null;
  secondName: string | null;
  isProfileSetup: boolean;
  fitnessGoal: string | null;
  experienceLevel: string | null;
}

const ACCESS_SECRET = () =>
  process.env.ACCESS_TOKEN_SECRET || "shivanshaccess";
const REFRESH_SECRET = () =>
  process.env.REFRESH_TOKEN_SECRET || "shivanshrefresh";

export function generateTokens(user: {
  id: string;
  email: string;
  username: string;
}) {
  const accessToken = jwt.sign(
    { id: user.id, email: user.email, username: user.username },
    ACCESS_SECRET(),
    { expiresIn: (process.env.ACCESS_TOKEN_EXPIRY || "1d") as jwt.SignOptions["expiresIn"] }
  );

  const refreshToken = jwt.sign({ id: user.id }, REFRESH_SECRET(), {
    expiresIn: (process.env.REFRESH_TOKEN_EXPIRY || "7d") as jwt.SignOptions["expiresIn"],
  });

  return { accessToken, refreshToken };
}

export function getCookieOptions(isRefresh = false) {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/",
    maxAge: isRefresh ? 7 * 24 * 60 * 60 : 24 * 60 * 60, // seconds in Next.js cookies().set
  };
}

/** Cached per request, so the layout and the page share one lookup. */
export const getAuthUser = cache(async (): Promise<AuthUser | null> => {
  try {
    const cookieStore = await cookies();
    const headerStore = await headers();

    const bearer = headerStore.get("authorization");
    const token =
      cookieStore.get("accessToken")?.value ||
      (bearer?.startsWith("Bearer ") ? bearer.slice(7) : undefined);

    if (!token) return null;

    const decoded = jwt.verify(token, ACCESS_SECRET()) as { id: string };
    if (!decoded?.id) return null;

    const user = await prisma.user.findUnique({
      where: { id: decoded.id },
      select: {
        id: true,
        email: true,
        username: true,
        firstName: true,
        secondName: true,
        isProfileSetup: true,
        fitnessGoal: true,
        experienceLevel: true,
      },
    });

    return user;
  } catch {
    return null;
  }
});

export function verifyRefreshToken(token: string): { id: string } | null {
  try {
    return jwt.verify(token, REFRESH_SECRET()) as { id: string };
  } catch {
    return null;
  }
}
