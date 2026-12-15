import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Button } from "./components/button.js";
import { AgencyIntlProvider } from "./intl/AgencyIntlProvider.js";

describe("Button variants", () => {
  it("renders the outline variant with its data attribute and class", () => {
    render(<Button variant="outline">Save</Button>);
    const button = screen.getByRole("button", { name: "Save" });
    expect(button.getAttribute("data-variant")).toBe("outline");
    expect(button.className).toContain("agency-button--outline");
  });

  it("keeps the tertiary alias working", () => {
    render(<Button variant="tertiary">Cancel</Button>);
    expect(
      screen
        .getByRole("button", { name: "Cancel" })
        .getAttribute("data-variant"),
    ).toBe("tertiary");
  });
});

describe("Button loading text", () => {
  it("uses the AgencyIntl loading label by default", () => {
    render(<Button loading>Save</Button>);
    expect(
      screen.getByText("Loading…", { selector: ".agency-visually-hidden" }),
    ).toBeTruthy();
  });

  it("uses locale messages from AgencyIntlProvider", () => {
    render(
      <AgencyIntlProvider
        locale="am"
        messages={{ am: { common: { loading: "በመጫን ላይ…" } } }}
      >
        <Button loading>ያስቀምጡ</Button>
      </AgencyIntlProvider>,
    );
    expect(
      screen.getByText("በመጫን ላይ…", { selector: ".agency-visually-hidden" }),
    ).toBeTruthy();
  });

  it("prefers an explicit loadingText prop", () => {
    render(
      <Button loading loadingText="Publishing draft">
        Publish
      </Button>,
    );
    expect(
      screen.getByText("Publishing draft", {
        selector: ".agency-visually-hidden",
      }),
    ).toBeTruthy();
  });
});
