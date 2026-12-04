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

  return { getCityBriefGroups };
});
