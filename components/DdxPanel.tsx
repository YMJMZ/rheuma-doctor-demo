import { ArrowUpRight, ArrowDownRight, FlaskConical, Stethoscope } from "lucide-react";
import type { Differential } from "@/lib/types";
import { Card, SectionTitle, Disclaimer, cn } from "./ui";

const LK: Record<string, string> = {
  "高": "bg-sev-4 text-white",
  "中-高": "bg-sev-3 text-white",
  "中": "bg-sev-2 text-white",
  "低-中": "bg-brand-2 text-white",
  "低": "bg-black/10 text-sub",
};

export function DdxPanel({ ddx }: { ddx: Differential }) {
  return (
    <Card className="bg-gradient-to-b from-brand-soft/60 to-surface">
      <SectionTitle right={<span className="text-xs text-sub">AI 辅助 · 待核验</span>}>
        <Stethoscope className="w-4 h-4 text-brand" /> 鉴别诊断
      </SectionTitle>
      <div className="mb-3"><Disclaimer>{ddx.disclaimer}</Disclaimer></div>

      <div className="grid gap-3 md:grid-cols-2">
        {ddx.candidates.map((c, i) => (
          <div key={c.dx} className="rounded-xl border border-line bg-surface p-3.5">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className="text-sub text-xs font-mono">#{i + 1}</span>
                <span className="font-semibold text-ink text-[14px]">{c.dx}</span>
              </div>
              <span className={cn("rounded-full px-2 py-0.5 text-[11px] font-semibold", LK[c.likelihood])}>可能性 {c.likelihood}</span>
            </div>

            {c.supports.length > 0 && (
              <ul className="space-y-1 mb-1.5">
                {c.supports.map((s, k) => (
                  <li key={k} className="flex items-start gap-1.5 text-[13px] text-ink">
                    <ArrowUpRight className="w-3.5 h-3.5 mt-0.5 shrink-0 text-[#c23a26]" /> <span>{s}</span>
                  </li>
                ))}
              </ul>
            )}
            {c.against.length > 0 && (
              <ul className="space-y-1 mb-1.5">
                {c.against.map((s, k) => (
                  <li key={k} className="flex items-start gap-1.5 text-[13px] text-sub">
                    <ArrowDownRight className="w-3.5 h-3.5 mt-0.5 shrink-0 text-[#3f9e4a]" /> <span>{s}</span>
                  </li>
                ))}
              </ul>
            )}
            {c.workup.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-1.5">
                {c.workup.map((w, k) => (
                  <span key={k} className="inline-flex items-center gap-1 rounded-md bg-brand-soft px-2 py-0.5 text-[11px] text-brand">
                    <FlaskConical className="w-3 h-3" /> {w}
                  </span>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="mt-4 rounded-xl border border-line bg-surface p-3.5">
        <div className="text-[13px] font-semibold text-ink mb-2 flex items-center gap-1.5">
          <FlaskConical className="w-4 h-4 text-brand" /> 建议检查（workup）
        </div>
        <div className="flex flex-wrap gap-2">
          {ddx.recommendedWorkup.map((w, k) => (
            <span key={k} className="rounded-lg bg-canvas px-2.5 py-1 text-[12px] text-ink border border-line">{w}</span>
          ))}
        </div>
      </div>
    </Card>
  );
}
