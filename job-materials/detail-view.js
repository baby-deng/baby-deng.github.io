(function initJobMaterialsDetailView(global) {
  "use strict";

  const scriptTabs = Object.freeze([
    { key: "short", tab: "微信短版", title: "微信破冰（短版）", copy: "复制微信短版" },
    { key: "long", tab: "微信详版", title: "微信详版（≤200字）", copy: "复制微信详版" },
    { key: "phone", tab: "电话口播", title: "电话口播（30秒提纲）", copy: "复制电话口播" },
    { key: "afterAdd", tab: "加微信后", title: "加上微信后 · 首次沟通与征得推荐同意（≤200字）", copy: "复制加微信后首次沟通" },
  ]);
  const overviewCards = Object.freeze([
    ["编制／身份", "编制／身份"],
    ["年薪／安家费", "薪酬与安家费"],
    ["专科等级", "平台／专科"],
    ["核心要求", "核心门槛"],
  ]);
  const statusText = Object.freeze({
    green: "绿灯 · 四段话术齐备",
    yellow: "黄灯 · 资料待补或有合成稿",
    red: "红灯 · 有内容转入待核",
  });

  const escape = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[char]);

  function readinessBadge(status) {
    const level = Object.prototype.hasOwnProperty.call(statusText, status?.level) ? status.level : "yellow";
    return `<span class="outreach-light outreach-light-${level}">${statusText[level]}</span>`;
  }

  function duplicateJobLabel(job, jobs) {
    if (!job?.id || job.status === "archived") return "";
    const identity = (item) => ["organization", "department", "role"].map((key) =>
      String(item[key] ?? "").normalize("NFKC").replace(/\s+/gu, ""));
    const fields = identity(job);
    if (!fields.every(Boolean) || !jobs.some((peer) => peer.id !== job.id && peer.status !== "archived"
      && identity(peer).every((value, index) => value === fields[index]))) return "";
    // The existing ID is a stable distinguisher; same-day updates must not reorder the labels.
    const id = String(job.id);
    const prefix = id.slice(0, 8);
    return `同名岗 · ${jobs.some((peer) => peer.id !== job.id && String(peer.id).startsWith(prefix)) ? id : prefix}`;
  }

  function renderScriptControls(job, output, activeScript = "phone") {
    const id = escape(job.id);
    return `<div role="tablist" class="outreach-tabs" aria-label="对外话术">
      ${scriptTabs.map(({ key, title, tab }) => `<button type="button" role="tab"
        id="outreach-tab-${key}" aria-controls="outreach-panel-${key}" aria-selected="${key === activeScript}"
        tabindex="${key === activeScript ? "0" : "-1"}" data-action="outreach-tab" data-script="${key}">${tab || title}</button>`).join("")}
    </div>
    ${scriptTabs.map(({ key, title, copy }) => {
      const content = output.scripts?.[key] || "";
      const issue = output.scriptIssues?.[key];
      const limit = key === "short" ? (output.expertSelected ? 45 : 150) : key === "long" || key === "afterAdd" ? 200 : null;
      const notice = issue?.reason === "over_limit"
        ? `原稿 ${issue.length} 字，超过 ${issue.limit} 字。原文已保留，请到内部维护区精简后再复制。`
        : key === "afterAdd" ? "尚未补充可直接复制的首次沟通与征得推荐同意稿。核对后可在内部维护区补充。"
          : "暂无可复制文字，核对后可在内部维护区补充。";
      return `<section id="outreach-panel-${key}" role="tabpanel" aria-labelledby="outreach-tab-${key}"
          tabindex="0" ${key === activeScript ? "" : "hidden"} class="outreach-script-panel">
        <div class="outreach-script-heading">
          <div class="outreach-script-caption"><h3>${title}</h3>
            ${key === "phone" && output.phoneGenerated && content ? '<span class="outreach-draft">自动合成 · 先预览</span>' : ""}
            ${limit && content ? `<span class="outreach-count">${[...content].length} / ${limit} 字</span>` : ""}
            ${key === "afterAdd" && output.expertSelected ? '<span class="outreach-draft">岗位通用 · 核对后复制</span>' : ""}
          </div>
          <div class="outreach-script-actions" role="group" aria-label="对外输出">
            <button class="primary-button compact-button" type="button" data-action="copy-outreach-script"
              data-script="${key}" data-id="${id}" aria-label="一键复制话术（${copy}）" ${content ? "" : "disabled"}>一键复制话术</button>
          </div>
        </div>
        <p class="${content ? "outreach-script-text" : "outreach-empty"}">${content
          ? escape(content) : escape(notice)}</p>
      </section>`;
    }).join("")}`;
  }

  function renderRapidOutput(job, output, experts = []) {
    const highlights = new Map((output.highlights || []).map(({ label, text }) => [label, text]));
    const introduction = output.introduction || "";
    const id = escape(job.id);
    return `<section class="outreach-stage" id="section-outreach" aria-labelledby="outreach-title" data-outreach-job="${id}">
      <div class="outreach-stage-heading">
        <div>
          <h2 id="outreach-title">电话要点与沟通提纲</h2>
          </div>
      </div>
      ${experts.length ? `<div class="outreach-expert-picker">
        <label for="outreach-expert-select">选择话术对象</label>
        <select id="outreach-expert-select" data-outreach-expert>
          <option value="">通用岗位话术</option>
          ${experts.map(({ name, hospital }, index) => `<option value="${index}">${escape(name)}${hospital ? `｜${escape(hospital)}` : ""}</option>`).join("")}
        </select>
      </div>` : ""}
      <div class="outreach-scripts" data-outreach-script-controls>
        ${renderScriptControls(job, output)}
      </div>
      <details class="outreach-document-preview"><summary>岗位要点速览</summary>
      <div class="outreach-overview" aria-label="顾问速览">
        ${overviewCards.map(([label, field]) => {
          const text = highlights.get(field);
          return `<div class="outreach-highlight"><span>${escape(label)}</span><p${text ? "" : ' class="outreach-empty"'}>${text ? escape(text) : "暂无对外口径"}</p></div>`;
        }).join("")}
      </div>
      </details>
      <details class="outreach-document-preview">
        <summary>查看完整对外介绍预览</summary>
        <p class="${introduction ? "outreach-script-text" : "outreach-empty"}">${introduction
          ? escape(introduction) : "暂无可导出的内容。"}</p>
        <button class="secondary-button compact-button outreach-copy-introduction" type="button" data-action="copy-job"
          data-id="${id}" ${introduction ? "" : "disabled"}>复制介绍</button>
            <button class="secondary-button compact-button" type="button" data-action="export-word"
              aria-label="导出纯净 Word（.docx）" data-id="${id}" ${introduction ? "" : "disabled"}>导出纯净 Word</button>

      </details>
    </section>`;
  }

  function updateScriptControls(stage, job, output) {
    const scope = stage?.querySelector("[data-outreach-script-controls]");
    if (!scope) return;
    const active = scope.querySelector('[role="tab"][aria-selected="true"]')?.dataset.script;
    scope.innerHTML = renderScriptControls(job, output, scriptTabs.some(({ key }) => key === active) ? active : "phone");
  }

  function selectScriptTab(tab, keyboardKey) {
    const scope = tab?.closest(".outreach-scripts");
    if (!scope) return;
    const tabs = [...scope.querySelectorAll('[role="tab"]')];
    const current = tabs.indexOf(tab);
    if (current < 0) return;
    const next = keyboardKey === "Home" ? 0 : keyboardKey === "End" ? tabs.length - 1
      : keyboardKey === "ArrowLeft" ? (current + tabs.length - 1) % tabs.length
      : keyboardKey === "ArrowRight" ? (current + 1) % tabs.length : current;
    tabs.forEach((candidate, index) => {
      candidate.setAttribute("aria-selected", String(next === index));
      candidate.tabIndex = next === index ? 0 : -1;
    });
    for (const panel of scope.querySelectorAll('[role="tabpanel"]')) {
      panel.hidden = panel.id !== tabs[next].getAttribute("aria-controls");
    }
    tabs[next].focus();
  }

  function renderBackground(archive, kind, ref, withPhone = false) {
    const target = 'data-section="' + escape(kind) + '" data-id="' + escape(ref) + '"';
    const button = (action, label, primary = false) => `<button class="${primary ? "primary" : "secondary"}-button compact-button"
      type="button" data-action="${action}" ${target} ${archive.text ? "" : "disabled"}>${label}</button>`;
    const modules = archive.modules.map(({ id, title, groups }, number) => {
      const missing = groups.filter(({ records }) => !records.length).map(group => group.title);
      return `<details class="facts-module" id="${id}" open>
        <summary><span>0${number + 1}</span>${escape(title)}</summary>
        ${groups.filter(group => group.records.length).map(({ title: heading, records }) => {
          const sources = new Map(records.flatMap(row => row.sources).map(([label, url]) => [url, label]));
          return `<section class="facts-section"><h3>${escape(heading)}</h3>
            <dl>${records.map(({ label, text, share }) => `<div class="facts-row"><dt>${escape(label)}</dt>
              <dd>${escape(text)}${share ? "" : '<small class="facts-internal">仅内部</small>'}</dd></div>`).join("")}</dl>
            ${sources.size ? `<details class="facts-sources"><summary>查看依据 · ${sources.size}</summary>
              ${[...sources].map(([url, label]) => `<a href="${escape(url)}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer">${escape(label)} ↗</a>`).join("")}</details>` : ""}
            </section>`;
        }).join("")}
        ${missing.length ? `<p class="facts-gaps">暂无核实资料　${missing.map(escape).join("、")}</p>` : ""}
      </details>`;
    }).join("");
    return `<section class="facts-archive" id="section-background" aria-labelledby="background-title">
      <header class="facts-head">
        <h2 id="background-title">${kind === "city" ? "城市客观百科档案" : "医院与城市客观百科档案"}</h2>
        <div class="facts-actions">${button("copy-facts", "一键复制发送给专家", true)}
          ${button("facts-docx", "导出 Word")}${button("facts-markdown", "导出 Markdown")}</div>
      </header>
      <nav aria-label="档案定位" class="facts-nav">
        ${archive.modules.map(({ id }) => `<button type="button" data-anchor="${id}">${id === "quick-city" ? "城市资料" : "医院与科室"}</button>`).join("")}
        ${withPhone ? '<button type="button" data-anchor="section-outreach">电话提纲</button><button type="button" data-anchor="section-maintenance">内部维护</button>' : ""}
      </nav>
      <details class="facts-preview"><summary>对外预览 · 不含内部项及来源链接</summary>
        <p>${escape(archive.text || "当前没有可对外提供的内容。")}</p>
      </details>
      ${modules}
    </section>`;
  }

  function renderQuarantine(entries = []) {
    return `<section class="internal-reference-card" id="section-quarantined">
      <h3>内部待核句（${entries.length}）</h3>
      <div>${entries.length ? `<ul class="outreach-quarantine">${entries.map((item) =>
        `<li><strong>${escape(item.label || item.field)}</strong><p>${escape(item.text)}</p></li>`).join("")}</ul>`
        : '<p class="data-note">本页暂未拦截待核句。</p>'}</div>
    </section>`;
  }

  const api = Object.freeze({
    duplicateJobLabel, readinessBadge, renderRapidOutput, selectScriptTab, updateScriptControls,
    renderBackground, renderQuarantine,
  });
  if (typeof module === "object" && module.exports) module.exports = api;
  else global.JobMaterialsDetailView = api;
})(globalThis);
