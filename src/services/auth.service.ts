import bcrypt from "bcrypt";
import { prisma } from "@/lib/prisma";
import { ApiError } from "@/lib/api-response";
import { generateTokens, verifyRefreshToken } from "@/lib/auth";

export const authService = {
  async signUp(input: {
    firstName: string;
    secondName?: string;
    username: string;
    email: string;
    password: string;
  }) {
    const email = input.email.toLowerCase().trim();
    const username = input.username.trim();

    const existingUser = await prisma.user.findFirst({
      where: {
        OR: [{ email }, { username }],
      },
    });

    if (existingUser) {
      throw new ApiError(409, "User with this email or username already exists");
    }

    const hashedPassword = await bcrypt.hash(input.password, 10);

    const user = await prisma.user.create({
      data: {
        firstName: input.firstName.trim(),
        secondName: input.secondName?.trim() || null,
        email,
        username,
        password: hashedPassword,
        isProfileSetup: false,
      },
      select: {
        id: true,
        firstName: true,
        secondName: true,
        email: true,
        username: true,
        isProfileSetup: true,
        createdAt: true,
      },
    });

    return user;
  },

  async signIn(input: {
    signInType?: number;
    email?: string;
    username?: string;
    password: string;
  }) {
    let user = null;

    if (input.email) {
      user = await prisma.user.findUnique({
        where: { email: input.email.toLowerCase().trim() },
      });
    } else if (input.username) {
      user = await prisma.user.findUnique({
        where: { username: input.username.trim() },
      });
    }

    if (!user) {
      throw new ApiError(404, "User not found");
    }

    const isPasswordValid = await bcrypt.compare(input.password, user.password);
    if (!isPasswordValid) {
      throw new ApiError(401, "Invalid credentials");
    }

    const { accessToken, refreshToken } = generateTokens(user);

    await prisma.user.update({
      where: { id: user.id },
      data: { refreshToken },
    });

    const loggedInUser = {
      id: user.id,
      firstName: user.firstName,
      secondName: user.secondName,
      email: user.email,
      username: user.username,
      isProfileSetup: user.isProfileSetup,
    };

    return { user: loggedInUser, accessToken, refreshToken };
  },

  async signOut(userId: string) {
    await prisma.user.update({
      where: { id: userId },
      data: { refreshToken: null },
    });
    return true;
  },

  async getCurrentUser(userId: string) {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        firstName: true,
        secondName: true,
        email: true,
        username: true,
        age: true,
        gender: true,
        weight: true,
        height: true,
        fitnessGoal: true,
        experienceLevel: true,
        injuries: true,
        isProfileSetup: true,
        createdAt: true,
      },
    });
    if (!user) throw new ApiError(404, "User not found");
    return user;
  },

  async refreshAccessToken(incomingRefreshToken?: string) {
    if (!incomingRefreshToken) {
      throw new ApiError(401, "Refresh token required");
    }

    const decoded = verifyRefreshToken(incomingRefreshToken);
    if (!decoded) {
      throw new ApiError(401, "Invalid or expired refresh token");
    }

    const user = await prisma.user.findUnique({
      where: { id: decoded.id },
    });

    if (!user || user.refreshToken !== incomingRefreshToken) {
      throw new ApiError(401, "Refresh token is invalid or revoked");
    }

    const { accessToken, refreshToken } = generateTokens(user);
    await prisma.user.update({
      where: { id: user.id },
      data: { refreshToken },
    });

    return {
      user: {
        id: user.id,
        firstName: user.firstName,
        secondName: user.secondName,
        email: user.email,
        username: user.username,
        isProfileSetup: user.isProfileSetup,
      },
      accessToken,
      refreshToken,
    };
  },
};
