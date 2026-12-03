export type EvidenceTranslation = {
  area: string
  title: string
  population: string
  studyDesign: string
  evidenceLevel: string
  takeaway: string
  meaning: string
  limitation: string
  sourceLabels: string[]
}

export type TrialTranslation = {
  title: string
  population: string
  design: string
  status: string
  caution: string
}

export type ZhCNEditionTranslation = {
  locale: "zh-CN"
  sourceLocale: "en-AU"
  translationStatus: "ai-assisted" | "human-reviewed"
  translationRevision: number
  translatedOn: string
  title: string
  summary: string
  changes: string[]
  childrenFocus?: { summary: string }
  childrenSection?: { summary: string }
  deferredCandidates?: Record<string, { title: string; reason: string; revisitWhen: string }>
  evidenceOverview?: Record<string, { title: string; summary: string; sourceLabels: string[] }>
  sectionContexts?: {
    treatmentManagement: { intro: string; sourceLabels: string[] }
    medicines: { intro: string; sourceLabels: string[] }
  }
  clinicalReview?: { scope: string }
  languageReview?: {
    status: "not-reviewed" | "approved"
    reviewerName?: string
    reviewerRole?: string
    reviewedOn?: string
  }
  evidence: Record<string, EvidenceTranslation>
  trials: Record<string, TrialTranslation>
}

