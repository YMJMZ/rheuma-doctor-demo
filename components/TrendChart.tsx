"use client";

import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis, Legend } from "recharts";
import type { Visit } from "@/lib/types";

const COLORS = ["#1f9d7f", "#e0803d", "#6f7cc0", "#c05b8e", "#3f9e4a"];

export function TrendChart({ visits, onPick }: { visits: Visit[]; onPick?: (visitId: string) => void }) {
  // 只画有评分的会话（院外记录无评分）
  const scored = visits.filter((v) => v.metrics.length > 0);
  if (scored.length < 1) return null;

  // 指标顺序 + 标签
  const keys: { key: string; label: string }[] = [];
  scored.forEach((v) => v.metrics.forEach((m) => { if (!keys.find((k) => k.key === m.key)) keys.push({ key: m.key, label: m.label }); }));

  const data = scored.map((v) => {
    const row: Record<string, number | string> = { name: `${v.scenario === "first" ? "首诊" : "复诊"} ${v.date.slice(5)}`, id: v.id };
    v.metrics.forEach((m) => { row[m.key] = m.sev; row[`${m.key}__d`] = m.display; });
    return row;
  });

  return (
    <div style={{ width: "100%", height: 260 }}>
      <ResponsiveContainer>
        <LineChart data={data} margin={{ top: 8, right: 44, left: 4, bottom: 0 }}
          onClick={(e: any) => { const id = e?.activePayload?.[0]?.payload?.id; if (id && onPick) onPick(id); }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#eef3f1" vertical={false} />
          <XAxis dataKey="name" interval={0} tick={{ fontSize: 12, fill: "#8a96a3" }} axisLine={{ stroke: "#e0e6e3" }} tickLine={false} />
          <YAxis domain={[0, 1]} ticks={[0, 0.5, 1]} tickFormatter={(v) => (v === 0 ? "轻" : v === 1 ? "重" : "")}
            tick={{ fontSize: 11, fill: "#aab4be" }} axisLine={false} tickLine={false} width={28} />
          <Tooltip
            contentStyle={{ borderRadius: 12, border: "1px solid #e8efec", fontSize: 12, boxShadow: "0 6px 20px rgba(0,0,0,.06)" }}
            formatter={(val: any, key: any, item: any) => [item?.payload?.[`${key}__d`] ?? val, keys.find((k) => k.key === key)?.label ?? key]}
          />
          <Legend wrapperStyle={{ fontSize: 12 }} formatter={(key) => keys.find((k) => k.key === key)?.label ?? key} />
          {keys.map((k, i) => (
            <Line key={k.key} type="monotone" dataKey={k.key} stroke={COLORS[i % COLORS.length]} strokeWidth={2.5}
              dot={{ r: 4 }} activeDot={{ r: 6 }} connectNulls isAnimationActive={false} />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
