import type { Guide } from "./types";

const FRANKLIN_2004 = { name: "Franklin Electric 4-inch single-phase motor manual, 2004 (PDF)", url: "https://siurbliai.lt/wp-content/uploads/2022/11/2004_02_4_enc_1-phase_manual-1.pdf" };
const FRANKLIN_2026 = { name: "Franklin Electric 60 Hz AIM manual, 2026 (PDF)", url: "https://dwee.nebraska.gov/sites/default/files/water/2026_60Hz_AIM_Manual_Submersible_Systems.pdf" };
const ALABAMA = { name: "Alabama Extension ANR-2784: start and run capacitors (PDF)", url: "https://www.aces.edu/wp-content/uploads/2021/07/ANR-2784_StartRunCapacitiesElectricMotors_070621L-G.pdf" };
const EBARA = { name: "Ebara JEU pump manual (PDF)", url: "https://cdn.shopify.com/s/files/1/0822/0771/files/JEU_iom.pdf" };
const STARITE = { name: "Sta-Rite/Pentair jet pump manual (PDF)", url: "https://www.pentair.com/content/dam/extranet/nam/industrial-flow-technologies/flow/sta-rite/manuals/11193.pdf" };
const DAB = { name: "DAB Multi Inox and Booster Silent manual (PDF)", url: "https://cdn.shopify.com/s/files/1/1151/3080/files/Booster_Silent_manual.pdf?238" };
const K2 = { name: "K2 Pumps guide (PDF)", url: "https://images.thdstatic.com/catalog/pdfImages/1b/1b435a5e-5c3b-405e-a11d-5f3ce60a5ff4.pdf" };
const NGWA = { name: "Wellowner.org (National Ground Water Association): well maintenance", url: "https://wellowner.org/resources/water-well-maintenance/" };

