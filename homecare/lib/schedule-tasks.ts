// Starting points for the public schedule tool (/maintenance-schedule). General guidance, not tied to a model.
export type ScheduleTask = { title: string; days: number; how: string; who: "you" | "technician" };
export type ScheduleAppliance = { key: string; name: string; tasks: ScheduleTask[] };

const you = (title: string, days: number, how: string): ScheduleTask => ({ title, days, how, who: "you" });
const tech = (title: string, days: number, how: string): ScheduleTask => ({ title, days, how, who: "technician" });

export const scheduleAppliances: ScheduleAppliance[] = [
  { key: "air_conditioner", name: "Split air conditioner", tasks: [
    you("Clean the indoor air filters", 14, "While in regular use: switch off, slide the filters out, rinse in lukewarm water, dry in shade and refit."),
    you("Check the drain outlet", 90, "Make sure water drips freely outside while cooling and nothing blocks the pipe end."),
    you("Clear around the outdoor unit", 90, "Remove leaves, dust and stored items around it. Do not open the unit."),
    tech("Professional service", 365, "Coils, drain, electrical connections and cooling performance. Go more often with year-round use."),
  ] },
  { key: "washing_machine", name: "Washing machine", tasks: [
    you("Wipe the door seal and drawer", 14, "Wipe the seal folds and drawer, then leave both slightly open to dry."),
    you("Clean the drain or lint filter", 30, "Unplug, let hot water cool, put a tray underneath and open the filter slowly."),
    you("Run a cleaning cycle", 30, "Run it empty on the cleaning or hottest programme your manual allows."),
    you("Check the water hoses", 180, "Look for bulges, cracks and drips at both ends. LG says to replace hoses every 5 years."),
  ] },
  { key: "refrigerator", name: "Refrigerator", tasks: [
    you("Wipe the door seals", 30, "Use mild soapy water. Dirt stops the door from sealing."),
    you("Test the door seal", 90, "Close the door on a sheet of paper. If it slides out easily, the seal may need attention."),
    you("Clean the condenser coils", 180, "If your model has coils you can reach, unplug it and vacuum or brush them. Check the manual."),
    you("Clear the defrost drain", 90, "Make sure the small drain hole inside the fridge is not blocked with food or ice."),
  ] },
  { key: "water_heater", name: "Water heater", tasks: [
    you("Look for leaks", 30, "Check for drips, rust or damp around the tank and pipes."),
    you("Test the safety switch", 90, "Press the test button on the RCD, RCCB or GFCI that protects it. It should trip. Switch it back on."),
    tech("Service the tank", 365, "Safety valve, sediment, anode rod and element. Hard water means more often."),
  ] },
  { key: "water_pump", name: "Home water pump", tasks: [
    you("Listen and watch it run", 30, "Note new grinding, rattling or leaks, and whether the tank takes longer to fill."),
    you("Check for short cycling", 30, "With every tap closed, a pressure pump should stay off. If it keeps starting, look for a leak."),
    tech("Clean the strainer and foot valve", 180, "Sand and leaves block the suction side. Go more often with muddy water."),
    tech("Seal, bearing and wiring check", 365, "Shaft seal, bearings, capacitor and electrical connections."),
  ] },
  { key: "ceiling_fan", name: "Ceiling fan", tasks: [
    you("Clean the blades", 30, "Switch off, wait for it to stop, then wipe both sides from a stable step ladder."),
    you("Watch for wobble and noise", 90, "Run it at top speed from the floor. New wobble or clicking means it needs checking."),
    tech("Mounting and wiring check", 365, "Mounting bracket, blade screws, connections and capacitor."),
  ] },
  { key: "dishwasher", name: "Dishwasher", tasks: [
    you("Clean the filter", 30, "Lift out the filter at the bottom and rinse it under a tap."),
    you("Wipe the door seal", 30, "Remove food and grease from the edges the spray does not reach."),
    you("Descale", 90, "Use the product your manual recommends. Hard water means more often."),
  ] },
  { key: "tumble_dryer", name: "Tumble dryer", tasks: [
    you("Clean the lint filter", 7, "Clear it after every load. This weekly reminder is a check that it is clean and undamaged."),
    you("Check the vent or water tank", 90, "Vented dryers: make sure air flows outside. Condenser dryers: clean the condenser as the manual says."),
    tech("Clean the vent duct and inside", 365, "Lint build-up is a fire risk."),
  ] },
  { key: "microwave", name: "Microwave oven", tasks: [
    you("Clean the inside", 14, "Unplug, wipe the cavity and wash the turntable and roller ring."),
    you("Check the door", 180, "It should close firmly and the seal should be clean and undamaged. Never open the casing."),
  ] },
  { key: "gas_cooker", name: "Gas cooker", tasks: [
    you("Clean the burners", 30, "With the gas off and everything cool, wash the burner caps and dry them fully."),
    you("Check the hose date and condition", 90, "Look for cracks and the expiry date. If you smell gas, close the valve, ventilate and leave switches alone."),
    tech("Gas safety check", 365, "Hose, regulator, joints and flame by a qualified gas technician."),
  ] },
  { key: "water_filter", name: "Water filter or RO", tasks: [
    you("Replace the first-stage cartridge", 90, "Close the inlet valve first. Follow your maker's interval and water quality."),
    you("Replace the carbon cartridge", 180, "Use the cartridge named in your manual."),
    tech("Check the RO membrane", 730, "Test the water quality and replace the membrane if needed."),
  ] },
  { key: "generator", name: "Generator", tasks: [
    you("Run it under load", 30, "Outdoors only, well away from doors and windows. Exhaust fumes can kill."),
    tech("Oil, filters and spark plug", 180, "Use the hours or months in the manual, whichever comes first."),
  ] },
];

export const everyLabel = (d: number) =>
  d === 7 ? "Every week" : d === 14 ? "Every 2 weeks" : d === 30 ? "Every month" : d === 60 ? "Every 2 months" : d === 90 ? "Every 3 months"
    : d === 180 ? "Every 6 months" : d === 365 ? "Every year" : d === 730 ? "Every 2 years" : `Every ${d} days`;
export const intervalChoices = [7, 14, 30, 60, 90, 180, 365, 730];
