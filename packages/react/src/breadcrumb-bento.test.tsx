import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Breadcrumb } from "./components/breadcrumb.js";
import { BentoGrid, BentoItem } from "./layout/bento-grid.js";
import { AgencyIntlProvider } from "./intl/AgencyIntlProvider.js";

const trail = [
  { label: "Workspace", href: "/workspace" },
  { label: "Projects", href: "/projects" },
  { label: "Project details" },
];

describe("Breadcrumb", () => {
  it("renders a labelled nav with links and a current page", () => {
    render(<Breadcrumb items={trail} />);
    const nav = screen.getByRole("navigation", { name: "Breadcrumb" });
    expect(nav).toBeTruthy();
    expect(
      screen.getByRole("link", { name: "Workspace" }).getAttribute("href"),
    ).toBe("/workspace");
    const current = screen.getByText("Project details");
    expect(current.getAttribute("aria-current")).toBe("page");
  });

  it("hides separators from assistive technology", () => {
    const { container } = render(<Breadcrumb items={trail} />);
    const separators = container.querySelectorAll(
      ".agency-breadcrumb-separator",
    );
    expect(separators.length).toBe(2);
    separators.forEach((node) =>
      expect(node.getAttribute("aria-hidden")).toBe("true"),
    );
  });

  it("localizes the accessible name through AgencyIntl", () => {
    render(
      <AgencyIntlProvider
        locale="am"
        messages={{ am: { common: { breadcrumb: "መንገድ" } } }}
      >
        <Breadcrumb items={trail} />
      </AgencyIntlProvider>,
    );
    expect(screen.getByRole("navigation", { name: "መንገድ" })).toBeTruthy();
  });

  it("falls back to English when a locale has no breadcrumb key", () => {
    render(
      <AgencyIntlProvider locale="am">
        <Breadcrumb items={trail} />
      </AgencyIntlProvider>,
    );
    expect(screen.getByRole("navigation", { name: "Breadcrumb" })).toBeTruthy();
  });
});

describe("BentoGrid", () => {
  it("applies column and row span classes to items", () => {
    const { container } = render(
      <BentoGrid>
        <BentoItem colSpan={2} rowSpan={2}>
          Hero
        </BentoItem>
        <BentoItem>Small</BentoItem>
      </BentoGrid>,
    );
    expect(container.querySelector(".agency-bento-grid")).toBeTruthy();
    const hero = screen.getByText("Hero");
    expect(hero.className).toContain("agency-bento-item--col-2");
    expect(hero.className).toContain("agency-bento-item--row-2");
    const small = screen.getByText("Small");
    expect(small.className).toContain("agency-bento-item--col-1");
    expect(small.className).toContain("agency-bento-item--row-1");
  });
});
