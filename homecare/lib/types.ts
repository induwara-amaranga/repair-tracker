// Front-end shapes of the database rows (MVP_IMPLEMENTATION_GUIDE.md, section 6).
// lib/data.ts maps Supabase rows (snake_case) into these.

export type SafetyLevel = "diy" | "caution" | "technician";
export type MatchType = "exact" | "oem_superseded" | "verified_compatible" | "spec_match_unverified";
export type StockStatus = "in_stock" | "low_stock" | "call_to_confirm" | "out_of_stock";

export interface Home {
  id: string;
  name: string;
  city: string;
  district: string; // state, region or district (free text)
  country: string | null; // ISO code
  currency: string; // ISO code; every amount in the home is in this currency
  timeZone: string;
  location: [number, number] | null; // rounded to about 1 km
}

export interface Appliance {
  id: string;
  homeId: string;
  room: string;
  category: string; // e.g. washing_machine
  brand: string;
  modelNumber: string;
  nickname: string;
  purchaseDate: string | null; // ISO date
  purchasePrice: number | null;
  warrantyUntil: string | null;
  applianceModelId: string | null;
  serialNumber: string | null;
  notes: string | null;
}

export interface MaintenanceTask {
  id: string;
  applianceId: string;
  title: string;
  intervalDays: number | null; // null = one-off task
  nextDueOn: string;
  assignedTo: string | null;
}

export interface MaintenanceLog {
  id: string;
  taskId: string;
  doneOn: string;
  cost: number;
  notes?: string;
}

export interface Repair {
  id: string;
  applianceId: string;
  problem: string;
  partDescription: string | null;
  componentId: string | null;
  repairedBy: "self" | "technician" | "service_center" | "other";
  technicianName: string | null;
  supplierId: string | null;
  partsCost: number;
  labourCost: number;
  repairedOn: string;
  warrantyUntil: string | null;
  outcome: "fixed" | "partially_fixed" | "not_fixed";
}

export interface ComponentCategory {
  id: string;
  name: string;
  safetyLevel: SafetyLevel;
  verifyChecklist: string[];
}

export interface Component {
  id: string;
  categoryId: string;
  name: string;
  manufacturer: string | null;
  partNumber: string | null;
  specs: Record<string, string | number>;
  isGeneric: boolean;
}

export interface ApplianceModel {
  id: string;
  brand: string;
  modelNumber: string;
  category: string;
  manualUrl: string | null;
  componentIds: string[];
}

export interface Compatibility {
  componentId: string;
  substituteId: string;
  matchType: MatchType;
  evidenceNote: string;
}

export interface Supplier {
  id: string;
  ownerId: string | null;
  name: string;
  types: string[];
  phone: string;
  whatsapp: string; // digits with country code
  address: string;
  district: string;
  country: string | null;
  currency: string; // its prices are in this currency
  lat: number;
  lng: number;
  openingHours: string;
  verified: boolean;
}

export interface SupplierListing {
  id: string;
  supplierId: string;
  componentId: string | null;
  freeText: string | null;
  price: number | null;
  stockStatus: StockStatus;
  updatedAt: string;
}

export interface PartRequest {
  id: string;
  description: string;
  area: string;
  status: "open" | "found" | "closed";
  createdAt: string;
  responses: { supplierId: string; supplierName: string; phone: string; whatsapp: string; price: number | null; currency: string; message: string }[];
}
