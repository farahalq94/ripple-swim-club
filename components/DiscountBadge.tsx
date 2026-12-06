import { Icon } from "./Icon";
import { kd } from "@/lib/pricing";

/** The round −10% / −15% badge. */
export function DiscountBadge({ percent }: { percent: number }) {
  return <div className="badge" aria-hidden="true">−{percent}%</div>;
}

/** Home screen: states the family-discount rule once. */
export function DiscountPromo() {
  return (
    <div className="promo">
      <div className="ic"><Icon name="star" size={22} /></div>
      <div><strong>Family discount:</strong> 2 children save 10%, 3 or more save 15%.</div>
    </div>
  );
}

/** One child: teases the discount (dashed = "not yet yours"). Two or more: celebrates it. */
export function FamilyDiscount({ count, percent, saved, onAddChild }: {
  count: number; percent: number; saved: number; onAddChild: () => void;
}) {
  if (percent === 0) {
    return (
      <button type="button" className="teaser" onClick={onAddChild} style={{ textAlign: "left", width: "100%" }}>
        <div className="ic"><Icon name="star" size={22} /></div>
        <div>Enrolling a brother or sister? Add them here and save <strong>10%</strong>. 3 or more save <strong>15%</strong>.</div>
      </button>
    );
  }
  return (
    <div className="reward pop" role="status" key={percent}>
      <DiscountBadge percent={percent} />
      <div>
        <div style={{ fontWeight: 700, fontSize: 17 }}>Family discount unlocked!</div>
        <div style={{ fontSize: 15 }}>You save <strong>{kd(saved)}</strong> on {count} children.</div>
        <div className="hint">{percent === 10 ? "Add a 3rd child to save 15%." : "Best family rate applied."}</div>
      </div>
    </div>
  );
}
