import type { ReactNode } from "react";

export type ChipOption<T extends string> = { id: T; content: ReactNode; label: string; disabled?: boolean };

/**
 * A row of one-tap choices, three across. `variant="chip"` is the big period/shift tile,
 * `variant="gchip"` the compact group chip inside a child card. Exactly one is selected.
 */
export function ChipRow<T extends string>({ label, options, value, onChange, variant = "chip" }: {
  label: string; options: ChipOption<T>[]; value: T | null; onChange: (id: T) => void; variant?: "chip" | "gchip";
}) {
  return (
    <div className="grid3" role="group" aria-label={label} style={variant === "gchip" ? { gap: 6 } : undefined}>
      {options.map((o) => (
        <button key={o.id} type="button" className={variant} aria-pressed={value === o.id} aria-label={o.label}
          disabled={o.disabled} onClick={() => onChange(o.id)}>
          {o.content}
        </button>
      ))}
    </div>
  );
}
