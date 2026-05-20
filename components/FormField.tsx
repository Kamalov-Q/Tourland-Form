"use client";

import { FormFieldConfig } from "@/lib/types";
import { CheckCircle } from "lucide-react";

interface Props {
  field: FormFieldConfig;
  value: unknown;
  onChange: (val: unknown) => void;
  disabled?: boolean;
}

export function FormField({ field, value, onChange, disabled }: Props) {
  const baseInput =
    "w-full px-4 py-3 rounded-2xl border border-[var(--border)] bg-[var(--input-bg)] text-[var(--foreground)] placeholder-[var(--muted)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/30 focus:border-[var(--primary)] transition-all duration-200 font-medium text-sm";

  if (field.type === "textarea") {
    return (
      <textarea
        rows={4}
        value={(value as string) ?? ""}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        className={`${baseInput} resize-none`}
      />
    );
  }

  if (field.type === "select") {
    return (
      <select
        value={(value as string) ?? ""}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        className={`${baseInput} appearance-none cursor-pointer`}
      >
        <option value="">— Tanlang —</option>
        {(field.options ?? []).map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    );
  }

  if (field.type === "radio") {
    return (
      <div className="space-y-2.5">
        {(field.options ?? []).map((opt) => {
          const checked = value === opt;
          return (
            <label
              key={opt}
              className="flex items-center gap-3 cursor-pointer group"
            >
              <input
                type="radio"
                name={field.label}
                value={opt}
                checked={checked}
                onChange={() => onChange(opt)}
                disabled={disabled}
                className="sr-only"
              />
              <span
                className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all duration-150 ${
                  checked
                    ? "border-[var(--primary)] bg-[var(--primary)]"
                    : "border-[var(--muted)] group-hover:border-[var(--primary)]"
                }`}
              >
                {checked && (
                  <span className="w-2 h-2 bg-white rounded-full block" />
                )}
              </span>
              <span className="text-sm font-medium text-[var(--foreground)]/80 group-hover:text-[var(--foreground)] transition-colors">
                {opt}
              </span>
            </label>
          );
        })}
      </div>
    );
  }

  if (field.type === "checkbox") {
    const current = Array.isArray(value) ? (value as string[]) : [];
    return (
      <div className="space-y-2.5">
        {(field.options ?? []).map((opt) => {
          const checked = current.includes(opt);
          return (
            <label
              key={opt}
              className="flex items-center gap-3 cursor-pointer group"
            >
              <input
                type="checkbox"
                value={opt}
                checked={checked}
                onChange={(e) => {
                  const next = e.target.checked
                    ? [...current, opt]
                    : current.filter((v) => v !== opt);
                  onChange(next);
                }}
                disabled={disabled}
                className="sr-only"
              />
              <span
                className={`w-5 h-5 rounded-md border-2 flex items-center justify-center flex-shrink-0 transition-all duration-150 ${
                  checked
                    ? "border-[var(--primary)] bg-[var(--primary)]"
                    : "border-[var(--muted)] group-hover:border-[var(--primary)]"
                }`}
              >
                {checked && <CheckCircle className="w-3.5 h-3.5 text-white" />}
              </span>
              <span className="text-sm font-medium text-[var(--foreground)]/80 group-hover:text-[var(--foreground)] transition-colors">
                {opt}
              </span>
            </label>
          );
        })}
      </div>
    );
  }

  if (field.type === "multi_select") {
    const current = Array.isArray(value) ? (value as string[]) : [];
    return (
      <select
        multiple
        value={current}
        onChange={(e) => {
          const selected = Array.from(
            e.target.selectedOptions,
            (o) => o.value
          );
          onChange(selected);
        }}
        disabled={disabled}
        className={`${baseInput} h-32`}
      >
        {(field.options ?? []).map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    );
  }

  // text | phone fallback
  return (
    <input
      type={field.type === "phone" ? "tel" : "text"}
      value={(value as string) ?? ""}
      onChange={(e) => onChange(e.target.value)}
      placeholder={field.type === "phone" ? "+998 90 000 00 00" : ""}
      disabled={disabled}
      className={baseInput}
    />
  );
}
