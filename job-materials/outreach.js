(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory(require("./city-brief.js"));
  else root.JobMaterialsOutreach = factory(root.JobMaterialsCityBrief);
})(globalThis, function (cityBrief) {
  "use strict";

  const DOCX_MIME = "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
  const HIGH_RISK = /待核实|待确认|待院方|待补|内部|需确认|待(?:向|由|与)院方|需(?:由|向|请|与|经)院方|需院方(?:核实|确认)|待(?:进一步|另行)(?:核实|确认)|未(?:经|获)院方确认/u;
  const DRAFT = /^(?:(?:跟进|顾问(?:备注|参考|提问|提示)|核实清单|客户原话|核验记录|待向院方|后续核对)(?:动作|重点)?[:：]|【(?:跟进|内部|待核|顾问|客户原话)[^】]*】)/u;
  const SOURCE = /https?:\/\/|(?:^|[：:；;])(?:资料|信息|数据|官方)?(?:来源|参考链接|查阅日期)[:：]/iu;
  const PRIVATE_CONTACT = /(?:^|[^\d])1-?[3-9](?:[-.]?\d){9}(?!\d)|(?:^|[^\d])(?:\+?86[-.]?)?(?:\(0\d{2,3}\)|0\d{2,3})[-.]?\d{7,8}(?!\d)|[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}|微信(?:号|id)[:：]?[a-z][a-z0-9_-]{5,19}(?![a-z0-9_-])/iu;
  const PLACEHOLDER = /^(?:暂无(?:信息|资料)?|待定|待填写|未明确|未提供|未知|不详|无|TBD|N\/A|NULL|X{2,})[。.!！?？]?$/iu;
  const UNFILLED = /[[{【<(](?:请填写|请替换|待填写|姓名|对方称呼|医生姓名|医院名(?:称)?|科室名(?:称)?|岗位名(?:称)?)[\]}】>)]/u;
  const CONTEXT_NOTE = /^(?:以上|上述|下列|以下|但|具体|实际|均|仍|尚|现|另|还|都|请|最终|相关|该项|此项|以|本项)/u;
  const RISK_HEADING = /^(?:内部|待核实|待确认|待院方|待补|需确认)|^(?:下列|以下)[^。！？]{0,16}(?:待核实|待确认|待院方|待补|需确认)/u;
  const OPENING_QUESTION = "想听听您对临床方向、科室团队和下一步发展的考虑，方便简单聊几句吗？";
  const SENSITIVE_TERMS = /编制|聘用|聘任|薪酬|年薪|待遇|安家|补贴|住房|奖金|绩效|学科经费/u;
  const TERM_APPROVAL = /(?:院方|医院|人事部门)(?:已|已正式|正式|明确)(?:确认|核定|发布|明确)|(?:院方|医院|人事部门)(?:已批准|已公示|正式文件明确)/u;
  const NONFINAL_TERMS = /拟(?:聘|定|提供|给|按|纳)|拟议|可能|预计|暂定|未定|未落实|有望|可(?:谈|协商|争取)|视情况|另议|审批后|有机会|不(?:保证|承诺)|仅供参考/u;
  const ASSURANCE = /编制|入编|薪酬|年薪|待遇|安家费|补贴|绩效|团队配置|手术权限|科研经费|现金|保障|保证|配偶安置|直接入学/u;
  const LEGACY_FIELDS = {
    city: ["summary", "gdpRank", "perCapitaGdp", "disposableIncome", "medicalCompetition", "housingComparison", "attractiveness"],
    platform: ["hospitalSummary", "locationPosition", "campusAccess", "scaleComparison", "platformAttractiveness",
      "departmentLocation", "team", "titleStructure", "departmentBeds", "departmentVolume", "specialties", "technology",
      "discipline", "teaching", "departmentSummary"],
    position: ["recruitmentBackground", "positionSummary", "communicationFirstContact", "communicationReply",
      "communicationFollowup", "communicationQuestions"],
    requirements: ["direction", "education", "degree", "title", "age", "qualifications", "clinicalExperience",
      "managementExperience", "disciplineExperience", "clinicalSkills", "research", "teaching", "other"],
    compensation: ["salaryEmployment", "developmentSupport"],
    policy: ["text"],
  };
  const SHORT_LIMIT = 150;
  const WECHAT_LIMIT = 200;
  const PHONE_LIMIT = 150;
  const LOTS_OF_TEXT = 130;
  const STRIP_FOR_SCAN = /[\s\u200b-\u200f\u202a-\u202e\u2060-\u206f\ufeff]/gu;
  const INVALID_XML = /[\u0000-\u0008\u000b\u000c\u000e-\u001f\ufffe\uffff]/gu;

  function trimText(value) {
    return typeof value === "string"
      ? value.replace(/\r\n?/g, "\n").replace(INVALID_XML, "").replace(/[\ud800-\udfff]/gu, "\ufffd").trim()
      : "";
  }

  function key(value) {
    return trimText(value).normalize("NFKC").replace(STRIP_FOR_SCAN, "");
  }

  function words(value) {
    return [...value].length;
  }

  function sentenceParts(value) {
    const text = trimText(value);
    // A comma, semicolon, or wrapped line is not a safe cutoff for a promise.
    // Keep quoted ending punctuation attached and do not split decimal amounts.
    const parts = [];
    let from = 0;
    for (const stop of text.matchAll(/(?:[。！？!?]+|\.(?=\s|$))[\u201d\u2019"'»）)\]】]*/gu)) {
      const end = stop.index + stop[0].length;
      const part = text.slice(from, end).trim();
      if (part) parts.push(part);
      from = end;
    }
    const rest = text.slice(from).trim();
    if (rest) parts.push(rest);
    return parts;
  }

  function scan(value, { excludeAssurance = false, approvedTerms = false } = {}) {
    const sentences = sentenceParts(value).map(text => {
      const compact = key(text);
      const reasons = [];
      if (HIGH_RISK.test(compact)) reasons.push("高危词");
      if (DRAFT.test(compact)) reasons.push("内部提示");
      if (SOURCE.test(compact)) reasons.push("来源链接或出处");
      if (PRIVATE_CONTACT.test(compact)) reasons.push("直接联系方式");
      if (UNFILLED.test(compact)) reasons.push("尚未填写的占位符");
      if (approvedTerms && (!SENSITIVE_TERMS.test(compact) || !TERM_APPROVAL.test(compact) || NONFINAL_TERMS.test(compact))) {
        reasons.push("缺明确对外确认的岗位条款");
      } else if (excludeAssurance && ASSURANCE.test(compact)) {
        reasons.push("不能将该承诺用于自动输出");
      }
      return { text, compact, reasons };
    });
    for (const [i, item] of sentences.entries()) {
      if (!item.reasons.includes("高危词")) continue;
      if (i && (item.compact.length <= 18 || CONTEXT_NOTE.test(item.compact) || ASSURANCE.test(item.compact))) {
        const from = /^(?:以上|上述|均|都)/u.test(item.compact) ? 0 : Math.max(0, i - 2);
        for (const previous of sentences.slice(from, i)) {
          if (ASSURANCE.test(previous.compact)) previous.reasons.push("相邻核实说明，整句一并隔离");
        }
      }
      if (RISK_HEADING.test(item.compact)) {
        // A risk heading at the start of a section can govern following
        // promises (e.g. "以下待核实。年薪……。").
        for (const following of sentences.slice(i + 1)) {
          if (ASSURANCE.test(following.compact)) following.reasons.push("上文为核实说明，整句一并隔离");
        }
      }
    }
    return {
      safe: sentences.filter(({ compact, reasons }) => compact && !PLACEHOLDER.test(compact) && reasons.length === 0)
        .map(({ text }) => text),
      held: sentences.filter(({ reasons }) => reasons.length).map(({ text, reasons }) => ({ text, reasons: [...new Set(reasons)] })),
    };
  }

  function outboundText(value) {
    return scan(value).safe.join("\n");
  }

  function briefOptions(candidates, limit = LOTS_OF_TEXT, { notIdentifying = "" } = {}) {
    const identifier = key(notIdentifying);
    return candidates.filter(line => words(line) <= limit && (!identifier || !key(line).includes(identifier)));
  }

  function firstBrief(candidates, limit, options) {
    return briefOptions(candidates, limit, options)[0] || "";
  }

  function oneLine(value, limit) {
    return [...trimText(value).replace(/\s+/gu, " ").replace(/[。！？!?]+$/u, "")].slice(0, limit).join("");
  }

  function finish(text) {
    return /[。！？!?]$/u.test(text) ? text : text.replace(/[，、；;,]+$/u, "") + "。";
  }

  function nonblank(value) {
    return Boolean(key(value) && !PLACEHOLDER.test(key(value)));
  }

  function phoneFacts(groups, budget) {
    let best = [];
    function choose(index, selected, remaining, used) {
      if (index === groups.length) {
        if (selected.length > best.length) best = selected;
        return;
      }
      for (const sentence of groups[index].slice(0, 4)) {
        const id = key(sentence);
        const line = finish(sentence);
        if (used.has(id) || words(line) + 1 > remaining) continue;
        choose(index + 1, [...selected, line], remaining - words(line) - 1, new Set([...used, id]));
      }
      choose(index + 1, selected, remaining, used);
    }
    choose(0, [], budget, new Set());
    return best;
  }

  function buildOutreach(job = {}) {
    const sections = job.sections || {};
    const position = sections.position || {};
    const platform = sections.platform || {};
    const city = sections.city || {};
    const requirements = sections.requirements || {};
    const held = new Map();
    const labels = {
      "position.briefSummary": "一句话定性",
      "position.briefHighlights": "核心亮点",
      "position.briefAudience": "优先沟通画像",
      "position.briefPlatform": "医院与科室精简档案",
      "position.briefTerms": "岗位与协商空间",
      "position.communicationWechatShort": "微信破冰",
      "position.communicationWechatLong": "微信详版",
      "position.communicationCall": "电话口播",
      "position.communicationWechatAfterAdd": "加上微信后 · 首次沟通与征得推荐同意",
      "city.briefTalkTrack": "城市口播",
      "city.briefCommute": "城市通勤",
      "city.briefMedical": "城市医疗",
      "city.briefFamily": "城市安居",
    };
    function collect(field, value, options, onlyMarker = false) {
      const result = scan(value, options);
      for (const item of result.held) {
        if (onlyMarker && !item.reasons.some(reason => /高危词|核实说明|内部提示/u.test(reason))) continue;
        const id = field + "\u0000" + item.text;
        const previous = held.get(id);
        if (previous) previous.reasons = [...new Set([...previous.reasons, ...item.reasons])];
        else held.set(id, { field, label: labels[field] || field, text: item.text, reasons: item.reasons });
      }
      return result.safe;
    }
    const collectCompact = (field, value, options, limit) => firstBrief(collect(field, value, options), limit);
    const legacy = { ...LEGACY_FIELDS,
      // Recognize custom legacy keys for the internal audit, never for export.
      requirements: [...new Set([...LEGACY_FIELDS.requirements, ...Object.keys(requirements)])],
    };
    for (const [section, fields] of Object.entries(legacy)) {
      for (const field of fields) collect(section + "." + field, sections[section]?.[field], undefined, true);
    }

    const identity = Object.fromEntries(["organization", "department", "role", "city"].map(name =>
      [name, oneLine(collectCompact("identity." + name, job[name], { excludeAssurance: true }, 80), 80)]));
    const present = [
      ["岗位定位", collectCompact("position.briefSummary", position.briefSummary, { excludeAssurance: true })],
      ["核心亮点", collectCompact("position.briefHighlights", position.briefHighlights, { excludeAssurance: true })],
      ["平台／专科", collectCompact("position.briefPlatform", position.briefPlatform, { excludeAssurance: true })
        || collectCompact("platform.grade", platform.grade, { excludeAssurance: true }, 40)],
      ["核心门槛", collectCompact("requirements.direction", requirements.direction, { excludeAssurance: true }, 80)],
    ].filter(([, text]) => text).map(([label, text]) => ({ label, text }));
    // The old audience text is intentional internal targeting, not a job requirement.
    collect("position.briefAudience", position.briefAudience, undefined, true);
    const terms = collect("position.briefTerms", position.briefTerms, { approvedTerms: true });
    const employment = firstBrief(terms.filter(text => /编制|聘用|聘任|身份/u.test(text)));
    const compensation = firstBrief(terms.filter(text => /薪酬|年薪|待遇|绩效|安家|补贴/u.test(text) && text !== employment));
    if (employment) present.push({ label: "编制／身份", text: employment });
    if (compensation) present.push({ label: "薪酬与安家费", text: compensation });

    const scriptIssues = {};
    function script(field, limit, outputKey) {
      const fieldKey = "position." + field;
      const sentences = collect(fieldKey, position[field]);
      const text = sentences.join("\n");
      if (outputKey) {
        // A long stored draft remains available in the internal editor. Do not
        // turn only its opening lines (or a length-reduced risk scan) into an
        // apparently complete copyable message.
        const length = Math.max(words(trimText(position[field])), words(text));
        if (length > limit) {
          scriptIssues[outputKey] = { reason: "over_limit", limit, length };
          return "";
        }
        if (!text) scriptIssues[outputKey] = { reason: "missing", limit, length };
        return text;
      }
      if (limit && words(text) > limit) {
        let phone = "";
        for (const sentence of sentences) {
          const next = [phone, sentence].filter(Boolean).join("\n");
          if (words(next) > limit) break;
          phone = next;
        }
        return phone;
      }
      return text;
    }
    const short = script("communicationWechatShort", SHORT_LIMIT, "short");
    const long = script("communicationWechatLong", WECHAT_LIMIT, "long");
    const afterAdd = script("communicationWechatAfterAdd", WECHAT_LIMIT, "afterAdd");
    const authoredPhone = script("communicationCall", PHONE_LIMIT);
    let phone = authoredPhone;
    if (!phone) {
      // Phone fallback is non-identifying, uses only short clean source sentences,
      // and does not expand prose on a vacancy into promises or commitments.
      const anonymous = { notIdentifying: job.organization };
      const roleBits = [...new Set([identity.city, identity.department, identity.role].filter(Boolean))];
      const opportunity = roleBits.join(" · ");
      const opening = opportunity && words(opportunity) <= 44
        ? "您好，我是丁香园猎头，想和您聊聊" + opportunity + "的机会。"
        : "您好，我是丁香园猎头，想和您聊聊一个医疗岗位机会。";
      const ready = { excludeAssurance: true };
      const points = briefOptions([
        ...collect("position.briefHighlights", position.briefHighlights, ready),
        ...collect("position.briefSummary", position.briefSummary, ready),
        ...collect("position.briefPlatform", position.briefPlatform, ready),
      ], 55, anonymous);
      const specialties = briefOptions(collect("platform.specialties", platform.specialties, ready), 42, anonymous);
      const allowedCity = Object.fromEntries(["briefTalkTrack", "briefCommute", "briefMedical", "briefFamily", "briefCost", "briefSettlement"]
        .map(field => ["city." + field, field, city[field]])
        .map(([path, field, text]) => [field, collect(path, text, ready).join("\n")]));
      // Clean whole sentences before city-brief can split contextual clauses.
      const cityProfile = cityBrief?.getCityConversationProfile(allowedCity, { city: identity.city });
      const citySentences = briefOptions((cityProfile?.talkTrack || []).slice(0, 2).flatMap(line => scan(line, ready).safe), 43, anonymous);
      const facts = phoneFacts([points, specialties, citySentences], PHONE_LIMIT - words(opening) - words(OPENING_QUESTION) - 1);
      phone = [opening, ...facts, OPENING_QUESTION].join("\n");
    } else {
      for (const field of ["briefTalkTrack", "briefCommute", "briefMedical", "briefFamily", "briefCost", "briefSettlement"]) {
        collect("city." + field, city[field], undefined, true);
      }
    }

    const quarantined = [...held.values()];
    const highRisk = quarantined.some(item => item.reasons.some(reason => /高危词|核实说明/u.test(reason)));
    const hasBackground = nonblank(platform.hospitalSummary)
      && nonblank(platform.departmentSummary)
      && [platform.team, platform.specialties, platform.technology, platform.departmentBeds, platform.departmentVolume].filter(nonblank).length >= 2
      && [city.summary, city.briefTalkTrack].some(nonblank)
      && [city.transport, city.briefCommute, city.cityPosition].some(nonblank);
    const status = highRisk ? { level: "red", label: "红灯 · 有待核句" }
      : short && long && afterAdd && authoredPhone && hasBackground && job.status !== "archived"
        ? { level: "green", label: "绿灯 · 四段话术完备" }
        : { level: "yellow", label: !authoredPhone ? "黄灯 · 含合成口播" : "黄灯 · 资料待补" };

    // This is exactly the first-screen outward introduction. Raw sections,
    // settings, click metadata, risk text, and channel templates never enter it.
    const heading = [identity.organization, [...new Set([identity.department, identity.role].filter(Boolean))].join("｜")]
      .filter(Boolean).join("\n");
    const introduction = [heading, ...present.map(({ label, text }) => label + "：" + text)].filter(Boolean).join("\n\n");
    return { identity, highlights: present, scripts: { short, long, phone, afterAdd }, scriptIssues, phoneGenerated: !authoredPhone, quarantined, introduction, status };
  }

  function escapeXml(value) {
    return value.replace(INVALID_XML, "")
      .replace(/[\ud800-\udfff]/gu, "\ufffd").replace(/[&<>"']/gu, c =>
        ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" })[c]);
  }

  function crc32(bytes) {
    let crc = 0xffffffff;
    for (const byte of bytes) {
      crc ^= byte;
      for (let bit = 0; bit < 8; bit++) crc = (crc >>> 1) ^ ((crc & 1) ? 0xedb88320 : 0);
    }
    return (crc ^ 0xffffffff) >>> 0;
  }

  function makeZip(entries) {
    // Standard little-endian, stored ZIP entries. The small OOXML parts do not
    // require compression or an additional library loaded from a CDN.
    const encoder = new TextEncoder();
    const data = entries.map(([name, source]) => {
      const file = encoder.encode(source);
      return { name: encoder.encode(name), file, crc: crc32(file), offset: 0 };
    });
    const localSize = data.reduce((sum, e) => sum + 30 + e.name.length + e.file.length, 0);
    const centralSize = data.reduce((sum, e) => sum + 46 + e.name.length, 0);
    const output = new Uint8Array(localSize + centralSize + 22);
    const view = new DataView(output.buffer);
    const w16 = (at, value) => view.setUint16(at, value, true);
    const w32 = (at, value) => view.setUint32(at, value, true);
    let at = 0;
    for (const e of data) {
      e.offset = at;
      w32(at, 0x04034b50); w16(at + 4, 20); w16(at + 6, 0x800); w16(at + 12, 33);
      w32(at + 14, e.crc); w32(at + 18, e.file.length); w32(at + 22, e.file.length);
      w16(at + 26, e.name.length);
      output.set(e.name, at + 30);
      output.set(e.file, at + 30 + e.name.length);
      at += 30 + e.name.length + e.file.length;
    }
    for (const e of data) {
      w32(at, 0x02014b50); w16(at + 4, 20); w16(at + 6, 20); w16(at + 8, 0x800); w16(at + 14, 33);
      w32(at + 16, e.crc); w32(at + 20, e.file.length); w32(at + 24, e.file.length);
      w16(at + 28, e.name.length); w32(at + 42, e.offset);
      output.set(e.name, at + 46);
      at += 46 + e.name.length;
    }
    w32(at, 0x06054b50); w16(at + 8, data.length); w16(at + 10, data.length);
    w32(at + 12, centralSize); w32(at + 16, localSize);
    return output;
  }

  function createDocx(job) {
    const header = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
    const text = buildOutreach(job).introduction;
    const body = text.split("\n").map(line =>
      '<w:p><w:r><w:t xml:space="preserve">' + escapeXml(line) + "</w:t></w:r></w:p>").join("");
    return makeZip([
      ["[Content_Types].xml", header + '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">'
        + '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>'
        + '<Default Extension="xml" ContentType="application/xml"/>'
        + '<Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>'],
      ["_rels/.rels", header + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'
        + '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>'],
      ["word/document.xml", header + '<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>'
        + body + '<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1440" w:right="1440" w:bottom="1440" w:left="1440" w:header="720" w:footer="720" w:gutter="0"/></w:sectPr></w:body></w:document>'],
    ]);
  }

  return Object.freeze({ buildOutreach, createDocx, outboundText, DOCX_MIME });
});
