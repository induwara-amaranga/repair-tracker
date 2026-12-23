import { coolingGuides } from "./cooling";
import { powerGuides } from "./power";
import { pumpGuides } from "./pumps";
import { twinTubGuides } from "./twin-tub";
import type { Guide } from "./types";
import { washingMachineGuides } from "./washing-machine";

/** Order matters: the landing page shows the first "fix" guides, so the least covered topics elsewhere come first. */
export const guides: Guide[] = [...twinTubGuides, ...pumpGuides, ...coolingGuides, ...powerGuides, ...washingMachineGuides];
export const getGuide = (slug: string) => guides.find((g) => g.slug === slug);
