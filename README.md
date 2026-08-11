# 风湿随访 · 医生工作台（Demo）

类风湿关节炎「患者自报随访」的**医生端演示网页**。纯前端、**mock 数据**（均为虚构，非真实患者），
用于给合作医生 / 投资人看医生端能呈现什么。

> 与后端 / 微信小程序解耦，独立部署。数据在 `lib/data.ts`。

## 呈现的功能

- **患者列表**（队列）+ 选中病人的工作台
- **患者画像**：诊断、现用药、合并症、过敏、家族史
- **病情趋势图**（Recharts）：多指标随访曲线、悬停看数值
- **患者整体 Copilot**：纵向趋势 / 治疗反应 / 倾向 / 用药冲突（跨随访）
- **鉴别诊断（DDx）面板** ⭐：候选诊断排序卡片 + 支持/反对证据 + 建议检查（workup）
- **历次随访时间线**：首诊 / 复诊 / 院外记录，点选看单次报告
- **单次 SOAP 报告**：S/O（挂原话证据）/A/P + 红旗 + 较上次对比 + 证据链 Copilot
- 全程「AI 辅助 · 待医生核验」标注

3 个示例病人：
- **林淑芬**：复杂鉴别诊断（RA / SLE / 结缔组织病），DDx 面板的展示样本
- **张桂芬**：典型 RA，治疗有效的改善趋势
- **赵秀兰**：院外随时记录（两次随访之间的自报）

## 技术栈

Next.js 14（App Router）+ TypeScript + Tailwind CSS + Recharts。

## 本地运行

```bash
npm install
npm run dev      # http://localhost:3000
# 或生产模式：npm run build && npm start
```

本地默认**不启用**密码（`BASIC_AUTH_*` 为空时放行），方便开发。

## 部署到 Vercel（仅合作者可访问）

1. 推到 GitHub（已完成）。
2. 在 [vercel.com](https://vercel.com) → New Project → 导入本仓库 → 默认设置即可（自动识别 Next.js）。
3. **配置访问密码**（关键）：项目 Settings → Environment Variables 添加：
   - `BASIC_AUTH_USER` = 你想要的用户名（如 `doctor`）
   - `BASIC_AUTH_PASS` = 一个足够强的密码
   两者都填后，`middleware.ts` 会对整站启用 **HTTP Basic Auth**（浏览器弹密码框），
   把用户名 / 密码发给合作者即可；只有输入正确才能访问。
4. Redeploy 使环境变量生效。

> 说明：Vercel 免费版没有内置站点密码，这里用 **Edge Middleware 实现 Basic Auth**（免费、真弹框）。
> 若两个环境变量任一为空，则不拦截——**上线务必两个都填**。

## 目录

```
app/            # Next.js 页面外壳
components/      # 医生控制台 UI（Console / Dashboard / TrendChart / DdxPanel / ReportView …）
lib/            # types.ts 数据契约 + data.ts mock 病例
middleware.ts   # Basic Auth（仅合作者可访问）
```
