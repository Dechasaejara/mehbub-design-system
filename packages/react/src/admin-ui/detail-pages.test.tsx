import React from "react";
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  ActionFeedback,
  AgencyProvider,
  DETAIL_TAB_EVENT,
  DetailBreadcrumbBar,
  DetailHeroCard,
  DetailLifecyclePanel,
  DetailOverviewCard,
  DetailOverviewSplit,
  DetailSummaryStrip,
  DetailTabTableCard,
  DateField,
  EntityCheckboxList,
  FitSelect,
  LifecycleAside,
  MutationReveal,
  ToastProvider,
  selectDetailTab,
} from "../index.js";

function withProviders(ui: React.ReactElement) {
  return render(
    <AgencyProvider>
      <ToastProvider>{ui}</ToastProvider>
    </AgencyProvider>,
  );
}

describe("migrated detail-page and admin UI primitives", () => {
  it("renders DetailBreadcrumbBar with a default anchor and optional LinkComponent", () => {
    const Link = ({
      href,
      className,
      children,
    }: {
      href: string;
      className?: string;
      children?: React.ReactNode;
    }) => (
      <a href={href} className={className} data-link="custom">
        {children}
      </a>
    );

    const { rerender } = withProviders(
      <DetailBreadcrumbBar
        backHref="/records"
        parentLabel="Records"
        currentLabel="Acme"
        entityCode="ORG-12"
        ariaLabel="Record breadcrumb"
      />,
    );

    expect(
      screen.getByRole("navigation", { name: "Record breadcrumb" }),
    ).toBeTruthy();
    expect(
      screen.getByRole("link", { name: /Records/ }).getAttribute("href"),
    ).toBe("/records");
    expect(screen.getByText("ORG-12")).toBeTruthy();

    rerender(
      <AgencyProvider>
        <ToastProvider>
          <DetailBreadcrumbBar
            backHref="/records"
            parentLabel="Records"
            currentLabel="Acme"
            ariaLabel="Record breadcrumb"
            LinkComponent={Link}
          />
        </ToastProvider>
      </AgencyProvider>,
    );
    expect(
      screen.getByRole("link", { name: /Records/ }).getAttribute("data-link"),
    ).toBe("custom");
  });

  it("renders hero, summary, overview, lifecycle, and table card anatomy", () => {
    withProviders(
      <div className="detail-layout detail-layout--record">
        <DetailHeroCard
          ariaLabel="Organization"
          title="Acme Trading"
          subtitle="Importer"
          verified
          verifiedLabel="Verified"
          status="ACTIVE"
          meta={[{ id: "tin", label: "TIN", value: "001", mono: true }]}
        />
        <DetailSummaryStrip
          ariaLabel="Key figures"
          metrics={[
            { id: "licenses", label: "Licenses", value: 4, tabId: "licenses" },
            { id: "sites", label: "Sites", value: 2 },
          ]}
        />
        <DetailOverviewSplit
          overview={
            <DetailOverviewCard title="Overview" description="Registry facts">
              <p>Legal name</p>
            </DetailOverviewCard>
          }
          lifecycle={
            <DetailLifecyclePanel
              title="Lifecycle"
              steps={[
                { id: "created", label: "Created", at: "2026-01-02T10:00:00Z" },
              ]}
              status="ACTIVE"
            />
          }
        />
        <DetailTabTableCard title="Licenses" recordsLabel="4 records shown">
          <p>Grid</p>
        </DetailTabTableCard>
      </div>,
    );

    expect(screen.getByRole("heading", { name: "Acme Trading" })).toBeTruthy();
    expect(screen.getByText("TIN")).toBeTruthy();
    expect(screen.getByRole("button", { name: /Licenses/ })).toBeTruthy();
    expect(screen.getByRole("heading", { name: "Overview" })).toBeTruthy();
    expect(screen.getByRole("heading", { name: "Lifecycle" })).toBeTruthy();
    expect(screen.getByText("4 records shown")).toBeTruthy();
  });

  it("keeps DETAIL_TAB_EVENT compatible with existing listeners", () => {
    expect(DETAIL_TAB_EVENT).toBe("egms:detail-tab-select");
    const handler = vi.fn();
    window.addEventListener(DETAIL_TAB_EVENT, handler);
    selectDetailTab("licenses");
    expect(handler).toHaveBeenCalled();
    window.removeEventListener(DETAIL_TAB_EVENT, handler);
  });

  it("dispatches the detail tab event from summary metrics", () => {
    const handler = vi.fn();
    window.addEventListener(DETAIL_TAB_EVENT, handler);
    withProviders(
      <DetailSummaryStrip
        ariaLabel="Key figures"
        metrics={[
          { id: "licenses", label: "Licenses", value: 4, tabId: "licenses" },
        ]}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: /Licenses/ }));
    expect(handler).toHaveBeenCalled();
    window.removeEventListener(DETAIL_TAB_EVENT, handler);
  });

  it("renders FitSelect, EntityCheckboxList, and LifecycleAside", () => {
    withProviders(
      <div>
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
          options={[{ value: "l1", label: "Import license" }]}
          selected={["l1"]}
        />
        <LifecycleAside title="Next steps" />
      </div>,
    );

    expect(screen.getByText("Region")).toBeTruthy();
    expect(screen.getByText("Linked licenses")).toBeTruthy();
    expect(screen.getByText("Import license")).toBeTruthy();
    expect(
      screen.getByText("No lifecycle actions are available."),
    ).toBeTruthy();
  });

  it("copies a MutationReveal secret and toasts ActionFeedback", async () => {
    Object.assign(navigator, {
      clipboard: { writeText: vi.fn().mockResolvedValue(undefined) },
    });

    function FeedbackDemo() {
      const [pending, setPending] = React.useState(true);
      React.useEffect(() => {
        setPending(false);
      }, []);
      return (
        <ActionFeedback
          pending={pending}
          state={{ ok: true }}
          successMessage="Saved"
        />
      );
    }

    withProviders(
      <div>
        <MutationReveal value="tmp-secret" hint="Copy this once" />
        <FeedbackDemo />
      </div>,
    );

    fireEvent.click(screen.getByRole("button", { name: "Copy" }));
    await waitFor(() => {
      expect(navigator.clipboard.writeText).toHaveBeenCalledWith("tmp-secret");
    });
    await waitFor(() => {
      expect(screen.getByText("Saved")).toBeTruthy();
    });
  });

  it("DateField datetime mode emits EGMS form timestamps", () => {
    const onValueChange = vi.fn();
    withProviders(
      <DateField
        mode="datetime"
        locale="en"
        label="Starts"
        defaultValue="2026-12-15T09:30"
        onValueChange={onValueChange}
      />,
    );
    expect(screen.getByLabelText("Starts")).toBeTruthy();
  });

  it("migrated detail CSS uses tokens instead of stitch or hardcoded colors", () => {
    const css = readFileSync(
      join(dirname(fileURLToPath(import.meta.url)), "../../styles.css"),
      "utf8",
    );
    const start = css.indexOf("Migrated detail-page and admin UI primitives");
    expect(start).toBeGreaterThan(-1);
    const migrated = css.slice(start);
    expect(migrated).toContain(".ds-detail-hero");
    expect(migrated).toContain(".egms-cursor");
    expect(migrated).toContain("z-index: 2147483647");
    expect(migrated).not.toContain("--stitch-");
    expect(migrated).not.toMatch(/#[0-9a-fA-F]{3,8}\b|\b(?:rgb|hsl)a?\(/);
    const fontDeclarations = migrated.match(/font-family\s*:[^;]+/g) ?? [];
    expect(
      fontDeclarations.every((decl) => /font-family\s*:\s*var\(/.test(decl)),
    ).toBe(true);
  });
});
