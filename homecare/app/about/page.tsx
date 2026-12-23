import Link from "next/link";
import { Prose } from "@/components/site-chrome";
import { CONTACT_EMAIL, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "About Repair Tracker",
  description: "What Repair Tracker does, how the repair guides are written and checked, and what the AI assistant can and can't do.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <Prose title="About Repair Tracker">
      <p>Repair Tracker helps people look after the appliances in their home: work out what is wrong, plan the upkeep, find the right part, and keep a record of what each repair cost.</p>
      <h2>How the guides are written</h2>
      <ul>
        <li>Each guide is prepared with AI help from manufacturer support pages, safety bodies and other published sources, which are listed at the bottom of the page.</li>
        <li>The date at the top is the last time the guide was checked against those sources.</li>
        <li>The guides have not been reviewed by a qualified technician. Your appliance&apos;s manual always comes first.</li>
        <li>We leave out do-it-yourself steps for work that can seriously hurt you: opening covers to reach mains wiring, capacitors, refrigerant, gas and fixed house wiring.</li>
      </ul>
      <h2>What the AI assistant does</h2>
      <p>The <Link href="/ai">free AI assistant</Link> suggests likely causes, safe checks and maintenance tasks from what you type. It can&apos;t see or test your appliance and it can be wrong, so treat its answers as a starting point.</p>
      {CONTACT_EMAIL && <><h2>Contact</h2><p>Found a mistake in a guide? Email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p></>}
    </Prose>
  );
}
