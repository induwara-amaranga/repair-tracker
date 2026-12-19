// Sample data so every screen works before Supabase is connected.
// Swap these exports for database queries (see the guide, sections 6 and 10).
import type {
  Appliance, ApplianceModel, Compatibility, Component, ComponentCategory, Home,
  MaintenanceLog, MaintenanceTask, PartRequest, Repair, Supplier, SupplierListing,
} from "./types";

/** Fixed "today" so the mock screens render the same every time. */
export const TODAY = "2026-12-19";

export const currentUser = { name: "Nimal Perera", email: "nimal@example.com", role: "user" as const };

export const homes: Home[] = [
  { id: "h1", name: "Our home", city: "Kandy", district: "Kandy" },
];

export const categoryLabels: Record<string, string> = {
  washing_machine: "Washing machine",
  refrigerator: "Refrigerator",
  air_conditioner: "Air conditioner",
  water_pump: "Water pump",
  ceiling_fan: "Ceiling fan",
  water_heater: "Water heater",
  rice_cooker: "Rice cooker",
};

export const appliances: Appliance[] = [
  { id: "a1", homeId: "h1", room: "Utility", category: "washing_machine", brand: "LG", modelNumber: "T2108VSAM", nickname: "Washing machine", purchaseDate: "2021-03-14", purchasePriceLkr: 98000, warrantyUntil: "2023-03-14", applianceModelId: "m1" },
  { id: "a2", homeId: "h1", room: "Kitchen", category: "refrigerator", brand: "Samsung", modelNumber: "RT28K3082S8", nickname: "Kitchen fridge", purchaseDate: "2019-08-02", purchasePriceLkr: 115000, warrantyUntil: null, applianceModelId: "m2" },
  { id: "a3", homeId: "h1", room: "Master bedroom", category: "air_conditioner", brand: "Daikin", modelNumber: "FTKF35", nickname: "Bedroom AC", purchaseDate: "2024-05-20", purchasePriceLkr: 210000, warrantyUntil: "2027-05-20", applianceModelId: null },
  { id: "a4", homeId: "h1", room: "Outside", category: "water_pump", brand: "Pedrollo", modelNumber: "PKm 60", nickname: "Water pump", purchaseDate: "2018-01-10", purchasePriceLkr: 32000, warrantyUntil: null, applianceModelId: "m3" },
  { id: "a5", homeId: "h1", room: "Living room", category: "ceiling_fan", brand: "Orange", modelNumber: "Florence 56", nickname: "Living room fan", purchaseDate: "2020-11-01", purchasePriceLkr: 14500, warrantyUntil: null, applianceModelId: null },
  { id: "a6", homeId: "h1", room: "Bathroom", category: "water_heater", brand: "Ariston", modelNumber: "Andris Lux 30", nickname: "Water heater", purchaseDate: "2022-06-18", purchasePriceLkr: 48000, warrantyUntil: "2027-06-18", applianceModelId: null },
];

export const tasks: MaintenanceTask[] = [
  { id: "t1", applianceId: "a3", title: "Clean AC filters", intervalDays: 30, nextDueOn: "2026-12-15", assignedTo: "Nimal" },
  { id: "t2", applianceId: "a1", title: "Clean drum and drain filter", intervalDays: 30, nextDueOn: "2026-12-21", assignedTo: "Kumari" },
  { id: "t3", applianceId: "a2", title: "Clean condenser coils", intervalDays: 180, nextDueOn: "2026-12-24", assignedTo: null },
  { id: "t4", applianceId: "a4", title: "Inspect pump operation and noise", intervalDays: 90, nextDueOn: "2027-01-08", assignedTo: "Nimal" },
  { id: "t5", applianceId: "a2", title: "Check door gasket", intervalDays: 90, nextDueOn: "2027-01-20", assignedTo: null },
  { id: "t6", applianceId: "a6", title: "Check for leaks and descale", intervalDays: 180, nextDueOn: "2027-02-11", assignedTo: null },
  { id: "t7", applianceId: "a5", title: "Clean blades, check wobble", intervalDays: 90, nextDueOn: "2027-03-02", assignedTo: "Kumari" },
  { id: "t8", applianceId: "a3", title: "Professional AC service", intervalDays: 180, nextDueOn: "2027-04-10", assignedTo: null },
];

