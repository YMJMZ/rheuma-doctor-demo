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

## 部署到 GitHub Pages（公开、免费）

**访问地址：`https://ymjmz.github.io/rheuma-doctor-demo/`**

当前用 **`gh-pages` 分支** 发布（静态导出 `out/` 推到该分支，Pages 从分支根目录服务）。重新部署：

```bash
DEPLOY_TARGET=pages npm run build    # 生成 out/（含 basePath 与 .nojekyll）
npm run deploy                       # 把 out/ 推到 gh-pages 分支
```

技术要点（已处理）：
- `next.config.mjs` 在 `DEPLOY_TARGET=pages` 时启用 `basePath = /rheuma-doctor-demo`（项目站子路径）。
- `public/.nojekyll` 阻止 Jekyll 忽略 `_next/` 目录（否则页面白屏）。
- 本地 `npm run dev` 不带子路径，仍是 `localhost:3000`。

> 可选：改成「push 到 main 自动部署」——`docs/github-pages-deploy.yml.txt` 是现成的 Actions 工作流，
> 因当前 `gh` 令牌缺 `workflow` 权限无法直接提交；`gh auth refresh -h github.com -s workflow` 后把它移到
> `.github/workflows/deploy.yml`、并在 Settings → Pages 把 Source 改为「GitHub Actions」即可。

> 提示：`*.github.io` 在国内一般可访问，但偶有偏慢。若给国内观众演示卡顿，可改投国内静态托管。

## 目录

```
app/                     # Next.js 页面外壳
components/               # 医生控制台 UI（Console / Dashboard / TrendChart / DdxPanel / ReportView …）
lib/                     # types.ts 数据契约 + data.ts mock 病例
public/.nojekyll         # GitHub Pages 需要
.github/workflows/       # Pages 自动部署
```
