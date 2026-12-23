import type { Guide } from "./types";

const ORIENT = { name: "Orient Electric: why a ceiling fan slows down", url: "https://orientelectric.com/blogs/fans/is-your-ceiling-fan-slowing-down-here-s-why-it-wobbles-or-loses-speed-over-time" };
const CROMPTON = { name: "Crompton: ceiling fan speed problems", url: "https://www.crompton.co.in/blogs/fans-guide/ceiling-fan-speed-problems" };
const ELECTECH = { name: "Electrical Technology: fitting a larger fan capacitor", url: "https://www.electricaltechnology.org/2026/06/install-larger-capacitor-fan.html" };
const TEMCO = { name: "Temco: run capacitor guide", url: "https://temcoindustrial.com/product-guides/capacitors/run-capacitors" };
const HUNTER = { name: "Hunter ceiling fan manual (PDF)", url: "https://image.hunterfan.com/4072-01.pdf" };
const NIST = { name: "NIST SP 960-6: Surges Happen! (PDF, 2001)", url: "https://nvlpubs.nist.gov/nistpubs/legacy/sp/nistspecialpublication960-6.pdf" };
const VGUARD = { name: "V-Guard: stabiliser questions (sells stabilisers)", url: "https://vguard.in/home/faq" };
const DAIKIN = { name: "Daikin ATXS-K operation manual (PDF)", url: "https://www.daikin.eu/content/dam/document-library/operation-manuals/ac/split/atxs-k/ATXS35-50K_3PEN363618-2C_OperationManual_English.pdf" };

