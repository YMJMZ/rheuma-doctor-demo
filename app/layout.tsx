import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "风湿随访 · 医生工作台（演示）",
  description: "患者自报随访 · 医生端演示（数据均为虚构，非真实患者）",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body className="font-sans">{children}</body>
    </html>
  );
}
