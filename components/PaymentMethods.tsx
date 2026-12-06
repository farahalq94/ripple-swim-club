export type Method = "apple" | "knet" | "card";
const methods: { id: Method; label: string }[] = [
  { id: "apple", label: "Apple Pay" }, { id: "knet", label: "KNET" }, { id: "card", label: "Card" },
];

/** Three payment options as one-tap tiles. */
export function PaymentMethods({ value, onChange }: { value: Method | null; onChange: (m: Method) => void }) {
  return (
    <section className="sec">
      <h2>Pay with</h2>
      <div className="grid3" role="group" aria-label="Payment method">
        {methods.map((m) => (
          <button key={m.id} type="button" className="method" aria-pressed={value === m.id} onClick={() => onChange(m.id)}>{m.label}</button>
        ))}
      </div>
    </section>
  );
}