export const maintenanceLogs: MaintenanceLog[] = [
  { id: "l1", taskId: "t1", doneOn: "2026-11-15", costLkr: 0 },
  { id: "l2", taskId: "t8", doneOn: "2026-10-10", costLkr: 6500, notes: "Gas top-up not needed" },
  { id: "l3", taskId: "t2", doneOn: "2026-11-21", costLkr: 0 },
  { id: "l4", taskId: "t3", doneOn: "2026-06-24", costLkr: 0 },
  { id: "l5", taskId: "t6", doneOn: "2026-08-11", costLkr: 2500, notes: "Descaling solution" },
];

export const repairs: Repair[] = [
  { id: "r1", applianceId: "a1", problem: "Motor hums but drum won't spin", partDescription: "35 µF 450 VAC run capacitor", componentId: "c1", repairedBy: "self", technicianName: null, supplierId: "s1", partsCostLkr: 1850, labourCostLkr: 0, repairedOn: "2026-09-02", warrantyUntil: "2027-03-02", outcome: "fixed" },
  { id: "r2", applianceId: "a2", problem: "Water leaking under the fridge", partDescription: "Defrost drain cleared", componentId: null, repairedBy: "technician", technicianName: "Sunil (Peradeniya Rd)", supplierId: null, partsCostLkr: 0, labourCostLkr: 3500, repairedOn: "2026-05-17", warrantyUntil: null, outcome: "fixed" },
  { id: "r3", applianceId: "a4", problem: "Pump runs but no water", partDescription: "Mechanical seal and impeller", componentId: null, repairedBy: "technician", technicianName: "Ranjith Motors", supplierId: "s3", partsCostLkr: 4200, labourCostLkr: 2500, repairedOn: "2026-02-08", warrantyUntil: "2026-08-08", outcome: "fixed" },
  { id: "r4", applianceId: "a2", problem: "Door seal torn", partDescription: "Door gasket (aftermarket)", componentId: "c4", repairedBy: "self", technicianName: null, supplierId: "s2", partsCostLkr: 6800, labourCostLkr: 0, repairedOn: "2025-11-12", warrantyUntil: null, outcome: "partially_fixed" },
  { id: "r5", applianceId: "a4", problem: "Pump not starting", partDescription: "Start capacitor 20 µF", componentId: null, repairedBy: "technician", technicianName: "Ranjith Motors", supplierId: "s3", partsCostLkr: 1500, labourCostLkr: 1500, repairedOn: "2025-06-20", warrantyUntil: null, outcome: "fixed" },
];

export const componentCategories: ComponentCategory[] = [
  { id: "run_capacitor", name: "Motor-run capacitor", safetyLevel: "caution", verifyChecklist: ["Capacitance (µF) is identical", "Voltage rating is equal or higher", "Terminal count and type match", "Fits the mounting space", "Temperature rating is equal or higher", "Disconnect power and discharge the old capacitor before handling"] },
  { id: "drain_pump", name: "Drain pump", safetyLevel: "caution", verifyChecklist: ["Voltage and wattage match", "Mounting points line up", "Hose connections are the same size", "Connector shape matches"] },
  { id: "inlet_valve", name: "Water inlet valve", safetyLevel: "caution", verifyChecklist: ["Number of outlets matches", "Coil voltage matches", "Inlet thread size matches"] },
  { id: "door_gasket", name: "Door gasket", safetyLevel: "diy", verifyChecklist: ["Exact model or OEM part number", "Width × height match", "Fixing type (push-in or screw-on) matches"] },
  { id: "control_board", name: "Main control board", safetyLevel: "technician", verifyChecklist: ["Exact OEM part number only", "Software version compatible", "Fitted by a qualified technician"] },
];

