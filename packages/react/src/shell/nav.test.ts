import { describe, expect, it } from "vitest";
import {
  collectOpenIds,
  isCurrentNavItem,
  nodeContainsPath,
  type ShellNavNode,
} from "./nav.js";

const tree: ShellNavNode[] = [
  {
    id: "components",
    label: "Components",
    href: "/components",
    children: [
      {
        id: "actions",
        label: "Actions",
        children: [
          { id: "button", label: "Button", href: "/components/button" },
        ],
      },
    ],
  },
];

describe("shell nav helpers", () => {
  it("detects nested active routes", () => {
    expect(
      isCurrentNavItem("/components/button", "/components/button", tree),
    ).toBe(true);
    expect(isCurrentNavItem("/components", "/components/button", tree)).toBe(
      false,
    );
  });

  it("opens ancestors for the current path", () => {
    expect(collectOpenIds(tree, "/components/button")).toEqual(
      expect.arrayContaining(["components", "actions"]),
    );
  });

  it("matches section containment", () => {
    expect(nodeContainsPath(tree[0]!, "/components/button")).toBe(true);
  });
});
