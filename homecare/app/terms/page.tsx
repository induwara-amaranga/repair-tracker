import { Prose } from "@/components/site-chrome";
import { CONTACT_EMAIL, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Terms | Repair Tracker",
  description: "The terms for using Repair Tracker, its repair guides, AI assistant and parts search.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <Prose title="Terms" updated="23 December 2026">
      <h2>Repair information</h2>
      <p>The guides and AI answers are general information, not professional advice. They can be incomplete or wrong. Follow your appliance&apos;s manual, switch off and unplug before touching an appliance, and use a qualified technician for electrical internals, refrigerant, gas and house wiring.</p>
      <h2>Parts and shops</h2>
      <p>Shops write their own listings. Repair Tracker does not sell parts and is not part of any sale between you and a shop. Check the ratings and fit before you buy.</p>
      <h2>Your account</h2>
      <ul>
        <li>Only add information and photos you are allowed to share.</li>
        <li>Don&apos;t misuse the service, try to get around its limits, or post false listings.</li>
        <li>We may remove content or accounts that break these terms.</li>
      </ul>
      <h2>Free features</h2>
      <p>The AI features are free with daily limits. Limits and features may change.</p>
      {CONTACT_EMAIL && <><h2>Contact</h2><p><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></p></>}
    </Prose>
  );
}
