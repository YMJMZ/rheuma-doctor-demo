import clsx from "clsx";
import { ShieldAlert } from "lucide-react";

export function cn(...a: Parameters<typeof clsx>) {
  return clsx(...a);
}

export function Card({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div className={cn("rounded-2xl bg-surface shadow-card border border-line/60 p-5", className)}>
      {children}
    </div>
  );
}

export function SectionTitle({ children, right }: { children: React.ReactNode; right?: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between mb-3">
      <h3 className="text-[15px] font-semibold text-ink flex items-center gap-2">{children}</h3>
      {right}
    </div>
  );
}

const SEV_BG = ["bg-sev-0", "bg-sev-1", "bg-sev-2", "bg-sev-3", "bg-sev-4"];
export function SevBadge({ grade, children }: { grade: number; children: React.ReactNode }) {
  const g = Math.max(0, Math.min(4, grade));
  return (
    <span className={cn("inline-flex items-center rounded-full px-2 py-0.5 text-xs font-semibold text-white", SEV_BG[g])}>
      {children}
    </span>
  );
}

export function Pill({ children, tone = "brand" }: { children: React.ReactNode; tone?: "brand" | "warn" | "muted" | "good" }) {
  const map = {
    brand: "bg-brand-soft text-brand",
    warn: "bg-accent-soft text-accent",
    good: "bg-emerald-50 text-emerald-600",
    muted: "bg-black/5 text-sub",
  } as const;
  return <span className={cn("inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium", map[tone])}>{children}</span>;
}

export function Disclaimer({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-2 rounded-xl bg-accent-soft/70 text-[12px] leading-relaxed text-[#a5813a] px-3 py-2">
      <ShieldAlert className="w-3.5 h-3.5 mt-0.5 shrink-0" />
      <span>{children}</span>
    </div>
  );
}
