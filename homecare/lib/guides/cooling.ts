import type { Guide } from "./types";

const LG_CA = { name: "LG Canada: air conditioner leaking water", url: "https://www.lg.com/ca_en/support/product-support/troubleshoot/help-library/cs-CT52006110-1433991512898/" };
const SAMSUNG_GULF = { name: "Samsung Gulf: water leaking from the AC indoor unit", url: "https://www.samsung.com/ae/support/home-appliances/how-to-fix-water-leakage-in-your-samsung-ac-indoor-unit/" };
const DAIKIN = { name: "Daikin ATXS-K operation manual (PDF)", url: "https://www.daikin.eu/content/dam/document-library/operation-manuals/ac/split/atxs-k/ATXS35-50K_3PEN363618-2C_OperationManual_English.pdf" };
const ENERGY_STAR = { name: "ENERGY STAR: heating and cooling maintenance checklist", url: "https://www.energystar.gov/saveathome/heating-cooling/maintenance-checklist" };
const SAMSUNG_FRIDGE = { name: "Samsung US: refrigerator not cooling", url: "https://www.samsung.com/us/support/troubleshoot/TSG10003479/" };
const LG_IN = { name: "LG India: refrigerator not cooling", url: "https://www.lg.com/in/support/product-support/troubleshoot/help-library/cs-CT52006627-20155295251040/" };
const GE = { name: "GE Appliances: refrigerator not cooling", url: "https://products.geappliances.com/appliance/gea-support-search-content?contentId=000060756" };
const WHIRLPOOL_COILS = { name: "Whirlpool: when to clean the condenser coils", url: "https://producthelp.whirlpool.com/Refrigeration/Full-Size_Refrigerators/Product_Info/Cleaning_and_Care/How_and_When_to_Safely_Clean_the_Condenser_Coils" };
const FDA = { name: "US FDA: storing food safely", url: "https://www.fda.gov/consumers/consumer-updates/are-you-storing-food-safely" };

const CARRIER = { name: "Carrier: home AC recharge", url: "https://www.carrier.com/us/en/residential/hvac-resources/air-conditioners/home-ac-recharge.html" };
const EPA = { name: "US EPA: questions from homeowners about refrigerant", url: "https://www.epa.gov/ods-phaseout/homeowners-and-consumers-frequently-asked-questions" };
const DOE = { name: "US Department of Energy guide, 1999 archive (PDF)", url: "https://webharvest.gov/peth04/20041027122407/http:/www.eere.energy.gov/consumerinfo/pdfs/aircond.pdf" };
const NIST = { name: "NIST Technical Note 1848: effect of installation faults (PDF)", url: "https://nvlpubs.nist.gov/nistpubs/TechnicalNotes/NIST.TN.1848.pdf" };
const TRANE = { name: "Trane: what is a home AC recharge?", url: "https://www.trane.com/residential/en/resources/glossary/what-is-a-home-ac-recharge/" };

