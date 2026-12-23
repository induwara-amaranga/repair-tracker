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

export const shopTypeLabels: Record<string, string> = {
  electronics: "Electronics",
  hardware: "Hardware",
  appliance_parts: "Appliance parts",
};
