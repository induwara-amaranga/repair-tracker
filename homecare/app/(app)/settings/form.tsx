"use client";

import { useActionState } from "react";
import { Button, Card, Field, Input, Notice, Select } from "@/components/ui";
import { DISTRICTS } from "@/lib/categories";
import { updateSettings } from "@/lib/actions/home";

type Values = { fullName: string; phone: string; district: string; emailReminders: boolean; homeName: string; city: string };

export function SettingsForm({ values }: { values: Values }) {
  const [state, action, pending] = useActionState(updateSettings, null);
  return (
    <Card className="max-w-2xl p-6">
      <form action={action} className="grid gap-5 sm:grid-cols-2">
        {state?.error && <div className="sm:col-span-2"><Notice tone="red">{state.error}</Notice></div>}
        {state?.ok && <div className="sm:col-span-2"><Notice tone="blue" icon="check">{state.ok}</Notice></div>}
        <h2 className="font-semibold text-slate-900 sm:col-span-2">You</h2>
        <Field label="Name"><Input name="full_name" defaultValue={values.fullName} maxLength={80} autoComplete="name" /></Field>
        <Field label="Phone (optional)"><Input name="phone" defaultValue={values.phone} maxLength={20} inputMode="tel" autoComplete="tel" /></Field>
        <label className="flex items-start gap-3 sm:col-span-2">
          <input type="checkbox" name="email_reminders" defaultChecked={values.emailReminders} className="mt-0.5 size-4 accent-brand-600" />
          <span className="text-sm text-slate-700">Email me maintenance reminders<span className="block text-xs text-slate-500">One email at 8:00 a.m. when tasks are due within 3 days.</span></span>
        </label>
        <h2 className="mt-2 font-semibold text-slate-900 sm:col-span-2">Home</h2>
        <Field label="Home name"><Input name="home_name" defaultValue={values.homeName} required maxLength={60} /></Field>
        <Field label="City"><Input name="city" defaultValue={values.city} maxLength={60} /></Field>
        <Field label="District" hint="Used to find nearby shops and route your part requests.">
          <Select name="district" defaultValue={values.district}>
            <option value="">Choose…</option>
            {DISTRICTS.map((d) => <option key={d}>{d}</option>)}
          </Select>
        </Field>
        <div className="flex justify-end sm:col-span-2">
          <Button type="submit" disabled={pending}>{pending ? "Saving…" : "Save settings"}</Button>
        </div>
      </form>
    </Card>
  );
}
