import type { Metadata } from "next";
import { PageHeader } from "@/components/ui";
import { getSession } from "@/lib/data";
import { SettingsForm } from "./form";

export const metadata: Metadata = { title: "Settings" };

export default async function SettingsPage() {
  const { user, profile, home } = await getSession();
  return (
    <>
      <PageHeader title="Settings" description={`Signed in as ${user.email}`} />
      <SettingsForm values={{
        fullName: profile.fullName ?? "", phone: profile.phone ?? "", district: home.district || profile.district || "",
        emailReminders: profile.emailReminders, homeName: home.name, city: home.city,
      }} />
    </>
  );
}
