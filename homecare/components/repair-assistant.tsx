"use client";

// AI repair troubleshooting chat (guide 10.9.6). POST /api/ai/troubleshoot streams Claude's reply as text;
// a trailing \u001e{"messageId":n} marks the saved answer so it can be rated.
import { useEffect, useRef, useState } from "react";
import { Button } from "./ui";
import { Icon } from "./icons";
import { ProWaitlist } from "./pro-waitlist";
import { cn } from "@/lib/format";
import { rateAnswer } from "@/lib/actions/ai";
import type { GuestAppliance } from "@/lib/guest";

export type Turn = { role: "user" | "assistant"; text: string; id?: number; feedback?: number | null };

const SEP = "\u001e";
const starters: Record<string, string[]> = {
  washing_machine: ["Drum doesn't spin but motor hums", "Water not draining", "Showing an error code", "Machine shakes a lot while spinning"],
  refrigerator: ["Fridge cooling but freezer not", "Water under the vegetable tray", "Ice building up on the back wall", "Fridge is very noisy"],
  air_conditioner: ["AC not cooling enough", "Water dripping from the indoor unit", "Bad smell when it starts", "Outdoor unit not running"],
  water_pump: ["Pump runs but no water", "Pump won't start, just hums", "Pump keeps switching on and off", "Water leaking from the pump"],
  ceiling_fan: ["Fan is slow on every speed", "Fan wobbles or makes noise", "Fan doesn't start"],
  water_heater: ["Water not getting hot", "Trips the RCCB", "Water leaking from the tank"],
};
const generic = ["It won't turn on", "It's making a strange noise", "It stopped working suddenly", "It trips the breaker"];