export const components: Component[] = [
  { id: "c1", categoryId: "run_capacitor", name: "Run capacitor 35 µF 450 VAC (OEM)", manufacturer: "LG", partNumber: "0CZZW1H004M", specs: { capacitance_uf: 35, voltage_vac: 450, terminals: "2 × 2 spade", tolerance_pct: 5, max_temp_c: 70 }, isGeneric: false },
  { id: "c2", categoryId: "run_capacitor", name: "CBB65 35 µF 450 VAC capacitor", manufacturer: null, partNumber: "CBB65-35-450", specs: { capacitance_uf: 35, voltage_vac: 450, terminals: "2 × 2 spade", tolerance_pct: 5, max_temp_c: 70 }, isGeneric: true },
  { id: "c3", categoryId: "run_capacitor", name: "CBB65 35 µF 500 VAC capacitor", manufacturer: null, partNumber: "CBB65-35-500", specs: { capacitance_uf: 35, voltage_vac: 500, terminals: "2 × 4 spade", tolerance_pct: 5, max_temp_c: 85 }, isGeneric: true },
  { id: "c4", categoryId: "door_gasket", name: "Fridge door gasket RT28 (fresh food)", manufacturer: "Samsung", partNumber: "DA97-15464A", specs: { width_mm: 540, height_mm: 1020, fixing: "push-in" }, isGeneric: false },
  { id: "c5", categoryId: "drain_pump", name: "Drain pump 220 V 30 W", manufacturer: "LG", partNumber: "EAU61383505", specs: { voltage_v: 220, power_w: 30 }, isGeneric: false },
  { id: "c6", categoryId: "inlet_valve", name: "Inlet valve, 2-way", manufacturer: "LG", partNumber: "5221EA1009G", specs: { outlets: 2, coil_voltage_v: 220 }, isGeneric: false },
  { id: "c7", categoryId: "control_board", name: "Main PCB", manufacturer: "LG", partNumber: "EBR75857904", specs: { voltage_v: 220 }, isGeneric: false },
  { id: "c8", categoryId: "run_capacitor", name: "Pump capacitor 20 µF 450 VAC", manufacturer: null, partNumber: "CBB60-20-450", specs: { capacitance_uf: 20, voltage_vac: 450, terminals: "wire leads" }, isGeneric: true },
];

export const applianceModels: ApplianceModel[] = [
  { id: "m1", brand: "LG", modelNumber: "T2108VSAM", category: "washing_machine", manualUrl: "https://www.lg.com/", componentIds: ["c1", "c5", "c6", "c7"] },
  { id: "m2", brand: "Samsung", modelNumber: "RT28K3082S8", category: "refrigerator", manualUrl: "https://www.samsung.com/", componentIds: ["c4"] },
  { id: "m3", brand: "Pedrollo", modelNumber: "PKm 60", category: "water_pump", manualUrl: null, componentIds: ["c8"] },
];

export const compatibility: Compatibility[] = [
  { componentId: "c1", substituteId: "c2", matchType: "verified_compatible", evidenceNote: "Same ratings and terminals; confirmed by a verified technician on this model." },
  { componentId: "c1", substituteId: "c3", matchType: "spec_match_unverified", evidenceNote: "Higher voltage rating is acceptable on paper, but terminals differ (4 spades). Check the fit." },
];

export const suppliers: Supplier[] = [
  { id: "s1", name: "Lanka Electro Components", types: ["electronics"], phone: "0812223344", whatsapp: "94771234567", address: "45 Colombo Street, Kandy", district: "Kandy", lat: 7.2936, lng: 80.6350, openingHours: "Mon–Sat 8:30–18:00", verified: true },
  { id: "s2", name: "Hill Capital Appliance Parts", types: ["appliance_parts"], phone: "0814455667", whatsapp: "94712345678", address: "12 Dalada Veediya, Kandy", district: "Kandy", lat: 7.2926, lng: 80.6405, openingHours: "Mon–Sat 9:00–18:30", verified: true },
  { id: "s3", name: "Peradeniya Hardware & Motors", types: ["hardware", "appliance_parts"], phone: "0812388990", whatsapp: "94765554433", address: "220 Peradeniya Road, Kandy", district: "Kandy", lat: 7.2780, lng: 80.6180, openingHours: "Daily 8:00–19:00", verified: false },
  { id: "s4", name: "Katugastota Electricals", types: ["electronics", "hardware"], phone: "0812499001", whatsapp: "94778889900", address: "8 Main Street, Katugastota", district: "Kandy", lat: 7.3260, lng: 80.6250, openingHours: "Mon–Sat 8:00–17:30", verified: true },
];

