import type { Metadata } from "next";
import { PageHeader } from "@/components/ui";
import { getCentre, getSession } from "@/lib/data";
import { countryOptions, currencyOptions, timeZoneOptions } from "@/lib/locale";
import { SettingsForm } from "./form";

export const metadata: Metadata = { title: "Settings" };

export default async function SettingsPage() {
  const [{ user, profile, home }, centre] = await Promise.all([getSession(), getCentre()]);
  return (
    <>
      <PageHeader title="Settings" description={`Signed in as ${user.email}`} />
      <SettingsForm
        values={{
          fullName: profile.fullName ?? "", phone: profile.phone ?? "", emailReminders: profile.emailReminders,
          homeName: home.name, city: home.city, district: home.district, country: home.country ?? "",
          currency: home.currency, timeZone: home.timeZone, location: home.location,
        }}
        mapStart={centre.at}
        countries={countryOptions()} currencies={currencyOptions()} timeZones={timeZoneOptions(home.timeZone)} />
    </>
  );
}
