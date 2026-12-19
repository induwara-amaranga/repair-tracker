/** Appliance categories shown in forms. Keys match `appliances.category` and `maintenance_templates.category`. */
export const categoryLabels: Record<string, string> = {
  air_conditioner: "Air conditioner",
  washing_machine: "Washing machine",
  refrigerator: "Refrigerator",
  water_pump: "Water pump",
  ceiling_fan: "Ceiling fan",
  water_heater: "Water heater",
  rice_cooker: "Rice cooker",
  microwave: "Microwave oven",
  television: "Television",
  water_filter: "Water filter / RO",
  gas_cooker: "Gas cooker",
  iron: "Iron",
  blender: "Blender / grinder",
  generator: "Generator",
  solar_inverter: "Solar / inverter",
  other: "Other",
};

export const categoryLabel = (key: string) => categoryLabels[key] ?? key.replace(/_/g, " ");

export const DISTRICTS = [
  "Ampara", "Anuradhapura", "Badulla", "Batticaloa", "Colombo", "Galle", "Gampaha", "Hambantota", "Jaffna",
  "Kalutara", "Kandy", "Kegalle", "Kilinochchi", "Kurunegala", "Mannar", "Matale", "Matara", "Monaragala",
  "Mullaitivu", "Nuwara Eliya", "Polonnaruwa", "Puttalam", "Ratnapura", "Trincomalee", "Vavuniya",
];

/** Rough district centres, used as the default map position before the browser shares a location. */
export const DISTRICT_CENTRES: Record<string, [number, number]> = {
  Colombo: [6.9271, 79.8612], Gampaha: [7.0873, 79.9999], Kandy: [7.2906, 80.6337], Galle: [6.0535, 80.221],
  Matara: [5.9549, 80.555], Kurunegala: [7.4863, 80.3623], Jaffna: [9.6615, 80.0255], Kalutara: [6.5854, 79.9607],
  Ratnapura: [6.6828, 80.3992], Anuradhapura: [8.3114, 80.4037], Badulla: [6.9934, 81.055], Matale: [7.4675, 80.6234],
  "Nuwara Eliya": [6.9497, 80.7891], Kegalle: [7.2513, 80.3464], Trincomalee: [8.5874, 81.2152], Batticaloa: [7.7102, 81.6924],
};
export const DEFAULT_CENTRE: [number, number] = DISTRICT_CENTRES.Kandy;
export const centreFor = (district?: string | null): [number, number] =>
  (district && DISTRICT_CENTRES[district]) || DEFAULT_CENTRE;

export const shopTypeLabels: Record<string, string> = {
  electronics: "Electronics",
  hardware: "Hardware",
  appliance_parts: "Appliance parts",
};
