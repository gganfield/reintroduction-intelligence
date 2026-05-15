import type { ReactNode } from "react";

export function Field({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label className="field-label">{label}</label>
      {children}
    </div>
  );
}

export function SelectField({
  label,
  value,
  options,
  onChange,
  includeAll,
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (v: string) => void;
  includeAll?: string;
}) {
  const allOptions = includeAll ? [`All ${includeAll}`, ...options] : options;
  return (
    <Field label={label}>
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        {allOptions.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </Field>
  );
}
