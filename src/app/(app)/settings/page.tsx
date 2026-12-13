import type { Metadata } from "next";
import { MoreLinks } from "@/components/app/MoreLinks";
import { PageHeader } from "@/components/app/PageHeader";
import { SettingsForm } from "@/components/app/SettingsForm";
import { getAuthUser } from "@/lib/auth";
import { profileService } from "@/services/profile.service";

export const metadata: Metadata = { title: "Settings" };

export default async function SettingsPage() {
  const user = await getAuthUser();
  if (!user) return null;
  const profile = await profileService.getProfile(user.id);

  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader title="Settings" text="Your goal, weight and injuries shape every plan and answer." />
      <SettingsForm
        initial={{
          firstName: profile.firstName ?? "",
          secondName: profile.secondName ?? "",
          username: profile.username,
          email: profile.email,
          age: profile.age ?? "",
          gender: profile.gender ?? "",
          weight: profile.weight ?? "",
          height: profile.height ?? "",
          fitnessGoal: profile.fitnessGoal ?? "",
          experienceLevel: profile.experienceLevel ?? "",
          injuries: profile.injuries ?? "",
        }}
      />
      <MoreLinks />
    </div>
  );
}
