import { EgmsTheme } from "@dechasaejara/brand-egms";
import type { AgencyTheme } from "@dechasaejara/themes";

export type WorkspaceBrand = {
  id: string;
  name: string;
  industry: string;
  status: string;
  version: string;
  theme: AgencyTheme;
  description: string;
};

export const workspaceBrands: WorkspaceBrand[] = [
  {
    id: "egms",
    name: "Ethiopian Goods Marking System",
    industry: "Public sector",
    status: "Live",
    version: "0.1.0",
    theme: EgmsTheme,
    description:
      "Admin portal brand tokens from egms-admin (logo blue #016BC4, silver #BAC2CC, gold accent #FDBE03).",
  },
];
