"use client";

// Saving AI results made without an account: ask to sign in, keep the result in this browser, then offer it after sign-in.
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore, useTransition } from "react";
import { categoryLabel } from "@/lib/categories";
import { saveGuestResult } from "@/lib/actions/home";
import { GUEST_RESULT_DAYS, PENDING_EVENT, pendingKey, type GuestAppliance, type PendingResult } from "@/lib/guest";
import { Icon } from "./icons";
import { Button, Card, Field, Notice, Select } from "./ui";

const applianceName = (a: GuestAppliance) => [categoryLabel(a.category), a.brand, a.modelNumber].filter(Boolean).join(" · ");
const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

/** Shown when a visitor presses Save. Nothing is stored unless they choose to sign in. */
export function SignInToSave({ result, onClose }: { result: PendingResult; onClose: () => void }) {
  const router = useRouter();
  const ref = useRef<HTMLDialogElement>(null);
  const [error, setError] = useState(false);
  useEffect(() => { ref.current?.showModal(); }, []);

  function signIn() {
    try {
      localStorage.setItem(pendingKey(result.kind), JSON.stringify(result));
    } catch {
      setError(true); // storage is blocked or full
      return;
    }
    router.push("/login?next=/ai");
  }

  return (
    <dialog ref={ref} onClose={onClose} aria-labelledby="save-title"
      className="m-auto w-[calc(100%-2rem)] max-w-sm rounded-xl bg-white p-6 text-slate-900 shadow-xl backdrop:bg-slate-900/40">
      <h2 id="save-title" className="text-lg font-semibold">Sign in to save</h2>
      <p className="mt-2 text-sm text-slate-600">
        {result.kind === "schedule" ? `Keep these ${plural(result.tasks.length, "task")} and see when each one is due.` : "Keep this chat so you can come back to it."}
        {" "}It&apos;s free. We&apos;ll email you a sign-in link: open it in this browser and your result will be waiting.
      </p>
      {error && <div className="mt-4"><Notice tone="red">Your browser blocked storing the result, so it would be lost when you sign in. Please copy anything you need first.</Notice></div>}
      <div className="mt-6 flex justify-end gap-2">
        <Button variant="ghost" onClick={() => ref.current?.close()}>Not now</Button>
        <Button onClick={signIn}>Sign in to save</Button>
      </div>
    </dialog>
  );
}

// ---------- After signing in ----------
function subscribe(cb: () => void) {
  window.addEventListener("storage", cb);
  window.addEventListener(PENDING_EVENT, cb);
  return () => {
    window.removeEventListener("storage", cb);
    window.removeEventListener(PENDING_EVENT, cb);
  };
}
function read(kind: PendingResult["kind"]) {
  try { return localStorage.getItem(pendingKey(kind)); } catch { return null; }
}
function clear(kind: PendingResult["kind"]) {
  try { localStorage.removeItem(pendingKey(kind)); } catch { /* nothing stored */ }
  window.dispatchEvent(new Event(PENDING_EVENT));
}
function parse(raw: string | null): PendingResult | null {
  if (!raw) return null;
  try {
    const r = JSON.parse(raw) as PendingResult;
    return r.appliance && Date.now() - r.at < GUEST_RESULT_DAYS * 864e5 ? r : null;
  } catch { return null; }
}

type Owned = { id: string; nickname: string; category: string; brand: string; modelNumber: string };

export function PendingResults({ appliances }: { appliances: Owned[] }) {
  const schedule = useSyncExternalStore(subscribe, () => read("schedule"), () => null);
  const chat = useSyncExternalStore(subscribe, () => read("chat"), () => null);
  const [saved, setSaved] = useState<{ text: string; href: string } | null>(null);
  const results = [parse(schedule), parse(chat)].filter((r) => r !== null);
  if (!results.length && !saved) return null;

  return (
    <div className="mb-6 space-y-3">
      {saved && (
        <div role="status" className="flex flex-wrap items-center gap-2 rounded-lg border border-green-200 bg-green-50 px-3.5 py-3 text-sm text-green-900">
          <Icon name="check" className="size-4" />{saved.text}
          <Link href={saved.href} className="font-medium underline">View</Link>
        </div>
      )}
      {results.map((r) => <PendingCard key={r.kind} result={r} appliances={appliances} onSaved={setSaved} />)}
    </div>
  );
}

function PendingCard({ result: r, appliances, onSaved }: { result: PendingResult; appliances: Owned[]; onSaved: (s: { text: string; href: string }) => void }) {
  const router = useRouter();
  const [choice, setChoice] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [saving, startSaving] = useTransition();
  const same = (a: string, b: string) => a.trim().toLowerCase() === b.trim().toLowerCase();
  const options = appliances.filter((a) => a.category === r.appliance.category);
  const match = options.find((a) => same(a.brand, r.appliance.brand) && same(a.modelNumber, r.appliance.modelNumber));
  const target = choice ?? match?.id ?? "new";

  function save() {
    setError(null);
    startSaving(async () => {
      const res = await saveGuestResult({
        applianceId: target === "new" ? null : target,
        ...(r.kind === "schedule" ? { kind: "schedule", appliance: r.appliance, tasks: r.tasks } : { kind: "chat", token: r.token }),
      });
      if ("error" in res) {
        setError(res.error);
        if (res.applianceId) { setChoice(res.applianceId); router.refresh(); } // the appliance exists now: don't add it twice
        return;
      }
      onSaved(r.kind === "schedule"
        ? { text: `${plural(r.tasks.length, "task")} added to your maintenance plan.`, href: "/maintenance" }
        : { text: "Chat saved.", href: `/appliances/${res.applianceId}/assistant` });
      clear(r.kind);
      router.refresh();
    });
  }

  return (
    <Card className="border-brand-200 p-5">
      <h2 className="font-semibold text-slate-900">{r.kind === "schedule" ? "Save your maintenance schedule" : "Save your repair chat"}</h2>
      <p className="mt-1 text-sm text-slate-600">
        From before you signed in: {r.kind === "schedule" ? plural(r.tasks.length, "task") : `“${r.title}”`} for {applianceName(r.appliance)}.
      </p>
      {error && <div className="mt-3"><Notice tone="red">{error}</Notice></div>}
      <div className="mt-4 flex flex-wrap items-end gap-3">
        <div className="min-w-56 flex-1">
          <Field label="Save to">
            <Select value={target} onChange={(e) => setChoice(e.target.value)} disabled={saving}>
              <option value="new">New appliance: {applianceName(r.appliance)}</option>
              {options.map((a) => <option key={a.id} value={a.id}>{a.nickname}</option>)}
            </Select>
          </Field>
        </div>
        <Button variant="ghost" onClick={() => clear(r.kind)} disabled={saving}>Discard</Button>
        <Button onClick={save} disabled={saving}>{saving ? "Saving…" : "Save"}</Button>
      </div>
    </Card>
  );
}
