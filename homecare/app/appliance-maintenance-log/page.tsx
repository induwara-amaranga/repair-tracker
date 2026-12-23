import Link from "next/link";
import { PrintButton } from "@/components/print-button";
import { Breadcrumbs } from "@/components/json-ld";
import { PublicPage } from "@/components/site-chrome";
import { ButtonLink } from "@/components/ui";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Free Printable Appliance Maintenance Log (Print or Spreadsheet)",
  description: "A free appliance maintenance and repair log for homes and rentals. Print it on A4 or Letter, or download the spreadsheet. No sign-up.",
  path: "/appliance-maintenance-log",
});

const cols = ["Date", "Work done", "Parts used", "Cost", "Done by", "Next due"];
const details = ["Appliance", "Brand and model", "Serial number", "Bought on", "Warranty until", "Room or property"];

export default function LogPage() {
  return (
    <PublicPage>
      <Breadcrumbs name="Printable maintenance log" path="/appliance-maintenance-log" />
      <div className="mx-auto max-w-4xl px-6 pb-20 pt-8 print:max-w-none print:p-0">
        <div className="print:hidden">
          <h1 className="text-3xl font-semibold tracking-tight text-balance text-slate-900 sm:text-4xl">Free printable appliance maintenance log</h1>
          <p className="mt-3 text-lg text-slate-600">Use one sheet per appliance. Write down every service, repair and part, so you have proof for warranty claims and know what each appliance really costs.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <PrintButton>Print the log</PrintButton>
            <a href="/downloads/appliance-maintenance-log.csv" download className="inline-flex items-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50">Download spreadsheet (CSV)</a>
          </div>
          <p className="mt-3 text-sm text-slate-500">Fits A4 and Letter. To get a PDF, choose “Save as PDF” in the print window. The spreadsheet opens in Excel and Google Sheets.</p>
        </div>

        <div className="mt-8 rounded-xl border border-slate-200 p-5 print:mt-0 print:border-0 print:p-0">
          <p className="text-lg font-semibold text-slate-900">Appliance maintenance log</p>
          <dl className="mt-4 grid gap-x-6 gap-y-4 sm:grid-cols-2 print:grid-cols-2">
            {details.map((d) => <div key={d} className="flex items-end gap-2 text-sm"><dt className="whitespace-nowrap text-slate-600">{d}</dt><dd className="h-5 flex-1 border-b border-slate-400" /></div>)}
          </dl>
          <div className="mt-6 overflow-x-auto print:overflow-visible">
            <table className="w-full border-collapse text-left text-sm">
              <thead><tr>{cols.map((c) => <th key={c} scope="col" className="whitespace-nowrap border border-slate-400 bg-slate-50 px-2 py-1.5">{c}</th>)}</tr></thead>
              <tbody>{Array.from({ length: 14 }, (_, i) => <tr key={i}>{cols.map((c) => <td key={c} className={`h-10 border border-slate-400 ${c === "Work done" ? "w-2/5" : ""}`} />)}</tr>)}</tbody>
            </table>
          </div>
          <p className="mt-2 hidden text-xs print:block">repairtracker.southsft.com/appliance-maintenance-log</p>
        </div>

        <section className="mt-12 leading-relaxed text-slate-700 print:hidden">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900">What to write down</h2>
          <ul className="mt-3 list-disc space-y-1.5 pl-6">
            <li><strong>Model and serial number</strong> from the rating label. You need both to order parts or claim on a warranty.</li>
            <li><strong>Ratings of any part you replace</strong>, such as the µF and voltage printed on a capacitor.</li>
            <li><strong>Who did the work and what they charged</strong>, with the receipt kept alongside.</li>
            <li><strong>When the next job is due.</strong> The <Link href="/maintenance-schedule" className="text-brand-700 underline">schedule generator</Link> suggests how often.</li>
          </ul>
          <h2 className="mt-10 text-2xl font-semibold tracking-tight text-slate-900">For landlords</h2>
          <p className="mt-3">Keep one sheet per appliance per property and note who reported the fault and when. Rules on what records you must keep differ by country, so check yours.</p>
          <div className="mt-10 rounded-xl bg-brand-50 p-5">
            <p className="font-semibold text-slate-900">Prefer not to use paper?</p>
            <p className="mt-1">Repair Tracker keeps the same record online and adds up the costs for you, free.</p>
            <ButtonLink href="/login" className="mt-4">Start a free online log</ButtonLink>
          </div>
        </section>
      </div>
    </PublicPage>
  );
}