export const zhCNEditionTranslations: Record<string, ZhCNEditionTranslation> = {
  "2026.08.0": {
    locale: "zh-CN",
    sourceLocale: "en-AU",
    translationStatus: "ai-assisted",
    translationRevision: 1,
    translatedOn: "2026-08-01",
    title: "淋巴水肿研究简报",
    summary: "为患者和照护者整理近期全球研究，说明研究发现该如何理解，以及目前仍有哪些重要问题没有答案。",
    changes: [
      "首次推出简体中文版本，与全球英文版逐条对应。",
      "将已发表的研究结果与尚未公布结果的注册试验分开呈现。",
      "保留澳大利亚照护资源和感染就医提醒。",
    ],
    evidence: {
      "resistance-training": {
        area: "预防与运动",
        title: "乳腺癌治疗后，渐进式力量训练可能有助于减少肿胀",
        population: "接受单侧乳腺癌手术、腋窝淋巴结清扫及放疗的女性",
        studyDesign: "一项随机对照试验的长期问卷随访；原有 158 名参与者中，84 人在 3.5 年时回复问卷",
        evidenceLevel: "随机证据",
        takeaway: "早期进行渐进式力量训练的一组，报告的长期肿胀少于常规照护组。",
        meaning: "研究人员正在评估，在专业指导下逐步增加力量训练，是否能作为安全的术后康复方式，并帮助部分人降低淋巴水肿风险。",
        limitation: "长期结果来自参与者自行填写的问卷；原有参与者中接近一半没有完成最后一次调查。因此，获益究竟有多大、结论有多可靠，仍不清楚。",
        sourceLabels: ["Ammitzbøll 等，《Journal of Cancer Survivorship》（2026，英文）"],
      },
      "compression-self-management": {
        area: "加压治疗与自我管理",
        title: "更灵活的加压和指导方式，可能让日常管理更容易",
        population: "正在接受强化综合消肿疗法的下肢淋巴水肿患者",
        studyDesign: "两项小型研究：一项是 24 人的随机非劣效性试验，比较可调式加压包扎与多层绷带；另一项是数字指导照护的前瞻性单组研究",
        evidenceLevel: "早期临床证据",
        takeaway: "在一项小型试验中，可调式加压包扎减小小腿体积的效果与多层绷带相近，而且穿戴更快；另一项无对照研究也观察到数字指导照护后的改善。",
        meaning: "这类更灵活的加压方式和指导式自我管理，可能让部分人更容易坚持治疗。衣具选择、使用培训和随访仍应由合格专业人员负责。",
        limitation: "两项研究的样本都很小，其中一项只在单个中心开展，数字照护研究也没有对照组。因此，不能据此认定某一种方法适合所有身体部位或疾病阶段。",
        sourceLabels: [
          "Reisshauer 等，随机压力包扎研究（2025，英文）",
          "Kostanoğlu 等，数字化支持治疗研究（2026，英文）",
        ],
      },
      microsurgery: {
        area: "显微手术",
        title: "显微手术可能减少蜂窝织炎，但不同结局并不一致",
        population: "继发性下肢淋巴水肿患者；同时参考了涵盖不同病因和疾病阶段的手术综述",
        studyDesign: "一项多中心随机试验，比较淋巴管静脉吻合术联合综合消肿疗法与单独使用综合消肿疗法；并结合一项 2026 年伞状综述解读结果",
        evidenceLevel: "随机证据",
        takeaway: "随机试验发现，接受淋巴管静脉吻合术的人发生蜂窝织炎的次数较少，但肢体周径和疼痛并无明显差异。更广泛的综述认为手术可能有帮助，不过各项证据的质量参差不齐。",
        meaning: "对经过谨慎筛选的人，尤其是反复发生蜂窝织炎的人，专科手术评估可能在保守治疗之外提供另一种选择。",
        limitation: "不同研究采用的手术技术、患者筛选标准、结局指标和随访时间差别很大。现有手术证据中，不少研究的质量较低或极低；即使接受手术，也仍需要持续的专科管理。",
        sourceLabels: [
          "Mihara 等，多中心随机临床试验（2023，英文）",
          "Gloviczki 等，伞状系统综述（2026，英文）",
        ],
      },
      "icg-imaging": {
        area: "影像检查",
        title: "吲哚菁绿（ICG）淋巴造影值得关注，但检查方法尚未统一",
        population: "因原发性下肢淋巴水肿而接受检查的人",
        studyDesign: "纳入 11 项吲哚菁绿淋巴造影研究的系统综述",
        evidenceLevel: "系统综述",
        takeaway: "ICG 淋巴造影可以显示浅层淋巴流动，而且不使用电离辐射。它可能帮助诊断、制定治疗方案和随访。",
        meaning: "当诊断较复杂或需要规划手术时，这类专科影像检查可能提供更多信息。",
        limitation: "各项研究在注射部位、检查技术、报告方式和患者特征方面并不一致。这篇综述无法确定统一的标准流程，也不能说明每个人都需要做这项检查。",
        sourceLabels: ["Brezgyte 等，《British Journal of Radiology》（2025，英文）"],
      },
      "primary-biology": {
        area: "原发性淋巴水肿的生物机制",
        title: "基因和组织研究正在帮助理解病因，但还没有带来新的治疗",
        population: "少量原发性淋巴水肿患者，包括表现类似 Milroy 病的人",
        studyDesign: "一项基因测序研究，以及一项纳入 15 名患者和 8 份健康对照样本的组织病例对照研究",
        evidenceLevel: "机制性证据",
        takeaway: "研究人员发现了另一个可能与疾病有关的 FLT4 基因变异，也观察到与血管通透性和淋巴信号有关的组织变化。",
        meaning: "这些发现可能帮助研究人员更准确地区分不同类型的原发性淋巴水肿，并针对不同生物机制设计后续研究。",
        limitation: "研究样本很小，结果还需要其他研究重复验证；2026 年研究报告的手术结果也不一致，无法得出明确结论。这些研究尚未带来新的常规治疗。",
        sourceLabels: [
          "Feiskhanov 等，FLT4 变异研究（2025，英文）",
          "Plau 等，组织与分子研究（2026，英文）",
        ],
      },
    },
    trials: {
      NCT05890677: {
        title: "LYMPH 试验：比较慢性乳腺癌相关淋巴水肿的显微手术与保守治疗",
        population: "患有慢性乳腺癌相关上肢淋巴水肿的成年人",
        design: "一项贴近常规医疗实践的随机国际多中心试验，比较显微手术与保守性综合消肿疗法",
        status: "正在招募",
        caution: "试验正在招募，不代表手术效果更好。主要研究尚未完成，目前没有结果可以报告。",
      },
      NCT07012642: {
        title: "研究 GLP-1 受体激动剂对上肢和下肢淋巴水肿的作用",
        population: "符合试验条件，并患有单侧上肢或下肢淋巴水肿的成年人",
        design: "一项早期 I 期、开放标签、单组干预试验",
        status: "正在招募",
        caution: "这项早期试验没有对照组，也尚未公布结果。它不能证明 GLP-1 类药物能够治疗淋巴水肿，也不是用药建议。",
      },
    },
  },
  "2026.08.1": {
    locale: "zh-CN",
    sourceLocale: "en-AU",
    translationStatus: "ai-assisted",
    translationRevision: 0,
    translatedOn: "2026-08-01",
    title: "淋巴水肿研究简报",
    summary: "为患者和照护者整理近期全球研究，说明研究发现该如何理解，以及目前仍有哪些重要问题没有答案。",
    changes: [
      "根据两项 2026 年荟萃分析，更新力量训练摘要，涵盖预防和已经出现的乳腺癌相关淋巴水肿。",
      "每月检索新增法语、德语、中文和日语 PubMed 论文观察列表，并加强上肢和躯干部位检索。",
    ],
    evidence: {
      "resistance-training": {
        area: "预防与运动",
        title: "乳腺癌手术后，渐进式力量训练可能有助于降低淋巴水肿风险",
        population: "接受乳腺癌手术且有淋巴水肿风险的女性；另一篇范围更广的综述还纳入已经出现乳腺癌相关淋巴水肿的人",
        studyDesign: "两篇 2026 年系统综述和荟萃分析：一篇聚焦预防，纳入 11 项随机试验、共 1,450 名女性；另一篇范围更广，纳入 38 项随机试验、共 4,843 人。解读时还参考了一项随机试验的长期随访",
        evidenceLevel: "系统综述",
        takeaway: "聚焦预防的综述发现，进行渐进式力量训练的人发生乳腺癌相关淋巴水肿的比例较低；证据确定性为中等。另一篇综述也报告了较低的发生率和更好的肢体结局。",
        meaning: "在专业人员适当指导下，力量训练可作为乳腺癌治疗后康复的一部分。但它不能保证预防淋巴水肿，也不能代替个人评估。",
        limitation: "力量训练试验无法让参与者不知道自己所在的组别；各研究的训练方案和淋巴水肿定义也不一致。范围更广的综述存在较高异质性，并把预防人群与已患淋巴水肿人群放在一起分析。长期随访研究中，接近一半原参与者没有完成最后一次问卷。",
        sourceLabels: [
          "Chen 等，聚焦预防的系统综述和荟萃分析（2026，英文）",
          "Wu 等，力量训练系统综述和荟萃分析（2026，英文）",
          "Ammitzbøll 等，随机试验长期随访（2026，英文）",
        ],
      },
      "compression-self-management": {
        area: "加压治疗与自我管理",
        title: "更灵活的加压和指导方式，可能让日常管理更容易",
        population: "正在接受强化综合消肿疗法的下肢淋巴水肿患者",
        studyDesign: "两项小型研究：一项是 24 人的随机非劣效性试验，比较可调式加压包扎与多层绷带；另一项是数字指导照护的前瞻性单组研究",
        evidenceLevel: "早期临床证据",
        takeaway: "在一项小型试验中，可调式加压包扎减小小腿体积的效果与多层绷带相近，而且穿戴更快；另一项无对照研究也观察到数字指导照护后的改善。",
        meaning: "这类更灵活的加压方式和指导式自我管理，可能让部分人更容易坚持治疗。衣具选择、使用培训和随访仍应由合格专业人员负责。",
        limitation: "两项研究的样本都很小，其中一项只在单个中心开展，数字照护研究也没有对照组。因此，不能据此认定某一种方法适合所有身体部位或疾病阶段。",
        sourceLabels: [
          "Reisshauer 等，随机压力包扎研究（2025，英文）",
          "Kostanoğlu 等，数字化支持治疗研究（2026，英文）",
        ],
      },
      microsurgery: {
        area: "显微手术",
        title: "显微手术可能减少蜂窝织炎，但不同结局并不一致",
        population: "继发性下肢淋巴水肿患者；同时参考了涵盖不同病因和疾病阶段的手术综述",
        studyDesign: "一项多中心随机试验，比较淋巴管静脉吻合术联合综合消肿疗法与单独使用综合消肿疗法；并结合一项 2026 年伞状综述解读结果",
        evidenceLevel: "随机证据",
        takeaway: "随机试验发现，接受淋巴管静脉吻合术的人发生蜂窝织炎的次数较少，但肢体周径和疼痛并无明显差异。更广泛的综述认为手术可能有帮助，不过各项证据的质量参差不齐。",
        meaning: "对经过谨慎筛选的人，尤其是反复发生蜂窝织炎的人，专科手术评估可能在保守治疗之外提供另一种选择。",
        limitation: "不同研究采用的手术技术、患者筛选标准、结局指标和随访时间差别很大。现有手术证据中，不少研究的质量较低或极低；即使接受手术，也仍需要持续的专科管理。",
        sourceLabels: [
          "Mihara 等，多中心随机临床试验（2023，英文）",
          "Gloviczki 等，伞状系统综述（2026，英文）",
        ],
      },
      "icg-imaging": {
        area: "影像检查",
        title: "吲哚菁绿（ICG）淋巴造影值得关注，但检查方法尚未统一",
        population: "因原发性下肢淋巴水肿而接受检查的人",
        studyDesign: "纳入 11 项吲哚菁绿淋巴造影研究的系统综述",
        evidenceLevel: "系统综述",
        takeaway: "ICG 淋巴造影可以显示浅层淋巴流动，而且不使用电离辐射。它可能帮助诊断、制定治疗方案和随访。",
        meaning: "当诊断较复杂或需要规划手术时，这类专科影像检查可能提供更多信息。",
        limitation: "各项研究在注射部位、检查技术、报告方式和患者特征方面并不一致。这篇综述无法确定统一的标准流程，也不能说明每个人都需要做这项检查。",
        sourceLabels: ["Brezgyte 等，《British Journal of Radiology》（2025，英文）"],
      },
      "primary-biology": {
        area: "原发性淋巴水肿的生物机制",
        title: "基因和组织研究正在帮助理解病因，但还没有带来新的治疗",
        population: "少量原发性淋巴水肿患者，包括表现类似 Milroy 病的人",
        studyDesign: "一项基因测序研究，以及一项纳入 15 名患者和 8 份健康对照样本的组织病例对照研究",
        evidenceLevel: "机制性证据",
        takeaway: "研究人员发现了另一个可能与疾病有关的 FLT4 基因变异，也观察到与血管通透性和淋巴信号有关的组织变化。",
        meaning: "这些发现可能帮助研究人员更准确地区分不同类型的原发性淋巴水肿，并针对不同生物机制设计后续研究。",
        limitation: "研究样本很小，结果还需要其他研究重复验证；2026 年研究报告的手术结果也不一致，无法得出明确结论。这些研究尚未带来新的常规治疗。",
        sourceLabels: [
          "Feiskhanov 等，FLT4 变异研究（2025，英文）",
          "Plau 等，组织与分子研究（2026，英文）",
        ],
      },
    },
    trials: {
      NCT05890677: {
        title: "LYMPH 试验：比较慢性乳腺癌相关淋巴水肿的显微手术与保守治疗",
        population: "患有慢性乳腺癌相关上肢淋巴水肿的成年人",
        design: "一项贴近常规医疗实践的随机国际多中心试验，比较显微手术与保守性综合消肿疗法",
        status: "正在招募",
        caution: "试验正在招募，不代表手术效果更好。主要研究尚未完成，目前没有结果可以报告。",
      },
      NCT07012642: {
        title: "研究 GLP-1 受体激动剂对上肢和下肢淋巴水肿的作用",
        population: "符合试验条件，并患有单侧上肢或下肢淋巴水肿的成年人",
        design: "一项早期 I 期、开放标签、单组干预试验",
        status: "正在招募",
        caution: "这项早期试验没有对照组，也尚未公布结果。它不能证明 GLP-1 类药物能够治疗淋巴水肿，也不是用药建议。",
      },
    },
  },
}

