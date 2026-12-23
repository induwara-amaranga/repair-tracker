"use client";

import { startTransition, useActionState, useState } from "react";
import { Button, Card, Field, Input, Notice, Options, Select } from "@/components/ui";
import { LocationPickerLazy } from "@/components/location-picker-lazy";
import { updateSettings } from "@/lib/actions/home";
import type { Option } from "@/lib/locale";

type Values = {
  fullName: string; phone: string; emailReminders: boolean; homeName: string; city: string; district: string;
  country: string; currency: string; timeZone: string; location: [number, number] | null;
};

export function SettingsForm({ values, mapStart, countries, currencies, timeZones }: {
  values: Values; mapStart: [number, number] | null; countries: Option[]; currencies: Option[]; timeZones: Option[];
}) {
  const [state, action, pending] = useActionState(updateSettings, null);
  const [currency, setCurrency] = useState(values.currency);
  const [at, setAt] = useState(values.location);

  // Not <form action>: React would reset the fields after saving, and put back the old values on an error
  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    startTransition(() => action(fd));
  }

  return (
    <Card className="max-w-2xl p-6">
      <form onSubmit={submit} className="grid gap-5 sm:grid-cols-2">
        <h2 className="font-semibold text-slate-900 sm:col-span-2">You</h2>
        <Field label="Name"><Input name="full_name" defaultValue={values.fullName} maxLength={80} autoComplete="name" /></Field>
        <Field label="Phone (optional)"><Input name="phone" defaultValue={values.phone} maxLength={20} inputMode="tel" autoComplete="tel" /></Field>
        <label className="flex items-start gap-3 sm:col-span-2">
          <input type="checkbox" name="email_reminders" defaultChecked={values.emailReminders} className="mt-0.5 size-4 accent-brand-600" />
          <span className="text-sm text-slate-700">Email me maintenance reminders<span className="block text-xs text-slate-500">One email in the morning, your home&apos;s time, when tasks are due within 3 days.</span></span>
        </label>

        <h2 className="mt-2 font-semibold text-slate-900 sm:col-span-2">Home</h2>
        <Field label="Home name"><Input name="home_name" defaultValue={values.homeName} required maxLength={60} /></Field>
        <Field label="Country">
          <Select name="country" defaultValue={values.country} required autoComplete="country"><option value="">Choose…</option><Options items={countries} /></Select>
        </Field>
        <Field label="Town or city"><Input name="city" defaultValue={values.city} maxLength={60} autoComplete="address-level2" /></Field>
        <Field label="State, region or district"><Input name="district" defaultValue={values.district} maxLength={60} autoComplete="address-level1" /></Field>
        <Field label="Currency" hint={currency === values.currency ? "Used for every amount in this home." : undefined}>
          <Select name="currency" value={currency} onChange={(e) => setCurrency(e.target.value)}><Options items={currencies} /></Select>
        </Field>
        <Field label="Time zone" hint="Decides when a task is due and when reminders are sent.">
          <Select name="time_zone" defaultValue={values.timeZone}><Options items={timeZones} /></Select>
        </Field>
        {currency !== values.currency && (
          <div className="sm:col-span-2"><Notice tone="amber">Amounts you already saved keep their number and are shown in {currency}. They are not converted.</Notice></div>
        )}

        <div className="sm:col-span-2">
          <div className="mb-1 flex items-center justify-between">
            <span className="text-sm font-medium text-slate-700">Place on the map (optional)</span>
            {at && <button type="button" className="text-xs font-medium text-slate-600 hover:underline" onClick={() => setAt(null)}>Remove pin</button>}
          </div>
          <LocationPickerLazy value={at} start={mapStart} onChange={setAt} className="h-56" />
          <p className="mt-1 text-xs text-slate-500">Sorts shops by distance and helps shops near you find your part requests. Saved to about 1 km, never your exact address.</p>
          <input type="hidden" name="lat" value={at?.[0].toFixed(2) ?? ""} />
          <input type="hidden" name="lng" value={at?.[1].toFixed(2) ?? ""} />
        </div>

        {state?.error && <div className="sm:col-span-2"><Notice tone="red">{state.error}</Notice></div>}
        {state?.ok && !pending && <div className="sm:col-span-2"><Notice tone="blue" icon="check">{state.ok}</Notice></div>}
        <div className="flex justify-end sm:col-span-2">
          <Button type="submit" disabled={pending}>{pending ? "Saving…" : "Save settings"}</Button>
        </div>
      </form>
    </Card>
  );
}