export const pumpGuides: Guide[] = [
  {
    slug: "water-pump-running-but-no-water", kind: "fix", category: "water_pump", updated: "2026-12-23",
    short: "Water pump runs but no water",
    title: "Water pump running but no water, or humming and not starting, in a home with a tank",
    seoTitle: "Water Pump Running but No Water? Checks for Homes With a Tank",
    description: "Home water pump runs but nothing comes out, or it hums and won't start? Work out the cause from where your pump sits: below a tank, above a well, or filling a roof tank.",
    answer: "If the pump runs but no water comes, switch it off first, because running dry damages the seal [1]. It has usually lost its prime: the water source is low, air is leaking into the suction pipe, or the foot valve is stuck or clogged [1][2]. If it hums and won't start, suspect a jam, low voltage or a failed capacitor, and call a technician.",
    danger: ["You feel any tingle from the pump, pipes or water. Switch off the main supply and keep away.", "The pump has been running dry or against a closed outlet. The water inside can boil and scald [1]. Let it cool.", "It hums, trips the breaker or smells burnt. Leave it off."],
    causes: [
      { name: "No water at the source", why: "The tank or well is too low, or the suction inlet is above the water [1].", who: "you" },
      { name: "Lost prime", why: "The pump must be full of water before it can move any [1][2].", who: "you" },
      { name: "Air leak on the suction side", why: "The pump pulls in air instead of water [1]. These leaks often don't drip, because air goes in rather than water coming out.", who: "you" },
      { name: "Stuck, leaking or blocked foot valve", why: "It is meant to keep the suction pipe full when the pump stops [2].", who: "technician" },
      { name: "Blocked impeller", why: "Sand or debris stops the water, or jams the pump completely [1][3].", who: "technician" },
      { name: "Low voltage, capacitor or motor fault", why: "All of these can leave the motor humming [3][4][5].", who: "technician" },
    ],
    checks: [
      { title: "Switch off and let it cool", text: "Turn it off at the breaker. K2 says to wait 20 minutes before you handle the pump [3]." },
      { title: "Check the water and the valves", text: "Is there water in the tank or well? Are the valves on both sides open?" },
      { title: "Look along the suction pipe", text: "Look for loose joints, cracks and damp spots. A high point in the pipe can trap air [1]." },
      { title: "Prime it, if your manual lists this as a user step", text: "Makers describe filling the pump slowly through the fill plug until water overflows and the air is out, with a tap open. If no water comes in 2 to 3 minutes, switch off and repeat [1][2]." },
      { title: "Notice when the prime is lost", text: "If it works after priming but fails again the next morning, suspect the foot valve or an air leak." },
    ],
    sections: [{ heading: "Start with where your pump sits", paragraphs: ["This split is our own reasoning. Most manuals cover only the first case."], table: { head: ["Your setup", "Check first"], rows: [
      ["Pump lifts water up from a well or underground tank", "Water level, prime, foot valve and air leaks"],
      ["Pump is below an overhead tank and boosts pressure", "Water in the tank, open outlet valve, clear strainer, trapped air"],
      ["Pump fills an overhead tank", "Float switch or level controller. If the tank is full, the pump should stay off"],
    ] } }],
    parts: [
      { name: "Foot valve and suction pipe", match: "The pump's inlet size, or larger." },
      { name: "Shaft seal", match: "Pump model number." },
      { name: "Capacitor", match: "The µF on the pump's plate or the original capacitor. Don't use a horsepower chart." },
    ],
    technician: ["It hums, trips or smells burnt.", "It loses its prime again and again.", "It ran dry and now leaks or screeches.", "The pump is submersible or down a well."],
    faq: [
      { q: "How long can a pump run dry?", a: "Makers say never [1][2]. One DAB booster protects itself by stopping after about 45 seconds without water [2]." },
      { q: "Why does my pump need priming every morning?", a: "Water probably drains back overnight through a leaking foot valve, or air gets into the suction pipe. Sta-Rite lists both as causes [1]." },
      { q: "How deep can a surface pump lift from?", a: "About 7.6 m (25 ft) for a shallow-well jet pump [1][3], and less with long pipes." },
      { q: "Can I turn the shaft to free it?", a: "Leave that to a technician. The motor can start suddenly, and the capacitor may still hold a charge." },
    ],
    sources: [STARITE, DAB, K2, EBARA, ALABAMA],
    related: ["water-pump-capacitor-size", "water-pump-maintenance-schedule", "how-to-match-a-capacitor"],
  },
  {
    slug: "water-pump-capacitor-size", kind: "know", category: "water_pump", updated: "2026-12-23",
    short: "Water pump capacitor size",
    title: "Water pump capacitor size: why the horsepower charts disagree",
    seoTitle: "Water Pump Capacitor Size: Why µF Charts Disagree",
    description: "There is no single µF for a 0.5 HP or 1 HP pump. See one maker's own figures for 50 Hz and 60 Hz, start and run, and how to find the right value for your pump.",
    answer: "You can't work out the capacitor size from horsepower alone. It depends on the motor's design, whether it uses a start capacitor, a run capacitor or both, and whether it runs on 50 or 60 Hz. Use the value on the pump's plate, in the maker's data, or on the original capacitor.",
    danger: ["Capacitors can shock you even after the pump is unplugged [3]. Testing, removing and fitting one is a technician's job."],
    sections: [
      { heading: "Proof that horsepower is not enough", paragraphs: ["These are Franklin Electric's own figures for its motors [1]. They show how much the answer changes within one brand. Don't use them to choose your part."], table: { head: ["Franklin motor", "50 Hz", "60 Hz"], rows: [
        ["1.1 kW, start and run capacitors", "115 µF start, 10 µF run", "116 µF start, 10 µF run"],
        ["1.5 kW, start and run capacitors", "160 µF start, 10 µF run", "116 µF start, 20 µF run"],
        ["2.2 kW, start and run capacitors", "300 µF start, 35 µF run", "229 µF start, 45 µF run"],
        ["1.5 kW, one permanent capacitor", "50 µF", "Not in this table"],
      ] } },
      { heading: "Why charts online disagree", list: ["They mix start and run values.", "They mix 50 Hz and 60 Hz, or 115 V and 230 V. One Franklin 0.55 kW motor uses 275 µF at 115 V but 65 µF at 230 V [1].", "They ignore how the motor is designed.", "They confuse horsepower and kilowatts. 1 HP is about 0.75 kW."] },
      { heading: "Which value to trust", list: ["First, the rating plate on the pump or motor.", "Second, the maker's data for your exact model.", "Third, the label on the original capacitor. If someone may have changed it before, trust the plate instead."] },
      { heading: "Start or run capacitor?", table: { head: ["", "Start capacitor", "Run capacitor"], rows: [
        ["What it does", "Helps the motor start, then drops out [3]", "Stays connected while the motor runs [3]"],
        ["Usual size", "Above 70 µF, often printed as a range [3]", "About 1.5 to 100 µF, one value [3]"],
        ["Can they be swapped?", "No. It is not made for continuous use [3]", "No"],
      ] } },
      { heading: "Before you call a technician", list: ["Photograph the pump's rating plate and any label you can see without opening anything.", "Note whether it hums, starts slowly, or starts and then stops.", "Ask when the capacitor was last changed."] },
    ],
    technician: ["The pump hums, trips, or needs a push to start.", "The capacitor or its box looks swollen.", "You can't read the label.", "A new capacitor has failed again. Ask for the pump to be checked for a jam or low voltage, not just another part."],
    faq: [
      { q: "What size capacitor does a 1 HP pump need?", a: "It can't be answered from horsepower. For 1 HP at 230 V and 60 Hz, Franklin lists one control box with a 105–126 µF start capacitor and no run capacitor, and another with 86–103 µF start plus 23 µF run [2]." },
      { q: "Will a bigger capacitor make a weak pump stronger?", a: "No. Franklin says extra run capacitance can lower the current you measure, but the load on the motor stays the same [2]." },
      { q: "Can I use a 60 Hz chart in a 50 Hz country?", a: "No. In Franklin's table a 1.5 kW motor needs 10 µF run at 50 Hz and 20 µF at 60 Hz [1]." },
    ],
    sources: [FRANKLIN_2004, FRANKLIN_2026, ALABAMA],
    related: ["how-to-match-a-capacitor", "water-pump-running-but-no-water"],
  },
  {
    slug: "water-pump-maintenance-schedule", kind: "care", category: "water_pump", updated: "2026-12-23",
    short: "Home water pump maintenance schedule",
    title: "Home water pump maintenance schedule: a simple checklist",
    seoTitle: "Home Water Pump Maintenance Schedule and Checklist",
    description: "A short home checklist for a water pump that fills a tank or boosts pressure: what to look and listen for each month, and what a technician should check each year.",
    answer: "Once a month, watch and listen to the pump for a full cycle and check the visible pipes for leaks. Once a year, have a technician check it. The yearly figure comes from the US ground water trade body's advice for wells [1]. We found no maker's interval for small home booster pumps, so check your manual.",
    sections: [
      { heading: "The checklist", table: { head: ["Task", "How often", "Who"], rows: [
        ["Listen for new grinding, rattling or humming", "Every month", "You"],
        ["Look for drips at the pump and visible joints", "Every month", "You"],
        ["Time how long the tank takes to fill, and write it down", "Every month", "You"],
        ["With all taps closed, check a pressure pump stays off", "Every month", "You"],
        ["Check there is always water above the suction inlet", "Every month in dry weather", "You"],
        ["Clean the strainer and check the foot valve", "Every 6 months, more often with sand or mud", "Technician"],
        ["Check seal, bearings, capacitor, wiring and earthing", "Every year [1]", "Technician"],
      ] }, paragraphs: ["Apart from the yearly check, these intervals are our suggestions."] },
      { heading: "What wears a pump out", list: ["Running dry. It overheats the pump and damages the seal [2].", "Running against a closed outlet. DAB links overheating trips to running with the delivery tap closed for more than 10 minutes [3].", "Low voltage, which makes the motor run hot [4].", "Sand and debris in the suction pipe."] },
      { heading: "Two protections worth asking about", list: ["Dry-run protection, which stops the pump when the water runs out.", "A residual-current device of 30 mA or less, with proper earthing. DAB's manual calls for both [3]."] },
    ],
    technician: ["The tank takes longer to fill than it used to.", "The pump starts and stops when no tap is open and you can't find a leak.", "It hums, trips, or feels much hotter than usual."],
    faq: [
      { q: "Does a small pump need oil?", a: "It depends on the model. Many small home pumps have sealed bearings. Check the manual before you add anything." },
    ],
    sources: [NGWA, STARITE, DAB, K2],
    related: ["water-pump-running-but-no-water", "water-pump-capacitor-size"],
  },
];
