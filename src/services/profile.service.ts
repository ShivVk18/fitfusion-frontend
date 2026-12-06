import { prisma } from "@/lib/prisma";
import { ApiError } from "@/lib/api-response";

const profileSelect = {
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
  updatedAt: true,
};

export const profileService = {
  async getProfile(userId: string) {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: profileSelect,
    });
    if (!user) throw new ApiError(404, "User profile not found");
    return user;
  },

  async updateProfile(
    userId: string,
    updateData: Record<string, string | number | undefined>
  ) {
    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (!user) throw new ApiError(404, "User not found");

    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: {
        username:
          typeof updateData.username === "string" && updateData.username.trim()
            ? updateData.username.trim()
            : user.username,
        email:
          typeof updateData.email === "string" && updateData.email.trim()
            ? updateData.email.toLowerCase().trim()
            : user.email,
        firstName:
          updateData.firstName !== undefined
            ? String(updateData.firstName)
            : user.firstName,
        secondName:
          updateData.secondName !== undefined
            ? String(updateData.secondName)
            : user.secondName,
        age: updateData.age !== undefined ? String(updateData.age) : user.age,
        gender:
          typeof updateData.gender === "string"
            ? updateData.gender
            : user.gender,
        weight:
          updateData.weight !== undefined
            ? String(updateData.weight)
            : updateData.Weight !== undefined
              ? String(updateData.Weight)
              : user.weight,
        height:
          updateData.height !== undefined
            ? String(updateData.height)
            : updateData.Height !== undefined
              ? String(updateData.Height)
              : user.height,
        fitnessGoal:
          (updateData.fitnessGoal as string) ||
          (updateData.FitnessGoal as string) ||
          user.fitnessGoal,
        experienceLevel:
          (updateData.experienceLevel as string) ||
          (updateData.ExperienceLevel as string) ||
          user.experienceLevel,
        injuries:
          updateData.injuries !== undefined
            ? String(updateData.injuries)
            : updateData.Injuries !== undefined
              ? String(updateData.Injuries)
              : user.injuries,
        isProfileSetup: true,
      },
      select: profileSelect,
    });

    return updatedUser;
  },
};
