import { EgmsTheme } from "@dechasaejara/brand-egms";
import { defaultTheme, type AgencyTheme } from "@dechasaejara/themes";

export type WorkspaceBrand = {
  id: string;
  name: string;
  industry: string;
  status: string;
  version: string;
  theme: AgencyTheme;
  description: string;
};

/** Default studio brand — Volgh modern palette (matches designs/volgh layout). */
export const VolghTheme: AgencyTheme = {
  ...defaultTheme,
  name: "Volgh Modern",
};

export const workspaceBrands: WorkspaceBrand[] = [
  {
    id: "volgh",
    name: "Volgh Modern",
    industry: "Admin / SaaS",
    status: "Live",
    version: "0.1.0",
    theme: VolghTheme,
    description:
      "Default modern (Volgh) shell: purple accent, cohesive light/dark surfaces.",
  },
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
