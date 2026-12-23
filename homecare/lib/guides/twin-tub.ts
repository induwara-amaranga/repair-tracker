import type { Guide } from "./types";

const PUCWM = { name: "PUCWM22 twin-tub washer manual (PDF)", url: "https://pdf.lowes.com/productdocuments/d2b16628-59a3-49ed-a002-58e08ca74e5b/42182230.pdf" };
const MIDEA = { name: "Midea MSW-9008P twin-tub manual (PDF)", url: "https://www.midea.com/content/dam/midea-aem/my/laundry/semi-auto/9-0kg-semi-auto-washing-machine-msw-9008p/pdf1.pdf" };
const SAMSUNG = { name: "Samsung Newsroom India: draining a semi-automatic washing machine", url: "https://news.samsung.com/in/diy-how-to-resolve-water-draining-issue-in-your-samsung-semi-automatic-washing-machine" };
const ALABAMA = { name: "Alabama Extension ANR-2784: start and run capacitors (PDF)", url: "https://www.aces.edu/wp-content/uploads/2021/07/ANR-2784_StartRunCapacitiesElectricMotors_070621L-G.pdf" };

export const twinTubGuides: Guide[] = [
  {
    slug: "twin-tub-spinner-not-working", kind: "fix", category: "washing_machine", updated: "2026-12-23",
    short: "Twin-tub spinner not working",
    title: "Twin-tub washing machine: spinner (dryer side) not working but the wash side is fine",
    seoTitle: "Twin Tub Spinner Not Working but Wash Works? What to Check",
    description: "Semi-automatic washing machine dryer not spinning, or only humming? What silence, a hum or a thump tells you, the safe checks to do first, and when to stop.",
    answer: "A twin-tub has separate motors for washing and spinning [1], so the wash side can work perfectly while the spin side is dead. First check that the spin timer is on, both spin lids are fully closed, and the load is small and even [1]. If it only hums, switch it off: a jam, the brake, the capacitor or the motor needs a technician.",
    danger: ["The spin side hums but the tub does not turn. Switch it off at once, because a stalled motor overheats.", "The spin tub keeps turning after you open the lid. Never reach in until it has fully stopped [1].", "You smell burning, see smoke, or the breaker trips."],
    causes: [
      { name: "Timer at zero, or a lid not fully closed", why: "The spinner needs its timer set and both the inner cover and outer lid shut [1].", who: "you" },
      { name: "Too much washing, or an uneven load", why: "The spin tub holds far less than the wash tub. One Midea model washes 9 kg but spins only 4.6 kg [2].", who: "you" },
      { name: "Clothing caught beside the spin tub", why: "Small items slip into the gap between the spin basket and the outer tub [3].", who: "you" },
      { name: "Brake not releasing", why: "Opening the lid puts a brake on the spin tub [1]. If the brake sticks, the motor strains against it.", who: "technician" },
      { name: "Failed lid switch or timer", why: "Likely when the wash side works, the lids are shut and the spin side is completely silent.", who: "technician" },
      { name: "Weak spin capacitor or faulty motor", why: "A motor that hums but does not turn, or turns slowly, can have a bad capacitor [4]. You can't tell this from a stuck brake by ear.", who: "technician" },
    ],
    checks: [
      { title: "Set the timer and close both lids", text: "Put the inner spin cover flat on top of the clothes, close the inner cover and the outer lid, then turn the spin timer [1][2]." },
      { title: "Try a small, even load", text: "Spin a full wash in two batches. Put small items in first and spread them evenly [1]. Don't spin waterproof items [2]." },
      { title: "Look for trapped clothing", text: "Unplug the machine, then look into the gap around the spin basket [3]. Remove only what you can reach easily from above." },
      { title: "Check the floor and the power", text: "The machine should stand flat and firm. Midea says it works normally within 10% of its rated voltage [2], so dim lights are a clue." },
      { title: "Try it once, empty", text: "Listen for silence, a hum or a thump, then use the table below. If it hums, don't keep trying." },
    ],
    sections: [
      { heading: "What the sound tells you", paragraphs: ["This table is our reasoning from how the machine works. It is a guide for talking to a technician, not a diagnosis."], table: { head: ["What you hear", "What to suspect"], rows: [
        ["Nothing at all", "Timer, lid switch, wiring, or the motor's heat cut-out"],
        ["A hum, but no movement", "Trapped clothing, a stuck brake, the capacitor or the motor. Switch off"],
        ["It starts, then thumps or shakes", "An uneven load, or the machine is not level"],
        ["It spins slowly and never gets fast", "Too much load, a dragging brake, low voltage or a weak capacitor"],
      ] } },
      { heading: "Don't try these", list: ["Don't push the tub by hand to help it start.", "Don't bypass the lid switch. It protects your hands.", "Don't open the cabinet. The capacitor can give a harmful shock even when the machine is unplugged [4]."] },
    ],
    parts: [
      { name: "Spin capacitor", match: "Same µF, same or higher voltage, same frequency marking and same number of wires. See our capacitor guide." },
      { name: "Lid switch, timer or brake cable", match: "Machine model number." },
      { name: "Spin motor", match: "Voltage, frequency, watts and direction of rotation." },
    ],
    technician: ["It hums and does not turn.", "The basic checks change nothing.", "Clothing is trapped where you can't reach it from above.", "Water is under or inside the cabinet."],
    faq: [
      { q: "Why does it stop when I lift the lid?", a: "That is the safety brake. It should start again when both lids are closed and the timer is on [1]." },
      { q: "Can I spin a full wash load?", a: "Usually not. Check the spin capacity on the label. It is often about half the wash capacity." },
      { q: "Is it the capacitor?", a: "Possibly, if it hums without turning [4]. A stuck brake or a jam can feel the same, so ask a technician to test it before you pay for a part." },
    ],
    sources: [PUCWM, MIDEA, SAMSUNG, ALABAMA],
    related: ["twin-tub-not-draining-or-humming", "how-to-match-a-capacitor", "washing-machine-not-spinning"],
  },
  {
    slug: "twin-tub-not-draining-or-humming", kind: "fix", category: "washing_machine", updated: "2026-12-23",
    short: "Twin-tub not draining, or wash side humming",
    title: "Twin-tub washing machine not draining, or the wash side hums and won't turn",
    seoTitle: "Twin Tub Not Draining, or Wash Side Humming? Safe Checks",
    description: "Water stuck in a semi-automatic washing machine, or a wash side that only hums? Check the drain knob, hose height, lint and load before calling a technician.",
    answer: "If water stays in the wash tub, check that the selector is on Drain, then check the hose for kinks and height, then clear lint from the drain [1][2]. If the wash side hums but does not turn, switch it off, unplug it and take the washing out. It may be overloaded or jammed. If it still hums when empty, call a technician.",
    danger: ["The wash side hums and nothing moves. Don't leave it switched on.", "Water is leaking near the motor, plug or socket. Switch off at the breaker."],
    causes: [
      { name: "Selector not on Drain", why: "Twin-tubs drain only when you tell them to [1].", who: "you" },
      { name: "Drain hose too high, kinked or blocked", why: "Models that drain by gravity need the hose laid down low [2].", who: "you" },
      { name: "Lint in the hose or drain valve", why: "Samsung gives a simple flushing method for this [1].", who: "you" },
      { name: "Overload or something under the wash paddle", why: "Coins and small items get stuck there and stop it from turning [2][3].", who: "you" },
      { name: "Drain valve or pump fault", why: "Suspect this if the hose is clear and low but the water stays.", who: "technician" },
      { name: "Weak capacitor, belt or motor fault", why: "Likely if the empty machine still hums. A hum without turning can be a bad capacitor [4].", who: "technician" },
    ],
    checks: [
      { title: "Find out which tub holds the water", text: "For the wash tub, turn the selector to Drain. For the spin tub, look for clothing caught around the basket [1]." },
      { title: "Sort out the hose", text: "Straighten it. Samsung says to avoid anything higher than 5 cm in its path and not to extend it past 3 m [1]." },
      { title: "Lower the hose as a test", text: "Put the end in a floor drain or low basin. If the water now runs out, the hose was too high." },
      { title: "Flush out the lint", text: "Fill the wash tub with clean water, then turn the drain selector 5 to 10 times, waiting 2 to 3 seconds each time [1]. Rinse the lint filter too." },
      { title: "If the wash side hums, empty it", text: "Unplug it, remove the clothes and turn the wash paddle gently by hand. If it is stuck, something is jammed. If it is free, try it once more, empty. If it still hums, stop there." },
    ],
    sections: [{ heading: "How high should the drain hose be?", paragraphs: ["It depends on how your machine drains. These are one Midea model's figures, so check your own manual [2]."], table: { head: ["Type", "Hose position"], rows: [["Gravity (lower) drain, no pump", "Laid down to a low drain"], ["Pump (upper) drain", "Between 86 cm and 100 cm above the base of the machine"]] } }],
    parts: [
      { name: "Drain hose", match: "Inner diameter and length. Midea asks for at least 3 cm on its pump model [2]." },
      { name: "Drain valve or pump", match: "Machine model number, voltage and frequency." },
      { name: "Wash capacitor", match: "Same µF, same or higher voltage, same frequency marking and number of wires." },
    ],
    technician: ["The empty machine still hums.", "The hose is clear and low, but the water stays.", "The wash paddle is stuck and you can't see why. Don't remove it yourself.", "It trips the breaker or smells burnt."],
    faq: [
      { q: "Can I keep trying while it hums?", a: "No. In one university test, a motor stuck this way drew more than four times its normal current until its heat switch cut out [4]." },
      { q: "Can I drain and spin at the same time?", a: "Midea says to spin for one minute before you start draining [2]." },
    ],
    sources: [SAMSUNG, MIDEA, PUCWM, ALABAMA],
    related: ["twin-tub-spinner-not-working", "how-to-match-a-capacitor", "washing-machine-not-draining"],
  },
];
