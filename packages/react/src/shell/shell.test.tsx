import React from "react";
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { AppShell } from "./AppShell.js";
import { Sidebar } from "./Sidebar.js";
import { Topbar } from "./Topbar.js";
import { MEHBUB_SIDEBAR_SECTIONS } from "./nav.js";

describe("Shell layout components (Sidebar, Topbar, AppShell)", () => {
  it("renders Sidebar Mehbub grouped sections, nested collapsible menus, badges, and active state", () => {
    render(
      <Sidebar
        pathname="/components/button"
        brand={{ product: "Mehbub", title: "Design System", href: "/" }}
        collapsed={false}
        onToggleCollapse={() => {}}
        onRequestExpand={() => {}}
        sections={MEHBUB_SIDEBAR_SECTIONS}
      />,
    );

    for (const heading of [
      "MAIN",
      "WIDGETS & MAPS",
      "ELEMENTS",
      "FORMS & ICONS",
      "CHARTS & TABLES",
    ]) {
      expect(screen.getByText(heading)).toBeTruthy();
    }
    expect(screen.getByText("Dashboards")).toBeTruthy();
    expect(screen.getByText("Widgets")).toBeTruthy();
    expect(screen.getByText("Nested Menu")).toBeTruthy();
    const activeLink = screen.getByRole("link", { name: "Buttons" });
    expect(activeLink.getAttribute("aria-current")).toBe("page");
    expect(activeLink.getAttribute("href")).toBe("/components/button");
    const homeLink = screen.getByRole("link", { name: "Sales" });
    expect(homeLink.getAttribute("aria-current")).toBeNull();
  });

  it("closes Sidebar mobile drawer on Escape key", () => {
    const onClose = vi.fn();
    render(
      <Sidebar
        pathname="/"
        brand={{ title: "Studio" }}
        collapsed={false}
        mobileOpen
        onMobileClose={onClose}
        onToggleCollapse={() => {}}
        onRequestExpand={() => {}}
        items={[{ id: "home", label: "Home", href: "/" }]}
      />,
    );

    fireEvent.keyDown(window, { key: "Escape" });
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("renders Topbar with toggle, search submit trigger, and Mehbub utility cluster", () => {
    const onToggle = vi.fn();
    const onSearch = vi.fn();
    const onSubmit = vi.fn();
    const onStyleChange = vi.fn();
    const onThemeToggle = vi.fn();
    const onSettings = vi.fn();
    render(
      <Topbar
        onToggleSidebar={onToggle}
        sidebarExpanded
        search={{ onChange: onSearch, onSubmit }}
        utilities={{
          styleSelect: {
            value: "classic",
            options: [
              { value: "classic", label: "Classic" },
              { value: "glassmorphism", label: "Glassmorphism" },
            ],
            onChange: onStyleChange,
          },
          themeToggle: { mode: "light", onToggle: onThemeToggle },
          fullscreen: true,
          settings: { onClick: onSettings },
        }}
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: "Toggle navigation" }));
    expect(onToggle).toHaveBeenCalledTimes(1);

    const searchInput = screen.getByPlaceholderText("Search for Results...");
    fireEvent.change(searchInput, { target: { value: "button" } });
    expect(onSearch).toHaveBeenCalledWith("button");

    fireEvent.click(screen.getByRole("button", { name: "Submit search" }));
    expect(onSubmit).toHaveBeenCalledWith("button");

    fireEvent.change(screen.getByRole("combobox", { name: "Design style" }), {
      target: { value: "glassmorphism" },
    });
    expect(onStyleChange).toHaveBeenCalledWith("glassmorphism");

    fireEvent.click(screen.getByRole("button", { name: "Switch to dark mode" }));
    expect(onThemeToggle).toHaveBeenCalledTimes(1);

    expect(screen.getByRole("button", { name: "Enter fullscreen" })).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: "Open settings" }));
    expect(onSettings).toHaveBeenCalledTimes(1);
  });

  it("composes Sidebar, Topbar, and main workspace inside AppShell", () => {
    render(
      <AppShell
        sidebar={{
          pathname: "/",
          brand: { title: "Mehbub" },
          sections: [
            {
              id: "main",
              heading: "MAIN",
              items: [{ id: "overview", label: "Overview", href: "/" }],
            },
          ],
        }}
        topbar={{ search: true, actions: <span>Actions</span> }}
      >
        <div>Workspace Content</div>
      </AppShell>,
    );

    expect(screen.getByText("MAIN")).toBeTruthy();
    expect(screen.getByPlaceholderText("Search for Results...")).toBeTruthy();
    expect(screen.getByText("Workspace Content")).toBeTruthy();
  });
});
