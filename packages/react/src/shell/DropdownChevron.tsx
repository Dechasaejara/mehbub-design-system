import { NavIcon } from "./NavIcon.js";

export function DropdownChevron({
  open = false,
  className = "",
}: {
  open?: boolean;
  className?: string;
}) {
  return (
    <NavIcon
      name="chevron"
      className={[
        "agency-nav-item-chevron",
        open ? "is-open" : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    />
  );
}