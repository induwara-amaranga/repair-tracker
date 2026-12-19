import type { Metadata } from "next";
import { Card, CardHeader, PageHeader, Notice } from "@/components/ui";
import { MaintenanceList } from "@/components/maintenance-list";
import { getAppliance, tasks } from "@/lib/mock-data";

export const metadata: Metadata = { title: "Maintenance" };

export default function MaintenancePage() {
  const rows = tasks.map((t) => ({ ...t, applianceName: getAppliance(t.applianceId)!.nickname }));
  return (
    <>
      <PageHeader title="Maintenance" description="Recurring tasks for every appliance. Reminders are emailed at 8:00 a.m." />
      <div className="mb-6">
        <Notice tone="blue" icon="calendar">Intervals are suggestions. Your appliance manual takes priority, so edit any task to match it.</Notice>
      </div>
      <Card>
        <CardHeader title="All tasks" description="Sorted by due date" />
        <MaintenanceList initial={rows} />
      </Card>
    </>
  );
}