zhCNEditionTranslations["2026.08.2"] = {
  ...structuredClone(zhCNEditionTranslations["2026.08.1"]),
  translationStatus: "ai-assisted",
  translationRevision: 0,
  translatedOn: "2026-08-01",
  changes: [
    "将儿童和青少年设为研究检索报告的主要栏目，分别列出新发表论文和试验注册记录。",
    "新增可长期保留的“暂缓处理”栏目，记录每项候选资料暂缓的原因和重新评估条件。",
    "本次没有把尚未完成人工审查的儿童研究候选资料加入面向患者的证据摘要。",
  ],
}

zhCNEditionTranslations["2026.08.3"] = {
  ...structuredClone(zhCNEditionTranslations["2026.08.2"]),
  translationStatus: "ai-assisted",
  translationRevision: 1,
  translatedOn: "2026-08-01",
  changes: [
    "更正第 2026.08.2 版：现在公开页面会把儿童和青少年明确放在首要位置，而不只是在检索报告中说明。",
    "将内容未变的已审查摘要归入“其他现有证据”，并把原发性淋巴水肿机制研究排在乳腺癌相关运动研究之前。",
    "新增公开可见的“暂缓处理的证据”栏目，同时继续把尚未审查的候选资料与已发表研究结论分开。",
  ],
  evidence: {
    ...structuredClone(zhCNEditionTranslations["2026.08.2"].evidence),
    "primary-biology": {
      ...structuredClone(zhCNEditionTranslations["2026.08.2"].evidence["primary-biology"]),
      population: "少量原发性淋巴水肿患者，包括一些症状类似 Milroy 病的人。Milroy 病是一种遗传性淋巴水肿，通常从出生时或婴儿期开始，主要影响小腿和足部。",
    },
  },
  childrenFocus: {
    summary: "最近一次覆盖 45 天的检索发现 5 篇涉及儿童或青少年的论文候选资料，以及 3 条近期更新的试验注册记录。这些资料尚未完成纳入患者证据摘要所需的原始来源审查。",
  },
  deferredCandidates: {
    "PMID 40081785": {
      title: "前瞻性监测和运动能否预防高风险患者的乳腺癌相关淋巴水肿：随机试验",
      reason: "这项试验与现有的力量训练预防证据有较多重叠，因此暂不单独纳入。",
      revisitWhen: "下次更新运动证据时重新评估；如果它会实质改变当前解读，也应提前复核。",
    },
    "PMID 41886031": {
      title: "采用 LYMPHA 技术预防乳腺癌治疗后上肢淋巴水肿：单中心 15 年随访研究",
      reason: "长期随访可能有价值，但这是一项非随机、单中心研究，且跨越较长治疗时期，需要详细评估患者选择等问题。",
      revisitWhen: "完整核对患者选择、对照、随访、伤害、经费和利益冲突后重新评估。",
    },
    "PMID 42294341": {
      title: "乳腺癌相关淋巴水肿的非药物治疗：基于随机对照试验的系统综述与网状荟萃分析",
      reason: "在面向患者解释治疗排序前，需要先评估偏倚风险、证据网络连通性、异质性和证据确定性。",
      revisitWhen: "由人工审查者完成网状荟萃分析评估后重新考虑。",
    },
  },
}

