import React from "react";
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { axe } from "vitest-axe";
import { TextArea } from "./index.js";

describe("TextArea", () => {
  it("renders label, default variant/size/resize/rows, and merges className", () => {
    render(
      <TextArea
        label="Bio"
        hint="Max 280 characters"
        className="custom-textarea"
      />,
    );

    const textarea = screen.getByLabelText("Bio") as HTMLTextAreaElement;
    expect(textarea.tagName).toBe("TEXTAREA");
    expect(textarea.className).toContain("agency-textarea");
    expect(textarea.className).toContain("agency-textarea--default");
    expect(textarea.className).toContain("agency-textarea--md");
    expect(textarea.className).toContain("agency-textarea--resize-vertical");
    expect(textarea.className).toContain("custom-textarea");
    expect(textarea.rows).toBe(4);
    expect(textarea.getAttribute("data-variant")).toBe("default");
    expect(textarea.getAttribute("data-size")).toBe("md");
    expect(textarea.getAttribute("aria-describedby")).toContain("-hint");
  });

  it("supports filled/subtle variants, sm/lg sizes, and resize modes", () => {
    const { rerender } = render(
      <TextArea label="Notes" variant="filled" size="sm" resize="none" />,
    );
    let textarea = screen.getByLabelText("Notes");
    expect(textarea.className).toContain("agency-textarea--filled");
    expect(textarea.className).toContain("agency-textarea--sm");
    expect(textarea.className).toContain("agency-textarea--resize-none");

    rerender(
      <TextArea
        label="Notes"
        variant="subtle"
        size="lg"
        resize="both"
        rows={8}
      />,
    );
    textarea = screen.getByLabelText("Notes") as HTMLTextAreaElement;
    expect(textarea.className).toContain("agency-textarea--subtle");
    expect(textarea.className).toContain("agency-textarea--lg");
    expect(textarea.className).toContain("agency-textarea--resize-both");
    expect((textarea as HTMLTextAreaElement).rows).toBe(8);
  });

  it("renders error state with alert role, aria-invalid, and data-invalid", () => {
    render(
      <TextArea
        label="Message"
        hint="Be concise"
        error="Message is required"
      />,
    );

    const textarea = screen.getByLabelText("Message");
    const alert = screen.getByRole("alert");
    expect(alert.textContent).toBe("Message is required");
    expect(textarea.getAttribute("aria-invalid")).toBe("true");
    expect(textarea.getAttribute("data-invalid")).toBe("true");
    expect(textarea.getAttribute("aria-describedby")).toBe(alert.id);
  });

  it("sets data-disabled for disabled and aria-disabled", () => {
    const { rerender } = render(<TextArea label="Notes" disabled />);
    let textarea = screen.getByLabelText("Notes") as HTMLTextAreaElement;
    expect(textarea.disabled).toBe(true);
    expect(textarea.getAttribute("data-disabled")).toBe("true");

    rerender(<TextArea label="Notes" aria-disabled="true" />);
    textarea = screen.getByLabelText("Notes") as HTMLTextAreaElement;
    expect(textarea.getAttribute("aria-disabled")).toBe("true");
    expect(textarea.getAttribute("data-disabled")).toBe("true");
  });

  it("forwards ref, supports asChild, and handles typing", () => {
    const ref = React.createRef<HTMLTextAreaElement>();
    const onChange = vi.fn();
    render(<TextArea ref={ref} label="Comment" onChange={onChange} />);

    expect(ref.current).toBeInstanceOf(HTMLTextAreaElement);
    fireEvent.change(ref.current!, { target: { value: "Hello" } });
    expect(onChange).toHaveBeenCalledTimes(1);

    const { container } = render(
      <TextArea label="Custom" asChild>
        <textarea data-testid="slotted-textarea" />
      </TextArea>,
    );
    const slotted = screen.getByTestId("slotted-textarea");
    expect(slotted.className).toContain("agency-textarea");
    expect(container.querySelector("label")?.getAttribute("for")).toBe(
      slotted.id,
    );
  });

  it("has no axe accessibility violations", async () => {
    const { container } = render(
      <div>
        <TextArea label="Summary" hint="Short description" />
        <TextArea label="Feedback" error="Too short" />
      </div>,
    );
    const results = await axe(container);
    expect(results.violations).toHaveLength(0);
  });
});
