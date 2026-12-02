import { NavIcon } from "./NavIcon.js";

export function ShellToggleButton({
  kind,
  label,
  expanded,
  onClick,
  className = "",
}: {
  kind: "collapse" | "expand";
  label: string;
  expanded?: boolean;
  onClick: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      className={`agency-shell-toggle-btn ${className}`.trim()}
      aria-label={label}
      aria-expanded={expanded}
      onClick={onClick}
    >
      <NavIcon
        name={kind === "expand" ? "expand" : "collapse"}
        className="agency-shell-toggle-icon"
      />
    </button>
  );
}
