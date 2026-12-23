import type { Guide } from "./types";

const LG_OE = { name: "LG US: OE drain error on front-load washers", url: "https://www.lg.com/us/support/help-library/oe-error-code-front-load-washer-CT10000010-1337714738535" };
const LG_MANUAL = { name: "LG WM4080 owner's manual (PDF)", url: "https://media.us.lg.com/m/12df7154cf356724/original/WM4080_2023_Owners-Manual_Washer_Eng.pdf" };
const SAMSUNG_UK = { name: "Samsung UK: washing machine not spinning", url: "https://www.samsung.com/uk/support/home-appliances/what-to-do-if-your-washing-machine-is-not-spinning/" };
const SAMSUNG_US = { name: "Samsung US: washer not spinning or draining", url: "https://www.samsung.com/us/support/troubleshoot/TSG10003485/" };
const WHIRLPOOL = { name: "Whirlpool: washer not draining or spinning", url: "https://producthelp.whirlpool.com/Laundry/Washers/Product_Info/Washer_Product_Assistance/Washer_Not_Draining_or_Spinning%3F_Troubleshooting_Guide" };

export const washingMachineGuides: Guide[] = [
  {
    slug: "washing-machine-not-draining", kind: "fix", category: "washing_machine", updated: "2026-12-23",
    short: "Washing machine not draining",
    title: "Washing machine not draining: what to check before you call anyone",
    seoTitle: "Washing Machine Not Draining? 5 Safe Checks in Order",
    description: "Water left in the drum? Check the hose, filter, suds and drain height in order, use the 15-second pump test, and know when it is a technician's job.",
    answer: "Most often the drain hose is kinked or blocked, or the drain pump filter is clogged [1]. Check the hose first, then the filter if your machine has one you can reach. If you hear no hum from the pump at the start of a spin-only cycle, the pump itself needs a technician [1].",
    danger: ["There is water on the floor near the plug, socket or an extension lead. Switch off at the breaker, not at the machine.", "You smell burning, or the breaker trips again after you reset it."],
    causes: [
      { name: "Kinked, crushed or blocked drain hose", why: "This often happens after the machine has been pushed back against the wall. LG names it as one of the two main causes of its drain error [1].", who: "you" },
      { name: "Clogged drain pump filter", why: "Coins, hair, tissue and lint collect here. Only some machines have a filter you can reach, and Samsung's filter step is for front-loaders only [1][2].", who: "you" },
      { name: "Too many suds", why: "The pump draws in air instead of water, which can set off the same error [1].", who: "you" },
      { name: "Drain hose fitted wrongly", why: "The hose can be too high, or pushed too far into the drainpipe. A new sink connection can also have its blanking cap left in [3][4].", who: "you" },
      { name: "Failed drain pump", why: "Suspect this if there is no hum when the machine should be draining [1].", who: "technician" },
    ],
    checks: [
      { title: "Look behind the machine", text: "Straighten any kink and make sure the hose is not crushed or blocked [1]." },
      { title: "Do the 15-second pump test", text: "Run a spin-only cycle and listen. A hum in roughly the first 15 seconds means the pump motor is running [1]. A hum with no water moving points to a blockage. Silence points to the pump." },
      { title: "Clean the filter, if yours has one", text: "Switch off, unplug and let hot water cool. Drain the leftover water through the small hose into a shallow pan, unscrew the filter slowly, clean it with a soft brush and warm water, and refit it firmly [1]." },
      { title: "Deal with suds", text: "Run a tub-clean cycle and use less detergent next time [1]." },
      { title: "Check the drain height", text: "Whirlpool allows a standpipe between 76 cm (30 in) and 244 cm (96 in), and says never to tape or seal the hose into it [4]. Other brands differ, so use the figure in your own manual." },
    ],
    parts: [
      { name: "Drain hose", match: "Appliance model number, length and end fittings." },
      { name: "Filter or cap", match: "Appliance model number. A worn seal leaks." },
      { name: "Drain pump", match: "Appliance model number, plus the voltage and frequency on the label: 120 V 60 Hz and 230 V 50 Hz pumps are not interchangeable." },
    ],
    technician: ["There is no hum during the pump test [1].", "The error comes back after you have cleaned the filter [1].", "The pump hums but water still does not move after the hose and filter are clear."],
    faq: [
      { q: "Why does my washing machine drain slowly without an error code?", a: "Samsung says a machine that drains too slowly may show no code at all [3]. Do the same hose and filter checks." },
      { q: "Why won't it spin either?", a: "The machine tries to drain before it spins. If it can't drain, it never reaches the spin step [2]." },
    ],
    sources: [LG_OE, SAMSUNG_US, SAMSUNG_UK, WHIRLPOOL],
    related: ["washing-machine-not-spinning", "washing-machine-maintenance-schedule", "twin-tub-not-draining-or-humming"],
  },
  {
    slug: "washing-machine-not-spinning", kind: "fix", category: "washing_machine", updated: "2026-12-23",
    short: "Washing machine not spinning",
    title: "Washing machine not spinning, or humming while the drum stays still",
    seoTitle: "Washing Machine Not Spinning or Just Humming? What to Check",
    description: "Clothes soaking wet, or the motor hums and the drum stays still? Start with the load and the drain, then use one empty cycle to tell a simple fix from a repair.",
    answer: "If the drum turns but won't spin properly, an unbalanced load is the most likely cause, according to Samsung [1]. Spread the load, check that the machine can drain, and try again. If the drum never turns at all, or the motor only hums, stop using it: that usually needs a technician [1].",
    danger: ["The motor hums and the drum does not move. Switch off at once so the motor does not overheat.", "You smell burning or see smoke. Switch off at the breaker."],
    causes: [
      { name: "Unbalanced load", why: "One heavy item, or a very small load, can stop the machine from reaching full speed [1][3].", who: "you" },
      { name: "It can't drain", why: "The machine drains before it spins. If water stays in, the spin never starts [2].", who: "you" },
      { name: "Door or lid not closed, or a gentle cycle", why: "Some cycles spin slowly on purpose [4].", who: "you" },
      { name: "Too much washing or detergent", why: "Overloading can make the belt slip on older machines [1]. Too many suds also stop the spin [4].", who: "you" },
      { name: "Belt, bearing, motor or motor capacitor", why: "These are possible reasons for a motor that hums while the drum stays still. We found no manufacturer page that ranks them, so a technician has to test for it.", who: "technician" },
    ],
    checks: [
      { title: "Fix the load", text: "Untangle sheets, spread items evenly, and add a towel or two to a very small load [2]." },
      { title: "Choose a normal spin", text: "Close the door fully and pick a cycle with a normal spin speed [2]." },
      { title: "Make sure it drains", text: "If water is left in the drum, follow the draining guide first." },
      { title: "Check that it stands level", text: "All four feet should sit firmly on the floor [2]." },
      { title: "Unplug, empty it and turn the drum by hand", text: "It should turn freely. If it is stuck, it may have seized [1]." },
      { title: "Run a short empty cycle without detergent", text: "Watch the drum. If it never turns during wash or spin, Samsung says you will likely need an engineer [1]." },
    ],
    sections: [{
      heading: "What common codes mean",
      table: { head: ["Code", "Brand", "Meaning"], rows: [
        ["UE", "LG", "The load is unbalanced [3]"],
        ["Ur", "Samsung", "The washer is rebalancing. This is not a fault in itself [5]"],
        ["5C", "Samsung", "Drain fault: check the hose and filter [1]"],
        ["3C, 3E, 3E1 to 3E4", "Samsung", "Motor fault. Restart once, then call service if it stays [1]"],
      ] },
    }],
    parts: [
      { name: "Drive belt", match: "Appliance model number, or the code printed on the old belt." },
      { name: "Motor capacitor", match: "Only some machines have one. Same µF, same or higher voltage. Ask a technician to test and fit it." },
      { name: "Drain pump", match: "Appliance model number, voltage and frequency." },
    ],
    technician: ["The drum does not turn at all in an empty cycle [1].", "A motor code returns after a restart [1].", "The motor hums, the drum is stuck, or something grinds.", "LG warns that some internal parts are not grounded and can give a shock during servicing [3], so leave the covers on."],
    faq: [
      { q: "Is it safe to keep trying the spin cycle?", a: "Try once more after fixing the load. If the motor hums and nothing moves, stop, because a stalled motor heats up quickly." },
      { q: "My machine has two separate tubs. Is this the same?", a: "No. A twin-tub has its own spin motor, lid switch and brake. Use the twin-tub guide instead." },
    ],
    sources: [SAMSUNG_UK, SAMSUNG_US, LG_MANUAL, WHIRLPOOL, { name: "Samsung Latin America: washer does not spin at all", url: "https://www.samsung.com/latin_en/support/home-appliances/samsung-washing-machine-does-not-spin-at-all/" }],
    related: ["washing-machine-not-draining", "twin-tub-spinner-not-working", "how-to-match-a-capacitor"],
  },
  {
    slug: "washing-machine-maintenance-schedule", kind: "care", category: "washing_machine", updated: "2026-12-23",
    short: "Washing machine maintenance schedule",
    title: "Washing machine maintenance schedule: weekly, monthly and yearly tasks",
    seoTitle: "Washing Machine Maintenance Schedule: What to Do and When",
    description: "How often to clean the filter, drum, seal and drawer, and when to replace the hoses, with the intervals LG and Samsung publish side by side.",
    answer: "Wipe the door seal dry on wash days, clean the drain filter and run a drum-clean cycle about once a month, and replace the water hoses every five years [1][2][3]. Your own manual comes first, because brands give different intervals for the filter.",
    sections: [
      { heading: "The schedule", table: { head: ["Task", "How often", "Notes"], rows: [
        ["Wipe the door seal dry", "Every wash day", "Give it a proper clean once a month [2]"],
        ["Run a tub-clean cycle", "Every month", "For a musty smell, LG says weekly for three weeks [1]"],
        ["Clean the detergent drawer", "Once or twice a month", "Pull it out and rinse it [1]"],
        ["Clean the drain pump filter", "Every month to every 3 months", "LG US says at least monthly. Samsung US says about monthly or every 40 washes. LG UK says at least every 3 months [2][3][4]"],
        ["Check the water hoses", "Every 6 months", "Our suggestion. LG says to check them periodically"],
        ["Replace the water hoses", "Every 5 years", "LG's interval [1]"],
      ] } },
      { heading: "How to clean the filter safely", paragraphs: ["Switch off, unplug and let hot water cool. Put a shallow pan under the filter, drain the water through the small hose if there is one, then unscrew the filter slowly. Rinse it, refit it firmly and check for drips on the next wash."] },
      { heading: "When to do it more often", list: ["You wash pet bedding or very linty fabrics.", "You have hard water. Follow your manual's advice on descaling.", "The machine smells musty, or washes mostly at low temperatures."] },
    ],
    technician: ["Water drips from a hose joint after you have tightened it by hand.", "The machine moves across the floor even when it is level.", "You hear a new grinding or rumbling noise in the spin."],
    faq: [
      { q: "Do top-loaders have a drain filter?", a: "Many do not have one you can reach. Samsung's filter step is for front-loaders only [3]. Check your manual for a lint filter instead." },
      { q: "Should I leave the door open?", a: "Leaving it slightly open lets the seal and drum dry. Keep it closed if small children or pets could climb in." },
    ],
    sources: [LG_MANUAL, { name: "LG US: front-load washer maintenance", url: "https://www.lg.com/us/support/help-library/lg-front-load-washer-maintenance-CT00000305-1400786418920" }, SAMSUNG_US, { name: "LG UK: how to clean your washing machine filter", url: "https://www.lg.com/uk/lg-experience/helpful-hints/how-to-clean-your-washing-machine-filter/" }],
    related: ["washing-machine-not-draining", "washing-machine-not-spinning", "split-ac-maintenance-schedule"],
  },
];
