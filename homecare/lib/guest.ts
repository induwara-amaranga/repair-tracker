// Shared by the browser and the server: AI results made before signing in.
import { z } from "zod";
import { categoryLabels } from "./categories";

// Plain ASCII only: guests' text goes into an AI prompt whose answer is cached for everyone with the same model.
const label = (name: string) =>
  z.string().trim().max(40, `${name} is too long`).regex(/^[A-Za-z0-9 .\-/+&()]*$/, `${name}: use English letters and numbers only`);

export const GuestAppliance = z.object({
  category: z.string().refine((c) => Object.hasOwn(categoryLabels, c), "Pick an appliance type"),
  brand: label("Brand"),
  modelNumber: label("Model number"),
});
export type GuestAppliance = z.infer<typeof GuestAppliance>;

export type PendingResult =
  | { kind: "schedule"; appliance: GuestAppliance; tasks: { title: string; intervalDays: number }[]; at: number }
  | { kind: "chat"; appliance: GuestAppliance; token: string; title: string; at: number };

export const GUEST_RESULT_DAYS = 7;
export const pendingKey = (kind: PendingResult["kind"]) => `repair-tracker:pending-${kind}`;
export const PENDING_EVENT = "repair-tracker:pending";
