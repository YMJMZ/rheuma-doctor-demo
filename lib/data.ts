import type { Patient } from "./types";

const DISCLAIMER = "AI 辅助分析，非诊断结论，供风湿专科医生核验。";

// ── 病人 1：林淑芬 —— 复杂鉴别诊断（RA / SLE / 结缔组织病） ─────────────────
const lin: Patient = {
  id: "lin-shufen",
  name: "林淑芬",
  age: 52,
  sex: "女",
  dx: "多关节炎待查（RA / SLE 鉴别中）",
  tags: ["鉴别诊断", "新发系统症状"],
  meds: ["布洛芬（按需）"],
  comorbidities: ["无"],
  allergies: ["无已知过敏"],
  family: "母亲：系统性红斑狼疮",
  overallCopilot: {
    disclaimer: DISCLAIMER,
    trajectory: "关节症状 3 个月，近 2 周新增面部皮疹、口腔溃疡、脱发，病情由关节局部向系统性发展。",
    treatmentResponse: "仅按需 NSAID，尚未规律使用 DMARD；自身抗体结果待回。",
    impression:
      "对称性炎性多关节炎叠加光敏皮疹 / 口腔溃疡 / 脱发 / 家族史，系统性特征突出，较单纯类风湿关节炎更倾向结缔组织病（SLE 待鉴别）。",
    medConflicts: [
      { drugs: "布洛芬（NSAID）", risk: "若为狼疮性肾炎，NSAID 可能加重肾损", suggestion: "自身抗体 / 尿检明确前慎用，优先对乙酰氨基酚" },
    ],
    differential: {
      disclaimer: DISCLAIMER,
      candidates: [
        {
          dx: "系统性红斑狼疮（SLE）",
          likelihood: "中-高",
          supports: ["颧部红斑、日晒后加重（光敏）", "反复口腔溃疡", "晨起脱发增多", "对称多关节炎", "母亲患 SLE（家族史）"],
          against: ["暂无肾脏 / 血液 / 浆膜 / 神经系统受累证据", "自身抗体尚未回报"],
          workup: ["ANA", "抗 dsDNA、抗 Sm", "补体 C3 / C4", "尿常规 + 尿蛋白定量", "血常规"],
        },
        {
          dx: "类风湿关节炎（RA）",
          likelihood: "中",
          supports: ["对称性小关节炎（MCP / PIP / 腕）", "晨僵 > 1 小时", "乏力"],
          against: ["皮疹 / 口腔溃疡 / 脱发非 RA 典型，更提示结缔组织病"],
          workup: ["抗 CCP 抗体", "类风湿因子（RF）", "关节超声 / X 线（骨侵蚀）"],
        },
        {
          dx: "混合性 / 未分化结缔组织病（MCTD / UCTD）",
          likelihood: "低-中",
          supports: ["症状跨越 RA 与 SLE，特征尚未完全分化"],
          against: ["缺乏雷诺现象 / 手指肿胀等典型线索"],
          workup: ["抗 U1-RNP 抗体", "定期随访症状演变"],
        },
        {
          dx: "银屑病关节炎（PsA）",
          likelihood: "低",
          supports: [],
          against: ["无银屑病史", "无指甲改变 / 腊肠指 / DIP 受累"],
          workup: ["皮肤 / 指甲体检复核"],
        },
        {
          dx: "病毒相关关节炎",
          likelihood: "低",
          supports: [],
          against: ["病程 > 6 周", "无明确前驱感染史"],
          workup: ["细小病毒 B19、HBV / HCV 血清学（必要时）"],
        },
      ],
      recommendedWorkup: [
        "自身抗体谱：ANA / 抗 dsDNA / 抗 Sm / 抗 U1-RNP / 抗 SSA / SSB",
        "抗 CCP、类风湿因子（RF）",
        "补体 C3 / C4",
        "血常规、尿常规 + 尿蛋白",
        "ESR、CRP、肝肾功能",
      ],
    },
  },
  visits: [
    {
      id: "lin-v1",
      date: "2026-05-20",
      scenario: "first",
      summary: "双手对称多关节痛 3 个月，晨僵约 90 分钟，乏力明显。",
      metrics: [
        { key: "joint_pain", label: "关节疼痛", sev: 0.75, grade: 3, display: "3/4 中-重" },
        { key: "morning_stiffness", label: "晨僵", sev: 0.75, grade: 3, display: "3/4 重（≈90min）" },
        { key: "joint_swelling", label: "关节肿胀", sev: 0.5, grade: 2, display: "2/4 中" },
      ],
      report: {
        soap: {
          s: "双手多关节对称疼痛 3 个月，晨僵约 90 分钟，近来乏力明显；无发热、胸痛、气促。",
          o: [
            { label: "关节疼痛", display: "3/4 中-重", grade: 3, rationale: "双手 MCP / PIP 及腕对称压痛", evidence: ["双手指关节一按就疼", "手腕也跟着疼"] },
            { label: "晨僵", display: "3/4 重（≈90min）", grade: 3, rationale: "晨僵持续约一个半小时", evidence: ["早上僵得厉害，得一个多小时才缓过来"] },
            { label: "关节肿胀", display: "2/4 中", grade: 2, rationale: "掌指关节与腕轻中度肿胀", evidence: ["手指关节看着比以前粗了", "手背有点肿"] },
            { label: "乏力", display: "2/4 中", grade: 2, rationale: "全身乏力影响日常", evidence: ["整天没什么力气"] },
          ],
          a: "对称性炎性多关节炎，晨僵 > 1 小时，符合炎性关节病；需鉴别类风湿关节炎与结缔组织病（结合皮肤黏膜线索）。",
          p: "完善抗 CCP / RF / ANA 谱 / 补体 / 血尿常规 / ESR-CRP；风湿专科随诊；对症处理，避免盲目 NSAID。",
        },
        copilot: {
          disclaimer: DISCLAIMER,
          impression: "炎性多关节炎，需在 RA 与结缔组织病之间鉴别。",
          evidenceChain: [
            { observation: "对称性小关节炎（MCP / PIP / 腕）+ 晨僵 > 60 分钟", raises: ["类风湿关节炎", "SLE 关节受累"], lowers: ["骨关节炎"], note: "炎性而非退变" },
            { observation: "颧部红斑、日晒后加重（光敏）", raises: ["系统性红斑狼疮"], lowers: ["类风湿关节炎"], note: "皮肤线索指向结缔组织病" },
            { observation: "反复口腔溃疡 + 晨起脱发增多", raises: ["系统性红斑狼疮"], note: "SLE 分类线索" },
            { observation: "母亲患系统性红斑狼疮（家族史）", raises: ["系统性红斑狼疮"], note: "抬高先验概率" },
            { observation: "无银屑病史 / 指甲改变 / 腊肠指", lowers: ["银屑病关节炎"] },
          ],
        },
      },
    },
    {
      id: "lin-v2",
      date: "2026-06-24",
      scenario: "follow",
      summary: "关节痛持续，近 2 周面部皮疹、口腔溃疡，脱发增多。",
      metrics: [
        { key: "joint_pain", label: "关节疼痛", sev: 0.75, grade: 3, display: "3/4 中-重" },
        { key: "morning_stiffness", label: "晨僵", sev: 0.5, grade: 2, display: "2/4 中（≈45min）" },
        { key: "joint_swelling", label: "关节肿胀", sev: 0.5, grade: 2, display: "2/4 中" },
      ],
      report: {
        soap: {
          s: "关节痛持续，晨僵较前缩短；近 2 周出现面部蝶形红斑、口腔溃疡两次、晨起脱发明显增多。",
          o: [
            { label: "关节疼痛", display: "3/4 中-重", grade: 3, rationale: "对称小关节持续疼痛", evidence: ["手还是每天疼"] },
            { label: "晨僵", display: "2/4 中（≈45min）", grade: 2, rationale: "晨僵较前缩短", evidence: ["早上僵的时间比上次短一些了"] },
            { label: "关节肿胀", display: "2/4 中", grade: 2, rationale: "掌指 / 腕关节肿胀", evidence: ["手指还是肿"] },
          ],
          a: "系统性特征凸显（光敏皮疹 / 口腔溃疡 / 脱发），倾向系统性红斑狼疮，等待自身抗体结果确认。",
          p: "已送检 ANA / 抗 dsDNA / 抗 Sm / 补体 / 尿常规；风湿 MDT 讨论；暂缓 NSAID，注意防晒。",
        },
        comparison: [
          { label: "晨僵", prev: "3/4 重", curr: "2/4 中", dir: "down" },
          { label: "关节疼痛", prev: "3/4", curr: "3/4", dir: "flat" },
          { label: "系统症状", prev: "无", curr: "皮疹/口腔溃疡/脱发", dir: "up" },
        ],
        copilot: {
          disclaimer: DISCLAIMER,
          impression: "系统性表现明确，鉴别天平向 SLE 倾斜。",
          evidenceChain: [
            { observation: "新发面部蝶形红斑（光敏）", raises: ["系统性红斑狼疮"], note: "SLE 特征性皮损" },
            { observation: "口腔溃疡 + 脱发 + 对称多关节炎组合", raises: ["系统性红斑狼疮"], note: "多条 SLE 分类线索叠加" },
            { observation: "晨僵缩短但关节痛持续，无骨侵蚀证据", lowers: ["侵蚀性类风湿关节炎"], note: "更像 CTD 相关关节炎" },
          ],
        },
      },
    },
  ],
};

