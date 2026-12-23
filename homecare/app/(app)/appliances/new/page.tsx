import type { Metadata } from "next";
import { PageHeader } from "@/components/ui";
import { getCatalogue, getRooms, getSession } from "@/lib/data";
import { NewApplianceForm } from "./form";

export const metadata: Metadata = { title: "Add appliance" };

export default async function NewAppliancePage() {
  const [{ home }, { applianceModels }, rooms] = await Promise.all([getSession(), getCatalogue(), getRooms()]);
  return (
    <>
      <PageHeader title="Add an appliance" description="The model number unlocks parts lookup and maintenance suggestions."
        back={{ href: "/appliances", label: "Appliances" }} />
      <NewApplianceForm models={applianceModels.map((m) => ({ id: m.id, brand: m.brand, modelNumber: m.modelNumber, category: m.category }))}
        rooms={rooms.map((r) => r.name)} currency={home.currency} timeZone={home.timeZone} />
    </>
  );
}