export const coolingGuides: Guide[] = [
  {
    slug: "split-ac-leaking-water-indoors", kind: "fix", category: "air_conditioner", updated: "2026-12-23",
    short: "Split AC leaking water indoors",
    title: "Split AC leaking water indoors: humid days, rain, or just after a service",
    seoTitle: "Split AC Leaking Water Indoors? Causes and Safe Checks",
    description: "Water dripping from the indoor unit of a split AC or mini split? Find out what the timing tells you, what to check safely, and when to stop using it.",
    answer: "The most likely cause is a blocked condensate drain, according to LG [1]. A dirty filter, a drain hose with a poor slope and low refrigerant are the other common ones [1][2]. Switch the AC off at the breaker, clean the filter, and check that water comes out of the drain hose outside while it cools.",
    danger: ["Water is dripping onto a socket, switch, TV or cable. Switch off the breaker first, because water conducts electricity [2].", "You see ice on the indoor unit or pipes. Stop cooling and call a technician."],
    causes: [
      { name: "Blocked condensate drain", why: "Dust and slime block the line, so the drain pan overflows into the room [1].", who: "technician" },
      { name: "Dirty air filter", why: "Too little air passes the cold coil, so it freezes. The melting ice then overflows the pan [1].", who: "you" },
      { name: "Drain hose kinked, cracked or sloping the wrong way", why: "Water has to run downhill all the way out [2].", who: "you" },
      { name: "Low refrigerant", why: "This can also freeze the coil. Hissing or bubbling can point to a refrigerant leak [1].", who: "technician" },
      { name: "Worn drain pan or failed condensate pump", why: "LG mentions rusted pans on units 10 to 20 years old [1].", who: "technician" },
    ],
    checks: [
      { title: "Switch off at the breaker and catch the water", text: "Do this before you look closely at the unit [2]." },
      { title: "Clean the filter", text: "Rinse it and let it dry fully in the shade [1]. Don't touch the metal fins with bare hands, because they are sharp [3]." },
      { title: "Look at the visible drain hose", text: "Check for a kink, a crack, or a section that bends upwards [2]." },
      { title: "Watch the outlet outside", text: "With the AC cooling, water should come out of the hose. If you see none, Daikin says water may be leaking from the indoor unit: stop and call the service shop [3]." },
    ],
    sections: [{
      heading: "What the timing tells you",
      paragraphs: ["These are clues drawn from how the drain works, not a diagnosis."],
      table: { head: ["When it leaks", "What to suspect"], rows: [
        ["Only on humid days", "The AC collects more water in humid air, so a partly blocked drain can no longer keep up"],
        ["Only when it rains", "Rain may be getting in around the wall opening, or the hose end may be under water or blocked"],
        ["Straight after a service or cleaning", "The filter, pan or drain hose may not have been refitted properly. Call back whoever did the work"],
        ["After it is switched off", "Ice on the coil may be melting. Check the filter, then have the refrigerant checked"],
        ["With weak cooling as well", "Ice or low refrigerant. Stop using it and call a technician"],
      ] },
    }],
    technician: ["The leak continues after you have cleaned the filter and checked the hose [2].", "The blockage is inside the line. LG says professionals have vacuum equipment for this [1].", "There is ice, hissing or weak cooling.", "Daikin warns that repairing or dismantling the unit yourself can cause leaks, electric shock or fire [3]."],
    faq: [
      { q: "Can I keep using an AC that drips?", a: "It is better not to. The water can damage the wall and reach wiring, and if ice is the cause, running it makes things worse." },
      { q: "Is it normal for water to drip outside?", a: "Yes. When an AC cools, it takes water out of the air and drains it outside." },
    ],
    sources: [LG_CA, SAMSUNG_GULF, DAIKIN],
    related: ["ac-not-cooling-after-gas-refill", "split-ac-maintenance-schedule"],
  },
  {
    slug: "fridge-not-cooling-freezer-works", kind: "fix", category: "refrigerator", updated: "2026-12-23",
    short: "Fridge warm but freezer works",
    title: "Fridge not cooling but the freezer works: why it happens and what to check",
    seoTitle: "Fridge Not Cooling but Freezer Works? What to Check First",
    description: "In most fridges the cold air is made in the freezer. Learn what blocks it, which checks are safe, how long to wait, and when food is no longer safe to eat.",
    answer: "In most fridges, cold air is made in the freezer and flows into the fridge, so anything that blocks that flow leaves the fridge warm while the freezer still works [1]. Check the settings, the inside vents, the door seals and any heavy frost first. If frost soon returns after a full defrost, book a technician.",
    danger: ["Food has been above 4 °C (40 °F) for four hours or more. Throw away anything perishable [2].", "You smell burning, or the plug or cable is hot. Unplug it."],
    causes: [
      { name: "Food blocking the vents", why: "Samsung says to keep food 5 cm (2 in) away from the inside vents [3].", who: "you" },
      { name: "Frost blocking the airflow", why: "A freezer door left ajar can build up enough frost to block the air that feeds the fridge [1].", who: "you" },
      { name: "Wrong setting or demo mode", why: "Some Samsung displays show OF OF or O FF in demo mode, and the fridge won't cool until it is turned off [3].", who: "you" },
      { name: "Worn or dirty door seal", why: "Warm, damp air gets in, which adds heat and frost [1].", who: "you" },
      { name: "Fan, defrost system or compressor fault", why: "LG lists a blocked evaporator or fan and a faulty compressor among the causes [1].", who: "technician" },
    ],
    checks: [
      { title: "Check the settings and doors", text: "Aim for 4 °C (40 °F) or below in the fridge and −18 °C (0 °F) in the freezer [2]. Make sure demo mode is off." },
      { title: "Clear the vents and give it space", text: "Leave about 5 cm (2 in) at the back, top and sides, and in front of the inside vents [3]." },
      { title: "Test the door seal with paper", text: "Close the door on a slip of paper. You should feel slight resistance when you pull it. If it slides out, clean the seal and test again [3]." },
      { title: "Defrost it if you see heavy frost", text: "Move the food, unplug the fridge and leave the doors open. GE says to book service if the frost has not gone after 24 to 48 hours [4]. Never chip at ice with anything sharp." },
      { title: "Clean the coils only if your manual allows it", text: "Unplug it first and use a vacuum with a soft brush. Whirlpool says some models need no coil cleaning and others need a certified technician [5]." },
      { title: "Give it time", text: "Samsung says a new setting can take up to 28 hours with the doors kept shut [3]." },
    ],
    parts: [
      { name: "Door seal", match: "Fridge model number and which door it is for." },
      { name: "Evaporator fan", match: "Model number, voltage and frequency." },
      { name: "Defrost heater, sensor or thermostat", match: "Model number. A technician should test before you buy any of these." },
    ],
    technician: ["Heavy frost comes back soon after a full defrost.", "An error code stays on the display, or the seal is warped or torn [3].", "Food keeps spoiling early [3].", "GE suggests leaving the fridge plugged in until the technician arrives, so they can see the fault [4]."],
    faq: [
      { q: "Can a hot room cause this?", a: "It can make it worse. Samsung says to keep the fridge away from sun and heat [3]. GE warns that above 43 °C (110 °F) the compressor or sealed system could be damaged [4]." },
      { q: "Is it low on gas?", a: "Probably not the first thing to suspect if the freezer is still cold. Refrigerant work is for a qualified technician in any case." },
    ],
    sources: [LG_IN, FDA, SAMSUNG_FRIDGE, GE, WHIRLPOOL_COILS],
    related: ["fridge-after-power-cut-low-voltage", "surge-protector-vs-voltage-stabiliser"],
  },
  {
    slug: "ac-not-cooling-after-gas-refill", kind: "fix", category: "air_conditioner", updated: "2026-12-23",
    short: "AC not cooling after a gas refill",
    title: "AC still not cooling after a gas refill: what went wrong and what to ask",
    seoTitle: "AC Not Cooling After a Gas Refill? Why, and What to Ask",
    description: "Paid for a refrigerant top-up and your split AC still isn't cold? Use the timing to work out why, check what you safely can, and ask the technician the right questions.",
    answer: "Refrigerant is not used up. It goes round a sealed system [1], so if it was low, it leaked or was never filled correctly [2]. A top-up without fixing the leak won't last. If the AC never got cold after the refill, the amount may be wrong, or the fault was never the gas: a dirty filter, dirty coils or a failed fan.",
    danger: ["You smell burning or the breaker trips. Leave it off.", "You think a lot of gas has leaked into a small room. Open windows, avoid flames and leave the room."],
    causes: [
      { name: "Dirty filter or blocked airflow", why: "Dirty filters and coils stop an AC from working properly [2], and gas does nothing to fix that.", who: "you" },
      { name: "The leak was not repaired", why: "The cooling fades again after days or weeks.", who: "technician" },
      { name: "Wrong amount of refrigerant", why: "In US government lab tests, a charge 30% too low cut cooling by almost 15%. A charge 30% too high used 6% more power [3].", who: "technician" },
      { name: "Air left in the pipes", why: "NIST says this can be mistaken for too much refrigerant, which leads to more wrong adjustments [3].", who: "technician" },
      { name: "Outdoor fan, compressor or capacitor fault", why: "If the outdoor unit hums or its fan doesn't turn, gas was not the problem.", who: "technician" },
    ],
    checks: [
      { title: "Clean the filter", text: "Switch off, take the filter out, rinse it, dry it fully and refit it." },
      { title: "Check the settings", text: "Choose cool mode and a low temperature, and close windows and doors." },
      { title: "Clear both units", text: "Nothing should block the indoor vents or the outdoor unit. Don't open either one." },
      { title: "Look for ice", text: "If you see ice on the indoor unit or pipes, switch off, let it melt, and call the technician." },
      { title: "See if the outdoor fan turns", text: "After a restart, wait a few minutes. Many ACs delay on purpose." },
    ],
    sections: [
      { heading: "What the timing tells you", paragraphs: ["This is our reasoning, to help you describe the problem."], table: { head: ["After the refill", "Most likely"], rows: [
        ["It never got cold", "Wrong amount, air in the system, or not a gas problem at all"],
        ["Cold for days or weeks, then weaker", "The leak is still there"],
        ["Cold at first each day, then weak with ice", "Poor airflow or low refrigerant"],
      ] } },
      { heading: "Questions to ask the technician", list: ["Where was the leak, and how did you repair and test it?", "Did you empty the system and refill it by weight, to the amount on the rating plate?", "Which refrigerant did you use, and does it match the plate?", "Are you certified to handle refrigerant?", "Is there a written warranty on the work?"] },
      { heading: "Who is allowed to do this work", paragraphs: ["In the US, UK and EU, only certified or qualified people may handle refrigerant. In the US that includes connecting gauges [6]. Elsewhere, check your local rules. The US EPA tells homeowners to ask for the leak to be found and repaired instead of topping up [4]."] },
    ],
    parts: [
      { name: "Refrigerant", match: "The type and weight on the unit's rating plate. Never a flammable substitute in a system not designed for it." },
      { name: "Fan motor or capacitor", match: "Unit model number and the ratings on the old part. A technician's job." },
    ],
    technician: ["Cooling fades again after a refill.", "Ice comes back.", "You hear hissing or bubbling, which can mean a leak [5].", "The outdoor fan doesn't turn or the breaker trips."],
    faq: [
      { q: "How often does an AC need a gas refill?", a: "There is no normal interval. Trane says a system could last its whole life without one [5]." },
      { q: "Can too much gas stop an AC cooling?", a: "It wastes energy and adds strain. In NIST's test, 30% too much hardly changed the cooling [3], so very poor cooling suggests another fault as well." },
      { q: "Can I top it up myself?", a: "No. Carrier says homeowners should not connect gauges or add refrigerant [1]." },
    ],
    sources: [CARRIER, DOE, NIST, EPA, TRANE, { name: "US EPA: refrigerant technician certification", url: "https://www.epa.gov/section608/section-608-technician-certification-requirements" }],
    related: ["split-ac-leaking-water-indoors", "split-ac-maintenance-schedule", "how-to-match-a-capacitor"],
  },
  {
    slug: "fridge-after-power-cut-low-voltage", kind: "fix", category: "refrigerator", updated: "2026-12-23",
    short: "Fridge clicking after a power cut",
    title: "Fridge clicking or not starting after a power cut or low voltage",
    seoTitle: "Fridge Not Starting After a Power Cut? How Long to Wait",
    description: "How long to wait before restarting a fridge after a power cut, what repeated clicking means, how low is too low for the voltage, and how long the food stays safe.",
    answer: "Wait at least 5 minutes before you switch the fridge back on. That matches LG's advice after unplugging [1]. Some models then wait about 6 minutes more by themselves [2]. If it keeps clicking without cooling, or the lights in your home are dim, unplug it: low voltage can burn out the compressor [3].",
    danger: ["The plug, cable or socket is hot, or you smell burning. Switch off at the breaker.", "Lights are very bright or very dim in several rooms. Switch off and call your electricity supplier."],
    causes: [
      { name: "Restarted too soon", why: "After a sudden cut, the pressure in the cooling system is not balanced, so a safety device stops the compressor. Beko says it restarts after about 6 minutes [2].", who: "you" },
      { name: "Low voltage", why: "The compressor can't start, clicks off and tries again.", who: "you" },
      { name: "Failed start relay, overload protector or capacitor", why: "Likely if the voltage is normal but it still clicks every few minutes.", who: "technician" },
      { name: "Compressor or control board fault", why: "Possible after a surge, when the light works but nothing cools.", who: "technician" },
    ],
    checks: [
      { title: "Unplug it and wait at least 5 minutes", text: "Look at the lights meanwhile. If they flicker or look dim, keep the fridge off." },
      { title: "Plug it straight into the wall", text: "Don't use a thin extension lead. Check that another appliance works in the same socket." },
      { title: "Try it once and listen", text: "One click and then a steady hum is normal. Silence for several minutes can also be normal, because some fridges delay on purpose." },
      { title: "Stop if it keeps clicking", text: "Clicks every few minutes with no cooling mean you should unplug it and call a technician." },
    ],
    sections: [
      { heading: "How low is too low?", paragraphs: ["It depends on the model, so check the rating label and the manual. These two makers show how much it varies."], table: { head: ["Maker (220 V-class models)", "Stated working range"], rows: [
        ["Haier", "187 to 242 V. Below that, the compressor can burn out [3]"],
        ["Samsung “stabiliser free” models", "135 to 290 V [4]. Not every model has this, and another Samsung page says to use a stabiliser below 210 V [9]"],
      ] } },
      { heading: "Is the food still safe?", paragraphs: ["Keep the doors shut and note when the power went off. Some authorities are stricter: Western Australia says to use risky food at once after 2 hours above 5 °C, and to throw it out after 4 [8]. If in doubt, throw it out."], table: { head: ["Where", "How long, with the door closed"], rows: [
        ["Fridge", "About 4 hours, according to US and UK authorities [5][6]"],
        ["Full freezer", "About 48 hours [5][6]"],
        ["Half-full freezer", "About 24 hours [5][6]"],
      ] } },
    ],
    parts: [
      { name: "Start relay, overload or capacitor", match: "The compressor's model number, voltage and frequency. A technician's job." },
      { name: "Voltage stabiliser", match: "Sized for the fridge's starting load, with a restart delay. The World Health Organization asks for a 3 to 6 minute delay on stabilisers for vaccine fridges [7]." },
    ],
    technician: ["It clicks again and again.", "It has not started 10 to 15 minutes after steady power came back.", "The light works but it does not cool.", "It trips the breaker or smells burnt."],
    faq: [
      { q: "Should I unplug the fridge during a power cut?", a: "It makes sense if the power flickers on and off, because you control the restart. Write down the time so you can judge the food." },
      { q: "Do I need a stabiliser?", a: "It depends on your fridge and your supply. Haier suggests one if your voltage swings by more than about 20 V [3]. Some models are built to cope without one [4]." },
    ],
    sources: [
      { name: "LG US: when to plug in a refrigerator after moving it", url: "https://www.lg.com/us/support/help-library/lg-refrigerator-installation-when-should-i-plug-in-the-power-cord-and-supply-power-after-moving-the-product--20154629492137" },
      { name: "Beko refrigerator manual", url: "https://documents.beko.com/Refrigerator/7281640513/en-GB/1715961712191624715.html" },
      { name: "Haier Bangladesh: refrigerator voltage", url: "https://www.haier.com/bd/service-support/self-service/20250807_269555.shtml" },
      { name: "Samsung India: is a voltage stabiliser required?", url: "https://www.samsung.com/in/support/home-appliances/is-voltage-stabiliser-required-for-samsung-frost-free-refrigerator/" },
      { name: "US FDA: food and water safety during power outages", url: "https://www.fda.gov/food/buy-store-serve-safe-food/food-and-water-safety-during-power-outages-and-floods" },
      { name: "UK government: food safety in a power cut", url: "https://www.gov.uk/government/publications/food-safety-in-a-power-cut-advice-for-consumers/food-safety-in-a-power-cut-advice-for-consumers" },
      { name: "WHO: voltage stabiliser specification E007/VS01.3 (PDF)", url: "https://extranet.who.int/prequal/sites/default/files/document_files/WHO_PQS_E07_VS01.3.pdf" },
      { name: "Western Australia Department of Health: is your food safe?", url: "https://www.health.wa.gov.au/sitecore/content/Healthy-WA/Articles/S_T/The-power-is-off-is-your-food" },
      { name: "Samsung India: stabiliser-free operation", url: "https://www.samsung.com/in/support/home-appliances/what-is-stabilizer-free-operation-of-samsung-refrigerator/" },
    ],
    related: ["surge-protector-vs-voltage-stabiliser", "fridge-not-cooling-freezer-works"],
  },
  {
    slug: "split-ac-maintenance-schedule", kind: "care", category: "air_conditioner", updated: "2026-12-23",
    short: "Split AC maintenance schedule",
    title: "Split AC maintenance schedule: what to do and how often",
    seoTitle: "Split AC Maintenance Schedule: Filters, Drain and Service",
    description: "How often to clean the filters of a split AC or mini split, what a yearly service should cover, and how to adjust the schedule if you run it all year.",
    answer: "Clean the air filters about every two weeks while the AC is in regular use, and book a professional service once a year, before the hot season [1][2][3]. If you run it every day all year, or live somewhere dusty or near the sea, do both more often.",
    sections: [
      { heading: "The schedule", table: { head: ["Task", "How often", "Who"], rows: [
        ["Clean the air filters", "Every 2 weeks in regular use [1]. LG gives anything from 2 weeks to 2 months on one page [2]", "You"],
        ["Clean the deodorising filter, if fitted", "Every 6 months. Replace every 3 years [1]", "You"],
        ["Check that water drips from the outside hose", "Every month in the cooling season (our suggestion)", "You"],
        ["Keep the outdoor unit clear of leaves and stored items", "Every 3 months (our suggestion)", "You"],
        ["Professional service", "Every year, before the cooling season [3]", "Technician"],
      ] } },
      { heading: "What a yearly service should cover", paragraphs: ["The figures for a yearly check come from ENERGY STAR's list for central systems [3]. Split AC makers say to have regular specialist service without giving a number [1]."], list: ["Cleaning the indoor and outdoor coils", "Clearing the condensate drain", "Checking the refrigerant level. Too much is a fault, just like too little [3]", "Checking and tightening electrical connections"] },
      { heading: "How to clean the filters", list: ["Switch the AC off.", "Open the front panel and slide the filters out. Keep your hands off the metal fins [1].", "Rinse or vacuum them, then let them dry fully in the shade [2].", "Refit them before you switch it back on."] },
    ],
    technician: ["Cooling is weak even with clean filters.", "Water leaks indoors.", "You see ice, or hear hissing or bubbling.", "There is a burning smell. Switch off the breaker first [1]."],
    faq: [
      { q: "Does a split AC need a gas refill every year?", a: "No. Refrigerant goes round a sealed system and is not used up. If it is low, it has leaked, so ask for the leak to be found and fixed." },
      { q: "How often should I service an AC that runs every day?", a: "We found no manufacturer figure for this. Twice a year is a cautious choice for year-round use, dust or sea air. Ask your service centre." },
    ],
    sources: [DAIKIN, LG_CA, ENERGY_STAR],
    related: ["split-ac-leaking-water-indoors", "ac-not-cooling-after-gas-refill"],
  },
];
