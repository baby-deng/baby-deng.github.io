(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.JobMaterialsExpertIcebreaker = factory();
})(globalThis, function () {
  "use strict";

  const KINDS = Object.freeze(["short", "long", "phone"]);
  const WECHAT_LIMITS = Object.freeze({ short: 45, long: 200 });
  const NAME = /^[\p{Script=Han}]{2,8}(?:[·・][\p{Script=Han}]{2,8})?$/u;
  const HOSPITAL = /^[\p{Script=Han}a-zA-Z0-9(). /-]{3,90}$/u;
  const HOSPITAL_TYPE = /医院|医疗中心|医学中心|卫生院|妇幼保健院|卫生服务中心|疗养院/u;
  const CONTROLS = /[\u0000-\u0008\u000b-\u001f\u007f-\u009f\u200b-\u200f\u202a-\u202e\u2060-\u206f\ufeff]/u;
  const MAX_FIELD = 5000;
  const MAX_SOURCE = 260000;
  const SECTION = /^(?:第[零一二三四五六七八九十百\d]{1,6}(?:轮|批)[^：:]{0,40}(?:破冰|定制)|(?:首轮|补充|追加)(?:专家)?定制破冰|专家定制破冰(?:话术|稿)?|\d{4}-\d{2}-\d{2}\s*\|[^：:|。！？]{0,36}专家定制破冰)(?:[^。！？]{0,40})$/u;
  const LABELS = new Map([
    ["微信加好友", "short"], ["微信加好友短版", "short"], ["微信加好友短句", "short"],
    ["微信加好友申请", "short"], ["微信加好友申请语", "short"], ["微信短版", "short"],
    ["微信破冰", "short"], ["微信破冰短版", "short"],
    ["微信详版", "long"], ["微信破冰详版", "long"], ["微信详细版", "long"],
    ["电话30秒", "phone"], ["电话30秒开场白", "phone"], ["电话30秒口播", "phone"],
    ["电话30秒提纲", "phone"], ["30秒电话", "phone"], ["30秒电话开场白", "phone"],
    ["30秒电话口播", "phone"], ["电话口播", "phone"], ["电话口播稿", "phone"],
    ["电话提纲", "phone"], ["电话开场白", "phone"],
  ]);

  function identityText(value) {
    if (typeof value !== "string" || CONTROLS.test(value)) return "";
    return value.normalize("NFKC").trim().replace(/ +/g, " ");
  }

  function hospitalKey(value) {
    const text = identityText(value);
    // The first saved batch labelled this institution with an employment-history
    // prefix. Do not strip arbitrary leading 原 or shorten official hospital names.
    return text === "原唐山市工人医院" ? "唐山市工人医院" : text;
  }

  function nameKey(value) {
    return identityText(value).replace(/・/g, "·");
  }

  function headingText(line) {
    const text = line.replace(/^#{1,6}[ \t]+/u, "").trim();
    return text.startsWith("**") && text.endsWith("**") ? text.slice(2, -2).trim() : text;
  }

  function unwrappedHeading(value) {
    const text = value.normalize("NFKC");
    return (text.startsWith("【") && text.endsWith("】")) || (text.startsWith("[") && text.endsWith("]"))
      ? text.slice(1, -1).trim() : text;
  }

  function sectionHeading(value) {
    return SECTION.test(unwrappedHeading(value));
  }

  function personHeading(value) {
    if (CONTROLS.test(value)) return null;
    const text = unwrappedHeading(value);
    const parts = /^(.{3,90}?)\s*[·・•]\s*([^|]{2,32}?)(?:\s*\|\s*([^|]{1,100}))?$/u.exec(text);
    if (!parts) return null;
    const name = nameKey(parts[2]);
    const hospital = hospitalKey(parts[1]);
    return NAME.test(name) && HOSPITAL.test(hospital) && HOSPITAL_TYPE.test(hospital)
      ? { name, hospital } : null;
  }

  function field(line) {
    // Only the label is normalized; the text handed to the guard and clipboard
    // keeps the authored punctuation and characters.
    const parts = /^\s*(?:[-*]\s+)?(?:\*\*)?([^：:]{2,52}?)[：:](?:\*\*)?\s*(.*)$/u.exec(line);
    if (!parts) return null;
    const label = parts[1].normalize("NFKC").replace(/[\s【】\[\]*]/gu, "")
      .replace(/\((?:短版|详版|开场白|口播|提纲|30秒|\d{1,3}字(?:内|以内)?)\)$/u, "")
      .replace(/\((30秒(?:开场白|口播|提纲)?)\)$/u, "$1");
    const kind = LABELS.get(label);
    return kind ? { kind, text: parts[2].trim() } : null;
  }

  function checked(value, outboundText) {
    if (!value || value.length > MAX_FIELD || CONTROLS.test(value)) return "";
    try {
      const safe = outboundText(value);
      if (typeof safe !== "string" || !safe.trim() || CONTROLS.test(safe)) return "";
      // When the common guard removes a sentence, treat this version as
      // compromised. Never offer a clipped or context-changed script.
      return safe.replace(/\s+/gu, "") === value.replace(/\s+/gu, "") ? safe : "";
    } catch {
      return "";
    }
  }

  function parseExpertIcebreakers(raw, outboundText) {
    if (typeof raw !== "string" || raw.length > MAX_SOURCE || typeof outboundText !== "function") return [];
    const versions = new Map();
    let current = null;

    function finish() {
      if (!current) return;
      const candidate = current;
      current = null;
      if (candidate.invalid || candidate.fields.length !== KINDS.length) return;
      const scripts = Object.fromEntries(KINDS.map((kind, index) => [kind, checked(candidate.fields[index], outboundText)]));
      if (KINDS.some(kind => !scripts[kind]) || !checked(candidate.name, outboundText) || !checked(candidate.hospital, outboundText)) return;
      const scriptIssues = {};
      for (const [kind, limit] of Object.entries(WECHAT_LIMITS)) {
        const length = Math.max([...candidate.fields[KINDS.indexOf(kind)].trim()].length, [...scripts[kind]].length);
        if (length <= limit) continue;
        // Keep the expert's other complete, safe drafts usable. Never expose
        // only a clipped part of an overlong legacy friend request/message.
        scripts[kind] = "";
        scriptIssues[kind] = { reason: "over_limit", limit, length };
      }
      const key = candidate.hospital + "\u0000" + candidate.name;
      versions.set(key, { name: candidate.name, hospital: candidate.hospital, scripts,
        ...(Object.keys(scriptIssues).length ? { scriptIssues } : {}) });
    }

    for (const line of raw.replace(/\r\n?|[\u2028\u2029]/gu, "\n").split("\n")) {
      const surface = headingText(line);
      if (!surface) continue;
      const expert = personHeading(surface);
      if (expert) {
        finish();
        current = { ...expert, fields: [], invalid: false };
      } else if (sectionHeading(surface)) {
        finish();
      } else if (current && !current.invalid) {
        const value = field(surface);
        const last = current.fields.length - 1;
        if (value && value.kind === KINDS[last + 1] && (last < 0 || current.fields[last])) {
          current.fields.push(value.text);
        } else if (!value && last >= 0 && !current.fields[last] && !/^#{1,6}\s|^[【\[]|^[^：:]{2,32}[：:]/u.test(line.trim())) {
          // A label may put its body on the next line, but no free-form
          // continuations or extra fields become part of the outbound text.
          current.fields[last] = line.trim();
        } else {
          current.invalid = true;
        }
      }
    }
    finish();
    return [...versions.values()];
  }

  function matchExpertIcebreaker(experts, identity) {
    const name = nameKey(identity?.name);
    const hospital = hospitalKey(identity?.hospital);
    if (!Array.isArray(experts) || !NAME.test(name) || !hospital) return null;
    const matches = experts.filter(expert => nameKey(expert?.name) === name && hospitalKey(expert?.hospital) === hospital);
    return matches.length === 1 ? matches[0] : null;
  }

  return Object.freeze({ parseExpertIcebreakers, matchExpertIcebreaker });
});