// ── 病人 2：张桂芬 —— 典型 RA，治疗有效的改善趋势 ──────────────────────────
const zhang: Patient = {
  id: "zhang-guifen",
  name: "张桂芬",
  age: 68,
  sex: "女",
  dx: "类风湿关节炎（血清阳性）",
  tags: ["规律随访", "治疗有效"],
  meds: ["甲氨蝶呤 15mg/周", "泼尼松 5mg/日", "叶酸"],
  comorbidities: ["高血压"],
  allergies: ["无已知过敏"],
  overallCopilot: {
    disclaimer: DISCLAIMER,
    trajectory: "四次随访关节疼痛 / 晨僵 / 肿胀逐次下降，病情持续改善并趋向缓解。",
    treatmentResponse: "甲氨蝶呤 + 小剂量泼尼松方案应答良好，晨僵由 > 1h 降至 < 20min。",
    impression: "治疗有效，接近临床缓解；可评估泼尼松减量。",
    medConflicts: [
      { drugs: "长期泼尼松 5mg/日", risk: "骨质疏松 / 血糖 / 血压影响", suggestion: "评估骨密度，补钙 + 维生素 D，监测血糖血压，条件允许时逐步减量" },
    ],
  },
  visits: [
    { id: "zh-v1", date: "2026-03-02", scenario: "first", summary: "首诊：多关节痛、晨僵 > 1 小时，确诊 RA 起始 MTX。", metrics: [ { key: "joint_pain", label: "关节疼痛", sev: 0.75, grade: 3, display: "3/4 中-重" }, { key: "morning_stiffness", label: "晨僵", sev: 0.75, grade: 3, display: "3/4 重" }, { key: "joint_swelling", label: "关节肿胀", sev: 0.5, grade: 2, display: "2/4 中" } ] },
    { id: "zh-v2", date: "2026-04-13", scenario: "follow", summary: "复诊：症状较前减轻，晨僵缩短。", metrics: [ { key: "joint_pain", label: "关节疼痛", sev: 0.5, grade: 2, display: "2/4 中" }, { key: "morning_stiffness", label: "晨僵", sev: 0.5, grade: 2, display: "2/4 中" }, { key: "joint_swelling", label: "关节肿胀", sev: 0.5, grade: 2, display: "2/4 中" } ] },
    { id: "zh-v3", date: "2026-05-25", scenario: "follow", summary: "复诊：明显好转，肿胀基本消退。", metrics: [ { key: "joint_pain", label: "关节疼痛", sev: 0.5, grade: 2, display: "2/4 轻-中" }, { key: "morning_stiffness", label: "晨僵", sev: 0.25, grade: 1, display: "1/4 轻" }, { key: "joint_swelling", label: "关节肿胀", sev: 0.25, grade: 1, display: "1/4 轻" } ] },
    {
      id: "zh-v4", date: "2026-07-06", scenario: "follow", summary: "复诊：接近缓解，晨僵 < 20 分钟。",
      metrics: [ { key: "joint_pain", label: "关节疼痛", sev: 0.25, grade: 1, display: "1/4 轻" }, { key: "morning_stiffness", label: "晨僵", sev: 0.25, grade: 1, display: "1/4 轻（<20min）" }, { key: "joint_swelling", label: "关节肿胀", sev: 0.25, grade: 1, display: "1/4 轻" } ],
      report: {
        soap: {
          s: "关节痛明显缓解，晨僵不到 20 分钟，日常活动基本恢复，用药规律。",
          o: [
            { label: "关节疼痛", display: "1/4 轻", grade: 1, rationale: "偶有轻微不适", evidence: ["现在基本不太疼了，偶尔阴天有点酸"] },
            { label: "晨僵", display: "1/4 轻（<20min）", grade: 1, rationale: "晨僵显著缩短", evidence: ["早上活动几分钟就好了"] },
            { label: "关节肿胀", display: "1/4 轻", grade: 1, rationale: "肿胀基本消退", evidence: ["手不肿了"] },
          ],
          a: "类风湿关节炎，治疗应答良好，接近临床缓解；无红旗。",
          p: "维持甲氨蝶呤，评估泼尼松逐步减量；继续补钙 + 维生素 D，监测血压血糖。",
        },
        comparison: [
          { label: "关节疼痛", prev: "2/4", curr: "1/4", dir: "down" },
          { label: "晨僵", prev: "1/4", curr: "1/4（更短）", dir: "down" },
          { label: "关节肿胀", prev: "1/4", curr: "1/4", dir: "flat" },
        ],
        copilot: {
          disclaimer: DISCLAIMER,
          impression: "疗效确切，可评估激素减量。",
          evidenceChain: [
            { observation: "四次随访各指标单调下降", raises: ["治疗有效 / 疾病缓解"], note: "趋势稳定向好" },
            { observation: "晨僵由 > 60min 降至 < 20min", raises: ["低疾病活动度"], note: "炎症控制良好" },
          ],
          medConflicts: [ { drugs: "长期泼尼松", risk: "骨质疏松 / 代谢影响", suggestion: "缓解期评估减量" } ],
        },
      },
    },
  ],
};

