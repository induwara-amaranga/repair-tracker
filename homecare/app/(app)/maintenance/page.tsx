import type { Metadata } from "next";
import { Card, CardHeader, PageHeader, Notice } from "@/components/ui";
import { MaintenanceList } from "@/components/maintenance-list";
import { AddTaskButton } from "@/components/add-task";
import { getHomeData, getSession } from "@/lib/data";

export const metadata: Metadata = { title: "Maintenance" };

export default async function MaintenancePage() {
  const [{ home }, { tasks, appliances }] = await Promise.all([getSession(), getHomeData()]);
  const rows = tasks.map((t) => ({ ...t, applianceName: appliances.find((a) => a.id === t.applianceId)?.nickname }));
  return (
    <>
      <PageHeader title="Maintenance" description="Scheduled and recurring tasks for every appliance. Reminders are emailed in the morning." />
      <div className="mb-6">
        <Notice tone="blue" icon="calendar">Intervals are suggestions. Your appliance manual takes priority.</Notice>
      </div>
      <Card>
        <CardHeader title="All tasks" description="Sorted by due date"
          action={appliances.length > 0 && <AddTaskButton timeZone={home.timeZone} appliances={appliances.map((a) => ({ id: a.id, nickname: a.nickname }))} />} />
        <MaintenanceList initial={rows} currency={home.currency} timeZone={home.timeZone} />
      </Card>
    </>
  );
}
