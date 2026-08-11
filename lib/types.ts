// 医生端演示的数据契约（纯 mock）。字段对齐后端 SOAP / copilot / 证据链的概念。

export type Scenario = "first" | "follow" | "self";

export type Metric = {
  key: string;
  label: string;
  sev: number; // 归一严重度 0..1（越高越重）
  grade: number; // 0..4
  display: string; // 如 "3/4 中度"
};

export type EvidenceStep = {
  observation: string;
  raises?: string[]; // 更可能
  lowers?: string[]; // 较不支持
  note?: string;
};

export type DdxCandidate = {
  dx: string; // 候选诊断
  likelihood: "高" | "中-高" | "中" | "低-中" | "低";
  supports: string[]; // 支持证据（挂原话/线索）
  against: string[]; // 反对 / 待查
  workup: string[]; // 建议下一步检查
};

export type Differential = {
  disclaimer: string;
  candidates: DdxCandidate[]; // 已按可能性排序
  recommendedWorkup: string[]; // 汇总建议检查面板
};

export type MedConflict = { drugs: string; risk: string; suggestion?: string };

export type Copilot = {
  disclaimer: string;
  trajectory?: string;
  treatmentResponse?: string;
  impression?: string;
  medConflicts?: MedConflict[];
  evidenceChain?: EvidenceStep[];
  differential?: Differential;
};

export type SoapItem = {
  label: string;
  display: string;
  grade: number;
  rationale: string;
  evidence: string[]; // 原话证据
};

export type Comparison = {
  label: string;
  prev: string;
  curr: string;
  dir: "up" | "down" | "flat"; // up=加重 down=改善
};

export type Report = {
  soap: { s: string; o: SoapItem[]; a: string; p: string };
  redFlags?: { label: string; advice: string }[];
  comparison?: Comparison[];
  copilot?: Copilot; // 单次证据链 copilot
};

export type Visit = {
  id: string;
  date: string; // YYYY-MM-DD
  scenario: Scenario;
  summary: string;
  metrics: Metric[]; // 院外记录可为空
  report?: Report;
};

export type Patient = {
  id: string;
  name: string;
  age: number;
  sex: string;
  dx: string;
  tags?: string[]; // 列表快速标签
  meds: string[];
  comorbidities: string[];
  allergies: string[];
  family?: string;
  overallCopilot: Copilot; // 患者整体 copilot（跨随访 + 可含鉴别诊断）
  visits: Visit[]; // 时间正序
};
