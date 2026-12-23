import { Prose } from "@/components/site-chrome";
import { CONTACT_EMAIL, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Privacy | Repair Tracker",
  description: "What Repair Tracker stores, which services process it, and what happens when you use the AI assistant without an account.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <Prose title="Privacy" updated="23 December 2026">
      <p>This page describes what the site stores and who processes it.</p>
      <h2>If you use the AI without an account</h2>
      <ul>
        <li>What you type about your appliance is sent to Anthropic, whose Claude model writes the answer. Please don&apos;t include personal details.</li>
        <li>We don&apos;t store your messages. The conversation is held in your browser.</li>
        <li>To apply the daily free limit, we store a coded value made from your network address and the date, with the time and cost of the request. The address itself is not stored.</li>
        <li>If you choose to save a result, it is kept in your browser until you sign in.</li>
      </ul>
      <h2>If you create an account</h2>
      <ul>
        <li>We store your email address and whatever you add: name, phone number, country, town, homes and rooms, appliances, photos, receipts, maintenance, repairs, costs and AI chats.</li>
        <li>Your country and time zone are first guessed from your network connection and saved with your home, so amounts and dates are right. You can change them in Settings.</li>
        <li>If you put your home on the map, we save the place rounded to about 1 km. Otherwise maps open near a rough guess of your network&apos;s location, which we don&apos;t store.</li>
        <li>People you share a home with can see that home&apos;s records.</li>
        <li>Part requests you post, including the photo, town and your place on the map rounded to about 11 km, can be seen by shops so they can reply.</li>
        <li>If you register a shop, its name, phone, WhatsApp number, address and location are public.</li>
        <li>When you use the AI, details of the appliance and your message are sent to Anthropic. Your name, phone number and address are not added.</li>
      </ul>
      <h2>Pro waitlist</h2>
      <p>If you join, we store your email address and which feature you were using, so we can tell you when Pro is available.</p>
      <h2>Services we use</h2>
      <ul>
        <li>Supabase: database, sign-in and file storage</li>
        <li>Vercel: website hosting</li>
        <li>Anthropic: AI answers</li>
        <li>Resend: email</li>
        <li>OpenStreetMap: map images, loaded by your browser when you open a map</li>
      </ul>
      <h2>Cookies</h2>
      <p>We use cookies only to keep you signed in. There are no advertising or analytics cookies.</p>
      {CONTACT_EMAIL && <><h2>Your data</h2><p>To get a copy of your data, correct it or have your account deleted, email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p></>}
    </Prose>
  );
}
