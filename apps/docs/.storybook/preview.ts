import type { Preview } from "@storybook/react";
import React from "react";
import "@dechasaejara/react/styles.css";

const MATURITY_TAGS = new Set(["alpha", "beta", "stable", "deprecated"]);

const preview: Preview = {
  parameters: {
    controls: { expanded: true },
    a11y: { test: "todo" },
  },
  decorators: [
    (Story, context) => {
      const maturity =
        (context.tags ?? []).find((tag) => MATURITY_TAGS.has(tag)) ?? null;
      return React.createElement(
        "div",
        null,
        maturity
          ? React.createElement(
              "div",
              {
                "data-maturity": maturity,
                style: {
                  display: "inline-block",
                  marginBottom: 12,
                  padding: "2px 8px",
                  borderRadius: 999,
                  fontSize: 12,
                  fontWeight: 600,
                  background: "#eef2ff",
                  color: "#3730a3",
                },
              },
              `maturity: ${maturity}`,
            )
          : null,
        React.createElement(Story),
      );
    },
  ],
};

export default preview;