zhCNEditionTranslations["2026.08.4"] = {
  ...structuredClone(zhCNEditionTranslations["2026.08.3"]),
  translationStatus: "ai-assisted",
  translationRevision: 0,
  translatedOn: "2026-08-01",
  changes: [
    "将原先独立突出显示的儿童和青少年内容移入专门的证据栏目，与其他证据主题处于同一层级。",
    "如果没有儿童专属研究完成审查，页面会明确说明；同时说明页面栏目不会限制哪些相关研究可以纳入考虑。",
    "原样保留 5 则已审查研究摘要、2 项尚无结果的试验和 3 项暂缓候选资料，没有更改证据措辞或来源。",
  ],
  childrenFocus: undefined,
  childrenSection: {
    summary: "最近一次覆盖 45 天的检索发现 5 篇涉及儿童或青少年的论文候选资料，以及 3 条近期更新的试验注册记录。这些资料尚未完成纳入患者证据摘要所需的原始来源审查。",
  },
}

zhCNEditionTranslations["2026.08.5"] = {
  ...structuredClone(zhCNEditionTranslations["2026.08.4"]),
  translationStatus: "ai-assisted",
  translationRevision: 3,
  translatedOn: "2026-08-01",
  title: "淋巴水肿研究：有效方法与有待确认的研究",
  summary: "根据现有研究，说明哪些护理方法已有依据、哪些新方法可能有帮助、哪些问题还需要确认，并列出每项结论的来源。",
  changes: [
    "用 3 项标明证据状态的重点结论取代笼统的开场介绍，并为每项结论直接列出支持资料。",
    "按照治疗与管理、药物、儿童和青少年、认识与诊断重新组织已审查的研究发现。",
    "明确标注英文内容已核对原始来源但未经临床专家审核，中文为 AI 辅助译稿且未经独立人工语言审校。",
    "按淋巴水肿专科沟通标准重审中文，用适合中学文化水平读者的短句解释医学和研究术语。",
  ],
  evidenceOverview: {
    "established-foundations": {
      title: "常用护理已有明确依据",
      summary: "现行指导意见建议根据个人情况选择加压治疗、皮肤护理、活动和运动，以及合适的综合消肿疗法，也就是把多种护理方法组合使用。这些是淋巴水肿护理的基础。",
      sourceLabels: [
        "Healthdirect Australia：淋巴水肿如何治疗？（英文）",
        "英国 NHS：淋巴水肿治疗（英文）",
        "国际淋巴学会 2023 共识：保守治疗（英文）",
      ],
    },
    "selected-options": {
      title: "较新的方法可能帮助部分人",
      summary: "新的加压护理方式、渐进式力量训练和专科显微手术，可能帮助特定人群。但现有研究不能说明其中任何一种方法适合所有人。",
      sourceLabels: [
        "可调式加压包扎随机研究（英文）",
        "数字化支持治疗研究（英文）",
        "力量训练预防系统综述（英文）",
        "力量训练系统综述（英文）",
        "淋巴管静脉吻合术随机试验（英文）",
        "汇总多篇系统综述的显微手术综述（英文）",
      ],
    },
    "evidence-strength": {
      title: "研究方法不同，结论的可靠程度也不同",
      summary: "小型研究、随机试验、系统综述和只有注册信息的试验，能支持的结论并不一样。试验如果还没有公布结果，就不能说明治疗有效。",
      sourceLabels: [
        "Cochrane 手册：评估证据确定性（英文）",
        "Cochrane 手册：解释结果和结论（英文）",
        "ClinicalTrials.gov：如何阅读研究结果（英文）",
        "国际淋巴学会共识的 PubMed 记录（英文）",
        "LYMPH 试验注册记录：尚无结果（英文）",
        "GLP-1 试验注册记录：尚无结果（英文）",
      ],
    },
  },
  sectionContexts: {
    treatmentManagement: {
      intro: "淋巴水肿护理要根据个人情况制定。现行指导意见把加压治疗、皮肤护理、活动和运动，以及综合消肿疗法列为核心方法。经过专科评估后，部分患者也可以考虑专科治疗或手术。",
      sourceLabels: [
        "Healthdirect Australia：淋巴水肿治疗（英文）",
        "英国 NHS：淋巴水肿治疗（英文）",
        "国际淋巴学会共识：保守治疗（英文）",
        "国际淋巴学会共识：手术治疗（英文）",
      ],
    },
    medicines: {
      intro: "对于没有其他并发症的手臂、腿部等外周淋巴水肿，目前没有哪种药物被确立为常规治疗。抗生素用于治疗已经确诊的蜂窝织炎等感染，不是一般的淋巴水肿治疗。除非同时有其他疾病或并发症，通常不建议长期使用利尿剂。GLP-1 试验只有注册信息，还没有公布结果，因此不能作为治疗建议。",
      sourceLabels: [
        "国际淋巴学会共识：分子与药物研究（英文）",
        "国际淋巴学会共识：利尿剂与抗生素（英文）",
        "Healthdirect Australia：何时就医（英文）",
        "Healthdirect Australia：并发症（英文）",
        "英国 NHS：淋巴水肿与蜂窝织炎（英文）",
      ],
    },
  },
  clinicalReview: {
    scope: "3 项证据状态重点结论，以及治疗和药物部分的背景说明",
  },
  languageReview: {
    status: "not-reviewed",
  },
  childrenSection: {
    summary: "最近一次检索覆盖了过去 45 天，找到 5 篇涉及儿童或青少年的论文候选资料，以及 3 条近期更新的试验注册记录。这些资料还没有逐篇核对原始来源，因此暂时没有放进面向患者的证据摘要。",
  },
  deferredCandidates: {
    ...structuredClone(zhCNEditionTranslations["2026.08.4"].deferredCandidates ?? {}),
    "PMID 40081785": {
      ...structuredClone(zhCNEditionTranslations["2026.08.4"].deferredCandidates!["PMID 40081785"]),
      title: "定期检查淋巴水肿迹象并运动，能否预防高风险患者在乳腺癌治疗后出现淋巴水肿：随机试验",
      reason: "这项试验和已经总结的力量训练预防研究内容很接近，所以本期不再单独列为证据。",
      revisitWhen: "下次更新运动研究时再评估。如果它会明显改变现有结论，应提前复核。",
    },
    "PMID 41886031": {
      ...structuredClone(zhCNEditionTranslations["2026.08.4"].deferredCandidates!["PMID 41886031"]),
      title: "采用 LYMPHA 技术预防乳腺癌治疗后上肢淋巴水肿：在一个医疗中心进行的 15 年随访研究",
      reason: "15 年随访可能有价值，但研究不是随机分组，只在一个研究中心开展，而且跨越了很长的治疗时期。需要仔细判断患者是怎样被选入研究的。",
      revisitWhen: "完整核对患者如何选择、对照组、随访、可能的不良影响、研究经费和利益冲突后，再评估是否纳入。",
    },
    "PMID 42294341": {
      ...structuredClone(zhCNEditionTranslations["2026.08.4"].deferredCandidates!["PMID 42294341"]),
      title: "乳腺癌相关淋巴水肿的非药物治疗：汇总随机分组试验，并用统计方法比较多种治疗",
      reason: "在向患者介绍各种治疗的排序前，需要先确认研究是否有偏差、不同治疗能否公平比较、各研究结果差异多大，以及证据是否可靠。",
      revisitWhen: "等人工完成这篇比较多种治疗的系统综述的复核后，再考虑是否纳入。",
    },
  },
  trials: {
    ...structuredClone(zhCNEditionTranslations["2026.08.4"].trials),
    NCT05890677: {
      ...structuredClone(zhCNEditionTranslations["2026.08.4"].trials.NCT05890677),
      design: "一项在多个国家、多个研究中心开展的随机试验，按接近日常医疗的方式比较显微手术和综合消肿疗法",
      caution: "试验正在招募，不代表手术效果更好。研究的主要观察阶段还没有完成，目前没有结果可以报告。",
    },
    NCT07012642: {
      ...structuredClone(zhCNEditionTranslations["2026.08.4"].trials.NCT07012642),
      title: "研究一类叫作 GLP-1 受体激动剂的药物对上肢和下肢淋巴水肿是否有效",
      design: "一项很早期的 I 期试验，也就是这种药物用于淋巴水肿患者的初步研究。所有参加者都知道自己接受了什么治疗，而且研究没有设置对照组",
      caution: "这项早期试验没有对照组，也还没有公布结果。它不能证明 GLP-1 类药物能够治疗淋巴水肿，也不是用药建议。",
    },
  },
  evidence: {
    ...structuredClone(zhCNEditionTranslations["2026.08.4"].evidence),
    "compression-self-management": {
      ...structuredClone(zhCNEditionTranslations["2026.08.4"].evidence["compression-self-management"]),
      title: "更灵活的加压和指导方式，可能让日常护理更容易",
      population: "正在接受强化综合消肿治疗的下肢淋巴水肿患者",
      studyDesign: "两项小型研究。一项有 24 人，随机比较可调式加压包扎和多层绷带，看前者减小小腿体积的效果是否不比后者差。另一项跟踪一组接受数字指导护理的患者，没有设置对照组。",
      takeaway: "第一项小型试验发现，可调式加压包扎减小小腿体积的效果与多层绷带相近，而且使用起来更快。另一项没有对照组的研究发现，接受数字指导护理后，患者情况也有所改善。",
      meaning: "更灵活的加压方式，加上专业人员指导的自我护理，可能让一些人更容易完成日常护理。加压用品要由合格专业人员帮助选择，并提供使用培训和随访。",
      limitation: "两项研究的人数都很少，其中一项只在一个研究中心开展，数字护理研究也没有对照组。因此，不能说明其中一种方法适合所有身体部位或所有淋巴水肿阶段。",
    },
    "resistance-training": {
      ...structuredClone(zhCNEditionTranslations["2026.08.4"].evidence["resistance-training"]),
      population: "接受乳腺癌手术并有淋巴水肿风险的女性。另一篇范围更广的综述还包括已经患有乳腺癌相关淋巴水肿的人。",
      studyDesign: "两篇 2026 年的系统综述和荟萃分析，也就是把多项随机试验的结果汇总分析。一篇关注预防，纳入 11 项试验和 1,450 名女性；另一篇范围更广，纳入 38 项试验和 4,843 人。解读时还参考了一项随机试验的长期随访。",
      takeaway: "关注预防的综述发现，进行渐进式力量训练的人发生乳腺癌相关淋巴水肿的比例较低。研究人员认为这项证据的可靠程度为中等。另一篇综述也报告了较低的发生率，肢体状况也有所改善。",
      meaning: "在专业人员适当指导下，力量训练可以作为乳腺癌治疗后康复的一部分。但它不能保证预防淋巴水肿，也不能代替个人评估。",
      limitation: "参加者知道自己是否在做力量训练。各研究采用的训练方法和淋巴水肿定义也不相同。范围更广的综述把预防人群和已经患病的人群放在一起分析，而且各研究结果差异较大。长期随访时，原来的参加者中接近一半没有参加最后一次随访。",
    },
    microsurgery: {
      ...structuredClone(zhCNEditionTranslations["2026.08.4"].evidence.microsurgery),
      title: "显微手术可能减少蜂窝织炎，但不同疗效并不一致",
      population: "继发性下肢淋巴水肿患者。参考的其他手术综述还包括不同病因和不同疾病阶段的患者。",
      studyDesign: "一项在多个研究中心开展的随机试验，比较两种方法：一组接受淋巴管静脉吻合术，也就是用显微手术把淋巴管接到小静脉，并继续接受综合消肿疗法；另一组只接受综合消肿疗法。解读时还参考了一篇 2026 年综述，这篇综述汇总了多篇系统综述。",
      takeaway: "随机试验发现，接受淋巴管静脉吻合术的人发生蜂窝织炎（一种皮肤感染）的次数较少，但患肢周长和疼痛没有明显差异。范围更广的综述认为手术可能有帮助，不过各项证据的质量并不一致。",
      meaning: "经过医生仔细评估和筛选后，部分患者可以考虑专科手术，尤其是反复发生蜂窝织炎的人。手术只是保守治疗之外的一个选择。",
      limitation: "不同研究采用的手术方法、选择患者的标准、评估疗效的指标和随访时间差别很大。许多手术研究的证据质量较低或极低。即使接受手术，患者仍需要持续的专科护理。",
      sourceLabels: [
        "Mihara 等，多中心随机临床试验（2023，英文）",
        "Gloviczki 等，汇总多篇系统综述的研究（2026，英文）",
      ],
    },
    "primary-biology": {
      ...structuredClone(zhCNEditionTranslations["2026.08.4"].evidence["primary-biology"]),
      area: "原发性淋巴水肿的病因研究",
      studyDesign: "两项小型研究。一项进行基因测序；另一项比较 15 名患者和 8 份健康人的组织样本。",
      takeaway: "研究人员发现，FLT4 基因中有一种新的变化，可能与疾病有关。他们还发现，患者组织中血管让液体漏出的情况，以及淋巴系统细胞之间传递信息的方式，可能与健康人不同。",
      meaning: "这些发现可能帮助研究人员更准确地区分不同类型的原发性淋巴水肿，并根据不同病因设计后续研究。",
      limitation: "两项研究的人数都很少，结果还需要其他研究重复验证。2026 年的研究也没有得出一致、明确的手术疗效。这些研究还没有带来新的常规治疗。",
    },
    "icg-imaging": {
      ...structuredClone(zhCNEditionTranslations["2026.08.4"].evidence["icg-imaging"]),
      studyDesign: "一篇系统综述，汇总了 11 项使用吲哚菁绿淋巴造影的研究",
      takeaway: "ICG 淋巴造影可以显示皮肤附近的淋巴液流动，而且检查时不会受到放射线照射。它可能帮助医生诊断、制定治疗方案和观察病情变化。",
      meaning: "如果诊断比较复杂，或者需要规划手术，这类专科影像检查可能提供更多信息。",
      limitation: "各项研究的注射部位、检查方法、报告方式和患者情况都不相同。因此，这篇综述无法确定一套统一的检查流程，也不能说明每个人都需要做 ICG 淋巴造影。",
    },
  },
}

