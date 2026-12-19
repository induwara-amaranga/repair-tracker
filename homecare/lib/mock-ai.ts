// Demo AI output per appliance type. Replace with the real Claude Haiku 5.5 calls
// (guide 10.9.5 for schedules, 10.9.6 for repair help).

export type Suggestion = {
  title: string;
  intervalDays: number;
  instructions: string;
  performedBy: "owner" | "technician";
  safetyNote: string | null;
  reason: string;
};

const schedules: Record<string, Suggestion[]> = {
  air_conditioner: [
    { title: "Clean the air filters", intervalDays: 30, instructions: "Switch off and unplug. Slide out the filters, rinse with lukewarm water, dry in shade and refit.", performedBy: "owner", safetyNote: null, reason: "Dust and humidity clog filters quickly, reducing cooling and raising power use." },
    { title: "Clear the condensate drain", intervalDays: 90, instructions: "Check the outdoor drain pipe is not blocked or dripping onto electrical points.", performedBy: "owner", safetyNote: "Keep water away from sockets and the outdoor unit's wiring.", reason: "Blocked drains cause indoor leaks in humid weather." },
    { title: "Wipe the outdoor unit fins", intervalDays: 90, instructions: "Gently brush loose leaves and dust off the outdoor unit grille.", performedBy: "owner", safetyNote: "Fins are sharp; wear gloves and do not open the cover.", reason: "Salt air and dust reduce heat transfer." },
    { title: "Professional service and gas check", intervalDays: 180, instructions: "Book a technician to clean the coils and check refrigerant pressure.", performedBy: "technician", safetyNote: null, reason: "Keeps efficiency up and catches leaks early." },
  ],
  washing_machine: [
    { title: "Clean the drain filter", intervalDays: 30, instructions: "Unplug, place a towel and tray below, open the small front flap and unscrew the filter slowly.", performedBy: "owner", safetyNote: "Water will run out; keep it away from the plug and socket.", reason: "Lint and coins block draining and strain the pump." },
    { title: "Run a drum cleaning cycle", intervalDays: 30, instructions: "Run the empty machine on the hottest cycle with a drum cleaner or white vinegar.", performedBy: "owner", safetyNote: null, reason: "Hard water and detergent build-up cause smells and scale." },
    { title: "Wipe the door gasket", intervalDays: 14, instructions: "Wipe inside the rubber seal and leave the door open after washing.", performedBy: "owner", safetyNote: null, reason: "Humidity makes mould grow quickly in the seal." },
    { title: "Check inlet hoses for cracks", intervalDays: 180, instructions: "Look for bulges, cracks or drips at both ends of the water hoses.", performedBy: "owner", safetyNote: null, reason: "A burst hose can flood the room." },
  ],
  refrigerator: [
    { title: "Clean the condenser coils", intervalDays: 180, instructions: "Unplug, pull the fridge out gently and brush or vacuum the coils at the back or bottom.", performedBy: "owner", safetyNote: "Unplug first; do not touch the compressor or wiring.", reason: "Dusty coils make the compressor work harder." },
    { title: "Check the door gasket", intervalDays: 90, instructions: "Close the door on a sheet of paper; if it slides out easily, the seal is weak.", performedBy: "owner", safetyNote: null, reason: "A weak seal lets warm, humid air in and causes ice build-up." },
    { title: "Clear the defrost drain hole", intervalDays: 90, instructions: "Pour a little warm water into the drain hole at the back of the fridge compartment.", performedBy: "owner", safetyNote: null, reason: "A blocked drain causes water under the vegetable tray." },
  ],
  water_pump: [
    { title: "Listen for noise and check pressure", intervalDays: 30, instructions: "Run the pump and listen for grinding or rattling; check the tank fills normally.", performedBy: "owner", safetyNote: null, reason: "Early noise often means worn bearings." },
    { title: "Clean the foot valve strainer", intervalDays: 90, instructions: "Lift the suction pipe and clear leaves and sand from the strainer.", performedBy: "owner", safetyNote: "Switch the pump off at the breaker first.", reason: "A blocked strainer makes the pump run dry and overheat." },
    { title: "Inspect seal and electrical connections", intervalDays: 180, instructions: "Have a technician check the mechanical seal, capacitor and wiring.", performedBy: "technician", safetyNote: null, reason: "Leaks onto the motor are a shock and fire risk." },
  ],
  ceiling_fan: [
    { title: "Clean the blades", intervalDays: 60, instructions: "Switch off at the wall, wait for it to stop, and wipe each blade with a damp cloth.", performedBy: "owner", safetyNote: "Use a stable ladder and switch off at the wall.", reason: "Dust makes the fan unbalanced and noisy." },
    { title: "Check for wobble", intervalDays: 90, instructions: "Run on high and watch for wobble; tighten blade screws if loose.", performedBy: "owner", safetyNote: "Only tighten the blade screws; leave the canopy and wiring alone.", reason: "Wobble wears the bearings and mount." },
    { title: "Check the regulator and capacitor", intervalDays: 365, instructions: "If the fan runs slowly on every speed, have an electrician check the capacitor.", performedBy: "technician", safetyNote: null, reason: "A weak capacitor is the usual cause of a slow fan." },
  ],
  water_heater: [
    { title: "Check for leaks", intervalDays: 30, instructions: "Look for drips or damp patches around the tank and pipes.", performedBy: "owner", safetyNote: "Water near the heater's wiring is dangerous; switch off at the breaker if you see any.", reason: "Small leaks become tank failures." },
    { title: "Test the safety valve", intervalDays: 180, instructions: "Have a technician test the pressure relief valve.", performedBy: "technician", safetyNote: null, reason: "A stuck valve is a serious safety risk." },
    { title: "Descale the element", intervalDays: 365, instructions: "In hard-water areas, have the element descaled by a technician.", performedBy: "technician", safetyNote: null, reason: "Scale makes heating slow and expensive." },
  ],
};

