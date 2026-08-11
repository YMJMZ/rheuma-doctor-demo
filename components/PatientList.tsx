import type { Patient } from "@/lib/types";
import { Pill, cn } from "./ui";

export function PatientList({ patients, activeId, onSelect }: {
  patients: Patient[];
  activeId: string;
  onSelect: (id: string) => void;
}) {
  return (
    <div className="space-y-2">
      <div className="px-1 pb-1 text-xs font-semibold uppercase tracking-wide text-sub">患者（{patients.length}）</div>
      {patients.map((p) => (
        <button
          key={p.id}
          onClick={() => onSelect(p.id)}
          className={cn(
            "w-full rounded-xl border p-3 text-left transition",
            p.id === activeId ? "border-brand bg-brand-soft/60 shadow-card" : "border-line bg-surface hover:border-brand/40"
          )}
        >
          <div className="flex items-center justify-between">
            <span className="font-semibold text-ink">{p.name}</span>
            <span className="text-xs text-sub">{p.sex}·{p.age}</span>
          </div>
          <div className="mt-0.5 text-[12.5px] text-sub line-clamp-1">{p.dx}</div>
          {p.tags && p.tags.length > 0 && (
            <div className="mt-1.5 flex flex-wrap gap-1">
              {p.tags.map((t) => (
                <Pill key={t} tone={t.includes("鉴别") || t.includes("新发") ? "warn" : "muted"}>{t}</Pill>
              ))}
            </div>
          )}
        </button>
      ))}
    </div>
  );
}