// ── 病人 3：赵秀兰 —— 院外随时记录（两次随访之间的自报） ────────────────────
const zhao: Patient = {
  id: "zhao-xiulan",
  name: "赵秀兰",
  age: 61,
  sex: "女",
  dx: "类风湿关节炎",
  tags: ["院外记录活跃"],
  meds: ["来氟米特 20mg/日"],
  comorbidities: ["2 型糖尿病"],
  allergies: ["磺胺类过敏"],
  overallCopilot: {
    disclaimer: DISCLAIMER,
    trajectory: "两次随访之间院外多次自报：4 月底受凉后一次关节痛加重、6 月一次膝关节肿，均自行缓解；整体波动为主。",
    treatmentResponse: "来氟米特维持，院外记录提示天气 / 受凉相关波动，未见持续恶化。",
    impression: "病情总体平稳伴间歇波动；院外记录有助于把握复诊间的真实变化。",
  },
  visits: [
    {
      id: "zhao-v1", date: "2026-03-18", scenario: "first", summary: "首诊：对称多关节痛，起始来氟米特。",
      metrics: [ { key: "joint_pain", label: "关节疼痛", sev: 0.5, grade: 2, display: "2/4 中" }, { key: "morning_stiffness", label: "晨僵", sev: 0.5, grade: 2, display: "2/4 中" }, { key: "joint_swelling", label: "关节肿胀", sev: 0.5, grade: 2, display: "2/4 中" } ],
      report: {
        soap: {
          s: "双手、双膝对称疼痛伴晨僵约 40 分钟，起病 2 月。",
          o: [
            { label: "关节疼痛", display: "2/4 中", grade: 2, rationale: "对称多关节疼痛", evidence: ["两只手和膝盖都疼"] },
            { label: "晨僵", display: "2/4 中", grade: 2, rationale: "晨僵约 40 分钟", evidence: ["早上僵大概半个多小时"] },
            { label: "关节肿胀", display: "2/4 中", grade: 2, rationale: "掌指与膝关节肿胀", evidence: ["手指和膝盖有点肿"] },
          ],
          a: "类风湿关节炎，中等疾病活动度；磺胺过敏史（用药注意）。",
          p: "起始来氟米特，监测肝功与血糖；嘱院外不适随时记录。",
        },
        copilot: {
          disclaimer: DISCLAIMER,
          impression: "中等活动度 RA。",
          evidenceChain: [ { observation: "对称多关节炎 + 晨僵 40min", raises: ["类风湿关节炎"], note: "炎性关节病" } ],
          medConflicts: [ { drugs: "来氟米特 + 2 型糖尿病", risk: "需监测肝功；注意血糖管理", suggestion: "定期肝功、血糖随访" } ],
        },
      },
    },
    { id: "zhao-s1", date: "2026-04-08", scenario: "self", summary: "院外：这几天右手关节又开始疼，早上有点僵。", metrics: [] },
    { id: "zhao-s2", date: "2026-04-27", scenario: "self", summary: "院外：受凉后关节痛加重，膝盖不太敢弯，吃了两天布洛芬好些。", metrics: [] },
    { id: "zhao-s3", date: "2026-05-30", scenario: "self", summary: "院外：右膝盖有点肿，走路发沉，没发烧。", metrics: [] },
    { id: "zhao-s4", date: "2026-06-20", scenario: "self", summary: "院外：最近还行，就是早上起来手还是有点紧。", metrics: [] },
    {
      id: "zhao-v2", date: "2026-07-02", scenario: "follow", summary: "复诊：结合院外记录，整体平稳伴间歇波动。",
      metrics: [ { key: "joint_pain", label: "关节疼痛", sev: 0.5, grade: 2, display: "2/4 中" }, { key: "morning_stiffness", label: "晨僵", sev: 0.25, grade: 1, display: "1/4 轻" }, { key: "joint_swelling", label: "关节肿胀", sev: 0.25, grade: 1, display: "1/4 轻" } ],
      report: {
        soap: {
          s: "整体较前平稳，晨僵缩短；院外记录显示受凉时有波动，均自行缓解。",
          o: [
            { label: "关节疼痛", display: "2/4 中", grade: 2, rationale: "间歇波动为主", evidence: ["平时还行，受凉就疼"] },
            { label: "晨僵", display: "1/4 轻", grade: 1, rationale: "晨僵缩短", evidence: ["早上僵一小会儿"] },
            { label: "关节肿胀", display: "1/4 轻", grade: 1, rationale: "肿胀减轻", evidence: ["膝盖不太肿了"] },
          ],
          a: "RA 病情总体平稳伴间歇波动，来氟米特维持有效。",
          p: "继续来氟米特；注意保暖，避免受凉诱发；院外波动继续记录。",
        },
        comparison: [
          { label: "晨僵", prev: "2/4", curr: "1/4", dir: "down" },
          { label: "关节肿胀", prev: "2/4", curr: "1/4", dir: "down" },
        ],
        copilot: {
          disclaimer: DISCLAIMER,
          impression: "平稳伴波动，院外记录补齐了复诊间信息。",
          evidenceChain: [ { observation: "院外多次波动均短暂且自缓，无持续加重", lowers: ["疾病活动度上升"], note: "结合院外记录判断更可靠" } ],
        },
      },
    },
  ],
};

export const PATIENTS: Patient[] = [lin, zhang, zhao];