export function scheduleSuggestions(category: string): Suggestion[] {
  return schedules[category] ?? schedules.air_conditioner;
}

const replies: Record<string, { prompts: string[]; reply: string }> = {
  washing_machine: {
    prompts: ["Drum doesn't spin but motor hums", "Water not draining", "Showing error code E4", "Machine shakes a lot while spinning"],
    reply: `**Most likely:** the motor is getting power but can't start turning. On a machine this age that's often the **run capacitor**, or something jamming the drum.

**Likely causes**
- Weak or failed run capacitor (you replaced one in Sept 2026, so also check its connections)
- Something stuck between drum and tub (coin, underwire)
- Worn drive belt or motor brushes

**Safe checks you can do**
1. Switch off and unplug the machine first.
2. Turn the empty drum by hand. Does it move freely?
3. Clean the drain filter (bottom front) and check for blockages.
4. Check the error code in the manual, if one is showing.

**Parts that may be involved**
- Run capacitor: must match **35 µF** and **450 VAC or higher**. Use *Find parts* to see verified matches and nearby shops.

**When to call a technician**
- The drum turns freely but the motor still only hums.
- You smell burning, or the RCCB trips.`,
  },
  refrigerator: {
    prompts: ["Fridge cooling but freezer not", "Water under the vegetable tray", "Ice building up on the back wall", "Fridge is very noisy"],
    reply: `**Most likely:** a blocked defrost drain or a weak door seal, which are common in humid weather.

**Likely causes**
- Defrost drain hole blocked (you had a leak fixed in May 2026)
- Door gasket not sealing, letting humid air in
- Dusty condenser coils

**Safe checks you can do**
1. Do the paper test: close the door on a sheet of paper. If it slides out easily, the seal is weak.
2. Pour a little warm water into the drain hole at the back of the fridge compartment.
3. Make sure vents inside aren't blocked by food.

**Parts that may be involved**
- Door gasket: match the exact model or OEM part number and the width × height.

**When to call a technician**
- The compressor runs all the time but nothing gets cold.
- You hear clicking every few minutes and it won't start.`,
  },
  air_conditioner: {
    prompts: ["AC not cooling enough", "Water dripping from the indoor unit", "Bad smell when it starts", "Outdoor unit not running"],
    reply: `**Most likely:** dirty filters or a blocked condensate drain. Your AC is still **under warranty until May 2027**, so contact the authorised service centre before any repair.

**Likely causes**
- Clogged air filters (cleaning is overdue)
- Blocked condensate drain
- Low refrigerant (technician only)

**Safe checks you can do**
1. Switch off and unplug, then remove and rinse the filters.
2. Check the mode is *Cool* and the temperature is set below room temperature.
3. Check the outdoor unit isn't blocked by leaves or boxes.

**When to call a technician**
- Ice on the pipes, or the outdoor unit doesn't start.
- Any refrigerant or gas work. This needs a qualified technician.`,
  },
  water_pump: {
    prompts: ["Pump runs but no water", "Pump won't start, just hums", "Pump keeps switching on and off", "Water leaking from the pump"],
    reply: `**Most likely:** the pump has lost its prime, or the foot valve is blocked.

**Likely causes**
- Air in the suction line (lost prime)
- Blocked foot valve or strainer
- Worn impeller or seal (replaced in Feb 2026)

**Safe checks you can do**
1. Switch off at the breaker first.
2. Check the well or sump water level.
3. Clear leaves and sand from the foot valve strainer.

**Parts that may be involved**
- Start capacitor: match **µF** and **voltage** exactly, as printed on the old one.

**When to call a technician**
- The motor hums but won't turn, or it gets very hot.
- Water is leaking onto the motor.`,
  },
};

const generic = {
  prompts: ["It won't turn on", "It's making a strange noise", "It stopped working suddenly", "It trips the breaker"],
  reply: `**Let's narrow it down.** A few questions first: when did it start, and is there an error code or a smell?

**Safe checks you can do**
1. Check the socket works with another device, and that the trip switch or RCCB is on.
2. Unplug for 5 minutes, then try again.
3. Look for visible damage to the cable or plug. Don't use it if you find any.

**When to call a technician**
- It trips the breaker again, smells of burning or sparks. Switch off at the mains and don't use it.`,
};

export function repairHelp(category: string) {
  return replies[category] ?? generic;
}