export const listings: SupplierListing[] = [
  { id: "sl1", supplierId: "s1", componentId: "c2", freeText: null, priceLkr: 1850, stockStatus: "in_stock", updatedAt: "2026-12-16" },
  { id: "sl2", supplierId: "s1", componentId: "c3", freeText: null, priceLkr: 2100, stockStatus: "low_stock", updatedAt: "2026-12-16" },
  { id: "sl3", supplierId: "s2", componentId: "c1", freeText: null, priceLkr: 4500, stockStatus: "call_to_confirm", updatedAt: "2026-11-02" },
  { id: "sl4", supplierId: "s2", componentId: "c4", freeText: null, priceLkr: 7200, stockStatus: "in_stock", updatedAt: "2026-12-10" },
  { id: "sl5", supplierId: "s2", componentId: "c5", freeText: null, priceLkr: 5600, stockStatus: "in_stock", updatedAt: "2026-12-10" },
  { id: "sl6", supplierId: "s3", componentId: "c8", freeText: null, priceLkr: 950, stockStatus: "in_stock", updatedAt: "2026-12-12" },
  { id: "sl7", supplierId: "s4", componentId: "c2", freeText: null, priceLkr: 1700, stockStatus: "in_stock", updatedAt: "2026-12-18" },
  { id: "sl8", supplierId: "s4", componentId: null, freeText: "Assorted ceiling fan capacitors 2.5–4 µF", priceLkr: 350, stockStatus: "in_stock", updatedAt: "2026-12-18" },
];

export const partRequests: PartRequest[] = [
  { id: "pr1", description: "Door gasket for Samsung RT28K3082S8 freezer compartment", district: "Kandy", status: "open", createdAt: "2026-12-17", responses: [{ supplierId: "s2", priceLkr: 6900, message: "Can order in 5 days." }] },
  { id: "pr2", description: "Timer knob for Sisil twin-tub washing machine", district: "Kandy", status: "open", createdAt: "2026-12-18", responses: [] },
  { id: "pr3", description: "Thermostat for Prestige rice cooker 1.8 L", district: "Kandy", status: "found", createdAt: "2026-12-05", responses: [{ supplierId: "s1", priceLkr: 650, message: "In stock." }, { supplierId: "s4", priceLkr: 600, message: "Available." }] },
];

/** Suggested maintenance tasks per category (maintenance_templates). */
export const templates: Record<string, { title: string; intervalDays: number }[]> = {
  air_conditioner: [{ title: "Clean filters", intervalDays: 30 }, { title: "Professional service", intervalDays: 180 }],
  washing_machine: [{ title: "Clean drum and filter", intervalDays: 30 }],
  refrigerator: [{ title: "Clean condenser coils", intervalDays: 180 }, { title: "Check door gasket", intervalDays: 90 }],
  water_pump: [{ title: "Inspect operation / noise", intervalDays: 90 }],
  ceiling_fan: [{ title: "Clean blades, check wobble", intervalDays: 90 }],
  water_heater: [{ title: "Check for leaks / descale", intervalDays: 180 }],
};

// ---------- Lookups ----------
export const getAppliance = (id: string) => appliances.find((a) => a.id === id);
export const getComponent = (id: string) => components.find((c) => c.id === id);
export const getCategory = (id: string) => componentCategories.find((c) => c.id === id);
export const getSupplier = (id: string) => suppliers.find((s) => s.id === id);
export const getModel = (id: string | null) => (id ? applianceModels.find((m) => m.id === id) : undefined);
