"use client";

import { useAgencyIntl } from "../intl/AgencyIntlProvider.js";

export type EntityCheckboxOption = {
  value: string;
  label: string;
};

export type EntityCheckboxListProps = {
  locale?: string;
  name: string;
  label: string;
  options: EntityCheckboxOption[];
  emptyKey?: string;
  emptyLabel?: string;
  selected?: string[];
};

export function EntityCheckboxList({
  name,
  label,
  options,
  emptyLabel,
  selected,
}: EntityCheckboxListProps) {
  const intl = useAgencyIntl();
  const emptyText = emptyLabel ?? intl.t("admin.noLinkedOptions");

  return (
    <fieldset className="agency-entity-checkbox-list">
      <legend className="agency-entity-checkbox-list-legend">{label}</legend>
      {options.length === 0 ? (
        <p className="agency-entity-checkbox-list-empty">{emptyText}</p>
      ) : (
        <ul className="agency-entity-checkbox-list-options">
          {options.map((option) => (
            <li key={option.value}>
              <label className="agency-entity-checkbox-list-option">
                <input
                  className="agency-entity-checkbox-list-input"
                  type="checkbox"
                  name={name}
                  value={option.value}
                  defaultChecked={selected?.includes(option.value)}
                />
                <span>{option.label}</span>
              </label>
            </li>
          ))}
        </ul>
      )}
    </fieldset>
  );
}
