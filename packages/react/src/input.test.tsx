import React from "react";
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { axe } from "vitest-axe";
import { Input } from "./index.js";

describe("Input", () => {
  it("renders label, hint, default variant/size, and merges className", () => {
    render(
      <Input
        label="Email"
        hint="We will not share your email."
        className="custom-input"
      />,
    );

    const input = screen.getByLabelText("Email");
    expect(input.className).toContain("agency-input");
    expect(input.className).toContain("agency-input--default");
    expect(input.className).toContain("agency-input--md");
    expect(input.className).toContain("custom-input");
    expect(input.getAttribute("data-variant")).toBe("default");
    expect(input.getAttribute("data-size")).toBe("md");
    expect(input.getAttribute("aria-describedby")).toContain("-hint");
  });

  it("supports filled and subtle variants and sm/lg sizes", () => {
    const { rerender } = render(
      <Input label="Search" variant="filled" size="sm" />,
    );
    let input = screen.getByLabelText("Search");
    expect(input.className).toContain("agency-input--filled");
    expect(input.className).toContain("agency-input--sm");
    expect(input.getAttribute("data-variant")).toBe("filled");
    expect(input.getAttribute("data-size")).toBe("sm");

    rerender(<Input label="Search" variant="subtle" size="lg" />);
    input = screen.getByLabelText("Search");
    expect(input.className).toContain("agency-input--subtle");
    expect(input.className).toContain("agency-input--lg");
    expect(input.getAttribute("data-variant")).toBe("subtle");
    expect(input.getAttribute("data-size")).toBe("lg");
  });

  it("renders error state with alert role, aria-invalid, and data-invalid", () => {
    render(
      <Input
        label="Username"
        hint="3-20 characters"
        error="Username is required"
      />,
    );

    const input = screen.getByLabelText("Username");
    const alert = screen.getByRole("alert");
    expect(alert.textContent).toBe("Username is required");
    expect(input.getAttribute("aria-invalid")).toBe("true");
    expect(input.getAttribute("data-invalid")).toBe("true");
    expect(input.getAttribute("aria-describedby")).toBe(alert.id);
  });

  it("sets data-disabled for disabled and aria-disabled", () => {
    const { rerender } = render(<Input label="Code" disabled />);
    let input = screen.getByLabelText("Code") as HTMLInputElement;
    expect(input.disabled).toBe(true);
    expect(input.getAttribute("data-disabled")).toBe("true");

    rerender(<Input label="Code" aria-disabled="true" />);
    input = screen.getByLabelText("Code") as HTMLInputElement;
    expect(input.getAttribute("aria-disabled")).toBe("true");
    expect(input.getAttribute("data-disabled")).toBe("true");
  });

  it("forwards ref, supports asChild, and handles typing", () => {
    const ref = React.createRef<HTMLInputElement>();
    const onChange = vi.fn();
    render(<Input ref={ref} label="Name" onChange={onChange} />);

    expect(ref.current).toBeInstanceOf(HTMLInputElement);
    fireEvent.change(ref.current!, { target: { value: "Abebe" } });
    expect(onChange).toHaveBeenCalledTimes(1);

    const { container } = render(
      <Input label="Custom" asChild>
        <input type="email" data-testid="slotted-input" />
      </Input>,
    );
    const slotted = screen.getByTestId("slotted-input");
    expect(slotted.className).toContain("agency-input");
    expect(container.querySelector("label")?.getAttribute("for")).toBe(
      slotted.id,
    );
  });

  it("has no axe accessibility violations", async () => {
    const { container } = render(
      <div>
        <Input label="Email" hint="Work email" />
        <Input label="Password" type="password" error="Too short" />
      </div>,
    );
    const results = await axe(container);
    expect(results.violations).toHaveLength(0);
  });
});
