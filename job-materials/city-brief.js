(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.JobMaterialsCityBrief = factory();
})(globalThis, function () {
  "use strict";

  const MAX_LINE_LENGTH = 170;
  const MAX_GROUP_LINES = 3;
  const SOURCE = /https?:\/\/|(?:^|[；;])\s*(?:(?:资料|信息|数据|官方)?来源|参考链接|查阅日期)\s*[:：]/i;
  const AGGREGATE_STATS = /GDP|地区生产总值|人均可支配收入|(?:常住|户籍)人口|城镇化率|产业结构|同比|增加值|运输量|吞吐量|在校生|卫生技术人员|[0-9０-９]+(?:\.\d+)?(?:万|亿)?(?:所|家|万人次)|全市[^。；]*(?:病床|床位|卫生机构|医疗机构)[^。；]*[0-9０-９]/i;
  const CAVEAT = /^(?:但|仅供参考|仅为|仅反映|不等于|不代表|不能据此|以[^。！？]{1,24}为准|实际(?:时间|车程|通勤|成交|价格|数值)|具体(?:时间|车程|通勤|院区|入学|租金)|统计期)/;
  const OVERVIEW = {
    commute: /长三角|区位|通勤|跨江|高铁|铁路|机场|航线|轨道|地铁|公交|车站|主干路|商圈|院区|生活圈|交通|枢纽|跨城|往返|分钟|小时/,
    medical: /三甲|三乙|综合医院|中医院|医疗|医院|患者|病源|病例量|手术权限|专科|就医/,
    family: /子女|幼儿园|小学|中学|义务教育|基础教育|入学|学区|学位|安家|安居|补贴|人才房|住房保障|配套/,
    cost: /房价|住房|租房|租金|房源|租购|购房|住宅|生活成本|居住成本|生活节奏|生活压力|生活配套/,
    settlement: /产业|制造|就业|配偶|职业机会|职业选择|定居|生活节奏|生活成本|长期发展|跨城联系|城市印象/,
  };

  function asText(value) {
    return typeof value === "string" ? value.trim() : "";
  }

  function splitSentences(text) {
    return (asText(text).match(/[^。！？\r\n]+[。！？]?/g) || []).flatMap((sentence) => {
      // Older records can place a short usable fact alongside public-bulletin statistics.
      // Split those composite sentences only; other compound sentences keep their caveats.
      if (AGGREGATE_STATS.test(sentence) || SOURCE.test(sentence)) {
        return sentence.split(/[；;]/);
      }
      return [sentence];
    }).map((sentence) => sentence.trim()).filter(Boolean);
  }

  function cleanSentences(value, { topic, allowAll = false, allowScale = false } = {}) {
    const sentences = [];
    for (const sentence of splitSentences(value)) {
      const previous = sentences.at(-1);
      if (previous && CAVEAT.test(sentence) && (allowScale || !AGGREGATE_STATS.test(previous))) {
        const separator = /[。！？]$/.test(previous) ? "" : "；";
        sentences[sentences.length - 1] = previous + separator + sentence;
      } else {
        sentences.push(sentence);
      }
    }
    return sentences.filter((sentence) => (
      [...sentence].length <= MAX_LINE_LENGTH
      && !SOURCE.test(sentence)
      && (allowScale || !AGGREGATE_STATS.test(sentence))
      && (allowAll || topic.test(sentence))
    ));
  }

  function compactLines(values, max = MAX_GROUP_LINES) {
    const seen = new Set();
    const lines = [];
    for (const value of values) {
      const key = value.replace(/[\s。！？；，、,;]+/g, "");
      if (!key || seen.has(key)) continue;
      seen.add(key);
      lines.push(value);
      if (lines.length === max) break;
    }
    return lines;
  }

  function areaTitle(city, context) {
    const area = [context.city, context.province].map(asText).join(" ");
    return /(?:浙江|江苏|安徽|上海)/.test(area)
      || /长三角/.test(asText(city.briefCommute) || asText(city.cityPosition))
      ? "长三角与通勤圈"
      : "区域与通勤圈";
  }

  function group(id, title, preferred, fields) {
    const manual = compactLines(cleanSentences(preferred, { allowAll: true }));
    if (manual.length) return { id, title, lines: manual };
    const lines = fields.flatMap(([value, options]) =>
      cleanSentences(value, { topic: OVERVIEW[id], ...options }).slice(0, options?.limit ?? 1));
    return { id, title, lines: compactLines(lines) };
  }

  function getCityBriefGroups(city = {}, platform = {}, context = {}) {
    city = city || {};
    platform = platform || {};
    context = context || {};
    return [
      group("commute", areaTitle(city, context), city.briefCommute, [
        [city.transport],
        [city.cityPosition],
        [platform.locationPosition, { allowAll: true }],
        [platform.campuses, { allowAll: true }],
        [platform.campusAccess, { allowAll: true }],
        [platform.publicTransit, { allowAll: true }],
      ]),
      group("medical", "本地医疗生态位", city.briefMedical, [
        [city.medicalCompetition, { limit: 2 }],
        [city.medical],
        [platform.scaleComparison, { allowAll: true, allowScale: true }],
        [platform.beds, { allowAll: true, allowScale: true }],
      ]),
      group("family", "安家与子女教育", city.briefFamily, [
        [city.education, { limit: 2 }],
        [city.housingComparison],
        [city.attractiveness],
      ]),
      group("cost", "生活成本与节奏", city.briefCost, [
        [city.housingPrice, { allowAll: true }],
        [city.housingComparison],
        [city.attractiveness],
      ]),
      group("settlement", "配偶发展与城市印象", city.briefSettlement, [
        [city.economy],
        [city.attractiveness],
        [city.cityPosition],
      ]),
    ];
  }

  const SPOKEN_NUMBERS = /[0-9０-９]|[一二两三四五六七八九十百千万亿零〇]+\s*(?:公里|分钟|小时|万元|元|万人|家医院|张床)|第[一二两三四五六七八九十百千]+(?:名|位|大)/;
  const CHECK_LINE = /^(?:跟进|待核实|待确认)(?:动作)?\s*[:：]\s*/;
  const CHECK_CLAUSE = /(?:^(?:暂无|尚无|未核得)[^。！？]{0,36}(?:数据|口径|房价|租金|时长|价格|信息)|待(?:进一步)?(?:核实|核对|确认|查)|(?:另|再|重新)(?:行)?(?:核实|核对|确认|核|查)|(?:需|须|应)(?:按|由|待|结合|另行)|(?:按|结合)[^。！？]{0,28}(?:核实|核对|确认|查询|了解)|(?:应|可)(?:先|进一步)(?:对比|比较|核对|核实|确认|查阅)|以[^。！？]{1,30}为准|不(?:保证|承诺|构成|由|等同|能替代)|仅供参考)/;
  const ACTION_VERB = /^(?:核对|核实|确认|查询|查阅|了解|询问|评估|比较|向|按|结合|先|对照|查看|联系)/;
  const CHECK_TOPICS = {
    commute: ["院区通勤", "确认实际工作院区，再按住址和就诊或上下班时段核对路线与班次。"],
    medical: ["医院与科室", "向目标科室核实业务量、学科平台和团队支持。"],
    family: ["家庭落地", "按拟居住片区核对子女入学与生活配套，向院方确认可用的安家支持。"],
    cost: ["住房成本", "按拟居住片区核对同类房源的当期租金或房价。"],
    settlement: ["家属就业", "结合家属行业和可接受的通勤范围，查看实际就业机会。"],
  };
  const BRIEF_FIELDS = {
    commute: "briefCommute", medical: "briefMedical", family: "briefFamily", cost: "briefCost", settlement: "briefSettlement",
  };

  function spokenLines(value) {
    return asText(value).split(/\r?\n/).map((line) => line.trim());
  }

  function isSpokenLine(line) {
    return Boolean(line) && [...line].length <= 88
      && !/[。！？!?]/.test(line.replace(/[。！？!?]$/, ""))
      && !SOURCE.test(line) && !AGGREGATE_STATS.test(line) && !SPOKEN_NUMBERS.test(line);
  }

  function validateCityTalkTrack(value) {
    const lines = spokenLines(value);
    return lines.length === 3 && lines.every(isSpokenLine);
  }

  function finishSentence(value) {
    const text = value.trim().replace(/[；;，,、]+$/, "");
    return /[。！？!?]$/.test(text) ? text : `${text}。`;
  }

  function conversationParts(line) {
    const text = asText(line).replace(/^(?:顾问参考|顾问建议|顾问分析|猎头解读|分析|通勤参考)\s*[:：]\s*/, "");
    return text.split(/[。！？；;\r\n]+/).flatMap((part) => {
      // Keep a fact before a separate qualifier. An unverified number stays out of this layer.
      const boundary = part.search(/[，,](?=(?:具体|实际|现行|最新|当期|按|待|另|仅|不|家属|配偶|子女))/);
      if (boundary < 0 || !CHECK_CLAUSE.test(part.slice(boundary + 1))) return [part];
      if (SPOKEN_NUMBERS.test(part.slice(0, boundary))) return [part];
      return [part.slice(0, boundary), part.slice(boundary + 1)];
    }).map((part) => part.trim()).filter(Boolean);
  }

  function isConversationFact(text) {
    return !CHECK_LINE.test(text) && !CHECK_CLAUSE.test(text)
      && !SOURCE.test(text) && !AGGREGATE_STATS.test(text)
      && !/(?:本院|我院|本岗位|该院区|工作地点待|机关内部)/.test(text);
  }

  function conversationalLine(line, cityName) {
    return line.replace(/^(?=位于|地处)/, cityName || "这里")
      .replace(/^有/, "这里有")
      .replace(/具有跨江通道联系/g, "有跨江通道相连")
      .replace(/配偶/g, "家属");
  }

  function getCityConversationProfile(city = {}, context = {}) {
    city ||= {};
    context ||= {};
    const existing = getCityBriefGroups(city, {}, context);
    const followups = [];
    const knownActions = new Set();
    const pending = new Set();
    const addAction = (id, action) => {
      const content = action.replace(CHECK_LINE, "").trim();
      if (!content || SOURCE.test(content) || followups.length >= 5) return;
      const sentence = finishSentence(ACTION_VERB.test(content) ? content : `核对${content}`);
      const key = sentence.replace(/[\s。！？；，、,;]+/g, "");
      if (knownActions.has(key)) return;
      knownActions.add(key);
      followups.push({ id, label: CHECK_TOPICS[id][0], action: sentence });
    };

    for (const { id } of existing) {
      asText(city[BRIEF_FIELDS[id]]).split(/\r?\n/).forEach((line) => {
        if (CHECK_LINE.test(line.trim())) addAction(id, line.trim());
      });
    }

    const legacy = getCityBriefGroups({ ...city, ...Object.fromEntries(Object.values(BRIEF_FIELDS).map((field) => [field, ""])) }, {}, context);
    const extract = (id, lines) => {
      const parts = lines.flatMap(conversationParts);
      if (parts.some((part) => !CHECK_LINE.test(part) && CHECK_CLAUSE.test(part))) pending.add(id);
      return compactLines(parts.filter(isConversationFact).map(finishSentence));
    };
    const facts = Object.fromEntries(existing.map(({ id, lines }, i) => {
      const prepared = extract(id, lines);
      return [id, prepared.length ? prepared : extract(id, legacy[i].lines)];
    }));
    const family = compactLines([...facts.family, ...facts.cost, ...facts.settlement]);
    if (!facts.commute.length) pending.add("commute");
    if (!facts.medical.length) pending.add("medical");
    if (!family.length) pending.add("family");
    for (const id of pending) {
      if (!followups.some((item) => item.id === id)) addAction(id, CHECK_TOPICS[id][1]);
    }

    const cityName = asText(context.city);
    const spokenCommute = facts.commute.find(isSpokenLine);
    const spokenLife = [...facts.cost, ...facts.settlement, ...facts.family]
      .find((line) => isSpokenLine(line) && /生活|住|安家|产业|家属|就业|配套|教育|商圈/.test(line));
    const talkTrack = validateCityTalkTrack(city.briefTalkTrack)
      ? spokenLines(city.briefTalkTrack).map(finishSentence)
      : [
        spokenCommute ? conversationalLine(spokenCommute, cityName) : `去${cityName || "这边"}怎么走，咱们可以按您平时往来的地方一起看。`,
        spokenLife ? conversationalLine(spokenLife, cityName) : "生活上咱们先聊您最在意的，像住哪儿、孩子上学，或者家属工作。",
        "接下来再落到具体医院和科室，看临床怎么做，也把院区通勤和家里怎么安排聊清楚。",
      ];
    return {
      talkTrack,
      groups: [
        { id: "commute", title: "区位与通勤", lines: facts.commute },
        { id: "medical", title: "本地医疗生态位", lines: facts.medical },
        { id: "family", title: "安家与家庭关注点", lines: family },
      ],
      followups,
    };
  }

  return { getCityBriefGroups, getCityConversationProfile, validateCityTalkTrack };
});
