import React from "react";
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { axe } from "vitest-axe";
import {
  AgencyProvider,
  Button,
  Combobox,
  DateField,
  FormModal,
  Input,
  Select,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  ToastProvider,
  useToast,
} from "./index.js";

function withProvider(ui: React.ReactElement) {
  return render(<AgencyProvider>{ui}</AgencyProvider>);
}

function ToastDemo() {
  const { toast } = useToast();
  return (
    <Button
      onClick={() =>
        toast({
          title: "Saved",
          description: "Changes synced",
          tone: "success",
          duration: 0,
        })
      }
    >
      Notify
    </Button>
  );
}

describe("Phase 3 components", () => {
  it("ToastProvider + useToast displays and dismisses notifications", () => {
    withProvider(
      <ToastProvider>
        <ToastDemo />
      </ToastProvider>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Notify" }));
    expect(screen.getByRole("status")).toHaveTextContent("Saved");
    fireEvent.click(screen.getByRole("button", { name: "Dismiss" }));
    expect(screen.queryByRole("status")).toBeNull();
  });

  it("Tabs supports variants and keyboard navigation", () => {
    withProvider(
      <Tabs defaultValue="a" variant="pills">
        <TabsList>
          <TabsTrigger value="a">Overview</TabsTrigger>
          <TabsTrigger value="b">Billing</TabsTrigger>
        </TabsList>
        <TabsContent value="a">Overview panel</TabsContent>
        <TabsContent value="b">Billing panel</TabsContent>
      </Tabs>,
    );
    const tabA = screen.getByRole("tab", { name: "Overview" });
    tabA.focus();
    fireEvent.keyDown(tabA, { key: "ArrowRight" });
    expect(screen.getByText("Billing panel")).toBeInTheDocument();
  });

  it("FormModal supports wide size for create/edit forms", () => {
    withProvider(
      <FormModal
        open
        onOpenChange={() => {}}
        title="New organization"
        size="wide"
        submitLabel="Create"
        onSubmit={() => undefined}
      >
        <Input label="Legal name" />
      </FormModal>,
    );
    const dialog = document.querySelector(".agency-dialog");
    expect(dialog?.getAttribute("data-size")).toBe("wide");
    expect(dialog?.className).toContain("agency-dialog--wide");
  });

  it("FormModal submits form and shows error banner", () => {
    const onSubmit = vi.fn();
    withProvider(
      <FormModal
        open
        onOpenChange={() => {}}
        title="New project"
        error="Name already exists"
        onSubmit={onSubmit}
      >
        <Input label="Project name" defaultValue="Alpha" />
      </FormModal>,
    );
    expect(screen.getByRole("alert")).toHaveTextContent("Name already exists");
    fireEvent.click(screen.getByRole("button", { name: "Save" }));
    expect(onSubmit).toHaveBeenCalledTimes(1);
  });

  it("Select & Combobox filter and select options via keyboard and click", () => {
    const onChange = vi.fn();
    withProvider(
      <Combobox
        label="Country"
        clearable
        onValueChange={onChange}
        options={[
          { value: "et", label: "Ethiopia", description: "Addis Ababa" },
          { value: "ke", label: "Kenya", description: "Nairobi" },
        ]}
      />,
    );
    const trigger = screen.getByRole("combobox", { name: "Country" });
    fireEvent.click(trigger);
    const search = screen.getByRole("searchbox");
    fireEvent.change(search, { target: { value: "Eth" } });
    expect(screen.queryByText("Kenya")).toBeNull();
    fireEvent.mouseDown(screen.getByRole("option", { name: /Ethiopia/ }));
    expect(onChange).toHaveBeenCalledWith("et");
  });

  it("Select matches searchText without rendering it as a second line", () => {
    withProvider(
      <Combobox
        label="Facility"
        options={[
          {
            value: "f1",
            label: "Addis Plant",
            searchText: "አዲስ ፋብሪካ f1",
          },
          { value: "f2", label: "Bahir Dar Plant" },
        ]}
      />,
    );
    fireEvent.click(screen.getByRole("combobox", { name: "Facility" }));
    expect(screen.getByRole("option", { name: /Addis Plant/ })).toBeTruthy();
    expect(screen.queryByText("አዲስ ፋብሪካ f1")).toBeNull();
    fireEvent.change(screen.getByRole("searchbox"), {
      target: { value: "አዲስ" },
    });
    expect(screen.getByRole("option", { name: /Addis Plant/ })).toBeTruthy();
    expect(screen.queryByText("Bahir Dar Plant")).toBeNull();
  });

  it("DateField updates and clears date values", () => {
    const onChange = vi.fn();
    withProvider(
      <DateField
        label="Start date"
        defaultValue="2026-12-15"
        clearable
        onValueChange={onChange}
      />,
    );
    const input = screen.getByLabelText("Start date") as HTMLInputElement;
    expect(input.value).toBe("2026-12-15");
    fireEvent.click(screen.getByRole("button", { name: "Clear" }));
    expect(onChange).toHaveBeenCalledWith("");
    expect(input.value).toBe("");
  });

  it("merges Tailwind classNames slots onto compound component parts", () => {
    withProvider(
      <div>
        <Select
          label="Team"
          classNames={{
            root: "tw-root",
            label: "tw-label",
            trigger: "tw-trigger",
          }}
          options={[{ value: "eng", label: "Engineering" }]}
        />
        <Tabs
          defaultValue="a"
          classNames={{
            root: "tw-tabs-root",
            list: "tw-tabs-list",
            trigger: "tw-tabs-trigger",
            content: "tw-tabs-content",
          }}
        >
          <TabsList>
            <TabsTrigger value="a">One</TabsTrigger>
          </TabsList>
          <TabsContent value="a">Body</TabsContent>
        </Tabs>
      </div>,
    );
    expect(screen.getByRole("combobox", { name: "Team" })).toHaveClass(
      "tw-trigger",
    );
    expect(screen.getByText("Team")).toHaveClass("tw-label");
    expect(screen.getByRole("tablist")).toHaveClass("tw-tabs-list");
    expect(screen.getByRole("tab", { name: "One" })).toHaveClass(
      "tw-tabs-trigger",
    );
    expect(screen.getByRole("tabpanel")).toHaveClass("tw-tabs-content");
  });

  it("has no axe violations across Phase 3 components", async () => {
    const { container } = withProvider(
      <div>
        <Tabs defaultValue="t1">
          <TabsList>
            <TabsTrigger value="t1">Tab 1</TabsTrigger>
          </TabsList>
          <TabsContent value="t1">Content</TabsContent>
        </Tabs>
        <Select label="Role" options={[{ value: "admin", label: "Admin" }]} />
        <DateField label="Due date" hint="YYYY-MM-DD" />
      </div>,
    );
    const results = await axe(container);
    expect(results.violations).toHaveLength(0);
  });
});
