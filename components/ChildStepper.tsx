import { Icon } from "./Icon";

/** The "How many children?" counter: minus, the number, plus. */
export function ChildStepper({ value, min = 1, max = 4, onChange }: {
  value: number; min?: number; max?: number; onChange: (n: number) => void;
}) {
  return (
    <div className="counter">
      <button type="button" className="icon-btn" aria-label="Remove a child" disabled={value <= min} onClick={() => onChange(value - 1)}>
        <Icon name="minus" />
      </button>
      <span className="num" aria-live="polite" aria-label={`${value} ${value === 1 ? "child" : "children"}`}>{value}</span>
      <button type="button" className="icon-btn solid" aria-label="Add a child" disabled={value >= max} onClick={() => onChange(value + 1)}>
        <Icon name="plus" />
      </button>
    </div>
  );
}
