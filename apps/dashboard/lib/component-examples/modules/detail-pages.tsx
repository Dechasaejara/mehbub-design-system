"use client";

import type { ComponentExampleSection } from "../types";
import { importCode } from "../import-code";
import {
  Button,
  DetailBreadcrumbBar,
  DetailHeroCard,
  DetailLifecyclePanel,
  DetailOverviewCard,
  DetailOverviewSplit,
  DetailSummaryStrip,
  DetailTabTableCard,
  EntityCheckboxList,
  FitSelect,
  LifecycleAside,
} from "@dechasaejara/react";

export const detailPageSections: ComponentExampleSection[] = [
  {
    id: "detail-pages",
    title: "Detail page primitives",
    description:
      "Record breadcrumb, hero, KPI strip, overview split, lifecycle, and tab table card.",
    examples: [
      {
        id: "detail-hero",
        code: importCode(
          "DetailHeroCard",
          `<DetailBreadcrumbBar
  backHref="/records"
  parentLabel="Records"
  currentLabel="Acme Trading"
  entityCode="ORG-12"
  ariaLabel="Record breadcrumb"
/>
<DetailHeroCard
  ariaLabel="Organization"
  title="Acme Trading"
  subtitle="Importer"
  verified
  verifiedLabel="Verified"
  status="ACTIVE"
  actions={<Button size="sm">Edit</Button>}
  meta={[{ id: "tin", label: "TIN", value: "001234", mono: true }]}
/>`,
        ),
        render: (
          <div
            className="detail-layout detail-layout--record"
            style={{ display: "grid", gap: "1rem", minWidth: 0, width: "100%" }}
          >
            <DetailBreadcrumbBar
              backHref="#records"
              parentLabel="Records"
              currentLabel="Acme Trading"
              entityCode="ORG-12"
              ariaLabel="Record breadcrumb"
            />
            <DetailHeroCard
              ariaLabel="Organization"
              title="Acme Trading"
              subtitle="Importer"
              verified
              verifiedLabel="Verified"
              status="ACTIVE"
              actions={
                <Button size="sm" variant="secondary">
                  Edit
                </Button>
              }
              meta={[{ id: "tin", label: "TIN", value: "001234", mono: true }]}
            />
            <DetailSummaryStrip
              ariaLabel="Key figures"
              metrics={[
                {
                  id: "licenses",
                  label: "Licenses",
                  value: 4,
                  tabId: "licenses",
                },
                { id: "sites", label: "Sites", value: 2, tone: "gold" },
              ]}
            />
            <DetailOverviewSplit
              overview={
                <DetailOverviewCard
                  title="Overview"
                  description="Registry facts"
                >
                  <p>Legal name, TIN, and registration status.</p>
                </DetailOverviewCard>
              }
              lifecycle={
                <DetailLifecyclePanel
                  title="Lifecycle"
                  description="Workflow history"
                  steps={[
                    {
                      id: "created",
                      label: "Created",
                      at: "2026-01-02T10:00:00Z",
                    },
                  ]}
                  status="ACTIVE"
                />
              }
            />
            <DetailTabTableCard title="Licenses" recordsLabel="4 records shown">
              <p style={{ padding: "1rem" }}>
                Linked license rows render here.
              </p>
            </DetailTabTableCard>
          </div>
        ),
      },
    ],
  },
];

export const adminFormChromeSections: ComponentExampleSection[] = [
  {
    id: "admin-form-chrome",
    title: "Admin form chrome",
    description: "FitSelect, linked-entity checkboxes, and lifecycle aside.",
    examples: [
      {
        id: "fit-select",
        code: importCode(
          "FitSelect",
          `<FitSelect
  label="Region"
  options={[
    { value: "aa", label: "Addis Ababa" },
    { value: "or", label: "Oromia Regional State" },
  ]}
/>`,
        ),
        render: (
          <div style={{ display: "grid", gap: "1rem" }}>
            <FitSelect
              label="Region"
              options={[
                { value: "aa", label: "Addis Ababa" },
                { value: "or", label: "Oromia Regional State" },
              ]}
            />
            <EntityCheckboxList
              name="licenses"
              label="Linked licenses"
              options={[
                { value: "l1", label: "Import license" },
                { value: "l2", label: "Warehouse license" },
              ]}
              selected={["l1"]}
            />
            <LifecycleAside title="Next steps" description="Workflow actions">
              <Button size="sm">Approve</Button>
            </LifecycleAside>
          </div>
        ),
      },
    ],
  },
];
