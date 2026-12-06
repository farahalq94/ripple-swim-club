import { useState } from "react";
import { ChipRow } from "./Chips";
import { Icon } from "./Icon";
import { groups, type GroupId } from "@/lib/data";
import type { Child } from "@/lib/booking";

const grades = ["KG 1", "KG 2", ...Array.from({ length: 6 }, (_, i) => `Grade ${i + 1}`)];

/** One child's details: first name, grade, school, group, and an optional health note. */
export function ChildCard({ index, child, time, seatsFor, onChange }: {
  index: number; child: Child; time: string; seatsFor: (g: GroupId) => number; onChange: (c: Child) => void;
}) {
  const [noteOpen, setNoteOpen] = useState(!!child.health);
  const set = (patch: Partial<Child>) => onChange({ ...child, ...patch });
  const group = groups.find((g) => g.id === child.group);
  const n = index + 1;
  return (
    <section className="card stack" aria-label={`Child ${n}`}>
      <div className="row" style={{ alignItems: "center" }}>
        <h2 className="disp" style={{ fontSize: 19 }}>Child {n}</h2>
        {group && <span className="tag group-tag">{group.name} · {time}</span>}
      </div>
      <label className="f">First name
        <input className="in-f" value={child.firstName} placeholder="e.g. Sara" autoComplete="off" autoCapitalize="words"
          onChange={(e) => set({ firstName: e.target.value })} />
      </label>
      <div className="two">
        <label className="f">Grade
          <select className="in-f" style={{ padding: "0 10px" }} value={child.grade} onChange={(e) => set({ grade: e.target.value })}>
            <option value="">Choose</option>
            {grades.map((g) => <option key={g}>{g}</option>)}
          </select>
        </label>
        <label className="f"><span>School <span className="muted" style={{ fontSize: 12, fontWeight: 400 }}>optional</span></span>
          <input className="in-f" value={child.school} placeholder="School name" onChange={(e) => set({ school: e.target.value })} />
        </label>
      </div>
      <div className="stack" style={{ gap: 6 }}>
        <div style={{ fontSize: 14, fontWeight: 600 }}>Group</div>
        <ChipRow variant="gchip" label={`Group for child ${n}`} value={child.group} onChange={(g) => set({ group: g })}
          options={groups.map((g) => {
            const seats = seatsFor(g.id);
            const full = seats <= 0 && child.group !== g.id;
            return {
              id: g.id, disabled: full, label: `${g.name}, ${g.ages}${full ? ", full" : ""}`,
              content: <>{g.name}<small>{full ? "Full" : g.ages}</small></>,
            };
          })} />
      </div>
      {noteOpen ? (
        <label className="f"><span>Health note <span className="muted" style={{ fontSize: 12, fontWeight: 400 }}>optional</span></span>
          <textarea className="in-f" rows={2} value={child.health} placeholder="Allergies, asthma, anything the coach should know"
            onChange={(e) => set({ health: e.target.value })} />
        </label>
      ) : (
        <button type="button" className="link-btn" onClick={() => setNoteOpen(true)}><Icon name="plus" /> Add a health note (optional)</button>
      )}
    </section>
  );
}