export function RepairAssistant({ applianceId, applianceName, category, className, initial = [], initialConversationId = null, chatsLeft: initialLeft, enabled = true, guest, onGuestSave }: {
  applianceId?: string; applianceName: string; category: string; className?: string;
  initial?: Turn[]; initialConversationId?: string | null; chatsLeft?: number; enabled?: boolean;
  /** Not signed in: the chat stays in this page unless they sign in to save it. */
  guest?: GuestAppliance; onGuestSave?: (token: string, title: string) => void;
}) {
  const [turns, setTurns] = useState<Turn[]>(initial);
  const [conversationId, setConversationId] = useState<string | null>(initialConversationId);
  const [guestToken, setGuestToken] = useState<string | null>(null);
  const [limitHit, setLimitHit] = useState(false);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [chatsLeft, setChatsLeft] = useState(initialLeft);
  const endRef = useRef<HTMLDivElement>(null);
  const prompts = starters[category] ?? generic;

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" }); }, [turns, limitHit]);

  const updateLast = (f: (t: Turn) => Turn) => setTurns((t) => t.map((x, j) => (j === t.length - 1 ? f(x) : x)));

  async function send(text?: string) {
    const message = (text ?? input).trim();
    if (message.length < 2 || busy) return;
    const isNew = !conversationId;
    setInput("");
    setBusy(true);
    setTurns((t) => [...t, { role: "user", text: message }, { role: "assistant", text: "" }]);
    try {
      const res = await fetch("/api/ai/troubleshoot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(guest ? { guest, token: guestToken, message } : { applianceId, conversationId, message }),
      });
      if (!res.ok || !res.body) {
        const msg = await res.text();
        setLimitHit(res.headers.has("X-Ai-Limit"));
        updateLast((x) => ({ ...x, text: msg || "Sorry, the assistant is unavailable right now." }));
        return;
      }
      setConversationId(res.headers.get("X-Conversation-Id"));
      if (isNew && chatsLeft !== undefined) setChatsLeft((c) => Math.max(0, (c ?? 1) - 1));
      const reader = res.body.getReader();
      const dec = new TextDecoder();
      let raw = "";
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        raw += dec.decode(value, { stream: true });
        const [shown] = raw.split(SEP);
        updateLast((x) => ({ ...x, text: shown }));
      }
      const meta = raw.split(SEP)[1];
      if (meta) {
        try {
          const { messageId, guestToken: token } = JSON.parse(meta);
          if (token) setGuestToken(token);
          else updateLast((x) => ({ ...x, id: messageId }));
        } catch { /* ignore */ }
      }
    } catch {
      updateLast((x) => ({ ...x, text: x.text + "\n\nConnection lost. Please try again." }));
    } finally {
      setBusy(false);
    }
  }

  function rate(i: number, v: 1 | -1) {
    const t = turns[i];
    if (!t.id) return;
    setTurns((all) => all.map((x, j) => (j === i ? { ...x, feedback: v } : x)));
    rateAnswer(t.id, v);
  }

  function newChat() {
    setTurns([]);
    setConversationId(null);
    setGuestToken(null);
  }

  return (
    <div className={cn("flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs", className ?? "h-[calc(100vh-14rem)] min-h-[480px]")}>
      <div className="flex items-start gap-2.5 border-b border-amber-200 bg-amber-50 px-4 py-2.5 text-xs text-amber-900">
        <Icon name="alert" className="mt-px size-4 shrink-0" />
        <p className="flex-1">AI suggestions can be wrong. Unplug appliances before any check. For gas, wiring, burning smells or sparks, switch off at the mains and call a qualified technician.</p>
        {turns.length > 0 && !busy && <button onClick={newChat} className="shrink-0 font-medium underline">New chat</button>}
      </div>

      <div className="flex-1 space-y-4 overflow-y-auto p-4 sm:p-6">
        {turns.length === 0 && (
          <div className="mx-auto max-w-md pt-6 text-center">
            <span className="mx-auto grid size-12 place-items-center rounded-full bg-violet-50 text-violet-700"><Icon name="sparkles" /></span>
            <h2 className="mt-3 font-semibold text-slate-900">What&apos;s wrong with the {applianceName.toLowerCase()}?</h2>
            <p className="mt-1 text-sm text-slate-500">
              {!enabled ? "The AI assistant isn't switched on yet. Check back soon."
                : guest ? "Describe the problem, or pick one below." : "The assistant knows this appliance's model, age and repair history."}
            </p>
            {enabled && (
              <div className="mt-5 flex flex-wrap justify-center gap-2">
                {prompts.map((s) => (
                  <button key={s} onClick={() => send(s)} className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-700 hover:border-brand-300 hover:bg-brand-50">{s}</button>
                ))}
              </div>
            )}
          </div>
        )}
        {turns.map((t, i) => (
          <div key={i} className={cn("flex", t.role === "user" && "justify-end")}>
            <div className={cn("max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed",
              t.role === "user" ? "rounded-br-md bg-brand-600 text-white" : "rounded-bl-md bg-slate-100 text-slate-800")}>
              {t.role === "assistant" ? <Markdownish text={t.text || "…"} /> : t.text}
              {t.role === "assistant" && t.id && !(busy && i === turns.length - 1) && (
                <div className="mt-3 flex items-center gap-2 border-t border-slate-200 pt-2 text-xs text-slate-500">
                  {t.feedback ? "Thanks for the feedback." : <>
                    Helpful?
                    <button onClick={() => rate(i, 1)} className="rounded px-1.5 py-0.5 hover:bg-white" aria-label="Helpful">👍</button>
                    <button onClick={() => rate(i, -1)} className="rounded px-1.5 py-0.5 hover:bg-white" aria-label="Not helpful">👎</button>
                  </>}
                </div>
              )}
            </div>
          </div>
        ))}
        {limitHit && <ProWaitlist source="troubleshoot" signedIn={!guest} />}
        <div ref={endRef} />
      </div>

      {guest && guestToken && !busy && (
        <div className="flex items-center justify-between gap-3 border-t border-slate-200 bg-brand-50 px-4 py-2 text-sm text-brand-800">
          This chat isn&apos;t saved.
          <Button variant="secondary" className="py-1.5" onClick={() => onGuestSave?.(guestToken, turns[0].text.slice(0, 80))}>Save chat</Button>
        </div>
      )}

      <form className="border-t border-slate-200 p-3" onSubmit={(e) => { e.preventDefault(); send(); }}>
        <div className="flex gap-2">
          <input value={input} onChange={(e) => setInput(e.target.value)} disabled={busy || !enabled} maxLength={2000}
            placeholder={`Describe the problem with your ${applianceName.toLowerCase()}, e.g. noise, leak or error code`}
            className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20 disabled:bg-slate-50" />
          <Button type="submit" disabled={busy || !enabled || input.trim().length < 2} aria-label="Send"><Icon name="send" className="size-4" /></Button>
        </div>
        <p className="mt-2 text-[11px] text-slate-400">
          {chatsLeft !== undefined ? `${chatsLeft} of 5 free chats left today · ` : guest ? "Free, with a daily limit · " : ""}Replies in your language
        </p>
      </form>
    </div>
  );
}

/** Tiny renderer for **bold**, *italic*, bullets and numbered lines. */
function Markdownish({ text }: { text: string }) {
  const inline = (s: string) =>
    s.split(/(\*\*[^*]+\*\*|\*[^*]+\*|_[^_]+_)/g).map((p, i) =>
      p.startsWith("**") ? <strong key={i}>{p.slice(2, -2)}</strong>
        : (p.startsWith("*") || p.startsWith("_")) && p.length > 2 ? <em key={i}>{p.slice(1, -1)}</em> : p);
  return (
    <div className="space-y-1.5">
      {text.split("\n").map((line, i) => {
        if (!line.trim()) return null;
        if (/^#{1,6} /.test(line)) return <p key={i} className="font-semibold">{inline(line.replace(/^#+ /, ""))}</p>;
        if (/^[-*] /.test(line)) return <p key={i} className="pl-4 -indent-3">• {inline(line.slice(2))}</p>;
        if (/^\d+\. /.test(line)) return <p key={i} className="pl-4 -indent-4">{inline(line)}</p>;
        return <p key={i}>{inline(line)}</p>;
      })}
    </div>
  );
}
