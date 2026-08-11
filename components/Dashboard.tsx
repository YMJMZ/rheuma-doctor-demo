import { Card, SectionTitle, Disclaimer, Pill, cn } from "./ui";
import { TrendChart } from "./TrendChart";
import { DdxPanel } from "./DdxPanel";
import { ReportView } from "./ReportView";
import { Activity, Brain, HeartPulse, Users } from "lucide-react";
import type { Patient, Visit } from "@/lib/types";

function ProfileCard({ p }: { p: Patient }) {
  const rows: [string, React.ReactNode][] = [
    ["现用药", <div key="m" className="flex flex-wrap gap-1.5">{p.meds.map((m) => <span key={m} className="rounded-md bg-brand-soft px-2 py-0.5 text-[12px] text-brand">{m}</span>)}</div>],
    ["合并症", p.comorbidities.join("、") || "无"],
    ["过敏史", p.allergies.join("、") || "无"],
  ];
  if (p.family) rows.push(["家族史", p.family]);
  return (
    <Card>
      <div className="flex items-end justify-between">
        <div>
          <div className="flex items-baseline gap-2">
            <span className="text-xl font-bold text-ink">{p.name}</span>
            <span className="text-sm text-sub">{p.sex} · {p.age} 岁</span>
          </div>
          <div className="mt-0.5 text-[13.5px] text-brand font-medium">{p.dx}</div>
        </div>
        {p.tags && <div className="flex flex-wrap justify-end gap-1">{p.tags.map((t) => <Pill key={t} tone={t.includes("鉴别") || t.includes("新发") ? "warn" : "brand"}>{t}</Pill>)}</div>}
      </div>
      <div className="mt-3 grid gap-x-6 gap-y-2 sm:grid-cols-2">
        {rows.map(([k, v]) => (
          <div key={k} className="flex gap-2 text-[13px]">
            <span className="w-14 shrink-0 text-sub">{k}</span>
            <span className="text-ink">{v}</span>
          </div>
        ))}
      </div>
    </Card>
  );
}

function OverallCopilot({ p }: { p: Patient }) {
  const c = p.overallCopilot;
  const rows: [string, string | undefined][] = [
    ["纵向趋势", c.trajectory],
    ["治疗反应", c.treatmentResponse],
    ["倾向", c.impression],
  ];
  return (
    <Card className="bg-gradient-to-b from-accent-soft/40 to-surface border-accent/20">
      <SectionTitle right={<span className="text-xs text-[#c9772a]">AI 辅助 · 待核验</span>}>
        <Brain className="w-4 h-4 text-[#c9772a]" /> 患者整体 Copilot
      </SectionTitle>
      <Disclaimer>{c.disclaimer}</Disclaimer>
      <div className="mt-2 space-y-1.5">
        {rows.filter(([, v]) => v).map(([k, v]) => (
          <div key={k} className="flex gap-2 text-[13.5px]">
            <span className="w-16 shrink-0 text-sub">{k}</span>
            <span className={cn("text-ink", k === "倾向" && "font-medium")}>{v}</span>
          </div>
        ))}
      </div>
      {c.medConflicts?.map((m, i) => (
        <div key={i} className="mt-2 rounded-lg border-l-4 border-[#e0644f] bg-[#e0644f]/10 px-3 py-2 text-[13px] text-[#b23a26]">
          ⚠ {m.drugs}：{m.risk}{m.suggestion ? `（建议：${m.suggestion}）` : ""}
        </div>
      ))}
    </Card>
  );
}

const SCEN: Record<string, { txt: string; tone: "brand" | "good" | "warn" }> = {
  first: { txt: "首诊", tone: "brand" },
  follow: { txt: "复诊", tone: "good" },
  self: { txt: "院外", tone: "warn" },
};

function Timeline({ visits, activeId, onPick }: { visits: Visit[]; activeId: string; onPick: (id: string) => void }) {
  const ordered = [...visits].reverse(); // 最新在上
  return (
    <Card>
      <SectionTitle><Activity className="w-4 h-4 text-brand" /> 历次随访（{visits.length}）</SectionTitle>
      <div className="space-y-2">
        {ordered.map((v) => {
          const s = SCEN[v.scenario];
          return (
            <button key={v.id} onClick={() => onPick(v.id)}
              className={cn("w-full rounded-xl border p-3 text-left transition",
                v.id === activeId ? "border-brand bg-brand-soft/50" : "border-line hover:border-brand/40")}>
              <div className="flex items-center gap-2">
                <Pill tone={s.tone}>{s.txt}</Pill>
                <span className="text-xs text-sub">{v.date}</span>
                {v.report && <span className="ml-auto text-[11px] text-brand">查看报告 ›</span>}
              </div>
              <div className="mt-1 text-[13px] text-ink">{v.summary}</div>
              {v.metrics.length > 0 && (
                <div className="mt-1.5 flex flex-wrap gap-1">
                  {v.metrics.map((m) => (
                    <span key={m.key} className="rounded bg-canvas px-1.5 py-0.5 text-[11px] text-sub">{m.label} {m.display}</span>
                  ))}
                </div>
              )}
            </button>
          );
        })}
      </div>
    </Card>
  );
}

export function Dashboard({ patient, activeVisitId, onPickVisit }: {
  patient: Patient;
  activeVisitId: string;
  onPickVisit: (id: string) => void;
}) {
  const activeVisit = patient.visits.find((v) => v.id === activeVisitId) ?? patient.visits[patient.visits.length - 1];
  const ddx = patient.overallCopilot.differential;

  return (
    <div className="space-y-4">
      <ProfileCard p={patient} />

      <Card>
        <SectionTitle right={<span className="text-xs text-sub">越低越好 · 点线看数值</span>}>
          <HeartPulse className="w-4 h-4 text-brand" /> 病情趋势
        </SectionTitle>
        <TrendChart visits={patient.visits} onPick={onPickVisit} />
      </Card>

      <OverallCopilot p={patient} />
      {ddx && <DdxPanel ddx={ddx} />}

      <div className="grid gap-4 lg:grid-cols-[minmax(0,340px)_minmax(0,1fr)]">
        <Timeline visits={patient.visits} activeId={activeVisit.id} onPick={onPickVisit} />
        <div>
          <div className="mb-2 flex items-center gap-2 text-[13px] text-sub">
            <Users className="w-4 h-4" /> 单次报告：{activeVisit.date}
          </div>
          <ReportView visit={activeVisit} />
        </div>
      </div>
    </div>
  );
}
