import { ArrowDown, ArrowUp, Minus, Quote, Flag, Brain } from "lucide-react";
import type { Report, Visit } from "@/lib/types";
import { Card, SectionTitle, SevBadge, Disclaimer, cn } from "./ui";

function EvidenceChain({ steps }: { steps: NonNullable<Report["copilot"]>["evidenceChain"] }) {
  if (!steps || steps.length === 0) return null;
  return (
    <ol className="relative ml-1 mt-2 space-y-3 border-l-2 border-brand-soft pl-4">
      {steps.map((s, i) => (
        <li key={i} className="relative">
          <span className="absolute -left-[22px] top-1 h-3 w-3 rounded-full bg-brand ring-4 ring-brand-soft" />
          <div className="text-[13.5px] font-semibold text-ink">{s.observation}</div>
          {s.raises && s.raises.length > 0 && <div className="text-[12.5px] text-[#c23a26]">↑ 更可能：{s.raises.join("、")}</div>}
          {s.lowers && s.lowers.length > 0 && <div className="text-[12.5px] text-[#3f9e4a]">↓ 较不支持：{s.lowers.join("、")}</div>}
          {s.note && <div className="text-[12px] text-sub">{s.note}</div>}
        </li>
      ))}
    </ol>
  );
}

const DIR = {
  down: { icon: ArrowDown, cls: "text-emerald-600", txt: "改善" },
  up: { icon: ArrowUp, cls: "text-[#c23a26]", txt: "加重" },
  flat: { icon: Minus, cls: "text-sub", txt: "持平" },
} as const;

export function ReportView({ visit }: { visit: Visit }) {
  const r = visit.report;
  if (!r) return (
    <Card><div className="text-sub text-sm">该会话为院外记录，无结构化报告。</div>
      <div className="mt-2 text-[13px] text-ink">{visit.summary}</div></Card>
  );

  return (
    <div className="space-y-4">
      {/* 单次 Copilot 证据链 */}
      {r.copilot && (
        <Card className="bg-gradient-to-b from-accent-soft/50 to-surface border-accent/30">
          <SectionTitle right={<span className="text-xs text-[#c9772a]">AI 辅助 · 待核验</span>}>
            <Brain className="w-4 h-4 text-[#c9772a]" /> 医生 Copilot · 证据链
          </SectionTitle>
          {r.copilot.impression && <div className="text-[13.5px] text-ink mb-1">倾向：<b className="text-brand">{r.copilot.impression}</b></div>}
          <Disclaimer>{r.copilot.disclaimer}</Disclaimer>
          <EvidenceChain steps={r.copilot.evidenceChain} />
          {r.copilot.medConflicts?.map((m, i) => (
            <div key={i} className="mt-2 rounded-lg border-l-4 border-[#e0644f] bg-[#e0644f]/10 px-3 py-2 text-[13px] text-[#b23a26]">
              ⚠ {m.drugs}：{m.risk}{m.suggestion ? `（建议：${m.suggestion}）` : ""}
            </div>
          ))}
        </Card>
      )}

      {/* SOAP */}
      <Card>
        <SectionTitle right={<span className="text-xs text-sub">{visit.date}</span>}>病历报告（SOAP）</SectionTitle>

        {r.redFlags?.map((f, i) => (
          <div key={i} className="mb-2 flex items-start gap-2 rounded-lg border-l-4 border-[#e0533d] bg-[#e0533d]/10 px-3 py-2 text-[13px] text-[#b23a26]">
            <Flag className="w-4 h-4 mt-0.5 shrink-0" /> <span>{f.label}：{f.advice}</span>
          </div>
        ))}

        {r.comparison && r.comparison.length > 0 && (
          <div className="mb-3 rounded-xl bg-canvas p-3">
            <div className="text-xs font-semibold text-sub mb-1.5">📊 较上次</div>
            {r.comparison.map((c, i) => {
              const d = DIR[c.dir];
              const Icon = d.icon;
              return (
                <div key={i} className="flex items-center gap-2 py-0.5 text-[13px]">
                  <span className="flex-1 text-ink">{c.label}</span>
                  <span className="text-sub">{c.prev} → {c.curr}</span>
                  <span className={cn("flex items-center gap-0.5 font-semibold", d.cls)}><Icon className="w-3.5 h-3.5" />{d.txt}</span>
                </div>
              );
            })}
          </div>
        )}

        <div className="text-[13.5px] leading-relaxed">
          <p className="mb-3"><span className="mr-2 rounded bg-brand-soft px-1.5 py-0.5 text-xs font-semibold text-brand">S 主诉</span>{r.soap.s}</p>

          <div className="text-xs font-semibold text-sub mb-1.5">O 客观评分</div>
          <div className="space-y-2 mb-3">
            {r.soap.o.map((it, i) => (
              <div key={i} className="rounded-xl border border-line p-3">
                <div className="flex items-center gap-2 mb-1">
                  <SevBadge grade={it.grade}>{it.display}</SevBadge>
                  <span className="font-medium text-ink text-[13.5px]">{it.label}</span>
                </div>
                <div className="text-[12.5px] text-sub mb-1">{it.rationale}</div>
                {it.evidence.map((e, k) => (
                  <div key={k} className="flex items-start gap-1 text-[12.5px] text-ink/70">
                    <Quote className="w-3 h-3 mt-1 shrink-0 text-brand/50" /> <span>「{e}」</span>
                  </div>
                ))}
              </div>
            ))}
          </div>

          <p className="mb-2"><span className="mr-2 rounded bg-brand-soft px-1.5 py-0.5 text-xs font-semibold text-brand">A 评估</span>{r.soap.a}</p>
          <p><span className="mr-2 rounded bg-brand-soft px-1.5 py-0.5 text-xs font-semibold text-brand">P 计划</span>{r.soap.p}</p>
        </div>
      </Card>
    </div>
  );
}