export const powerGuides: Guide[] = [
  {
    slug: "ceiling-fan-running-slow", kind: "fix", category: "ceiling_fan", updated: "2026-12-23",
    short: "Ceiling fan running slow",
    title: "Ceiling fan running slow, even after a new capacitor",
    seoTitle: "Ceiling Fan Running Slow, Even After a New Capacitor?",
    description: "Why ceiling fans slow down, what to check from the floor, which capacitor values are typical on 120 V and 230 V, and what to suspect if a new capacitor didn't help.",
    answer: "Fan makers name a weak capacitor as the most common reason a ceiling fan slows down [1][2]. Dust, bent blades, worn bearings, low voltage and a faulty regulator are the others. Clean it and check the speed setting yourself, but leave the capacitor and wiring to an electrician.",
    danger: ["The fan smells hot, smokes or sparks. Switch off at the breaker.", "It wobbles strongly or has dropped lower. Keep people out from under it and don't use it."],
    causes: [
      { name: "Weak capacitor", why: "It gives the motor its turning force. As it ages, the fan slows on every speed [1].", who: "technician" },
      { name: "Dust on the blades or in the motor housing", why: "Dust adds drag, and makers list it as a cause [1].", who: "you" },
      { name: "Loose or bent blades", why: "Crompton lists damaged blades and loose screws [2].", who: "you" },
      { name: "Faulty or mismatched regulator", why: "A regulator that does not suit the fan can hold it at a low speed [2].", who: "technician" },
      { name: "Dry or worn bearings", why: "The blades feel stiff and stop quickly when you switch off [2].", who: "technician" },
      { name: "Low supply voltage", why: "If lights are dim at the same time, the supply may be the problem, not the fan.", who: "technician" },
    ],
    checks: [
      { title: "Check the obvious", text: "Set the regulator or pull chain to the top speed. See whether other fans and lights are also weak." },
      { title: "Clean it", text: "Switch off and wait until the blades stop. Use a stable step ladder and a soft cloth or brush, and don't bend the blade brackets [5]." },
      { title: "Look for wobble", text: "Watch it from the floor on top speed. Wobble points to bent blades or loose screws [1]." },
      { title: "Switch off and watch it stop", text: "A fan that stops abruptly instead of coasting may have worn bearings." },
    ],
    sections: [
      { heading: "Still slow after a new capacitor?", paragraphs: ["The capacitor may be the wrong value, or it may never have been the problem. Ask the electrician to check these in order:"], list: ["The µF printed on the new capacitor matches the old one or the fan's label.", "The fan works normally with the regulator bypassed for a test. If so, the regulator is the fault.", "The bearings turn freely.", "The voltage at the fan is normal while it runs.", "The wires went back to the right terminals. This matters on fans that use one capacitor with several values for speed control."] },
      { heading: "Typical fan capacitor values", paragraphs: ["Use these only to spot an obvious mistake. The value on the old part or the fan's label is the right one."], table: { head: ["Supply", "Typical value"], rows: [["230 V fans of 50 to 80 W", "About 2.25 to 2.5 µF [3]"], ["120 V fans", "About 4 to 6 µF [3]"]] } },
      { heading: "Will a bigger capacitor make it faster?", paragraphs: ["Don't do this. A larger value raises the motor's current and heat and can burn it out [3]. One supplier says not to deviate from the original value at all [4]. That is the safer rule."] },
    ],
    parts: [
      { name: "Capacitor", match: "Same µF, same or higher voltage rating, same number of wires [4]." },
      { name: "Regulator", match: "The fan's wattage and type. Ask the fan maker which one suits it." },
    ],
    technician: ["It is still slow after cleaning.", "It hums, smells hot or wobbles strongly.", "The regulator is hot or buzzes.", "It is a BLDC (energy-saving) fan. These use an electronic controller, so ask the maker's service centre."],
    faq: [{ q: "Why does my fan only work on high speed?", a: "On many fans this points to the regulator or to a multi-value capacitor where one section has failed. An electrician can test both." }],
    sources: [ORIENT, CROMPTON, ELECTECH, TEMCO, HUNTER],
    related: ["how-to-match-a-capacitor", "surge-protector-vs-voltage-stabiliser"],
  },
  {
    slug: "surge-protector-vs-voltage-stabiliser", kind: "know", updated: "2026-12-23",
    short: "Surge protector or voltage stabiliser?",
    title: "Surge protector, voltage stabiliser or delay timer: which one does your appliance need?",
    seoTitle: "Surge Protector vs Voltage Stabiliser vs Delay Timer",
    description: "Three devices that solve three different power problems. See what each one does, what it can't do, and what to do after a surge damages an appliance.",
    answer: "They fix different problems. A surge protector handles very short spikes. A voltage stabiliser (also called an AVR) handles voltage that stays too high or too low. A delay timer stops a fridge or AC compressor from restarting too soon after a power cut. None of them replaces the others.",
    sections: [
      { heading: "Which one do you need?", table: { head: ["Your problem", "What helps", "What it won't do"], rows: [
        ["Storms and sudden spikes", "Surge protector", "It can't fix high voltage that lasts. NIST says that causes most of the rare catastrophic failures of surge protectors [1]"],
        ["Lights often dim or too bright, voltage stays wrong", "Voltage stabiliser (AVR)", "It is not a lightning protector unless it says so"],
        ["Frequent power cuts, fridge or AC restarts at once", "Delay timer", "It doesn't correct the voltage"],
        ["Computer or router shuts down in short dips", "UPS", "Not meant for large motors such as pumps"],
      ] } },
      { heading: "How each one works", list: ["Surge protector: it sends the spike safely to ground [1]. That means it needs a properly earthed socket.", "Voltage stabiliser: it steps the voltage up or down into a safe range, and most cut the power if it goes too far [2].", "Delay timer: it waits, usually 2 to 4 minutes, before power returns to the compressor [2]. Many ACs already do this. Daikin's manual describes a wait of about 3 minutes [3]."] },
      { heading: "What to check before you buy", list: ["Surge protectors wear out. Some then cut the power, while others keep supplying it with no protection. Check what the indicator light means [1].", "For a stabiliser, V-Guard suggests adding up the load, adding 20 to 25%, and allowing for the starting current of motors [2].", "Match your country's supply: 120 V 60 Hz or 230 V 50 Hz.", "Equipment also joined to an aerial, phone or data line needs protection on that line too [1].", "A direct or very close lightning strike can still cause damage. Unplugging early is safer [1]."] },
      { heading: "After a surge or power cut", list: ["Unplug anything that smells burnt, is hot, buzzes or trips the breaker. Don't keep resetting it.", "Leave one light on so you know when power is back. Wait a few minutes, then switch things on one at a time [4].", "Write down the date and time, take photos, and keep the item and receipts.", "Ask your insurer and your electricity supplier about a claim before you pay for repairs. Not every claim is accepted [5].", "A supplier may want a report from a qualified technician that states the cause of the damage. One Australian network asks for this [6]."] },
      { heading: "When it's not a job for a gadget", paragraphs: ["If lights turn very bright or very dim in several rooms, switch off at the main switch and call your electricity supplier or an electrician. That can be a dangerous wiring fault."] },
    ],
    technician: ["You want a whole-house surge protector. NIST says it generally needs an electrician [1].", "Your sockets have no earth, or you are not sure.", "The voltage is often wrong. Your supplier should check it."],
    faq: [
      { q: "Does every fridge need a stabiliser?", a: "Companies that sell them say so. A neutral way to decide is to compare the voltage range on your fridge's label with the voltage you really get." },
      { q: "Can a short dip damage my appliances?", a: "NIST says brief dips are unlikely to damage most appliances, though they can reset clocks and crash computers [1]. Voltage that stays low is a bigger problem for motors." },
    ],
    sources: [NIST, VGUARD, DAIKIN, { name: "Illinois Extension: power outage safety", url: "https://extension.illinois.edu/energy/power-outage-safety" }, { name: "Ausgrid: power surges", url: "https://www.ausgrid.com.au/safety/safety-at-home/power-surges" }, { name: "Jemena: appliance damage claims", url: "https://www.jemena.com.au/help-support/Appliance-Damage" }],
    related: ["fridge-after-power-cut-low-voltage", "how-to-match-a-capacitor"],
  },
  {
    slug: "how-to-match-a-capacitor", kind: "know", updated: "2026-12-23",
    short: "How to match a motor capacitor",
    title: "Can I use a different capacitor? How to match µF, voltage and type",
    seoTitle: "Can I Use a Different µF Capacitor? How to Match One",
    description: "35 µF instead of 40 µF, 450 V instead of 370 V, CBB60 or CBB65? How to read a motor run capacitor's label, what must match exactly, and why advice online conflicts.",
    answer: "Match the µF exactly. Use the same or a higher AC voltage, never lower. The type (run or start), the 50/60 Hz marking, the size and the terminals must fit too [1][2]. The ±5% on the label is how accurately the part was made. It is not permission to buy a different size.",
    danger: ["A capacitor can store enough energy to hurt you even when the appliance is unplugged [3]. Have a technician test, discharge, remove and fit it.", "The case is bulging, leaking or burnt. Stop using the appliance."],
    sections: [
      { heading: "Quick answers", table: { head: ["Swap", "OK?", "Why"], rows: [
        ["Same µF, higher voltage (370 V to 450 V)", "Yes, if the type and size fit", "Sources agree that a higher voltage rating is fine [1][2]"],
        ["Same µF, lower voltage (450 V to 370 V)", "No", "Using 370 V in place of 440 V dramatically shortens its life [2]"],
        ["Different µF (35 to 40, or 10 to 12)", "No, unless the motor's maker approves it", "The value sets how the motor runs [2]"],
        ["Start capacitor instead of a run capacitor", "Never", "It is not made to stay switched on [3]"],
        ["MFD instead of µF", "Yes", "They mean the same: microfarads"],
      ] } },
      { heading: "How to read the label", table: { head: ["Marking", "Meaning"], rows: [
        ["µF, uF or MFD", "Capacitance. This must match"],
        ["±5%, ±6%, ±10%", "How far the part may be from its printed value when new"],
        ["370 V, 440 V, 450 V~", "Rated AC voltage. The same or higher"],
        ["50/60 Hz", "The capacitor suits both mains frequencies. It does not mean the motor needs the same µF on both"],
        ["Class A, B, C, D", "Design life: 30,000, 10,000, 3,000 or 1,000 hours [4]"],
        ["35/5 µF", "Two capacitors in one case"],
      ] } },
      { heading: "Why advice online conflicts", paragraphs: ["People mix up three different things:"], list: ["Making: a new 20 µF ±5% part may measure anywhere from 19 to 21 µF.", "Wear: how far a used part can drift before it should be replaced. Ferguson says about 6% below its rating [5].", "Swapping: whether you may fit a different printed value. A US state training page says run capacitors need an exact match, and gives leeway only for start capacitors [1]."] },
      { heading: "Capacitors with 3, 4 or 5 wires", paragraphs: ["Many twin-tub washing machines and multi-speed fans use one case with two or more values, such as 10+5 µF. Every value must match, and so must the number of wires. Wire colours are not standard between brands, so photograph the label and the connections, and let a technician connect it."] },
      { heading: "What about CBB60, CBB61 and CBB65?", paragraphs: ["Sellers commonly use CBB60 for pumps and washing machines, CBB61 for fans and CBB65 for air conditioners. We found no manufacturer or standards source that defines all three. Treat the code as a hint about shape and use. It does not replace the µF and voltage."] },
    ],
    technician: ["Always, for testing, discharging, removing or fitting a capacitor.", "The motor hums without turning.", "The new capacitor fails again. Something else is wrong."],
    faq: [
      { q: "Can I replace a 35 µF capacitor with 40 µF?", a: "Not without the maker's approval. In an air conditioner, too high a value still runs but strains the compressor, and too low a value may stop it from starting [5]." },
      { q: "Can I use 450 V instead of 250 V?", a: "In rating terms, yes, if the µF, type and frequency marking match. The case may be bigger, so check that it fits firmly. A loose one can move and short out [3]." },
      { q: "The exact µF is not in stock. What now?", a: "Ask the appliance or motor maker, not the shop, which value they approve." },
    ],
    sources: [
      { name: "Louisiana state energy office: motor capacitor training page", url: "https://denr.louisiana.gov/assets/TAD/education/ECEP/hvac/d/d.htm" },
      { name: "Temco: motor capacitor questions", url: "https://temcoindustrial.com/product-guides/capacitors/motor-capacitor-faq" },
      { name: "Alabama Extension ANR-2784: start and run capacitors (PDF)", url: "https://www.aces.edu/wp-content/uploads/2021/07/ANR-2784_StartRunCapacitiesElectricMotors_070621L-G.pdf" },
      { name: "Ducati Energia motor run capacitor data sheet (PDF)", url: "https://static.rapidonline.com/pdf/10-2936.pdf" },
      { name: "Ferguson: AC capacitor guide", url: "https://www.ferguson.com/content/ideas-and-learning-center/trade-talk/ac-capacitor-guide/" },
    ],
    related: ["water-pump-capacitor-size", "ceiling-fan-running-slow", "twin-tub-spinner-not-working"],
  },
];
