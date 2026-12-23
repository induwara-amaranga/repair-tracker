"use client";

// Landing page hero: one slide per marketing angle. Swipe, arrows, dots, and auto-advance.
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { cn } from "@/lib/format";
import { HeroArt, type HeroArtName } from "./hero-art";
import { Icon } from "./icons";
import { ButtonLink } from "./ui";

const SLIDE_MS = 5000;
const SWIPE_PX = 50;

// Landlords (angle G) and technicians (angle H) are left out until the site supports them.
const slides: { art: HeroArtName; name: string; title: string; text: string; link: { href: string; label: string } }[] = [
  {
    art: "part", name: "Find the right part",
    title: "Something broke? Find the right part and a shop that has it.",
    text: "Look up your appliance, see which replacements fit, and find nearby shops that sell them.",
    link: { href: "/parts", label: "Search parts" },
  },
  {
    art: "save", name: "Save money on repairs",
    title: "Stop spending money on repairs you could handle yourself.",
    text: "See likely causes and safe checks first, so you know which jobs are simple and which need a technician.",
    link: { href: "/ai?tab=repair", label: "Get free AI help" },
  },
  {
    art: "maintenance", name: "Maintenance reminders",
    title: "Your home needs maintenance. Remembering it all shouldn’t be your job.",
    text: "Add your appliances, get a suggested schedule, and see what is due before it becomes a repair.",
    link: { href: "/ai?tab=schedule", label: "Get a free AI schedule" },
  },
  {
    art: "costs", name: "Track repair costs",
    title: "How much has your washing machine actually cost you?",
    text: "Log parts, labour and receipts, then see what each appliance costs you over time.",
    link: { href: "/expenses", label: "Track spending" },
  },
  {
    art: "diagnose", name: "Understand the problem",
    title: "Understand the problem before paying for a repair visit.",
    text: "Describe what is happening and get possible causes, safe checks, and advice on when to call a professional.",
    link: { href: "/ai?tab=repair", label: "Try the free AI" },
  },
  {
    art: "everything", name: "Everything in one place",
    title: "Everything you need to manage your home’s repairs, in one place.",
    text: "Repair help, parts, local shops, maintenance schedules, history and costs, all together.",
    link: { href: "/appliances", label: "Add an appliance" },
  },
];

const motionQuery = "(prefers-reduced-motion: reduce)";
const subscribeMotion = (cb: () => void) => {
  const m = window.matchMedia(motionQuery);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
};

const control = "grid size-10 place-items-center rounded-full border border-slate-300 bg-white text-slate-700 shadow-sm transition hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600";

export function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false); // stopped by the visitor
  const [held, setHeld] = useState(false); // keyboard focus inside
  const reduced = useSyncExternalStore(subscribeMotion, () => window.matchMedia(motionQuery).matches, () => false);
  const start = useRef<{ x: number; y: number } | null>(null);
  const playing = !paused && !reduced;

  useEffect(() => {
    if (!playing || held) return;
    const t = setTimeout(() => setIndex((i) => (i + 1) % slides.length), SLIDE_MS);
    return () => clearTimeout(t);
  }, [index, playing, held]);

  // Changing the slide restarts the timer (see the effect above)
  const go = (i: number) => setIndex((i + slides.length) % slides.length);

  return (
    <section
      aria-roledescription="carousel" aria-label="What Repair Tracker does" className="relative overflow-hidden"
      onFocus={(e) => e.target.matches(":focus-visible") && setHeld(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setHeld(false)}
    >
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-brand-50 via-white to-white" />
      <div
        aria-live={playing ? "off" : "polite"}
        className="flex touch-pan-y transition-transform duration-700 ease-in-out motion-reduce:transition-none"
        style={{ transform: `translateX(-${index * 100}%)` }}
        onTouchStart={(e) => { start.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }; }}
        onTouchEnd={(e) => {
          if (!start.current) return;
          const dx = e.changedTouches[0].clientX - start.current.x;
          const dy = e.changedTouches[0].clientY - start.current.y;
          start.current = null;
          if (Math.abs(dx) > SWIPE_PX && Math.abs(dx) > Math.abs(dy)) go(index + (dx < 0 ? 1 : -1));
        }}
      >
        {slides.map((s, i) => {
          const Heading = i === 0 ? "h1" : "h2";
          return (
            <div key={s.art} role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${slides.length}: ${s.name}`}
              inert={i !== index} className="w-full shrink-0">
              <div className="mx-auto grid h-full max-w-6xl items-center gap-8 px-6 pb-8 pt-10 lg:grid-cols-2 lg:gap-12 lg:pt-16">
                <div>
                  <p className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-medium text-brand-800 ring-1 ring-brand-200">Now available</p>
                  <Heading className="mt-5 text-3xl font-semibold tracking-tight text-balance text-slate-900 sm:text-5xl">{s.title}</Heading>
                  <p className="mt-5 max-w-xl text-lg text-slate-600">{s.text}</p>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <ButtonLink href="/login" className="px-5 py-2.5">Create your free account <Icon name="arrowRight" className="size-4" /></ButtonLink>
                    <ButtonLink href={s.link.href} variant="secondary" className="px-5 py-2.5">{s.link.label}</ButtonLink>
                  </div>
                </div>
                <HeroArt name={s.art} className="mx-auto w-full max-w-md lg:max-w-none" />
              </div>
            </div>
          );
        })}
      </div>

      <div className="mx-auto flex max-w-6xl items-center justify-center gap-3 px-6 pb-14">
        <button type="button" aria-label="Previous slide" className={control} onClick={() => go(index - 1)}><Icon name="arrowLeft" className="size-4" /></button>
        <div className="flex items-center">
          {slides.map((s, i) => (
            <button key={s.art} type="button" aria-label={`Show slide ${i + 1}: ${s.name}`} aria-current={i === index}
              className="grid h-8 min-w-6 place-items-center rounded-full px-1 focus-visible:outline-2 focus-visible:outline-brand-600" onClick={() => go(i)}>
              <span className={cn("block h-2.5 rounded-full transition-all duration-300", i === index ? "w-7 bg-brand-600" : "w-2.5 bg-slate-300")} />
            </button>
          ))}
        </div>
        <button type="button" aria-label="Next slide" className={control} onClick={() => go(index + 1)}><Icon name="arrowRight" className="size-4" /></button>
        {!reduced && (
          <button type="button" aria-label={paused ? "Play slides" : "Pause slides"} className={control} onClick={() => setPaused(!paused)}>
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-4">
              <path d={paused ? "M8 5v14l11-7z" : "M7 5h3.5v14H7zM13.5 5H17v14h-3.5z"} />
            </svg>
          </button>
        )}
      </div>
    </section>
  );
}
