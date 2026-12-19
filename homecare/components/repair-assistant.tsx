"use client";

// AI repair troubleshooting chat (guide 10.9.6). The fake stream below stands in
// for POST /api/ai/troubleshoot, which streams Claude Haiku 5.5's reply as text.
import { useEffect, useRef, useState } from "react";
import { Button } from "./ui";
import { Icon } from "./icons";
import { cn } from "@/lib/format";
import { repairHelp } from "@/lib/mock-ai";

type Turn = { role: "user" | "assistant"; text: string };

export function RepairAssistant({ applianceName, category, className }: { applianceName: string; category: string; className?: string }) {
  const { prompts, reply } = repairHelp(category);
  const [turns, setTurns] = useState<Turn[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [chatsLeft, setChatsLeft] = useState(5);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" }); }, [turns]);

  async function send(text?: string) {
    const message = (text ?? input).trim();
    if (!message || busy) return;
    if (turns.length === 0) setChatsLeft((c) => c - 1);
    setInput(""); setBusy(true);
    setTurns((t) => [...t, { role: "user", text: message }, { role: "assistant", text: "" }]);
    await new Promise((r) => setTimeout(r, 500));
    const words = reply.split(/(\s+)/);
    for (let i = 0; i < words.length; i += 3) {
      const chunk = words.slice(i, i + 3).join("");
      setTurns((t) => t.map((x, j) => (j === t.length - 1 ? { ...x, text: x.text + chunk } : x)));
      await new Promise((r) => setTimeout(r, 18));
    }
    setBusy(false);
  }

  return (
    <div className={cn("flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs", className ?? "h-[calc(100vh-14rem)] min-h-[480px]")}>
      <div className="flex items-start gap-2.5 border-b border-amber-200 bg-amber-50 px-4 py-2.5 text-xs text-amber-900">
        <Icon name="alert" className="mt-px size-4 shrink-0" />
        <p>AI suggestions can be wrong. Unplug appliances before any check. For gas, wiring, burning smells or sparks, switch off at the mains and call a qualified technician.</p>
      </div>

      <div className="flex-1 space-y-4 overflow-y-auto p-4 sm:p-6">
        {turns.length === 0 && (
          <div className="mx-auto max-w-md pt-6 text-center">
            <span className="mx-auto grid size-12 place-items-center rounded-full bg-violet-50 text-violet-700"><Icon name="sparkles" /></span>
            <h2 className="mt-3 font-semibold text-slate-900">What&apos;s wrong with the {applianceName.toLowerCase()}?</h2>
            <p className="mt-1 text-sm text-slate-500">The assistant knows this appliance&apos;s model, age and repair history.</p>
            <div className="mt-5 flex flex-wrap justify-center gap-2">
              {prompts.map((s) => (
                <button key={s} onClick={() => send(s)} className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-700 hover:border-brand-300 hover:bg-brand-50">{s}</button>
              ))}
            </div>
          </div>
        )}
        {turns.map((t, i) => (
          <div key={i} className={cn("flex", t.role === "user" && "justify-end")}>
            <div className={cn("max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed",
              t.role === "user" ? "rounded-br-md bg-brand-600 text-white" : "rounded-bl-md bg-slate-100 text-slate-800")}>
              {t.role === "assistant" ? <Markdownish text={t.text || "…"} /> : t.text}
              {t.role === "assistant" && t.text && !busy && (
                <div className="mt-3 flex items-center gap-2 border-t border-slate-200 pt-2 text-xs text-slate-500">
                  Helpful?
                  <button className="rounded px-1.5 py-0.5 hover:bg-white" aria-label="Helpful">👍</button>
                  <button className="rounded px-1.5 py-0.5 hover:bg-white" aria-label="Not helpful">👎</button>
                </div>
              )}
            </div>
          </div>
        ))}
        <div ref={endRef} />
      </div>

      <form className="border-t border-slate-200 p-3" onSubmit={(e) => { e.preventDefault(); send(); }}>
        <div className="flex gap-2">
          <input value={input} onChange={(e) => setInput(e.target.value)} disabled={busy}
            placeholder={`Describe the problem with your ${applianceName.toLowerCase()}, e.g. noise, leak or error code`}
            className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20" />
          <Button type="submit" disabled={busy || !input.trim()} aria-label="Send"><Icon name="send" className="size-4" /></Button>
        </div>
        <p className="mt-2 text-[11px] text-slate-400">{chatsLeft} of 5 new chats left today · Replies in English, Sinhala or Tamil</p>
      </form>
    </div>
  );
}

/** Tiny renderer for **bold**, *italic*, bullets and numbered lines. */
function Markdownish({ text }: { text: string }) {
  const inline = (s: string) =>
    s.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g).map((p, i) =>
      p.startsWith("**") ? <strong key={i}>{p.slice(2, -2)}</strong> : p.startsWith("*") && p.length > 2 ? <em key={i}>{p.slice(1, -1)}</em> : p);
  return (
    <div className="space-y-1.5">
      {text.split("\n").map((line, i) => {
        if (!line.trim()) return null;
        if (/^- /.test(line)) return <p key={i} className="pl-4 -indent-3">• {inline(line.slice(2))}</p>;
        if (/^\d+\. /.test(line)) return <p key={i} className="pl-4 -indent-4">{inline(line)}</p>;
        return <p key={i}>{inline(line)}</p>;
      })}
    </div>
  );
}