zhCNEditionTranslations["2026.12.0"] = {
  ...structuredClone(zhCNEditionTranslations["2026.08.5"]),
  translationStatus: "ai-assisted",
  translationRevision: 1,
  translatedOn: "2026-12-04",
  languageReview: {
    status: "not-reviewed",
  },
  changes: [
    "完成 2026 年 12 月的 PubMed 与 ClinicalTrials.gov 例行检索。已收录研究没有撤稿提醒，5 项已核对原始来源的研究摘要保持不变。",
    "将正在追踪的试验核对日期更新至 2026 年 12 月 4 日，记录 LYMPH 试验（NCT05890677）在 2026 年 10 月 22 日的注册更新；该试验仍在招募，尚未公布结果。",
    "更新儿童和青少年部分的待审查计数，本次检索发现 8 篇论文候选资料和 1 条试验注册记录，并将 2 篇 2026 年 12 月新发现的研究（PMID 43055979 和 PMID 43069347）列入暂缓处理的证据。",
  ],
  childrenSection: {
    summary: "最近一次检索覆盖了过去 45 天，找到 8 篇涉及儿童或青少年的论文候选资料，以及 1 条近期更新的试验注册记录。这些资料还没有逐篇核对原始来源，因此暂时没有放进面向患者的证据摘要。",
  },
  deferredCandidates: {
    ...structuredClone(zhCNEditionTranslations["2026.08.5"].deferredCandidates ?? {}),
    "PMID 43055979": {
      title: "在加压护理基础上加用手法淋巴引流或间歇气动加压，对已发生的乳腺癌相关上肢淋巴水肿是否有额外帮助：系统综述与多方法拆分比较",
      reason: "这项综述同时拆开比较多种辅助护理方法的效果。在向患者介绍结论前，需要先读全文，确认研究是否有偏差、拆分比较的假设是否合理、各研究结果差异多大，以及证据有多可靠。",
      revisitWhen: "等人工读完论文全文并完成质量核对后，再评估是否纳入。",
    },
    "PMID 43069347": {
      title: "多西他赛化疗后使用加压护理，能否预防乳腺癌相关淋巴水肿：随机对照试验",
      reason: "这项随机试验与预防淋巴水肿直接相关，但在纳入患者摘要前，需要先核对全文中的参加人数、患者坚持使用的情况、可能的不良影响、随访时间和研究经费。",
      revisitWhen: "等人工核对论文全文和研究偏差风险后，再评估是否纳入。",
    },
  },
}

export function hasZhCNTranslation(version: string): boolean {
  return version in zhCNEditionTranslations
}

export function getZhCNTranslation(version: string): ZhCNEditionTranslation {
  const translation = zhCNEditionTranslations[version]
  if (!translation) throw new Error(`No Simplified Chinese translation for edition ${version}`)
  return translation
}
