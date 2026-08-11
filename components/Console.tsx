"use client";

import { useMemo, useState } from "react";
import { Stethoscope, Info } from "lucide-react";
import type { Patient } from "@/lib/types";
import { PatientList } from "./PatientList";
import { Dashboard } from "./Dashboard";

export function Console({ patients }: { patients: Patient[] }) {
  const [activePatientId, setActivePatientId] = useState(patients[0]?.id ?? "");
  const [activeVisitByPatient, setActiveVisitByPatient] = useState<Record<string, string>>({});

  const patient = useMemo(
    () => patients.find((p) => p.id === activePatientId) ?? patients[0],
    [patients, activePatientId]
  );

  // 默认选中该病人最近一次有报告的会话
  const defaultVisitId = useMemo(() => {
    const withReport = [...patient.visits].reverse().find((v) => v.report);
    return withReport?.id ?? patient.visits[patient.visits.length - 1]?.id ?? "";
  }, [patient]);

  const activeVisitId = activeVisitByPatient[patient.id] ?? defaultVisitId;

  return (
    <div className="min-h-screen">
      {/* 顶栏 */}
      <header className="sticky top-0 z-10 border-b border-line bg-surface/90 backdrop-blur">
        <div className="mx-auto flex max-w-[1280px] items-center gap-3 px-5 py-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand text-white">
            <Stethoscope className="h-5 w-5" />
          </div>
          <div>
            <div className="text-[15px] font-bold text-ink">风湿随访 · 医生工作台</div>
            <div className="text-[11px] text-sub">类风湿关节炎 · 患者自报随访演示</div>
          </div>
          <div className="ml-auto flex items-center gap-1.5 rounded-full bg-accent-soft px-3 py-1 text-[11px] text-[#a5813a]">
            <Info className="h-3.5 w-3.5" /> 演示数据 · 均为虚构，非真实患者
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-[1280px] gap-5 px-5 py-5 lg:grid-cols-[260px_minmax(0,1fr)]">
        <aside className="lg:sticky lg:top-[64px] lg:h-fit">
          <PatientList patients={patients} activeId={patient.id} onSelect={setActivePatientId} />
        </aside>
        <main>
          <Dashboard
            patient={patient}
            activeVisitId={activeVisitId}
            onPickVisit={(id) => setActiveVisitByPatient((m) => ({ ...m, [patient.id]: id }))}
          />
        </main>
      </div>
    </div>
  );
}
