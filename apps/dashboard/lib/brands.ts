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

/** Default studio brand — Mehbub modern palette (matches designs/mehbub layout). */
export const MehbubTheme: AgencyTheme = {
  ...defaultTheme,
  name: "Mehbub Modern",
};

export const workspaceBrands: WorkspaceBrand[] = [
  {
    id: "mehbub",
    name: "Mehbub Modern",
    industry: "Admin / SaaS",
    status: "Live",
    version: "0.1.0",
    theme: MehbubTheme,
    description:
      "Default modern (Mehbub) shell: purple accent, cohesive light/dark surfaces.",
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
