"use client";

// Single-series bar charts (no chart library).
// One series → one colour (validated series-1 blue), no legend; axis labels carry identity.
// Hover/focus shows a tooltip; a table view is always one click away.
import { useState } from "react";
import { money } from "@/lib/format";

export type Datum = { label: string; value: number; detail?: string };

function niceMax(v: number) {
  if (v <= 0) return 1;
  const pow = 10 ** Math.floor(Math.log10(v));
  const n = v / pow;
  return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10) * pow;
}
const compact = new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 });

function TableView({ data, labelHeader, currency }: { data: Datum[]; labelHeader: string; currency: string }) {
  return (
    <table className="w-full text-sm">
      <thead><tr className="border-b border-slate-200 text-left text-xs text-slate-500"><th className="py-2 font-medium">{labelHeader}</th><th className="py-2 text-right font-medium">Spent</th></tr></thead>
      <tbody>
        {data.map((d) => (
          <tr key={d.label} className="border-b border-slate-100 last:border-0">
            <td className="py-2 text-slate-700">{d.label}</td>
            <td className="py-2 text-right tabular-nums text-slate-900">{money(d.value, currency)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function ChartFrame({ title, children, table }: { title: string; children: React.ReactNode; table: React.ReactNode }) {
  const [showTable, setShowTable] = useState(false);
  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <p className="text-sm font-medium text-slate-700">{title}</p>
        <button onClick={() => setShowTable((s) => !s)} className="text-xs font-medium text-brand-700 hover:underline">
          {showTable ? "Show chart" : "Show table"}
        </button>
      </div>
      {showTable ? table : children}
    </div>
  );
}

/** Vertical columns, e.g. spending per month. */
export function ColumnChart({ title, data, currency, height = 180 }: { title: string; data: Datum[]; currency: string; height?: number }) {
  const [hover, setHover] = useState<number | null>(null);
  const max = niceMax(Math.max(...data.map((d) => d.value)));
  const ticks = [0, max / 2, max];

  return (
    <ChartFrame title={title} table={<TableView currency={currency} data={data} labelHeader="Month" />}>
      <div className="flex gap-2">
        {/* y-axis */}
        <div className="relative w-9 shrink-0 text-right text-[11px] text-viz-muted tabular-nums" style={{ height }}>
          {ticks.map((t) => (
            <span key={t} className="absolute right-0 -translate-y-1/2" style={{ top: `${100 - (t / max) * 100}%` }}>{compact.format(t)}</span>
          ))}
        </div>
        <div className="relative flex-1">
          {/* recessive grid */}
          {ticks.map((t) => (
            <div key={t} className="absolute inset-x-0 border-t border-slate-100" style={{ top: `${100 - (t / max) * 100}%` }} />
          ))}
          <div className="relative flex items-end gap-0.5" style={{ height }}>
            {data.map((d, i) => (
              <div key={d.label} className="relative flex h-full flex-1 items-end justify-center"
                onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)}
                onFocus={() => setHover(i)} onBlur={() => setHover(null)} tabIndex={0}
                aria-label={`${d.label}: ${money(d.value, currency)}`}>
                <div className="w-full max-w-8 rounded-t-[4px] bg-viz-series transition-opacity"
                  style={{ height: `${(d.value / max) * 100}%`, minHeight: d.value > 0 ? 2 : 0, opacity: hover === null || hover === i ? 1 : 0.45 }} />
                {hover === i && (
                  <div className="pointer-events-none absolute bottom-full z-10 mb-2 whitespace-nowrap rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs shadow-md">
                    <p className="text-viz-muted">{d.label}</p>
                    <p className="font-semibold text-viz-text tabular-nums">{money(d.value, currency)}</p>
                    {d.detail && <p className="text-viz-muted">{d.detail}</p>}
                  </div>
                )}
              </div>
            ))}
          </div>
          {/* x-axis labels */}
          <div className="mt-2 flex gap-0.5 border-t border-slate-300 pt-1.5">
            {data.map((d) => <span key={d.label} className="flex-1 text-center text-[11px] text-viz-muted">{d.label}</span>)}
          </div>
        </div>
      </div>
    </ChartFrame>
  );
}

/** Horizontal bars, e.g. spending per appliance (sorted, value labels at bar ends). */
export function BarList({ title, data, currency }: { title: string; data: Datum[]; currency: string }) {
  const [hover, setHover] = useState<number | null>(null);
  const sorted = [...data].sort((a, b) => b.value - a.value);
  const max = Math.max(...sorted.map((d) => d.value), 1);

  return (
    <ChartFrame title={title} table={<TableView currency={currency} data={sorted} labelHeader="Appliance" />}>
      {!sorted.length && <p className="py-6 text-center text-sm text-slate-500">No spending recorded yet.</p>}
      <ul className="space-y-2.5">
        {sorted.map((d, i) => (
          <li key={d.label} className="relative" onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)}>
            <div className="mb-1 flex justify-between text-xs">
              <span className="text-slate-700">{d.label}</span>
              <span className="font-medium text-viz-text tabular-nums">{money(d.value, currency)}</span>
            </div>
            <div className="h-2.5 rounded-r-[4px] bg-slate-100">
              <div className="h-full rounded-r-[4px] bg-viz-series transition-opacity"
                style={{ width: `${(d.value / max) * 100}%`, opacity: hover === null || hover === i ? 1 : 0.45 }} />
            </div>
            {hover === i && d.detail && (
              <div className="pointer-events-none absolute right-0 top-full z-10 mt-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-viz-muted shadow-md">
                {d.detail}
              </div>
            )}
          </li>
        ))}
      </ul>
    </ChartFrame>
  );
}
