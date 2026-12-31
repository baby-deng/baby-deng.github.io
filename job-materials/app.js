const LEGACY_STORAGE_KEY = "medical-job-materials-platform-v1";
const CLOUD_SAVE_DELAY = 180;

const SECTION_ORDER = [
  "city",
  "platform",
  "position",
  "requirements",
  "compensation",
  "policy",
  "application",
  "communication",
];

const SECTION_LABELS = {
  city: "城市资料",
  platform: "平台背景",
  position: "岗位定位",
  requirements: "任职要求",
  compensation: "薪酬与发展",
  policy: "人才政策",
  application: "应聘方式",
  communication: "沟通话术",
};

const POSITION_PUBLIC_FIELDS = ["headcount", "direction", "recruitmentBackground", "positionSummary"];
const BRIEF_FIELDS = [
  { key: "briefSummary", label: "一句话定性", placeholder: "一句话讲清招什么人，以及最关键的方向要求。" },
  { key: "briefHighlights", label: "核心亮点", placeholder: "写已核实的平台亮点和本岗机会；内部判断与对外说法分开。" },
  { key: "briefAudience", label: "适合挖谁", placeholder: "写优先沟通的人选画像，不把偏好当硬条件。" },
  { key: "briefVerification", label: "沟通与核实重点", placeholder: "简要提示可协商空间和最需要确认的问题。" },
];
const BRIEF_REFERENCE_FIELDS = [
  { key: "briefPlatform", label: "医院与科室精简档案" },
  { key: "briefTerms", label: "岗位与协商空间" },
  { key: "briefSources", label: "待向院方核实与来源" },
];
const WECHAT_FIELDS = [
  { key: "communicationWechatShort", label: "微信破冰短版（150字内）", placeholder: "写可直接发给医生的纯文本。仅使用可对外沟通的已核实信息。" },
  { key: "communicationWechatLong", label: "微信详版（200字内）", placeholder: "重点说明平台、临床方向和可讨论的建科空间。" },
  { key: "communicationWechatAfterAdd", label: "加上微信后 · 首次沟通与征得推荐同意（≤200字）", placeholder: "自然开启交流：介绍已获准对外的岗位，了解对方情况及意向，明确征询是否同意推荐。不代替本人确认，不默认取得同意；未知信息留空。" },
];
const CITY_PRESENTATION_FIELDS = [
  { key: "briefTalkTrack", label: "3句话极简口播版" },
  { key: "briefCommute", label: "区域与通勤圈" },
  { key: "briefMedical", label: "本地医疗生态位" },
  { key: "briefFamily", label: "安家与子女教育" },
  { key: "briefCost", label: "生活成本与节奏" },
  { key: "briefSettlement", label: "配偶发展与城市印象" },
];
const CITY_PRESENTATION_KEYS = new Set(CITY_PRESENTATION_FIELDS.map(({ key }) => key));
const COMMUNICATION_FIELDS = [
  { key: "communicationFirstContact", label: "首次联系", placeholder: "可复用的首次联系正文；称呼等个性化内容使用占位符。" },
  { key: "communicationReply", label: "对方仅回复 OK", placeholder: "情景话术：仅收到 OK 时如何继续。不将收悉视为有意向或已约电话。" },
  { key: "communicationCall", label: "电话口播正文（30 秒）", placeholder: "只写可以直接向候选人说的短稿。顾问提问与核实提示另记在核实清单。" },
  { key: "communicationFollowup", label: "电话后微信", placeholder: "依据实际通话填写；模板内容不代表已经通话或取得推荐授权。" },
  { key: "communicationQuestions", label: "常见问答", placeholder: "已确认信息与待核实事项分别表述，不承诺未经院方确认的职务、待遇或资源。" },
  { key: "communicationNotes", label: "核实清单", placeholder: "需要向院方确认的问题、使用边界及来源日期。" },
  { key: "communicationSentExample", label: "已发送示例", placeholder: "仅保存实际已发送的原文，注明发送日期和场景；更新通用话术时保留原文。" },
];
const COMMUNICATION_KEYS = ["communicationVersion", ...[...WECHAT_FIELDS, ...COMMUNICATION_FIELDS].map((field) => field.key)];
const POSITION_EDITOR_FIELDS = [...POSITION_PUBLIC_FIELDS, ...[...BRIEF_FIELDS, ...BRIEF_REFERENCE_FIELDS].map((field) => field.key)];

const SHARED_HOSPITAL_FIELDS = [
  "hospitalNature", "grade", "hospitalType", "affiliation", "history", "campuses",
  "locationPosition", "campusAccess", "publicTransit", "beds", "bedRank",
  "scaleComparison", "staff", "visits", "performance", "research",
  "platformAttractiveness", "hospitalSummary",
];

const DEPARTMENT_PROFILE_FIELDS = [
  "departmentLocation", "team", "titleStructure", "departmentBeds", "departmentVolume",
  "specialties", "technology", "discipline", "teaching", "departmentSummary",
];

const DEPARTMENT_PROFILE_LABELS = {
  departmentLocation: "科室位置",
  team: "团队规模",
  titleStructure: "职称结构",
  departmentBeds: "科室床位",
  departmentVolume: "科室业务量",
  specialties: "亚专科和业务方向",
  technology: "特色技术",
  discipline: "学科或专科情况",
  teaching: "教学和科研基础",
  departmentSummary: "科室综合介绍",
};

const DEFAULT_SETTINGS = {
  consultantName: "招聘顾问",
  consultantTitle: "丁香园猎头顾问",
  phone: "",
  wechat: "",
  applicationFlow:
    "有意向可先与猎头顾问沟通岗位情况。经本人同意后向医院推荐，并协助安排医院沟通、面试及后续录用和入职流程。",
};

const CITY_ENRICHMENTS = {
  "宁波市": {
    cityPosition: "长三角重要港口城市、计划单列市",
    population: "983.3万人（2025年末）",
    gdp: "18716亿元（2025年）",
    gdpRank: "浙江省第2位、全国城市第11位（2025年GDP）",
    perCapitaGdp: "190879元（2025年，宁波市统计公报公布值）",
    disposableIncome: "77779元（2025年居民人均可支配收入）",
    housingPrice: "历史市场参考：16620元/㎡（原标2026年9月挂牌均价，原平台及样本口径待复核）",
    housingComparison: "按目标院区周边同类住房核对租金、购房总价和通勤成本，并结合安家费、人才房资格及兑现周期评估家庭安置。",
    medical: "2025年全市拥有三甲医院11家、三乙医院15家（宁波市统计公报），形成多层次区域医疗服务体系。",
    medicalCompetition: "宁波本地综合性三甲平台较多，成熟学科带头人竞争较强；同时杭州、上海的高能级医院对高层次人才和疑难患者存在吸引力。宁波的优势是患者基数大、区域辐射稳定，且生活和住房成本明显低于杭州、上海。",
    attractiveness: "顾问分析：宁波人口和产业基础较大，大学附属与市级医院为临床专科发展提供资源。与人选沟通时，可结合具体科室的技术和科研支持、岗位待遇、住房及子女入学安排介绍。",
  },
};

const ORGANIZATION_ENRICHMENTS = {
  "宁波市医疗中心李惠利医院": {
    locationPosition: "双院区覆盖宁波主城区东西两侧：兴宁院区位于鄞州区兴宁路成熟主城区生活圈；东部院区位于宁波东部新城、高新区发展轴，靠近城市行政商务新区和产业人才集聚区。",
    campusAccess: "兴宁院区到宁波站通常约15—20分钟车程、到宁波栎社国际机场约25—35分钟；东部院区到宁波站约30—40分钟、到机场约35—45分钟。实际时间受时段和路况影响。",
    publicTransit: "兴宁院区公交和主城区道路网络成熟；东部院区可通过轨道交通及江南路、世纪大道等城市主干路到达，日常通勤便利，但距离传统老城中心相对更远。",
    bedRank: "宁波主要综合性三甲医院中核定床位体量约居前二",
    scaleComparison: "按医院公开核定床位口径：宁波大学附属第一医院约4400张、李惠利医院2600张、宁波市第二医院2100张、宁波大学附属人民医院1815张。李惠利医院明显高于多数市级综合三甲，属于宁波第一梯队的大型综合医院。",
    platformAttractiveness: "对候选人而言，2600张核定床位意味着稳定的患者基数、较大的临床业务承载空间和更完整的多学科协作条件；双院区布局则兼顾成熟主城区资源与东部新城发展空间。",
  },
};

const CITY_ALIASES = {
  "惠州": "惠州市",
  "惠州市": "惠州市",
  "广东惠州": "惠州市",
  "广东省惠州": "惠州市",
  "广东省惠州市": "惠州市",
};

const CITY_PROVINCES = {
  "广州": "广东省",
  "惠州": "广东省",
  "深圳": "广东省",
  "东莞": "广东省",
  "杭州": "浙江省",
  "宁波": "浙江省",
  "嘉兴": "浙江省",
  "台州": "浙江省",
  "温州": "浙江省",
  "徐州": "江苏省",
  "无锡": "江苏省",
  "南通": "江苏省",
  "海口": "海南省",
  "哈尔滨": "黑龙江省",
  "上海": "上海市",
  "天津": "天津市",
  "北京": "北京市",
  "长沙": "湖南省",
};

const state = {
  data: normalizeWorkspace(null),
  sourceJobs: [],
  directoryJobs: [],
  directoryPreferences: { mode: "focus", hiddenJobIds: [], hiddenHospitals: [] },
  directoryBuiltInProjects: [],
  directoryFocusLoading: false,
  directoryExpanded: new Map(),
  directoryTrayOpen: false,
  workingJob: null,
  editorSection: "city",
  inlineEditorJobId: "",
  cityEditorReturnRoute: "",
  search: "",
  cityFilter: "",
  statusFilter: "",
};

let workspaceGeneration = 0;
let activeWorkspace = null;

function clearLegacyWorkspaceCache() {
  // Delete only our abandoned shared workspace. Supabase owns its own session storage.
  try {
    localStorage.removeItem(LEGACY_STORAGE_KEY);
  } catch {
    // Restricted storage is never a reason to display unauthenticated data.
  }
}

function resetWorkspace() {
  workspaceGeneration += 1;
  if (activeWorkspace?.saveTimer != null) clearTimeout(activeWorkspace.saveTimer);
  if (window.__jobSearchTimer != null) clearTimeout(window.__jobSearchTimer);
  activeWorkspace = null;
  state.data = normalizeWorkspace(null);
  state.sourceJobs = [];
  state.directoryJobs = [];
  state.directoryPreferences = { mode: "focus", hiddenJobIds: [], hiddenHospitals: [] };
  state.directoryBuiltInProjects = [];
  state.directoryFocusLoading = false;
  state.directoryExpanded = new Map();
  state.directoryTrayOpen = false;
  state.workingJob = null;
  state.editorSection = "city";
  state.inlineEditorJobId = "";
  state.cityEditorReturnRoute = "";
  state.search = "";
  state.cityFilter = "";
  state.statusFilter = "";
  document.getElementById("header-consultant-name").textContent = DEFAULT_SETTINGS.consultantName;
  document.getElementById("app-main").textContent = "";
  document.getElementById("toast-region").textContent = "";
  const directory = document.getElementById("materials-directory");
  if (directory) {
    directory.hidden = true;
    directory.textContent = "";
  }
}

function enrichCityData(jobs) {
  const cityJobs = jobs.map((job) => {
    const enrichment = CITY_ENRICHMENTS[job.city];
    if (!enrichment) return job;
    if (!job.sections) job.sections = emptySections();
    if (!job.sections.city) job.sections.city = emptySections().city;
    Object.entries(enrichment).forEach(([key, value]) => {
      const current = job.sections.city[key];
      const isStaleSeed = key === "population" && String(current || "").includes("977.7");
      const isStaleGdp = key === "gdp" && String(current || "").includes("1.87万亿");
      if (!current || isStaleSeed || isStaleGdp) job.sections.city[key] = value;
    });
    if (String(job.sections.city.summary || "").includes("经济基础扎实，交通便利")) {
      job.sections.city.summary = "宁波是长三角重要港口城市和先进制造业基地，2025年经济总量位居浙江省第2、全国城市第11，兼具较强平台能级和相对可控的生活成本。";
    }
    return job;
  });
  return enrichOrganizationData(cityJobs);
}

function normalizeCityKey(city) {
  return String(city || "")
    .trim()
    .replace(/\s+/g, "")
    .replace(/市$/, "")
    .toLowerCase();
}

function canonicalCityLabel(city) {
  const label = String(city || "").trim();
  return CITY_ALIASES[label] || label;
}

function cityProvince(city) {
  return CITY_PROVINCES[normalizeCityKey(canonicalCityLabel(city))] || "其他地区";
}

function cityProfileScore(job) {
  return Object.entries(job?.sections?.city || {}).filter(([key, value]) => !CITY_PRESENTATION_KEYS.has(key) && isNonBlank(value)).length;
}

function cityProfileJobs(city, jobs = state.data.jobs) {
  const key = normalizeCityKey(city);
  if (!key) return [];
  return jobs
    .filter((job) => normalizeCityKey(job.city) === key)
    .sort((left, right) => {
      const scoreDifference = cityProfileScore(right) - cityProfileScore(left);
      if (scoreDifference) return scoreDifference;
      return String(right.updatedAt || "").localeCompare(String(left.updatedAt || ""));
    });
}

function canonicalCityName(city, jobs = state.data.jobs) {
  const canonical = canonicalCityLabel(city);
  return cityProfileJobs(canonical, jobs)[0]?.city || canonical;
}

function synchronizeSharedCityProfiles(jobs) {
  const groups = new Map();
  jobs.forEach((job) => {
    const key = normalizeCityKey(job.city);
    if (!key) return;
    const group = groups.get(key) || [];
    group.push(job);
    groups.set(key, group);
  });

  groups.forEach((group) => {
    const ranked = cityProfileJobs(group[0].city, group);
    const sharedCity = emptySections().city;
    ranked.forEach((job) => {
      Object.entries(job.sections?.city || {}).forEach(([field, value]) => {
        if (!String(sharedCity[field] || "").trim() && String(value || "").trim()) {
          sharedCity[field] = clone(value);
        }
      });
    });

    const sharedName = ranked[0]?.city || group[0].city;
    group.forEach((job) => {
      job.city = sharedName;
      if (!job.sections) job.sections = emptySections();
      job.sections.city = clone(sharedCity);
    });
  });
  return jobs;
}

function applyCityProfileToMatchingJobs(jobs, city, cityProfile) {
  const key = normalizeCityKey(city);
  if (!key) return;
  jobs.forEach((job) => {
    if (normalizeCityKey(job.city) !== key) return;
    job.city = city;
    if (!job.sections) job.sections = emptySections();
    job.sections.city = clone(cityProfile || emptySections().city);
  });
}

function enrichOrganizationData(jobs) {
  return jobs.map((job) => {
    const enrichment = ORGANIZATION_ENRICHMENTS[job.organization];
    if (!enrichment) return job;
    if (!job.sections) job.sections = emptySections();
    if (!job.sections.platform) job.sections.platform = emptySections().platform;
    Object.entries(enrichment).forEach(([key, value]) => {
      if (!job.sections.platform[key]) job.sections.platform[key] = value;
    });
    return job;
  });
}

function saveData() {
  const workspace = activeWorkspace;
  if (!workspace?.ready) return;
  workspace.pending = clone(state.data);
  if (workspace.atlas) workspace.pending.jobs = workspace.pending.jobs.map(withSharedFacts);
  setCloudStatus("正在保存", "connecting");
  clearTimeout(workspace.saveTimer);
  workspace.saveTimer = setTimeout(() => flushCloudSave(workspace), CLOUD_SAVE_DELAY);
}

async function bootstrapApp() {
  resetWorkspace();
  clearLegacyWorkspaceCache();
  const generation = workspaceGeneration;
  setCloudStatus("正在连接云端", "connecting");
  try {
    const session = await materialsCloud.session();
    if (generation !== workspaceGeneration) return;
    if (!session?.user?.id) {
      location.replace("./login.html");
      return;
    }
    const workspace = { userId: session.user.id, revision: 0, ready: false, pending: null, saving: false, saveTimer: null };
    activeWorkspace = workspace;
    const cloud = await materialsCloud.loadWorkspace(workspace.userId);
    if (activeWorkspace !== workspace) return;

    // An empty cloud workspace belongs to this account; do not import unknown
    // browser data into it. Keep private workspace content in memory only.
    state.data = normalizeWorkspace(cloud.data);
    state.sourceJobs = Array.isArray(cloud.data?.sourceJobs) ? cloud.data.sourceJobs : [];
    state.directoryJobs = Array.isArray(cloud.data?.directoryJobs) ? cloud.data.directoryJobs : [];
    workspace.atlas = cloud.data?.atlas || null;
    workspace.revision = Number(cloud.revision || 0);
    workspace.ready = true;
    setCloudStatus("云端已同步");
    readMaterialsDirectoryPreferences();
    void initializeMaterialsDirectoryFocus(workspace);
    renderRoute();
  } catch (error) {
    if (generation !== workspaceGeneration) return;
    resetWorkspace();
    renderStartupError(error?.message || "请确认登录状态和网络后重试。");
  }
}

function normalizeWorkspace(data) {
  const jobs = Array.isArray(data?.jobs) ? data.jobs.map((job) => ({
    ...job,
    city: canonicalCityLabel(job.city),
  })) : [];
  return {
    jobs: synchronizeSharedCityProfiles(enrichCityData(jobs)),
    settings: { ...DEFAULT_SETTINGS, ...(data?.settings || {}) },
  };
}

async function flushCloudSave(workspace) {
  if (activeWorkspace !== workspace) return;
  clearTimeout(workspace.saveTimer);
  if (!workspace.ready || workspace.saving || !workspace.pending) return;
  workspace.saving = true;
  const snapshot = workspace.pending;
  workspace.pending = null;

  try {
    const result = await materialsCloud.saveWorkspace(snapshot, workspace.revision, workspace.userId);
    if (activeWorkspace !== workspace) return;
    workspace.revision = Number(result.revision);
    setCloudStatus("已保存到云端");
  } catch (error) {
    if (activeWorkspace !== workspace) return;
    if (error?.code === "MATERIAL_ACCOUNT_CHANGED") {
      resetWorkspace();
      location.replace("./login.html");
      return;
    }
    setCloudStatus("云端保存失败", "error");
    if (error?.message?.includes("其他设备")) showToast("资料已在其他设备更新，请刷新后再编辑");
    else showToast("云端保存失败，改动只在当前页面保留，请在离开前重试保存");
  } finally {
    workspace.saving = false;
    if (activeWorkspace === workspace && workspace.pending) {
      workspace.saveTimer = setTimeout(() => flushCloudSave(workspace), CLOUD_SAVE_DELAY);
    }
  }
}

function setCloudStatus(label, className = "") {
  const element = document.getElementById("cloud-sync-status");
  if (!element) return;
  element.className = `cloud-sync dxy-global-status ${className}`.trim();
  const text = element.querySelector("span");
  if (text) text.textContent = label;
}

function renderStartupError(message) {
  setCloudStatus("云端连接失败", "error");
  const main = document.getElementById("app-main");
  main.innerHTML = `<section class="surface empty-state"><strong>暂时无法连接云端资料</strong><p>${escapeHTML(message)}</p><button class="primary-button" type="button" data-action="reload-app">重新连接</button></section>`;
}

async function logout() {
  resetWorkspace();
  clearLegacyWorkspaceCache();
  try {
    await materialsCloud.signOut();
    location.replace("./login.html");
  } catch {
    renderStartupError("退出登录未完成，资料已隐藏，请再次点击退出。");
  }
}

function emptySections() {
  return {
    city: {
      cityPosition: "",
      population: "",
      gdp: "",
      gdpRank: "",
      perCapitaGdp: "",
      disposableIncome: "",
      economy: "",
      education: "",
      medical: "",
      medicalCompetition: "",
      transport: "",
      housingPrice: "",
      housingComparison: "",
      attractiveness: "",
      summary: "",
    },
    platform: {
      hospitalNature: "",
      grade: "",
      hospitalType: "",
      affiliation: "",
      history: "",
      campuses: "",
      address: "",
      transit: "",
      locationPosition: "",
      campusAccess: "",
      publicTransit: "",
      beds: "",
      bedRank: "",
      scaleComparison: "",
      staff: "",
      visits: "",
      performance: "",
      research: "",
      platformAttractiveness: "",
      hospitalSummary: "",
      departmentName: "",
      departmentLocation: "",
      team: "",
      titleStructure: "",
      departmentBeds: "",
      departmentVolume: "",
      specialties: "",
      technology: "",
      discipline: "",
      teaching: "",
      departmentSummary: "",
    },
    position: {
      headcount: "",
      direction: "",
      recruitmentBackground: "",
      positionSummary: "",
      ...Object.fromEntries(COMMUNICATION_KEYS.map((key) => [key, ""])),
    },
    requirements: {
      direction: "",
      education: "",
      degree: "",
      title: "",
      age: "",
      qualifications: "",
      clinicalExperience: "",
      managementExperience: "",
      disciplineExperience: "",
      clinicalSkills: "",
      research: "",
      teaching: "",
      other: "",
    },
    compensation: { salaryEmployment: "", developmentSupport: "" },
    policy: { text: "" },
    application: {},
  };
}

function createCollectedSections(base) {
  const sections = emptySections();
  sections.platform.departmentName = base.department || "";
  sections.position.direction = base.department ? `${base.department}相关专业方向` : "";
  sections.requirements.direction = sections.position.direction;
  return sections;
}

function today() {
  return new Date().toISOString().slice(0, 10);
}

function makeId(base) {
  const departmentHint = base.department ? "dept" : "general";
  return `job-${departmentHint}-${Date.now().toString(36)}`;
}

function escapeHTML(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function valueAt(object, path) {
  return path.split(".").reduce((current, key) => current?.[key], object) ?? "";
}

function setAt(object, path, value) {
  const keys = path.split(".");
  const last = keys.pop();
  const target = keys.reduce((current, key) => {
    if (!current[key]) current[key] = {};
    return current[key];
  }, object);
  target[last] = value;
}

function hasValues(object) {
  if (!object) return false;
  return Object.values(object).some((value) => {
    if (typeof value === "object" && value !== null) return hasValues(value);
    return String(value || "").trim().length > 0;
  });
}

function isNonBlank(value) {
  return String(value ?? "").trim().length > 0;
}

function copyNonBlankFields(target, source, fields, overwrite = true) {
  fields.forEach((field) => {
    const value = source?.[field];
    if (!isNonBlank(value) || (!overwrite && isNonBlank(target?.[field]))) return;
    target[field] = clone(value);
  });
  return target;
}

function collectNonBlankProfile(jobs, fields) {
  const profile = {};
  newestFirst(jobs).forEach((job) => copyNonBlankFields(
    profile,
    job.sections?.platform,
    fields,
    false,
  ));
  return profile;
}

function changedSharedFields(sourceJob, previousJob, fields) {
  if (!previousJob) {
    return new Set(fields.filter((field) => isNonBlank(sourceJob.sections?.platform?.[field])));
  }
  return new Set(fields.filter((field) => (
    String(sourceJob.sections?.platform?.[field] ?? "").trim()
      !== String(previousJob.sections?.platform?.[field] ?? "").trim()
  )));
}

function buildSharedProfile(peerJobs, sourceJob, previousJob, fields, previousBelongsToGroup) {
  const baselineJobs = [...peerJobs];
  if (previousBelongsToGroup && previousJob) baselineJobs.push(previousJob);
  const profile = collectNonBlankProfile(baselineJobs, fields);
  const changes = changedSharedFields(sourceJob, previousJob, fields);
  changes.forEach((field) => {
    const value = sourceJob.sections?.platform?.[field];
    if (isNonBlank(value)) profile[field] = clone(value);
    else delete profile[field];
  });
  return { profile, changes };
}

function explicitlyClearedFields(previousJob, sourceJob, fields) {
  if (!previousJob) return new Set();
  return new Set(fields.filter((field) => (
    isNonBlank(previousJob.sections?.platform?.[field])
      && !isNonBlank(sourceJob.sections?.platform?.[field])
  )));
}

function applySharedProfile(job, profile, fields, clearedFields) {
  if (!job.sections) job.sections = emptySections();
  if (!job.sections.platform) job.sections.platform = emptySections().platform;
  fields.forEach((field) => {
    if (clearedFields.has(field)) job.sections.platform[field] = "";
    else if (isNonBlank(profile[field])) job.sections.platform[field] = clone(profile[field]);
  });
}

function synchronizeDepartmentName(job) {
  const departmentName = String(job.sections?.platform?.departmentName || "").trim();
  if (departmentName) job.department = departmentName;
  else if (job.department) job.sections.platform.departmentName = job.department;
}

function propagateSharedPlatformProfiles(jobs, sourceJob, previousJob = null) {
  if (!sourceJob?.organization) return;
  if (!sourceJob.sections) sourceJob.sections = emptySections();
  if (!sourceJob.sections.platform) sourceJob.sections.platform = emptySections().platform;

  const organization = String(sourceJob.organization).trim();
  const sameOrganizationPeers = jobs.filter((job) => (
    job.id !== sourceJob.id && String(job.organization || "").trim() === organization
  ));
  const previousOrganizationMatches = previousJob
    && String(previousJob.organization || "").trim() === organization;
  const hospitalClears = previousOrganizationMatches
    ? explicitlyClearedFields(previousJob, sourceJob, SHARED_HOSPITAL_FIELDS)
    : new Set();
  const { profile: hospitalProfile } = buildSharedProfile(
    sameOrganizationPeers,
    sourceJob,
    previousJob,
    SHARED_HOSPITAL_FIELDS,
    previousOrganizationMatches,
  );
  if (previousJob && !previousOrganizationMatches) {
    SHARED_HOSPITAL_FIELDS.forEach((field) => {
      sourceJob.sections.platform[field] = "";
    });
  }
  [sourceJob, ...sameOrganizationPeers].forEach((job) => applySharedProfile(
    job,
    hospitalProfile,
    SHARED_HOSPITAL_FIELDS,
    hospitalClears,
  ));

  const department = String(sourceJob.department || "").trim();
  if (!department) return;
  const targetDepartmentPeers = sameOrganizationPeers.filter(
    (job) => String(job.department || "").trim() === department,
  );
  const previousDepartment = String(previousJob?.department || "").trim();
  const previousDepartmentMatches = previousOrganizationMatches && previousDepartment === department;
  const profileFollowsDepartmentRename = previousOrganizationMatches
    && previousDepartment
    && previousDepartment !== department
    && targetDepartmentPeers.length === 0;
  const previousProfileMatchesTarget = previousDepartmentMatches || profileFollowsDepartmentRename;
  const departmentClears = previousProfileMatchesTarget
    ? explicitlyClearedFields(previousJob, sourceJob, DEPARTMENT_PROFILE_FIELDS)
    : new Set();
  const { profile: departmentProfile } = buildSharedProfile(
    targetDepartmentPeers,
    sourceJob,
    previousJob,
    DEPARTMENT_PROFILE_FIELDS,
    previousProfileMatchesTarget,
  );
  if (previousJob && !previousProfileMatchesTarget) {
    DEPARTMENT_PROFILE_FIELDS.forEach((field) => {
      sourceJob.sections.platform[field] = "";
    });
  }
  [sourceJob, ...targetDepartmentPeers].forEach((job) => {
    applySharedProfile(job, departmentProfile, DEPARTMENT_PROFILE_FIELDS, departmentClears);
    job.sections.platform.departmentName = job.department || department;
  });
}

function sectionHasContent(job, key) {
  if (key === "communication") return COMMUNICATION_KEYS.some((field) => isNonBlank(job.sections?.position?.[field]));
  if (key === "position") return POSITION_PUBLIC_FIELDS.some((field) => isNonBlank(job.sections?.position?.[field]));
  return hasValues(job.sections?.[key]);
}

function clearJobSection(job, key) {
  if (["communication", "position"].includes(key)) {
    if (!job.sections.position) job.sections.position = {};
    const fields = key === "communication" ? COMMUNICATION_KEYS : POSITION_EDITOR_FIELDS;
    fields.forEach((field) => { job.sections.position[field] = ""; });
    return;
  }
  job.sections[key] = emptySections()[key];
}

function sectionState(job, key) {
  if (key === "application") return "固定内容";
  if (key === "position") return POSITION_EDITOR_FIELDS.some((field) => isNonBlank(job.sections?.position?.[field])) ? "有内容" : "空";
  if (key === "platform") {
    const platform = job.sections?.platform || {};
    const hasHospitalProfile = SHARED_HOSPITAL_FIELDS.some((field) => isNonBlank(platform[field]));
    const hasDepartmentProfile = DEPARTMENT_PROFILE_FIELDS.some((field) => isNonBlank(platform[field]));
    if (hasHospitalProfile && hasDepartmentProfile) return "医院、科室已有";
    if (hasHospitalProfile) return "医院已有，科室待补";
    if (hasDepartmentProfile) return "科室已有";
    return "空";
  }
  return sectionHasContent(job, key) ? "有内容" : "空";
}

function statusLabel(status) {
  if (status === "archived") return "已归档";
  return status === "draft" ? "待补充" : "已保存";
}

function statusClass(status) {
  if (status === "archived") return "archived";
  return status === "draft" ? "draft" : "";
}

function jobSubtitle(job) {
  return [job.department, job.campus].filter(Boolean).join(" · ") || "尚未补充科室和院区";
}

function departmentIntroductionGap(job) {
  const platform = job.sections?.platform || {};
  const filledFields = DEPARTMENT_PROFILE_FIELDS.filter((field) => isNonBlank(platform[field]));
  if (!filledFields.length) return "科室资料待补";
  if (/不对应单一.*科室|不适用科室介绍/.test(String(platform.departmentSummary || ""))) return "非科室项目";
  if (/筹建|尚未投入使用/.test(String(platform.departmentSummary || ""))) return "筹建期资料";
  const supportingFacts = filledFields.filter((field) => field !== "departmentSummary").length;
  if (isNonBlank(platform.departmentSummary) && supportingFacts >= 2) return "";
  return "科室介绍待完善";
}

function showToast(message) {
  const region = document.getElementById("toast-region");
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  region.appendChild(toast);
  setTimeout(() => toast.remove(), 2600);
}

function navigate(path) {
  if (!activeWorkspace?.ready) return;
  if (location.hash === `#${path}`) {
    renderRoute();
  } else {
    location.hash = path;
  }
}

function parseRoute() {
  const route = location.hash.replace(/^#/, "") || "jobs";
  const [name, encodedId] = route.split("/");
  let id = encodedId;
  try {
    id = encodedId ? decodeURIComponent(encodedId) : encodedId;
  } catch {
    id = encodedId;
  }
  return { name, id };
}

function materialsDirectoryHelper() {
  return globalThis.DxyDirectoryFocus;
}

function readMaterialsDirectoryPreferences() {
  const helper = materialsDirectoryHelper();
  if (!helper || !activeWorkspace?.ready) return;
  try {
    state.directoryPreferences = helper.readPreferences(localStorage, activeWorkspace.userId);
  } catch {
    // The authenticated workspace is never read from or written to here.
    // This only controls local visibility preferences.
  }
}

async function initializeMaterialsDirectoryFocus(workspace) {
  const helper = materialsDirectoryHelper();
  if (!helper) return;
  state.directoryFocusLoading = true;
  let projects;
  try {
    projects = await helper.resolveBuiltInDailyFocus(state.directoryJobs);
  } catch {
    projects = null;
  }
  if (activeWorkspace !== workspace) return;
  state.directoryBuiltInProjects = projects || [];
  state.directoryFocusLoading = false;
  refreshMaterialsDirectory();
}

function materialsDirectoryCatalog() {
  const byId = new Map(state.directoryJobs.map((job) => [job.id, job]));
  for (const job of state.sourceJobs) {
    if (byId.has(job.id)) continue;
    byId.set(job.id, { ...job, hospital: job.organization, status: job.operationsStatus || "" });
  }
  for (const job of state.data.jobs) {
    const owned = byId.get(job.id);
    byId.set(job.id, {
      ...job, ...owned,
      hospital: owned?.hospital || job.organization,
      organization: owned?.organization || job.organization,
      // An archived document is not a closed recruitment job. Scope both
      // site directories by the current operations status when available.
      status: owned?.status || (job.status === "archived" ? "关闭" : ""),
    });
  }
  return sortJobsForLibrary([...byId.values()]);
}

function materialsVisibleDirectoryJobs(catalog = materialsDirectoryCatalog(), preferences = state.directoryPreferences) {
  const helper = materialsDirectoryHelper();
  if (!helper || !activeWorkspace?.ready) return catalog;
  let manualJobIds = [];
  try { manualJobIds = helper.readManualJobIds(localStorage, activeWorkspace.userId); } catch { /* localStorage unavailable */ }
  const focusKeys = helper.focusHospitalKeys(catalog, state.directoryBuiltInProjects, manualJobIds);
  return helper.selectVisibleJobs(catalog, preferences, focusKeys);
}

function materialsDirectoryTitle(job) {
  return [job.department, job.role].filter(Boolean).join(" · ") || "待补岗位";
}

function materialsDirectoryActiveJobId(route = parseRoute()) {
  return ["job", "edit", "source"].includes(route.name) && route.id !== "new" ? (route.id || "") : "";
}

function renderMaterialsDirectory(activeId = materialsDirectoryActiveJobId()) {
  const helper = materialsDirectoryHelper();
  const host = document.getElementById("materials-directory");
  if (!helper || !host || !activeWorkspace?.ready) return;
  const catalog = materialsDirectoryCatalog();
  const visible = materialsVisibleDirectoryJobs(catalog);
  const { mode, hiddenJobIds, hiddenHospitals } = state.directoryPreferences;
  const grouped = new Map();
  for (const job of visible) {
    const key = helper.hospitalKey(job.hospital);
    if (!key) continue;
    if (!grouped.has(key)) grouped.set(key, { label: job.hospital, jobs: [] });
    grouped.get(key).jobs.push(job);
  }
  const position = host.querySelector(".materials-directory-groups")?.scrollTop || 0;
  const firstHospital = grouped.keys().next().value;
  const hiddenCount = hiddenJobIds.length + hiddenHospitals.length;
  const hiddenRows = state.directoryTrayOpen ? [
    ...hiddenHospitals.map((hospital) => {
      const label = catalog.find((job) => helper.hospitalKey(job.hospital) === hospital)?.hospital || hospital;
      return `<li><span>${escapeHTML(label)} <small>整院</small></span><button type="button" data-action="directory-restore-hospital" data-id="${escapeHTML(hospital)}" aria-label="恢复显示 ${escapeHTML(label)}">恢复显示</button></li>`;
    }),
    ...hiddenJobIds.map((id) => {
      const job = catalog.find((job) => job.id === id);
      const label = job ? `${job.hospital} · ${materialsDirectoryTitle(job)}` : "未在当前目录的岗位";
      return `<li><span>${escapeHTML(label)}</span><button type="button" data-action="directory-restore-job" data-id="${escapeHTML(id)}" aria-label="恢复显示 ${escapeHTML(label)}">恢复显示</button></li>`;
    }),
  ] : [];
  host.hidden = false;
  host.innerHTML = `
    <nav class="materials-directory-nav" aria-label="医院和岗位目录">
      <div class="materials-directory-mode" aria-label="岗位显示范围" role="group">
        <button type="button" data-action="directory-mode" data-id="focus" aria-pressed="${mode === "focus"}">仅看主攻</button>
        <button type="button" data-action="directory-mode" data-id="all" aria-pressed="${mode === "all"}">全部岗位</button>
      </div>
      <div class="materials-directory-groups">
        ${[...grouped.entries()].map(([hospital, group], index) => {
          const hasActive = group.jobs.some(({ id }) => id === activeId);
          const expanded = state.directoryExpanded.get(hospital) ?? (hasActive || (!activeId && hospital === firstHospital));
          const groupId = `materials-directory-group-${index}`;
          return `<section>
            <div class="materials-directory-row materials-directory-hospital">
              <button type="button" data-action="directory-toggle-group" data-id="${escapeHTML(hospital)}" aria-expanded="${expanded}" aria-controls="${groupId}"><span aria-hidden="true">${expanded ? "▾" : "▸"}</span>${escapeHTML(group.label)}</button>
              <button class="materials-directory-hide" type="button" data-action="directory-hide-hospital" data-id="${escapeHTML(hospital)}" aria-label="暂挂隐藏 ${escapeHTML(group.label)}" title="暂挂隐藏整家医院">暂挂隐藏</button>
            </div>
            <ul id="${groupId}" class="materials-directory-jobs"${expanded ? "" : " hidden"}>
              ${group.jobs.map((job) => `<li class="materials-directory-row">
                <button type="button" data-action="directory-open-job" data-id="${escapeHTML(job.id)}"${job.id === activeId ? ' aria-current="true"' : ""}>${escapeHTML(materialsDirectoryTitle(job))}</button>
                <button class="materials-directory-hide" type="button" data-action="directory-hide-job" data-id="${escapeHTML(job.id)}" aria-label="暂挂隐藏 ${escapeHTML(materialsDirectoryTitle(job))}" title="暂挂隐藏此岗位">暂挂隐藏</button>
              </li>`).join("")}
            </ul>
          </section>`;
        }).join("")}
        ${grouped.size ? "" : `<p class="materials-directory-empty">${state.directoryFocusLoading && mode === "focus" ? "正在核对主攻范围…" : mode === "focus" ? '暂无可显示的主攻岗位' : "暂无可显示岗位"}</p>`}
      </div>
      <div class="materials-directory-tray">
        <button type="button" data-action="directory-toggle-tray" aria-expanded="${state.directoryTrayOpen}" aria-controls="materials-directory-hidden">已暂挂隐藏（${hiddenCount}）</button>
        <div id="materials-directory-hidden"${state.directoryTrayOpen ? "" : " hidden"}>
          ${hiddenCount ? '<button type="button" data-action="directory-restore-all">全部恢复</button>' : ""}
          ${hiddenRows.length ? `<ul>${hiddenRows.join("")}</ul>` : "<p>暂无暂挂项</p>"}
        </div>
      </div>
    </nav>`;
  const scroller = host.querySelector(".materials-directory-groups");
  if (scroller) scroller.scrollTop = position;
}

function focusMaterialsDirectoryControl(action, id = "") {
  const host = document.getElementById("materials-directory");
  const controls = host?.querySelectorAll?.("[data-action]") || [];
  [...controls].find((control) => control.dataset.action === action && (control.dataset.id || "") === id)?.focus?.({ preventScroll: true });
}

function refreshMaterialsDirectory(action = "", id = "") {
  renderMaterialsDirectory();
  if (parseRoute().name === "jobs") renderJobs();
  if (action) focusMaterialsDirectoryControl(action, id);
}

function canLeaveMaterialsDirectoryView() {
  const { name, id } = parseRoute();
  if (name === "new") {
    const form = document.getElementById("new-job-form");
    if (!form?.elements || ![...form.elements].some((field) => field.name && field.value && "defaultValue" in field && field.value !== field.defaultValue)) return true;
  } else {
    if (name !== "edit" && !(name === "job" && state.inlineEditorJobId === id)) return true;
    if (!state.workingJob) return true;
    const saved = state.data.jobs.find((job) => job.id === state.workingJob.id);
    if (saved && JSON.stringify(saved) === JSON.stringify(state.workingJob)) return true;
  }
  return window.confirm("当前资料有尚未保存的内容，要离开此岗位吗？");
}

function openMaterialsDirectoryJob(id) {
  const job = materialsDirectoryCatalog().find((row) => row.id === id);
  if (!job) return;
  const helper = materialsDirectoryHelper();
  if (helper) state.directoryExpanded.set(helper.hospitalKey(job.hospital), true);
  const path = state.data.jobs.some((row) => row.id === id) ? "job" : "source";
  return navigate(`${path}/${encodeURIComponent(id)}`);
}

function handleMaterialsDirectoryAction(action, id, control) {
  const helper = materialsDirectoryHelper();
  if (!helper) return;
  if (action === "directory-toggle-group") {
    const knownOpen = control.getAttribute("aria-expanded") === "true";
    state.directoryExpanded.set(id, !knownOpen);
    renderMaterialsDirectory();
    return focusMaterialsDirectoryControl(action, id);
  }
  if (action === "directory-toggle-tray") {
    state.directoryTrayOpen = !state.directoryTrayOpen;
    renderMaterialsDirectory();
    return focusMaterialsDirectoryControl(action);
  }
  if (action === "directory-open-job") {
    if (canLeaveMaterialsDirectoryView()) return openMaterialsDirectoryJob(id);
    return;
  }
  const catalog = materialsDirectoryCatalog();
  let preferences = state.directoryPreferences;
  try { preferences = helper.readPreferences(localStorage, activeWorkspace.userId); } catch { /* keep current tab state */ }
  const actions = {
    "directory-mode": { type: "mode", mode: id },
    "directory-hide-job": { type: "hide-job", jobId: id },
    "directory-hide-hospital": { type: "hide-hospital", hospital: id },
    "directory-restore-job": { type: "restore-job", jobId: id },
    "directory-restore-hospital": { type: "restore-hospital", hospital: id },
    "directory-restore-all": { type: "restore-all" },
  };
  if (!Object.hasOwn(actions, action)) return;
  const next = helper.changePreferences(preferences, actions[action]);
  const hiding = action === "directory-hide-job" || action === "directory-hide-hospital";
  const activeId = materialsDirectoryActiveJobId();
  const selected = hiding && activeId ? catalog.find((job) => job.id === activeId) : null;
  const hidesSelected = selected && (action === "directory-hide-job" ? selected.id === id : helper.hospitalKey(selected.hospital) === id);
  if (hidesSelected && !canLeaveMaterialsDirectoryView()) return;
  try {
    state.directoryPreferences = helper.savePreferences(localStorage, activeWorkspace.userId, next);
  } catch {
    state.directoryPreferences = next;
    showToast("无法写入本机存储，本次暂挂仅在当前页面生效");
  }
  if (hidesSelected) {
    const previousIds = materialsVisibleDirectoryJobs(catalog, preferences).map((job) => job.id);
    const visibleIds = materialsVisibleDirectoryJobs(catalog, next).map((job) => job.id);
    const successor = helper.chooseNextVisibleJob(previousIds, visibleIds, activeId);
    if (successor) return openMaterialsDirectoryJob(successor);
    return navigate("jobs");
  }
  refreshMaterialsDirectory(action === "directory-mode" ? action : "directory-toggle-tray", action === "directory-mode" ? id : "");
}

function renderMaterialsSourceDetail(id) {
  const job = materialsDirectoryCatalog().find((row) => row.id === id);
  if (!job) return navigate("jobs");
  if (state.data.jobs.some((row) => row.id === id)) return navigate(`job/${encodeURIComponent(id)}`);
  const source = state.sourceJobs.find((row) => row.id === id);
  return page(`<div class="page-heading"><div><p class="eyebrow">岗位运营台资料</p>
    <h1>${escapeHTML(job.hospital)}｜${escapeHTML(job.role || "岗位待补")}</h1>
    <p>${escapeHTML([job.department, job.city, job.status].filter(Boolean).join(" · "))}</p>
    </div></div>
    ${archiveView("source", id)}
    ${source ? `<section class="surface source-job-list">${renderSourceJobRow(source)}</section>`
      : '<section class="surface empty-state"><strong>本岗暂无已保存资料</strong><p>可以在左侧选择其他岗位。</p></section>'}`);
}

function setActiveNav(routeName) {
  const routeGroups = {
    job: "jobs",
    source: "jobs",
    edit: "jobs",
    new: "jobs",
    city: "cities",
    organization: "organizations",
    department: "organizations",
  };
  const activeRoute = routeGroups[routeName] || routeName;
  document.querySelectorAll(".nav-entry").forEach((entry) => {
    entry.classList.toggle("active", entry.dataset.route === activeRoute);
  });
}

function renderRoute() {
  if (!activeWorkspace?.ready) return;
  const { name, id } = parseRoute();
  if (state.inlineEditorJobId && (name !== "job" || id !== state.inlineEditorJobId)) {
    if (state.workingJob?.id === state.inlineEditorJobId) state.workingJob = null;
    state.inlineEditorJobId = "";
  }
  if (name !== "edit") state.cityEditorReturnRoute = "";
  setActiveNav(name);
  document.getElementById("app-sidebar").classList.remove("open");
  document.getElementById("mobile-menu")?.setAttribute?.("aria-expanded", "false");
  document.getElementById("header-consultant-name").textContent = state.data.settings.consultantName;
  renderMaterialsDirectory(materialsDirectoryActiveJobId({ name, id }));

  if (name === "new") return renderNewJob(id);
  if (name === "edit") return prepareEditor(id);
  if (name === "job") return renderJobDetail(id);
  if (name === "source") return renderMaterialsSourceDetail(id);
  if (name === "cities") return renderCities();
  if (name === "city") return renderCityDetail(id);
  if (name === "organizations") return renderOrganizations();
  if (name === "organization") return renderOrganizationDetail(id);
  if (name === "department") return renderDepartmentDetail(id);
  if (name === "settings") return renderSettings();
  return renderJobs();
}

function page(content) {
  const main = document.getElementById("app-main");
  main.innerHTML = `<div class="page-enter">${content}</div>`;
  main.focus({ preventScroll: true });
}

function renderJobs() {
  const cities = [...new Set([...state.data.jobs, ...state.sourceJobs].map((job) => canonicalCityLabel(job.city)).filter(Boolean))]
    .sort((left, right) => `${cityProvince(left)}${left}`.localeCompare(`${cityProvince(right)}${right}`, "zh-CN"));
  const query = state.search.trim().toLowerCase();
  const directoryIds = materialsDirectoryHelper() ? new Set(materialsVisibleDirectoryJobs().map(({ id }) => id)) : null;
  const jobs = state.data.jobs.filter((job) => {
    const haystack = `${job.city} ${job.organization} ${job.department} ${job.role}`.toLowerCase();
    return (
      (!directoryIds || directoryIds.has(job.id)) &&
      (!query || haystack.includes(query)) &&
      (!state.cityFilter || canonicalCityLabel(job.city) === canonicalCityLabel(state.cityFilter)) &&
      (state.statusFilter === "source" ? false : state.statusFilter ? job.status === state.statusFilter : job.status !== "archived")
    );
  });
  const sourceJobs = state.sourceJobs.filter((job) => {
    const haystack = `${job.city} ${job.organization} ${job.department} ${job.role}`.toLowerCase();
    return (
      (!directoryIds || directoryIds.has(job.id)) &&
      (!query || haystack.includes(query)) &&
      (!state.cityFilter || canonicalCityLabel(job.city) === canonicalCityLabel(state.cityFilter)) &&
      (!state.statusFilter || state.statusFilter === "source")
    );
  });

  page(`
    <div class="page-heading">
      <div>
        <p class="eyebrow">Job Materials</p>
        <h1>岗位资料库</h1>
        <p>打开岗位查阅医院与城市档案，或按医院、城市独立查看。</p>
      </div>
      <button class="primary-button" type="button" data-action="new-job">＋ 新建岗位资料</button>
    </div>

    <div class="facts-shortcuts">
      <button class="quiet-button" type="button" data-action="go-organizations">医院科室 →</button>
      <button class="quiet-button" type="button" data-action="go-cities">城市资料 →</button>
      ${archiveHospitals().filter(row => row.facts.featured === true).map(({ name }) => `<button type="button" class="quiet-button" data-action="view-organization" data-id="${escapeHTML(name)}">样板档案 · ${escapeHTML(name)} →</button>`).join("")}
    </div>
    <div class="library-toolbar">
      <input class="search-input" id="job-search" value="${escapeHTML(state.search)}" placeholder="搜索医院、科室或岗位">
      <select class="field-select" id="city-filter" aria-label="按城市筛选">
        <option value="">全部城市</option>
        ${groupByProvince(cities).map(([province, provinceCities]) => `<optgroup label="${escapeHTML(province)}">${provinceCities.map((city) => `<option value="${escapeHTML(city)}" ${canonicalCityLabel(state.cityFilter) === city ? "selected" : ""}>${escapeHTML(city)}</option>`).join("")}</optgroup>`).join("")}
      </select>
      <select class="field-select" id="status-filter" aria-label="按状态筛选">
        <option value="">在招岗位</option>
        <option value="saved" ${state.statusFilter === "saved" ? "selected" : ""}>已保存</option>
        <option value="draft" ${state.statusFilter === "draft" ? "selected" : ""}>待补充</option>
        <option value="source" ${state.statusFilter === "source" ? "selected" : ""}>岗位运营待建立</option>
        <option value="archived" ${state.statusFilter === "archived" ? "selected" : ""}>已归档</option>
      </select>
    </div>

    ${sourceJobs.length ? `
      <section class="surface source-job-list">
        <div class="source-job-heading">
          <div><span>来自猎头岗位运营</span><strong>${sourceJobs.length} 个岗位待建立完整资料</strong></div>
          <p>基础信息已经存在，无需重复新建。点击后会带入原始需求并建立可编辑的资料框架。</p>
        </div>
        <div class="job-list-head"><span>岗位</span><span>城市</span><span>运营状态</span><span>现有信息</span><span>操作</span></div>
        ${sourceJobs.map(renderSourceJobRow).join("")}
      </section>` : ""}

    ${state.statusFilter === "source" ? "" : `<section class="surface job-list">
      <p class="sortHint">显示规则：先按医院分组，同一医院的岗位连续展示；医院内按最近更新排序。</p>
      <div class="job-list-head"><span>岗位资料</span><span>城市</span><span>最近更新</span><span>状态</span><span>操作</span></div>
      ${jobs.length ? renderGroupedJobRows(jobs) : `
        <div class="empty-state">
          <strong>没有找到岗位资料</strong>
          <p>可以调整搜索条件，或者建立一条新的岗位资料。</p>
          <button class="primary-button" type="button" data-action="new-job">新建岗位资料</button>
        </div>`}
    </section>`}
  `);
}

function groupByProvince(cities) {
  const grouped = new Map();
  cities.forEach((city) => {
    const province = cityProvince(city);
    const items = grouped.get(province) || [];
    items.push(city);
    grouped.set(province, items);
  });
  return [...grouped.entries()].sort((left, right) => left[0].localeCompare(right[0], "zh-CN"));
}

function sortJobsForLibrary(jobs) {
  return [...jobs].sort((left, right) => {
    const organizationOrder = String(left.organization || "").localeCompare(String(right.organization || ""), "zh-CN");
    if (organizationOrder) return organizationOrder;
    const updatedOrder = String(right.updatedAt || "").localeCompare(String(left.updatedAt || ""));
    if (updatedOrder) return updatedOrder;
    return `${left.department || ""}${left.role || ""}`.localeCompare(`${right.department || ""}${right.role || ""}`, "zh-CN");
  });
}

function renderGroupedJobRows(jobs) {
  const groups = new Map();
  sortJobsForLibrary(jobs).forEach((job) => {
    const items = groups.get(job.organization) || [];
    items.push(job);
    groups.set(job.organization, items);
  });
  return [...groups.entries()].map(([organization, organizationJobs]) => `
    <section class="job-group">
      <div class="job-group-heading"><strong>${escapeHTML(organization)}</strong><span>${escapeHTML(canonicalCityLabel(organizationJobs[0].city))} · ${organizationJobs.length} 个岗位</span></div>
      ${organizationJobs.map(renderJobRow).join("")}
    </section>`).join("");
}

function renderSourceJobRow(job) {
  const informationCount = [job.sourceBrief, job.compensationPolicy, ...(job.requirements || []).map((item) => item.value)].filter(Boolean).length;
  return `
    <div class="job-list-row source-job-row">
      <div class="job-title-button">
        <strong>${escapeHTML(job.organization)}｜${escapeHTML(job.role)}</strong>
        <small>${escapeHTML(job.department || "科室待补充")}</small>
        <span class="job-light-line">${globalThis.JobMaterialsDetailView?.readinessBadge({ level: "yellow" }) || ""}</span>
      </div>
      <span>${escapeHTML(job.city || "待补充")}</span>
      <span class="status-pill">${escapeHTML(job.operationsStatus || "在库")}</span>
      <span>${informationCount ? `已有 ${informationCount} 项基础信息` : "仅有岗位名称"}</span>
      <div class="row-actions">
        <button class="primary-button compact-button" type="button" data-action="import-source-job" data-id="${escapeHTML(job.id)}">建立资料</button>
      </div>
    </div>`;
}

function renderJobRow(job) {
  const introductionGap = departmentIntroductionGap(job);
  const view = globalThis.JobMaterialsDetailView;
  const outreach = outreachPresentation(job);
  const duplicate = view?.duplicateJobLabel(job, state.data.jobs);
  return `
    <div class="job-list-row">
      <button class="job-title-button" type="button" data-action="view-job" data-id="${escapeHTML(job.id)}">
        <strong>${escapeHTML(job.organization)}｜${escapeHTML(job.role)}</strong>
        <small>${escapeHTML(jobSubtitle(job))}${introductionGap ? ` <span class="department-gap">· ${escapeHTML(introductionGap)}</span>` : ""}</small>
        <span class="job-light-line">${view?.readinessBadge(outreach.status) || ""}${duplicate ? `<span class="job-duplicate-pill">${escapeHTML(duplicate)}</span>` : ""}</span>
      </button>
      <span>${escapeHTML(canonicalCityLabel(job.city))}</span>
      <span>${escapeHTML(job.updatedAt)}</span>
      <span class="status-pill ${statusClass(job.status)}">${statusLabel(job.status)}</span>
      <div class="row-actions">
        <button class="text-action" type="button" data-action="view-job" data-id="${escapeHTML(job.id)}">查看</button>
        <button class="text-action" type="button" data-action="edit-job" data-id="${escapeHTML(job.id)}">编辑</button>
      </div>
    </div>`;
}

function renderNewJob(prefillOrganization = "") {
  state.workingJob = null;
  const sourceJobs = state.data.jobs.filter((job) => job.organization === prefillOrganization);
  const sourceJob = newestFirst(sourceJobs)[0];
  const prefillCity = sourceJob?.city || "";
  page(`
    <div class="page-heading">
      <div>
        <p class="eyebrow">Create</p>
        <h1>${sourceJob ? "新增该院岗位" : "新建岗位资料"}</h1>
        <p>${sourceJob ? `城市和医院资料将从${escapeHTML(prefillOrganization)}自动复用，只需填写新的科室和岗位。` : "城市、单位和招聘岗位是唯一需要先填写的内容。"}</p>
      </div>
      ${sourceJob ? `<button class="quiet-button" type="button" data-action="view-organization" data-id="${escapeHTML(prefillOrganization)}">返回医院资料</button>` : `<button class="quiet-button" type="button" data-action="go-jobs">返回资料库</button>`}
    </div>

    <div class="creation-grid">
      <section class="surface">
        <div class="surface-header"><strong>基础信息</strong><span>${sourceJob ? "已关联现有医院资料" : "三个字段即可开始"}</span></div>
        <form class="form-body" id="new-job-form">
          ${sourceJob ? `<div class="reuse-notice"><strong>已自动复用</strong><span>${escapeHTML(prefillCity)}的城市资料、${escapeHTML(prefillOrganization)}的医院资料</span></div>` : ""}
          <div class="form-grid">
            ${inputField("city", "城市", "例如：宁波市", prefillCity, true)}
            ${inputField("organization", "单位名称", "例如：宁波市医疗中心李惠利医院", prefillOrganization, true)}
            ${inputField("department", "招聘科室", "例如：眼科，可稍后补充")}
            ${inputField("role", "招聘岗位", "例如：眼科带头人", "", true)}
            ${inputField("campus", "工作院区", "例如：东部院区", "", false, "full")}
          </div>
          <div class="ai-panel">
            <strong>先建立岗位资料框架</strong>
            <p>${sourceJob ? "网页会复用已有城市、医院以及同科室资料，并建立新岗位的填写框架。医院和科室公开资料由 Codex 联网核实后补充。" : "网页会根据城市、单位、科室和岗位建立七个维度的填写框架；医院和科室公开资料由 Codex 联网核实后补充。"}</p>
            <div class="button-row">
              <button class="primary-button" type="submit">建立资料框架</button>
              <button class="secondary-button" type="button" data-action="blank-draft">直接填写</button>
            </div>
            <div class="collection-progress" id="collection-progress">
              <div class="progress-track"><div class="progress-bar" id="progress-bar"></div></div>
              <div class="progress-copy"><span id="progress-label">正在准备检索…</span><span id="progress-percent">0%</span></div>
            </div>
          </div>
        </form>
      </section>

      <section class="surface">
        <div class="surface-header"><strong>资料形成过程</strong><span>确认后才进入资料库</span></div>
        <div class="step-list">
          ${stepItem("01", "建立资料框架", "按城市、医院、科室和岗位整理字段", "网页")}
          ${stepItem("02", "联网核实补充", "由 Codex 查证医院及科室公开资料", "Codex")}
          ${stepItem("03", "人工检查补充", "修改错误内容，补充客户沟通信息", "你")}
          ${stepItem("04", "保存岗位资料", "保存后形成一条可反复使用的岗位资料", "你")}
        </div>
      </section>
    </div>
  `);
}

function inputField(name, label, placeholder, value = "", required = false, extraClass = "") {
  return `
    <div class="field-group ${extraClass}">
      <label for="${name}">${label}${required ? " *" : ""}</label>
      <input class="field-input" id="${name}" name="${name}" value="${escapeHTML(value)}" placeholder="${escapeHTML(placeholder)}" ${required ? "required" : ""}>
    </div>`;
}

function stepItem(number, title, body, owner) {
  return `<div class="step-item"><span class="step-number">${number}</span><div><strong>${title}</strong><small>${body}</small></div><span class="step-state">${owner}</span></div>`;
}

function readNewJobForm() {
  const form = document.getElementById("new-job-form");
  if (!form.reportValidity()) return null;
  const data = new FormData(form);
  const city = String(data.get("city") || "").trim();
  return {
    city: canonicalCityName(city),
    organization: String(data.get("organization") || "").trim(),
    department: String(data.get("department") || "").trim(),
    role: String(data.get("role") || "").trim(),
    campus: String(data.get("campus") || "").trim(),
  };
}

function buildNewJobSections(base, collectPublicData) {
  const sections = collectPublicData ? createCollectedSections(base) : emptySections();
  const citySourceJob = cityProfileJobs(base.city)[0];
  if (citySourceJob?.sections?.city) sections.city = clone(citySourceJob.sections.city);

  const sameOrganizationJobs = newestFirst(
    state.data.jobs.filter((job) => job.organization === base.organization),
  );
  const sourceJob = sameOrganizationJobs[0];
  if (!sourceJob) return sections;

  sections.city = clone(sourceJob.sections?.city || citySourceJob?.sections?.city || sections.city);
  const hospitalProfile = collectNonBlankProfile(sameOrganizationJobs, SHARED_HOSPITAL_FIELDS);
  copyNonBlankFields(sections.platform, hospitalProfile, SHARED_HOSPITAL_FIELDS);
  const sameDepartmentJobs = sameOrganizationJobs.filter(
    (job) => String(job.department || "").trim() === String(base.department || "").trim(),
  );
  const departmentProfile = collectNonBlankProfile(sameDepartmentJobs, DEPARTMENT_PROFILE_FIELDS);
  copyNonBlankFields(sections.platform, departmentProfile, DEPARTMENT_PROFILE_FIELDS);
  sections.platform.departmentName = base.department;
  return sections;
}

function buildImportedJob(sourceJob) {
  const base = {
    city: canonicalCityName(sourceJob.city || ""),
    organization: sourceJob.organization || "",
    department: sourceJob.department || "",
    role: sourceJob.role || "",
    campus: "",
  };
  const job = {
    ...base,
    id: sourceJob.id,
    status: "draft",
    operationsStatus: sourceJob.operationsStatus || "",
    updatedAt: today(),
    sourceBrief: sourceJob.sourceBrief || "",
    sections: buildNewJobSections(base, true),
  };

  const dimensionPaths = {
    "专业方向": "sections.requirements.direction",
    "学历": "sections.requirements.education",
    "学位": "sections.requirements.degree",
    "职称": "sections.requirements.title",
    "年龄": "sections.requirements.age",
    "执业及专业资质": "sections.requirements.qualifications",
    "临床经验": "sections.requirements.clinicalExperience",
    "管理经验": "sections.requirements.managementExperience",
    "学科建设经验": "sections.requirements.disciplineExperience",
    "临床技术": "sections.requirements.clinicalSkills",
    "科研": "sections.requirements.research",
    "教学": "sections.requirements.teaching",
    "其他条件": "sections.requirements.other",
  };
  (sourceJob.requirements || []).forEach((requirement) => {
    const path = dimensionPaths[requirement.dimension];
    if (path && requirement.value) setAt(job, path, requirement.value);
  });

  if (sourceJob.sourceBrief) {
    const intake = parseSmartIntake(sourceJob.sourceBrief);
    Object.entries(intake.fields).forEach(([path, value]) => {
      if (!valueAt(job, path)) setAt(job, path, value);
    });
    job.sections.position.recruitmentBackground ||= sourceJob.sourceBrief;
  }
  if (sourceJob.compensationPolicy) {
    job.sections.compensation.salaryEmployment ||= sourceJob.compensationPolicy;
  }
  return job;
}

function startCollection(base) {
  const workspace = activeWorkspace;
  const progress = document.getElementById("collection-progress");
  const bar = document.getElementById("progress-bar");
  const label = document.getElementById("progress-label");
  const percent = document.getElementById("progress-percent");
  progress.classList.add("active");
  const stages = [
    [24, "正在复用城市资料…"],
    [51, "正在整理医院和科室字段…"],
    [78, "正在建立七个资料维度…"],
    [100, "资料框架已生成"],
  ];
  let index = 0;
  const run = () => {
    if (!workspace?.ready || activeWorkspace !== workspace) return;
    const [value, text] = stages[index];
    bar.style.width = `${value}%`;
    label.textContent = text;
    percent.textContent = `${value}%`;
    index += 1;
    if (index < stages.length) return setTimeout(run, 430);
    setTimeout(() => {
      if (activeWorkspace !== workspace) return;
      state.workingJob = {
        ...base,
        id: makeId(base),
        status: "draft",
        updatedAt: today(),
        sections: buildNewJobSections(base, true),
      };
      state.editorSection = "city";
      navigate("edit/new");
    }, 380);
  };
  requestAnimationFrame(run);
}

function prepareEditor(id) {
  if (id === "new") {
    if (!state.workingJob) return navigate("new");
  } else if (!state.workingJob || state.workingJob.id !== id) {
    const existing = state.data.jobs.find((job) => job.id === id);
    if (!existing) return navigate("jobs");
    state.workingJob = clone(existing);
    state.editorSection = "city";
  }
  renderEditor();
}

function renderEditor() {
  const job = state.workingJob;
  if (!job) return navigate("jobs");
  if (state.cityEditorReturnRoute) {
    page(`<div class="page-heading">
      <div><h1>编辑城市资料</h1><p>${escapeHTML(job.city)} · 保存后同城岗位共用。</p></div>
      <div class="button-row">
        <button class="quiet-button" type="button" data-action="cancel-edit">取消</button>
        <button class="primary-button" type="button" data-action="save-job">保存城市资料</button>
      </div>
    </div><section class="surface editor-content"><div class="editor-body">${renderEditorSection(job, "city")}</div></section>`);
    return;
  }
  if (state.inlineEditorJobId === job.id) return renderJobDetail(job.id, true);
  page(renderJobEditorMarkup(job, state.editorSection));
}

function renderJobEditorMarkup(job, section, inline = false) {
  return `
    <div class="page-heading">
      <div>
        ${inline ? '<h3>编辑原始字段</h3>' : '<p class="eyebrow">Review & Edit</p><h1>检查与编辑</h1>'}
        <p>${escapeHTML(job.organization)}｜${escapeHTML(job.role)} · 有什么保存什么，空内容不会展示。</p>
      </div>
      <div class="button-row">
        <button class="quiet-button" type="button" data-action="cancel-edit">取消</button>
        <button class="secondary-button" type="button" data-action="open-smart-intake">粘贴客户需求</button>
        <button class="primary-button" type="button" data-action="save-job">保存岗位资料</button>
      </div>
    </div>

    <div class="editor-layout">
      <aside class="surface section-nav">
        ${SECTION_ORDER.map((key, index) => `
          <button class="section-nav-button ${section === key ? "active" : ""}" type="button" data-action="editor-section" data-section="${key}">
            <span>${String(index + 1).padStart(2, "0")}　${SECTION_LABELS[key]}</span>
            <span class="section-indicator ${sectionState(job, key) === "空" ? "empty" : ""}">${sectionState(job, key)}</span>
          </button>`).join("")}
      </aside>

      <section class="surface editor-content">
        <div class="surface-header"><strong>${SECTION_LABELS[section]}</strong><span>${editorHint(section)}</span></div>
        <div class="editor-body">
          ${renderEditorSection(job, section)}
          <div class="editor-actions">
            <button class="quiet-button" type="button" data-action="previous-section" ${SECTION_ORDER.indexOf(section) === 0 ? "disabled" : ""}>上一项</button>
            <div class="button-row">
              ${!["application", "platform"].includes(section) ? `<button class="secondary-button" type="button" data-action="clear-section">清空本项</button>` : ""}
              <button class="primary-button" type="button" data-action="next-section">${SECTION_ORDER.indexOf(section) === SECTION_ORDER.length - 1 ? "保存岗位资料" : "保存并下一项"}</button>
            </div>
          </div>
        </div>
      </section>
    </div>

    <dialog class="smart-intake-dialog" id="smart-intake-dialog">
      <div class="dialog-header">
        <div><p class="eyebrow">Smart Intake</p><h2>整段粘贴客户需求</h2></div>
        <button class="dialog-close" type="button" data-action="close-smart-intake" aria-label="关闭">×</button>
      </div>
      <div class="dialog-body">
        <p class="dialog-intro">把微信、邮件或客户发来的整段岗位要求直接粘贴进来。系统会按常用招聘口径整理字段，并保留“接受在职”等补充条件和完整原文。</p>
        <textarea class="intake-textarea" id="smart-intake-text" placeholder="例如：招聘乳腺外科带头人1名，硕士研究生及以上学历，主任医师，50岁以下，需具备三甲医院临床及科室管理经验。年薪80—100万元，可提供事业编制，安家费100万元……">${escapeHTML(job.sourceBrief || "")}</textarea>
        <div class="intake-scope">
          <span>可识别内容</span>
          <div>招聘人数　专业方向　学历学位　职称年龄　执业资质　临床管理经验　科研教学　薪酬编制　人才政策</div>
        </div>
      </div>
      <div class="dialog-actions">
        <span>识别后请在对应栏目中检查确认</span>
        <div class="button-row">
          <button class="quiet-button" type="button" data-action="close-smart-intake">取消</button>
          <button class="primary-button" type="button" data-action="apply-smart-intake">智能识别并填入</button>
        </div>
      </div>
    </dialog>
  `;
}

function editorHint(section) {
  if (section === "application") return "从个人设置自动带入";
  if (section === "communication") return "对外口播与内部核实清单分开 · 按当前岗位保存";
  if (section === "position") return "首屏简报与原有岗位定位分别维护";
  if (["position", "compensation", "policy"].includes(section)) return "以自由文字补充为主";
  return "资料框架，可直接补充";
}

function editorField(job, path, label, placeholder = "", options = {}) {
  const value = valueAt(job, path);
  const className = options.span ? "field-group span-2" : "field-group";
  const id = `field-${escapeHTML(path.replaceAll(".", "-"))}`;
  if (options.textarea) {
    return `<div class="${className}"><label for="${id}">${label}</label><textarea class="field-textarea" id="${id}" data-field="${path}" placeholder="${escapeHTML(placeholder)}">${escapeHTML(value)}</textarea></div>`;
  }
  return `<div class="${className}"><label for="${id}">${label}</label><input class="field-input" id="${id}" data-field="${path}" value="${escapeHTML(value)}" placeholder="${escapeHTML(placeholder)}"></div>`;
}

function renderEditorSection(job, section) {
  if (section === "communication") {
    return `<div class="editor-intro"><h2>沟通话术</h2><p>短版、详版、口播和加微信后首次沟通的对外预览会隔离待核句。旧情景模板、核实清单及已发送示例仅供内部回看；超长微信稿原文保留，精简后才能复制。</p></div><div class="editor-fields">
      ${WECHAT_FIELDS.map((field) => editorField(job, `sections.position.${field.key}`, field.label, field.placeholder, { textarea: true, span: true })).join("")}
      <h3 class="editor-group-title span-2">原有沟通话术</h3>
      ${editorField(job, "sections.position.communicationVersion", "更新时间 / 版本", "例如：2026-11-27 v1", { span: true })}
      ${COMMUNICATION_FIELDS.map((field) => editorField(job, `sections.position.${field.key}`, field.label, field.placeholder, { textarea: true, span: true })).join("")}
    </div>`;
  }

  if (section === "city") {
    return `<div class="editor-intro"><h2>口播与沟通档案</h2><p>精简内容和原始资料分开维护。需要进一步确认的事项，另起一行写「跟进：」和具体动作。</p></div><div class="editor-fields">
      ${CITY_PRESENTATION_FIELDS.map((field) => editorField(job, `sections.city.${field.key}`, field.label, field.key === "briefTalkTrack" ? "每行一句：区位通勤、城市生活、医院科室与家庭。留空则根据现有城市资料生成阅读提示。" : "写可用于沟通的事实；待核事项另起一行。", { textarea: true, span: true })).join("")}
      <h3 class="editor-group-title span-2">原始公报与来源备查</h3>
      ${editorField(job, "sections.city.cityPosition", "城市定位")}
      ${editorField(job, "sections.city.population", "常住人口及年份")}
      ${editorField(job, "sections.city.gdp", "GDP及年份")}
      ${editorField(job, "sections.city.gdpRank", "省内及全国经济排名")}
      ${editorField(job, "sections.city.perCapitaGdp", "人均GDP")}
      ${editorField(job, "sections.city.disposableIncome", "居民人均可支配收入")}
      ${editorField(job, "sections.city.economy", "经济和产业特点")}
      ${editorField(job, "sections.city.education", "高校及教育情况", "", { textarea: true })}
      ${editorField(job, "sections.city.medical", "城市医疗资源", "", { textarea: true })}
      ${editorField(job, "sections.city.medicalCompetition", "医疗竞争情况", "本地主要医疗平台、周边城市对人才和患者的吸引情况", { textarea: true, span: true })}
      ${editorField(job, "sections.city.transport", "区位与交通", "", { textarea: true, span: true })}
      ${editorField(job, "sections.city.housingPrice", "城市住房价格")}
      ${editorField(job, "sections.city.housingComparison", "与周边城市房价对比", "统一注明月份和挂牌/成交口径", { textarea: true })}
      ${editorField(job, "sections.city.attractiveness", "猎头解读：城市吸引力", "把数据转成便于向候选人讲解的结论", { textarea: true, span: true })}
      ${editorField(job, "sections.city.summary", "城市综合介绍", "", { textarea: true, span: true })}
    </div>`;
  }

  if (section === "platform") {
    return `<div class="editor-intro"><h2>医院与科室</h2><p>医院资料按同院共享，科室资料按同院同科室共享；跨院区信息请分别注明，工作地址和交通只属于当前岗位。</p></div><div class="editor-fields">
      ${editorField(job, "sections.platform.hospitalNature", "医院性质")}
      ${editorField(job, "sections.platform.grade", "医院等级")}
      ${editorField(job, "sections.platform.hospitalType", "医院类型")}
      ${editorField(job, "sections.platform.affiliation", "大学附属或教学属性")}
      ${editorField(job, "sections.platform.history", "历史背景", "", { textarea: true, span: true })}
      ${editorField(job, "sections.platform.campuses", "院区情况")}
      ${editorField(job, "sections.platform.address", "工作地址")}
      ${editorField(job, "sections.platform.transit", "周边交通", "", { textarea: true, span: true })}
      ${editorField(job, "sections.platform.locationPosition", "城市区位判断", "是在市中心、主城区、城市新区还是郊县", { textarea: true, span: true })}
      ${editorField(job, "sections.platform.campusAccess", "高铁站与机场通达时间", "分院区说明大致车程", { textarea: true, span: true })}
      ${editorField(job, "sections.platform.publicTransit", "公共交通与日常通勤", "地铁、公交和城市主干路情况", { textarea: true, span: true })}
      ${editorField(job, "sections.platform.beds", "床位")}
      ${editorField(job, "sections.platform.bedRank", "床位体量定位")}
      ${editorField(job, "sections.platform.scaleComparison", "与同城医院规模对比", "保持核定、开放或规划床位口径一致", { textarea: true, span: true })}
      ${editorField(job, "sections.platform.staff", "职工人数")}
      ${editorField(job, "sections.platform.visits", "业务量", "", { textarea: true })}
      ${editorField(job, "sections.platform.performance", "绩效考核或学科地位", "", { textarea: true })}
      ${editorField(job, "sections.platform.research", "科研与教学平台", "", { textarea: true, span: true })}
      ${editorField(job, "sections.platform.platformAttractiveness", "猎头解读：平台吸引力", "把体量和区位转化为候选人能理解的优势", { textarea: true, span: true })}
      ${editorField(job, "sections.platform.hospitalSummary", "医院综合介绍", "", { textarea: true, span: true })}
      ${editorField(job, "sections.platform.departmentName", "科室名称（修改视为名称校正）")}
      ${editorField(job, "sections.platform.departmentLocation", "科室位置", "跨院区时分别注明院区和楼层")}
      ${editorField(job, "sections.platform.team", "团队规模")}
      ${editorField(job, "sections.platform.titleStructure", "职称结构")}
      ${editorField(job, "sections.platform.departmentBeds", "科室床位", "跨院区时分别注明")}
      ${editorField(job, "sections.platform.departmentVolume", "科室业务量", "跨院区时分别注明")}
      ${editorField(job, "sections.platform.specialties", "亚专科和业务方向", "", { textarea: true })}
      ${editorField(job, "sections.platform.technology", "特色技术", "", { textarea: true })}
      ${editorField(job, "sections.platform.discipline", "学科或专科情况", "", { textarea: true })}
      ${editorField(job, "sections.platform.teaching", "教学和科研基础", "", { textarea: true })}
      ${editorField(job, "sections.platform.departmentSummary", "科室综合介绍", "", { textarea: true, span: true })}
    </div>`;
  }

  if (section === "position") {
    return `<div class="editor-intro"><h2>30秒作战简报</h2><p>简报仅本岗使用。微信短版及详版在「沟通话术」编辑；以下精简内容不改动原岗位条件。</p></div><div class="editor-fields">
      ${[...BRIEF_FIELDS, ...BRIEF_REFERENCE_FIELDS].map((field) => editorField(job, `sections.position.${field.key}`, field.label, field.placeholder, { textarea: true, span: true })).join("")}
      <h3 class="editor-group-title span-2">原有岗位定位</h3>
      ${editorField(job, "sections.position.headcount", "招聘人数")}
      ${editorField(job, "sections.position.direction", "主要专业方向")}
      ${editorField(job, "sections.position.recruitmentBackground", "招聘背景及原因", "例如：现有科室处于什么阶段，为什么需要引进人才", { textarea: true, span: true })}
      ${editorField(job, "sections.position.positionSummary", "岗位定位及希望引进的人选", "直接写明实际角色和目标人选", { textarea: true, span: true })}
    </div>`;
  }

  if (section === "requirements") {
    return `<div class="editor-intro"><h2>任职要求</h2><p>只填写已有要求，没有明确口径的字段可以留空。</p></div><div class="editor-fields">
      ${editorField(job, "sections.requirements.direction", "专业方向")}
      ${editorField(job, "sections.requirements.education", "学历要求")}
      ${editorField(job, "sections.requirements.degree", "学位要求")}
      ${editorField(job, "sections.requirements.title", "职称要求")}
      ${editorField(job, "sections.requirements.age", "年龄范围")}
      ${editorField(job, "sections.requirements.qualifications", "执业及专业资质")}
      ${editorField(job, "sections.requirements.clinicalExperience", "临床工作经验", "", { textarea: true })}
      ${editorField(job, "sections.requirements.managementExperience", "科室管理经验", "", { textarea: true })}
      ${editorField(job, "sections.requirements.disciplineExperience", "学科建设经验", "", { textarea: true })}
      ${editorField(job, "sections.requirements.clinicalSkills", "临床技术要求", "", { textarea: true })}
      ${editorField(job, "sections.requirements.research", "科研要求", "", { textarea: true })}
      ${editorField(job, "sections.requirements.teaching", "教学要求", "", { textarea: true })}
      ${editorField(job, "sections.requirements.other", "其他条件", "", { textarea: true, span: true })}
    </div>`;
  }

  if (section === "compensation") {
    return `<div class="editor-intro"><h2>薪酬与发展</h2><p>只保留两个大文本框，查到什么写什么，也可以直接粘贴客户口径。</p></div><div class="editor-fields">
      ${editorField(job, "sections.compensation.salaryEmployment", "薪酬及聘用说明", "年薪、绩效、编制、合同性质、岗位聘任等", { textarea: true, span: true })}
      ${editorField(job, "sections.compensation.developmentSupport", "发展及资源支持", "晋升空间、团队支持、科研平台和经费等", { textarea: true, span: true })}
    </div>`;
  }

  if (section === "policy") {
    return `<div class="editor-intro"><h2>人才政策</h2><p>医院只提供安家费或人才补贴时，直接写入即可，不要求拆分所有政策字段。</p></div><div class="editor-fields">
      ${editorField(job, "sections.policy.text", "人才政策说明", "安家费、人才补贴、住房、落户、子女入学或配偶安置等已知信息", { textarea: true, span: true })}
    </div>`;
  }

  const settings = state.data.settings;
  return `<div class="editor-intro"><h2>应聘方式</h2><p>这一部分由个人设置统一维护，所有岗位自动使用。</p></div>
    <div class="fact-grid">
      ${factItem("顾问", `${settings.consultantTitle} ${settings.consultantName}`)}
      ${factItem("联系电话", settings.phone)}
      ${factItem("微信", settings.wechat)}
    </div>
    <div class="text-editor-block"><label>统一应聘流程</label><div class="fake-textarea">${escapeHTML(settings.applicationFlow)}</div></div>
    <button class="secondary-button" type="button" data-action="go-settings">前往个人设置修改</button>`;
}

function saveWorkingJob() {
  const job = clone(state.workingJob);
  const talkTrack = job.sections?.city?.briefTalkTrack;
  if (isNonBlank(talkTrack) && !globalThis.JobMaterialsCityBrief.validateCityTalkTrack(talkTrack)) {
    state.editorSection = "city";
    renderEditor();
    document.getElementById("field-sections-city-briefTalkTrack")?.focus();
    showToast("城市口播请写三行，每行一句，统计数字和网址留在原始资料；也可留空");
    return;
  }
  if (state.cityEditorReturnRoute) {
    const returnRoute = state.cityEditorReturnRoute;
    applyCityProfileToMatchingJobs(state.data.jobs, canonicalCityName(job.city), job.sections.city);
    saveData();
    state.workingJob = null;
    state.cityEditorReturnRoute = "";
    showToast("城市资料已更新");
    return navigate(returnRoute);
  }
  const previousJob = state.data.jobs.find((item) => item.id === job.id) || null;
  for (const [field, limit] of Object.entries(WECHAT_FIELD_LIMITS)) {
    const next = String(job.sections?.position?.[field] || "").trim();
    const previous = String(previousJob?.sections?.position?.[field] || "").trim();
    // Old overlong drafts remain editable and do not prevent saving an
    // unrelated field. Changed/new drafts must fit the current length limit.
    if ([...next].length > limit && next !== previous) {
      state.editorSection = "communication";
      renderEditor();
      document.getElementById(`field-sections-position-${field}`)?.focus();
      const label = WECHAT_FIELDS.find((item) => item.key === field)?.label || "微信话术";
      showToast(`${label}请精简至${limit}字以内`);
      return;
    }
  }
  synchronizeDepartmentName(job);
  job.city = canonicalCityName(job.city);
  job.updatedAt = today();
  if (job.status !== "archived") job.status = "saved";
  propagateSharedPlatformProfiles(state.data.jobs, job, previousJob);
  const index = state.data.jobs.findIndex((item) => item.id === job.id);
  if (index >= 0) state.data.jobs[index] = job;
  else state.data.jobs.unshift(job);
  applyCityProfileToMatchingJobs(state.data.jobs, job.city, job.sections.city);
  state.sourceJobs = state.sourceJobs.filter((sourceJob) => sourceJob.id !== job.id);
  saveData();
  state.workingJob = null;
  state.inlineEditorJobId = "";
  showToast("岗位资料已保存到资料库");
  navigate(`job/${job.id}`);
}

function jobRecruitmentStage(job) {
  if (job.status === "archived") {
    return { label: "已暂停并归档", tone: "archived", description: "工作台已暂停本岗招聘，原有资料和历史仍可查看。" };
  }
  const highlights = String(job.sections?.position?.briefHighlights || "").trim();
  const preContact = highlights.match(/^(?:院方|医院)?\s*(20\d{2})\s*年\s*高层次招聘(?:岗位)?\s*(?:拟申报|计划申报)[，,；;]\s*(?:现阶段|目前|申报前)\s*先沟通(?:合适的?|意向)?人选(?=$|[，。；！？\s])/u);
  if (preContact) return { label: "人选预沟通", tone: "precontact", description: `院方拟申报 ${preContact[1]} 年高层次招聘，现阶段先沟通合适人选，正式安排待院方确认。` };
  return job.status === "draft"
    ? { label: "资料待补充", tone: "draft", description: "先核对岗位资料和招聘安排。" }
    : { label: "资料已保存", tone: "saved", description: "招聘安排与归档状态在这里维护。" };
}

function renderJobStage(job) {
  const { label, tone, description } = jobRecruitmentStage(job);
  const archived = job.status === "archived";
  return `<div class="job-stage" aria-label="岗位进展和管理">
    <div class="job-stage-copy">
      <div class="job-stage-status"><span class="job-stage-caption">岗位进展</span><strong class="job-stage-badge job-stage-badge-${tone}">${label}</strong></div>
      <p>${escapeHTML(description)}</p>
    </div>
    <div class="job-stage-action">
      <button class="${archived ? "secondary-button" : "danger-button"}" type="button" data-action="${archived ? "restore-job" : "archive-job"}" data-id="${escapeHTML(job.id)}" aria-describedby="job-stage-action-hint">${archived ? "恢复招聘" : "停止招聘并归档"}</button>
      <span id="job-stage-action-hint">${archived ? "恢复工作台的招聘状态" : "确认停止本岗寻访时使用"}</span>
    </div>
  </div>`;
}

function outreachPresentation(job) {
  // Missing or mismatched assets must never fall back to private text.
  return globalThis.JobMaterialsOutreach?.buildOutreach(job) || {
    identity: {}, highlights: [], scripts: {}, quarantined: [], introduction: "", status: { level: "yellow" },
  };
}

function outreachExperts(job) {
  const parse = globalThis.JobMaterialsExpertIcebreaker?.parseExpertIcebreakers;
  const filter = globalThis.JobMaterialsOutreach?.outboundText;
  const source = job.sections?.position?.communicationFirstContact;
  // A stale asset or missing source is a generic-only presentation.
  return parse && filter && typeof source === "string" ? parse(source, filter) : [];
}

function selectedOutreachPresentation(job, selection = "") {
  const generic = outreachPresentation(job);
  if (selection === "") return generic;
  if (!/^(?:0|[1-9]\d*)$/.test(selection)) return null;
  const expert = outreachExperts(job)[Number(selection)];
  if (!expert) return null;
  const scriptIssues = { ...expert.scriptIssues };
  if (generic.scriptIssues?.afterAdd) scriptIssues.afterAdd = generic.scriptIssues.afterAdd;
  return { ...generic, scripts: { ...expert.scripts, afterAdd: generic.scripts?.afterAdd || "" }, scriptIssues, expertSelected: true, phoneGenerated: false };
}

function archiveCities() {
  return activeWorkspace?.atlas?.cities || [];
}

function archiveHospitals() {
  return activeWorkspace?.atlas?.hospitals || [];
}

// Only the owner's profile with the same city or hospital can supply a shared
// record. In particular a job moved in the editor cannot carry its old profile.
function withSharedFacts(job) {
  const sections = job.sections || {};
  const city = { ...sections.city };
  const platform = { ...sections.platform };
  const atlas = activeWorkspace?.atlas;
  if (atlas) {
    const cityProfile = archiveCities().find(row => normalizeCityKey(row.name) === normalizeCityKey(job.city));
    const hospital = archiveHospitals().find(row => row.name === job.organization);
    delete city.encyclopedia;
    delete platform.encyclopedia;
    if (cityProfile) city.encyclopedia = cityProfile.facts;
    if (hospital) platform.encyclopedia = hospital.facts;
  }
  return { ...job, sections: { ...sections, city, platform } };
}

function archiveSubject(kind, id) {
  if (kind === "job") return state.data.jobs.find(row => row.id === id);
  if (kind === "source") {
    const row = materialsDirectoryCatalog().find(item => item.id === id);
    if (row) return { city: row.city, organization: row.hospital, department: row.department, role: row.role };
  }
  if (kind === "city") {
    const row = cityProfileJobs(id)[0];
    const profile = archiveCities().find(item => normalizeCityKey(item.name) === normalizeCityKey(id));
    if (row || profile) return { city: profile?.name || row.city, sections: { city: row?.sections?.city } };
  }
  if (kind === "organization") {
    const profile = archiveHospitals().find(item => item.name === id);
    const jobs = state.data.jobs.filter(row => row.organization === id);
    if (jobs.length || profile) {
      const platform = collectNonBlankProfile(jobs, SHARED_HOSPITAL_FIELDS);
      return { organization: id, city: profile?.city || jobs[0]?.city, sections: { platform } };
    }
  }
  return null;
}

function archiveView(kind, id) {
  const subject = archiveSubject(kind, id);
  const output = globalThis.JobMaterialsOutreach;
  if (!subject || !output?.buildEncyclopedia) return "";
  return globalThis.JobMaterialsDetailView?.renderBackground?.(
    output.buildEncyclopedia(withSharedFacts(subject)), kind, id, kind === "job") || "";
}

async function outputArchive(action, kind, id) {
  const subject = archiveSubject(kind, id);
  if (!subject) return;
  const job = withSharedFacts(subject);
  const output = globalThis.JobMaterialsOutreach;
  const { text, markdown, title } = output.buildEncyclopedia(job);
  if (!text) return;
  try {
    if (action === "copy-facts") {
      await navigator.clipboard.writeText(text);
      return showToast("已复制对外档案，可粘贴发给专家");
    }
    const word = action === "facts-docx";
    const blob = new Blob([word ? output.createEncyclopediaDocx(job) : markdown + "\n"],
      { type: word ? output.DOCX_MIME : "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = title.replace(/[\\/:*?"<>|]/g, "_").slice(0, 96) + (word ? ".docx" : ".md");
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 30_000);
  } catch {
    showToast("操作未完成，请展开对外预览手动复制");
  }
}

function renderStandaloneProfile(kind, id) {
  const hospital = kind === "organization";
  const subject = archiveSubject(kind, id);
  if (!subject) return navigate(hospital ? "organizations" : "cities");
  const related = hospital ? [] : archiveHospitals().filter(row => normalizeCityKey(row.city) === normalizeCityKey(id));
  page(`<div class="detail-toolbar"><button class="quiet-button" type="button" data-action="${hospital ? "go-organizations" : "go-cities"}">← 返回${hospital ? "医院科室" : "城市资料"}</button></div>
    <article class="job-document outreach-document">
      <header class="document-hero job-brief-hero">
        <p class="document-kicker">${hospital ? escapeHTML(subject.city) + " · 医院资料" : "城市资料"}</p>
        <h1>${escapeHTML(id)}</h1>
        ${related.map(row => `<button type="button" class="quiet-button" data-action="view-organization" data-id="${escapeHTML(row.name)}">${escapeHTML(row.name)} →</button>`).join("")}
      </header>
      ${archiveView(kind, id)}
    </article>`);
}

function renderJobDetail(id, preserveEditorFocus = false) {
  const job = state.data.jobs.find((item) => item.id === id);
  if (!job) return navigate("jobs");
  const output = outreachPresentation(job);
  const view = globalThis.JobMaterialsDetailView;
  const position = job.sections?.position || {};
  const duplicate = view?.duplicateJobLabel(job, state.data.jobs);
  const editing = state.inlineEditorJobId === id && state.workingJob?.id === id;
  const updated = /^\d{4}-\d{2}-\d{2}$/.test(String(job.updatedAt || "")) ? escapeHTML(job.updatedAt) : "";
  const visibleSections = SECTION_ORDER.filter((key) => key === "application" || sectionHasContent(job, key)
    || (key === "city" && isNonBlank(job.city))
    || (key === "platform" && isNonBlank(position.briefPlatform))
    || (key === "position" && isNonBlank(position.briefTerms)));
  const { organization, department, role, city } = output.identity;
  const focusSection = preserveEditorFocus ? state.editorSection : "";

  page(`
    <div class="detail-toolbar job-brief-toolbar">
      <div class="detail-meta">
        <button class="quiet-button" type="button" data-action="go-jobs">← 返回资料库</button>
        <span class="job-updated">资料更新 ${updated ? `<time datetime="${updated}">${updated}</time>` : "未记录"}</span>
        ${duplicate ? `<span class="job-duplicate-pill">${escapeHTML(duplicate)}</span>` : ""}
      </div>
    </div>

    <article class="surface job-document job-brief-document outreach-document">
      <header class="document-hero job-brief-hero">
        <div class="document-kicker">${escapeHTML(city || "")}${city ? " · " : ""}岗位资料</div>
        <h1>${escapeHTML(organization || "岗位资料")}</h1>
        <div class="document-role">${escapeHTML([department && !String(role || "").includes(department) && department, role].filter(Boolean).join("｜"))}</div>
      </header>
      <div class="document-content outreach-stages materials-detail-grid">
        ${archiveView("job", job.id)}
        <div class="materials-teleprompter">
          ${view?.renderRapidOutput(job, output, outreachExperts(job)) || '<p class="data-note">对外输出组件尚未加载，刷新页面后重试。</p>'}
        </div>
        <div class="materials-reference-column">
          <section class="outreach-stage outreach-maintenance" id="section-maintenance" aria-labelledby="maintenance-title">
            <div class="outreach-stage-heading">
              <div><p class="outreach-step">03 / 仅供内部使用</p><h2 id="maintenance-title">内部档案与 AI 维护</h2></div>
            </div>
            <details class="outreach-maintenance-fold" id="internal-review-card">
              <summary>内部待核清单与客户原话</summary>
              <div class="outreach-maintenance-body">
                ${view?.renderQuarantine(output.quarantined) || ""}
                ${renderJobVerification(job, true)}
                <details class="job-reference-fold"><summary><span>完整原始档案</span></summary>
                  <div class="job-reference-body outreach-archive">${renderDetailSections(job, visibleSections)}</div>
                </details>
              </div>
            </details>
            <details class="outreach-maintenance-fold" id="internal-edit-card"${editing ? " open" : ""}>
              <summary>AI 更新与完整字段编辑</summary>
              <div class="outreach-maintenance-body">
                ${renderJobStage(job)}
                <div class="button-row outreach-maintenance-actions">
                  <button class="secondary-button" type="button" data-action="ai-update" data-id="${escapeHTML(job.id)}">AI 提示词更新</button>
                  ${editing ? "" : `<button class="secondary-button" type="button" data-action="edit-job-inline" data-id="${escapeHTML(job.id)}">编辑完整资料</button>`}
                </div>
                ${editing ? `<div id="inline-job-editor">${renderJobEditorMarkup(state.workingJob, state.editorSection, true)}</div>` : ""}
              </div>
            </details>
          </section>
        </div>
      </div>
    </article>
  `);
  if (focusSection) {
    const section = document.querySelector?.("#inline-job-editor .section-nav-button.active");
    section?.focus({ preventScroll: true });
  }
}

function detailFold(title, markup, options = {}) {
  const id = options.id ? ` id="${escapeHTML(options.id)}"` : "";
  return `<details class="job-reference-fold${options.nested ? " job-reference-fold-nested" : ""}"${id}>
    <summary><span>${title}</span></summary><div class="job-reference-body">${markup}</div>
  </details>`;
}

function renderJobVerification(job, embedded = false) {
  const position = job.sections?.position || {};
  const parts = [
    ["沟通与核实重点", position.briefVerification],
    ["待向院方核实与来源", position.briefSources],
    ["客户需求原文", job.sourceBrief],
  ].filter(([, value]) => isNonBlank(value));
  const markup = parts.length ? parts.map(([label, value]) => referencePanel(label, value)).join("")
    : `<p class="data-note">暂无单独记录的核验资料；如原档案中标有来源，可展开对应栏目查看。</p>`;
  return embedded ? `<section class="internal-reference-card" id="section-verification"><h3>核验与溯源</h3>${markup}</section>`
    : detailFold("核验与溯源", markup, { id: "section-verification" });
}

function sectionTitle(number, title) {
  return `<div class="section-heading-row"><span class="section-number">${String(number).padStart(2, "0")}</span><h2>${title}</h2></div>`;
}

function factItem(label, value) {
  if (!value) return "";
  return `<div class="fact-item"><span>${escapeHTML(label)}</span><strong>${escapeHTML(value)}</strong></div>`;
}

function referenceSourceText(value) {
  const text = String(value || "");
  let html = "";
  let offset = 0;
  for (const match of text.matchAll(/https?:\/\/[^\s<>"'，。；！？、（）【】]+/gi)) {
    const url = match[0].replace(/[.,;!?\])}]+$/, "");
    try {
      const parsed = new URL(url);
      if (!["http:", "https:"].includes(parsed.protocol) || parsed.username || parsed.password) continue;
      html += escapeHTML(text.slice(offset, match.index));
      html += `<a class="reference-link" href="${escapeHTML(parsed.href)}" target="_blank" rel="noopener noreferrer">${escapeHTML(url)}</a>`;
      offset = match.index + url.length;
    } catch {
      // Leave malformed URLs and the surrounding original text visible as plain text.
    }
  }
  return html + escapeHTML(text.slice(offset));
}

function referencePanel(label, value) {
  return isNonBlank(value) ? `<div class="insight-panel"><span>${escapeHTML(label)}</span><p>${referenceSourceText(value)}</p></div>` : "";
}

function referenceRawFacts(facts) {
  const rows = facts.filter(([, value]) => isNonBlank(value)).map(([label, value]) =>
    `<div class="fact-item"><span>${escapeHTML(label)}</span><strong>${referenceSourceText(value)}</strong></div>`).join("");
  return rows ? `<div class="fact-grid reference-raw-facts">${rows}</div>` : "";
}

const REFERENCE_CHECK_LABELS = [
  ["工作院区", /^(?:(?:具体|实际|本岗|岗位)(?:工作)?院区|(?:工作)?院区)$/],
  ["临床权限", /^(?:手术|临床|技术)权限$/],
  ["薪酬待遇", /^(?:具体)?(?:薪酬(?:待遇)?|待遇|收入)$/],
  ["团队与业务量", /^(?:科室)?(?:团队(?:配置|规模)?|业务量)$/],
  ["配套资源", /^(?:具体)?(?:岗位资源|资源(?:支持|配置)?|配套(?:支持)?)$/],
  ["子女入学", /^(?:子女(?:入学|学位)?|入学政策|入学安排)$/],
  ["人才安居", /^(?:人才住房|人才房|住宿|安家(?:支持|补贴))$/],
];

function compactReferenceLine(value, checks) {
  // A mixed sentence retains its qualifiers. Only stand-alone checks on known topics are grouped.
  const clauses = splitReferenceClauses(value).map((part) => part.replace(/^(?:顾问参考|猎头解读)\s*[:：]\s*/, "")).filter(Boolean);
  return clauses.filter((clause) => {
    if (/https?:\/\//i.test(clause)) return true;
    const body = clause.replace(/[。；！？]$/, "");
    let labels;
    if (/^(?:实际|具体|跨城|市内|日常)?(?:通勤|车程|班次)(?:[^。；]{0,38})(?:另核|核对|待核|待确认)$/.test(body) && !/[0-9０-９]/.test(body)) {
      labels = ["通勤与班次"];
    } else if (/^尚未核得[^。；]*(?:住宅单价|租金)/.test(body) && !/[0-9０-９]/.test(body)) {
      labels = ["房价与租金"];
    } else {
      const pending = body.match(/^(.+?)(?:待(?:与|由)?(?:医院|院方)?(?:进一步)?(?:确认|核实|核对|核)|(?:另(?:行)?由|需由)(?:医院|院方)(?:另行)?(?:确认|核实|核对)|另(?:行)?(?:确认|核实|核对|核))$/);
      if (!pending) return true;
      const subjects = pending[1].split(/[、，,／/]|及|与|和/).map((part) => part.trim()).filter(Boolean);
      labels = subjects.map((subject) => REFERENCE_CHECK_LABELS.find(([, pattern]) => pattern.test(subject))?.[0]);
      if (!labels.length || labels.some((label) => !label)) return true;
    }
    labels.forEach((label) => checks.add(label));
    return false;
  }).reduce((text, clause) => text + (text && !/[。！？；]$/.test(text) ? "\n" : "") + clause, "").replace(/；$/, "。");
}

function splitReferenceClauses(value) {
  return String(value || "").split(/(?<=[。！？；])|\n+/).map((part) => part.trim()).filter(Boolean);
}

function renderReferenceChecks(checks) {
  return checks.size
    ? `<p class="reference-checks"><strong>待核事项：</strong>${escapeHTML([...checks].join("、"))}。</p>`
    : "";
}

function referenceTextKey(text) {
  return String(text || "").replace(/[\s。！？；，、,.!?;“”"‘’']/g, "");
}

function renderCityBrief(city, platform, cityName) {
  const groups = globalThis.JobMaterialsCityBrief.getCityBriefGroups(city, platform, {
    city: cityName, province: cityProvince(cityName),
  });
  const checks = new Set();
  const seen = new Set();
  const cards = groups.map(({ title, lines }) => {
    const facts = lines.map((line) => compactReferenceLine(line, checks)).filter((line) => {
      const key = referenceTextKey(line);
      if (!key || seen.has(key)) return false;
      seen.add(key);
      return true;
    });
    return `<section class="city-brief-item">
      <h3>${escapeHTML(title)}</h3>
      ${facts.length ? facts.map((line) => `<p>${referenceSourceText(line)}</p>`).join("") : `<p class="city-brief-empty" aria-label="暂无简要资料">—</p>`}
    </section>`;
  }).join("");
  return `<div class="city-brief-grid">${cards}</div>${renderReferenceChecks(checks)}`;
}

function renderCityArchive(city, title = "原始公报备查", showEmpty = false) {
  const facts = referenceRawFacts([
    ["城市定位", city.cityPosition], ["常住人口", city.population], ["GDP", city.gdp],
    ["经济排名", city.gdpRank], ["人均GDP", city.perCapitaGdp], ["人均可支配收入", city.disposableIncome],
    ["经济和产业特点", city.economy], ["教育资源", city.education], ["医疗资源", city.medical],
    ["区位与交通", city.transport], ["住房价格", city.housingPrice],
  ]);
  const paragraphs = [
    ["城市综合介绍", city.summary], ["医疗竞争情况", city.medicalCompetition],
    ["住房成本对比", city.housingComparison], ["猎头解读", city.attractiveness],
    ...CITY_PRESENTATION_FIELDS.filter(({ key }) => key !== "briefTalkTrack").map(({ key, label }) => [`${label} · 精简原文`, city[key]]),
  ].map(([label, value]) => referencePanel(label, value)).join("");
  return facts || paragraphs || showEmpty
    ? detailFold(title, facts + paragraphs || `<p>尚未录入原始公报或来源，可通过「编辑城市资料」补充。</p>`, { nested: true })
    : "";
}

function renderPlatformReference(section, briefPlatform) {
  const facts = [
    ["医院性质", section.hospitalNature], ["医院等级", section.grade], ["大学属性", section.affiliation],
    ["医院类型", section.hospitalType], ["医院历史", section.history],
    ["院区", section.campuses], ["工作地址", section.address], ["周边交通", section.transit],
    ["城市区位", section.locationPosition], ["高铁/机场通达", section.campusAccess], ["公共交通", section.publicTransit],
    ["医院床位", section.beds], ["床位体量定位", section.bedRank], ["医院职工", section.staff],
    ["医院业务量", section.visits], ["医院绩效", section.performance], ["医院科研教学", section.research],
    ...DEPARTMENT_PROFILE_FIELDS
      .filter((field) => field !== "departmentSummary")
      .map((field) => [DEPARTMENT_PROFILE_LABELS[field], section[field]]),
  ];
  const paragraphs = [
    ["医院概况", section.hospitalSummary], ["医院体量", section.scaleComparison],
    ["平台特点", section.platformAttractiveness], ["科室概况", section.departmentSummary],
  ];
  const checks = new Set();
  const summary = compactReferenceLine(briefPlatform, checks);
  const raw = referenceRawFacts(facts) + paragraphs.map(([label, value]) => referencePanel(label, value)).join("")
    + (referenceTextKey(summary) !== referenceTextKey(briefPlatform) ? referencePanel("精简档案原文", briefPlatform) : "");
  if (!raw) return referencePanel("精简档案", briefPlatform);

  const summaryKey = referenceTextKey(summary);
  const main = [
    ["医院等级", section.grade], ["院区", section.campuses], ["岗位地址", section.address],
    ["科室位置", section.departmentLocation], ["医院床位", section.beds], ["科室床位", section.departmentBeds],
    ["亚专科和特色技术", section.specialties || section.technology],
  ].map(([label, value]) => [label, compactReferenceLine(value, checks)])
    .filter(([, value]) => referenceTextKey(value) && !summaryKey.includes(referenceTextKey(value)));

  const highlights = paragraphs.flatMap(([, value]) => splitReferenceClauses(value))
    .filter((value) => !/https?:\/\/|^来源[:：]|^客户/.test(value));
  // Sources and longer background remain verbatim in the reference archive.
  const network = !summary.includes("医联体") && highlights.find((value) => value.includes("医联体") && !/待|拟建|预计/.test(value));
  const addresses = highlights.filter((value) => /院区(?:地址|位于)/.test(value) && !/待|另核/.test(value));
  const supporting = [...new Set([...addresses, network].filter((value) => value && !summaryKey.includes(referenceTextKey(value))))];
  // Collect stand-alone review items from the stored background, without rendering duplicate prose.
  paragraphs.forEach(([, value]) => compactReferenceLine(value, checks));
  if (!summary && !main.length && !supporting.length) {
    const separateSummary = highlights.find((value) => {
      const text = compactReferenceLine(value, checks);
      return text && text.length <= 160;
    });
    if (separateSummary) supporting.push(separateSummary);
  }

  return referencePanel("精简档案", summary)
    + referenceRawFacts(main)
    + supporting.map((value) => `<p>${referenceSourceText(value)}</p>`).join("")
    + renderReferenceChecks(checks)
    + detailFold("医院与科室原始档案", raw, { nested: true });
}

function renderDetailSections(job, visibleSections) {
  const position = job.sections.position || {};
  return visibleSections.map((key) => {
    const fold = (content, title = SECTION_LABELS[key]) => detailFold(title, content, { id: `section-${key}` });
    if (key === "communication") {
      const version = String(position.communicationVersion || "").trim();
      const items = COMMUNICATION_FIELDS.filter((field) => isNonBlank(position[field.key]));
      return fold(`
        <div class="communication-notice"><strong>仅内部沟通参考</strong><span>情景模板不代表真实沟通结果。请从上方对外输出台复制话术。${version ? `　版本：${escapeHTML(version)}` : ""}</span></div>
        ${items.length ? `<div class="communication-list">${items.map((field) => `<details class="communication-item">
          <summary>${escapeHTML(field.label)}</summary>
          <div class="communication-item-body"><p>${escapeHTML(position[field.key])}</p></div>
        </details>`).join("")}</div>` : `<p class="data-note">微信短版和详版在首屏查看。</p>`}`);
    }
    const section = job.sections[key] || {};
    if (key === "city") {
      return fold(renderCityBrief(section, job.sections.platform, job.city) + renderCityArchive(section), "城市资料");
    }
    if (key === "platform") {
      return fold(renderPlatformReference(section, position.briefPlatform), "医院与科室");
    }
    if (key === "position") {
      const facts = [["招聘人数", section.headcount], ["主要方向", section.direction]];
      const original = [
        ["招聘背景", section.recruitmentBackground], ["岗位定位", section.positionSummary],
      ].map(([label, value]) => referencePanel(label, value)).join("");
      const brief = referencePanel("岗位与协商空间", position.briefTerms);
      return fold(brief + referenceRawFacts(facts) + (brief && original ? detailFold("岗位定位原文", original, { nested: true }) : original));
    }
    if (key === "requirements") {
      const fields = [
        ["专业方向", section.direction], ["学历要求", section.education], ["学位要求", section.degree],
        ["职称要求", section.title], ["年龄范围", section.age], ["执业资质", section.qualifications],
        ["临床经验", section.clinicalExperience], ["管理经验", section.managementExperience],
        ["学科建设", section.disciplineExperience], ["临床技术", section.clinicalSkills],
        ["科研要求", section.research], ["教学要求", section.teaching], ["其他条件", section.other],
      ];
      return fold(`<div class="fact-grid">${fields.map(([label, value]) => factItem(label, value)).join("")}</div>`);
    }
    if (key === "compensation") {
      const text = [section.salaryEmployment, section.developmentSupport].filter(Boolean).join("\n\n");
      return fold(`<p>${escapeHTML(text)}</p>`);
    }
    if (key === "policy") {
      return fold(`<p>${escapeHTML(section.text)}</p>`);
    }
    const settings = state.data.settings;
    return fold(`<p>${escapeHTML(settings.applicationFlow)}</p><div class="contact-panel">${escapeHTML(settings.consultantTitle)}：${escapeHTML(settings.consultantName)}　｜　${escapeHTML(settings.phone)}　｜　微信：${escapeHTML(settings.wechat)}</div>`);
  }).join("");
}

function newestFirst(jobs) {
  return [...jobs].sort((a, b) => String(b.updatedAt || "").localeCompare(String(a.updatedAt || "")));
}

function firstAvailable(jobs, path) {
  for (const job of newestFirst(jobs)) {
    const value = valueAt(job, path);
    if (String(value || "").trim()) return value;
  }
  return "";
}

function relatedJobRows(jobs) {
  if (!jobs.length) return `<div class="empty-state compact"><strong>暂无关联岗位</strong></div>`;
  return newestFirst(jobs).map((job) => `
    <button class="related-job-row" type="button" data-action="view-job" data-id="${escapeHTML(job.id)}">
      <div>
        <strong>${escapeHTML(job.role)}</strong>
        <small>${escapeHTML([job.organization, job.department, job.campus].filter(Boolean).join(" · "))}</small>
      </div>
      <span class="related-job-end"><span class="status-pill ${statusClass(job.status)}">${statusLabel(job.status)}</span><span class="row-link">查看岗位资料 <b>→</b></span></span>
    </button>`).join("");
}

function referenceDetailPage({ backAction, backLabel, actions = "", kicker, title, subtitle, metrics = [], sections = [], relatedTitle, relatedJobs }) {
  const visibleMetrics = metrics.filter(([, value]) => value);
  const visibleSections = sections.filter((section) => section.content);
  page(`
    <div class="detail-toolbar">
      <button class="quiet-button" type="button" data-action="${backAction}">← ${backLabel}</button>
      ${actions ? `<div class="button-row">${actions}</div>` : ""}
    </div>
    <article class="surface reference-document">
      <header class="reference-hero">
        <p class="document-kicker">${escapeHTML(kicker)}</p>
        <h1>${escapeHTML(title)}</h1>
        ${subtitle ? `<p>${escapeHTML(subtitle)}</p>` : ""}
        ${visibleMetrics.length ? `<div class="metric-grid">${visibleMetrics.map(([label, value]) => `<div class="metric-tile"><strong>${escapeHTML(value)}</strong><span>${escapeHTML(label)}</span></div>`).join("")}</div>` : ""}
      </header>
      <div class="reference-content">
        ${visibleSections.map((section, index) => `
          <section class="document-section">
            ${sectionTitle(index + 1, section.title)}
            ${section.content}
          </section>`).join("")}
        <section class="document-section related-section">
          ${sectionTitle(visibleSections.length + 1, relatedTitle)}
          <div class="related-job-list">${relatedJobRows(relatedJobs)}</div>
        </section>
      </div>
    </article>
  `);
}

function insightPanel(label, text) {
  if (!text) return "";
  return `<div class="insight-panel"><span>${escapeHTML(label)}</span><p>${escapeHTML(text)}</p></div>`;
}

function renderCityDetail(city) {
  const canonicalCity = canonicalCityLabel(city);
  const jobs = cityProfileJobs(canonicalCity);
  if (!jobs.length) return renderStandaloneProfile("city", canonicalCity);
  const representative = jobs[0];
  const cityProfile = representative.sections?.city || {};
  const { talkTrack, groups, followups } = globalThis.JobMaterialsCityBrief.getCityConversationProfile(cityProfile, {
    city: canonicalCity, province: cityProvince(canonicalCity),
  });
  const jobId = escapeHTML(representative.id);
  const organizations = [...new Set(jobs.map((job) => job.organization).filter(Boolean))];
  const hospitalLinks = organizations.length ? `
    <div class="reference-link-grid">${organizations.map((organization) => `
      <button class="reference-link-card" type="button" data-action="view-organization" data-id="${escapeHTML(organization)}">
        <span>医院资料</span><strong>${escapeHTML(organization)}</strong><small>查看医院、科室和关联岗位 →</small>
      </button>`).join("")}</div>` : "";

  page(`
    <div class="detail-toolbar city-detail-toolbar">
      <button class="quiet-button" type="button" data-action="go-cities">← 返回城市资料</button>
      <div class="button-row">
        <button class="secondary-button" type="button" data-action="ai-update-city" data-id="${jobId}">AI整理城市资料</button>
        <button class="primary-button" type="button" data-action="edit-city-details" data-id="${jobId}">编辑城市资料</button>
      </div>
    </div>
    <article class="surface reference-document city-conversation">
      <header class="reference-hero city-conversation-hero">
        <p class="document-kicker">城市资料</p><h1>${escapeHTML(canonicalCity)}</h1>
        ${archiveView("city", canonicalCity)}
        <section class="city-talktrack" aria-labelledby="city-talktrack-title">
          <h2 id="city-talktrack-title">3句话极简口播版</h2>
          <ol>${talkTrack.map((line) => `<li>${escapeHTML(line)}</li>`).join("")}</ol>
        </section>
      </header>
      <div class="reference-content">
        <section class="document-section" aria-labelledby="city-profile-title">
          <div class="section-heading-row"><h2 id="city-profile-title">精简沟通档案</h2></div>
          <div class="city-conversation-grid">${groups.map(({ title, lines }) => `<section class="city-brief-item">
            <h3>${escapeHTML(title)}</h3>${lines.length ? lines.map((line) => `<p>${escapeHTML(line)}</p>`).join("") : `<p class="city-brief-empty">待补充可用于沟通的信息。</p>`}
          </section>`).join("")}</div>
          ${followups.length ? `<section class="city-followups" aria-labelledby="city-followups-title"><h3 id="city-followups-title">待跟进核实清单</h3>
            <ul>${followups.map(({ label, action }) => `<li>${label ? `<strong>${escapeHTML(label)}</strong>` : ""}<span>${escapeHTML(action)}</span></li>`).join("")}</ul></section>` : ""}
        </section>
        ${detailFold("相关医院与岗位", `${hospitalLinks}<div class="related-job-list">${relatedJobRows(jobs)}</div>`)}
        ${renderCityArchive(cityProfile, "原始公报与来源备查", true)}
      </div>
    </article>`);
}

function hospitalLocationComparison(organization, field) {
  if (organization !== "宁波市医疗中心李惠利医院") {
    return insightPanel("城市区位", field("locationPosition")) + insightPanel("交通通达", field("campusAccess"));
  }
  const campuses = [
    {
      name: "兴宁院区",
      tag: "成熟主城区",
      address: "鄞州区兴宁路57号",
      station: "宁波站约15—20分钟",
      airport: "机场约25—35分钟",
      copy: "位于传统主城区成熟生活圈，商业、居住和公共服务配套完善。",
    },
    {
      name: "东部院区",
      tag: "东部新城 / 高新区",
      address: "鄞州区江南路1111号",
      station: "宁波站约30—40分钟",
      airport: "机场约35—45分钟",
      copy: "位于城市东向发展轴，邻近东部新城行政商务区及高新区产业人才集聚区。",
    },
  ];
  return `
    <div class="campus-comparison">${campuses.map((campus) => `
      <article class="campus-card">
        <div class="campus-card-head"><strong>${campus.name}</strong><span>${campus.tag}</span></div>
        <p>${campus.copy}</p>
        <div class="campus-facts"><span>${campus.address}</span><span>${campus.station}</span><span>${campus.airport}</span></div>
      </article>`).join("")}</div>
    ${insightPanel("日常通勤", field("publicTransit"))}
    <p class="data-note">交通时间为常规驾车估算，实际时间受出发点、时段和路况影响。</p>`;
}

function hospitalScaleComparison(organization, description) {
  if (organization !== "宁波市医疗中心李惠利医院") {
    return description ? insightPanel("体量定位", description) : "";
  }
  const hospitals = [
    { name: "宁大附属第一医院", beds: "4400张", width: 100 },
    { name: "李惠利医院", beds: "2600张", width: 59, active: true },
    { name: "宁波市第二医院", beds: "2100张", width: 48 },
    { name: "宁大附属人民医院", beds: "1815张", width: 41 },
  ];
  return `
    <div class="scale-comparison">${hospitals.map((hospital) => `
      <div class="scale-row ${hospital.active ? "active" : ""}">
        <div class="scale-label"><strong>${hospital.name}</strong><span>${hospital.beds}</span></div>
        <div class="scale-track"><span style="width:${hospital.width}%"></span></div>
      </div>`).join("")}</div>
    ${description ? `<p class="comparison-copy">${escapeHTML(description)}</p>` : ""}
    <p class="data-note">比较采用各医院公开的核定床位口径；院区合并、扩建和统计时间不同可能影响绝对名次。</p>`;
}

function renderOrganizationDetail(organization) {
  const jobs = state.data.jobs.filter((job) => job.organization === organization);
  if (!jobs.length) return renderStandaloneProfile("organization", organization);
  const field = (name) => firstAvailable(jobs, `sections.platform.${name}`);
  const departmentNames = [...new Set(jobs.map((job) => job.department).filter(Boolean))];
  const hospitalFacts = [
    ["医院性质", field("hospitalNature")], ["医院等级", field("grade")],
    ["医院类型", field("hospitalType")], ["大学属性", field("affiliation")],
    ["历史背景", field("history")], ["院区", field("campuses")],
    ["床位", field("beds")], ["体量定位", field("bedRank")], ["职工人数", field("staff")],
    ["业务量", field("visits")], ["绩效与学科地位", field("performance")],
    ["科研教学平台", field("research")],
  ];
  const departmentLinks = departmentNames.length ? `
    <div class="reference-link-grid">${departmentNames.map((department) => {
      const representative = newestFirst(jobs.filter((job) => job.department === department))[0];
      const count = jobs.filter((job) => job.department === department).length;
      return `<button class="reference-link-card" type="button" data-action="view-department" data-id="${escapeHTML(representative.id)}">
        <span>科室资料</span><strong>${escapeHTML(department)}</strong><small>${count} 条关联岗位 · 点击查看 →</small>
      </button>`;
    }).join("")}</div>` : "";

  referenceDetailPage({
    backAction: "go-organizations",
    backLabel: "返回医院科室",
    actions: `<button class="primary-button" type="button" data-action="new-organization-job" data-id="${escapeHTML(organization)}">＋ 新增该院岗位</button>`,
    kicker: `${firstAvailable(jobs, "city")} · 医院资料`,
    title: organization,
    subtitle: field("hospitalSummary"),
    metrics: [["医院等级", field("grade")], ["核定床位", field("beds")], ["同城体量", organization === "宁波市医疗中心李惠利医院" ? "综合三甲前二" : field("bedRank")], ["院区布局", organization === "宁波市医疗中心李惠利医院" ? "双院区" : field("campuses")]],
    sections: [
      { title: "医院与城市", content: archiveView("organization", organization) },
      { title: "医院概况", content: `<div class="fact-grid">${hospitalFacts.map(([label, value]) => factItem(label, value)).join("")}</div>` },
      { title: "院区区位与交通", content: hospitalLocationComparison(organization, field) },
      { title: "床位体量对比", content: hospitalScaleComparison(organization, field("scaleComparison")) },
      { title: "猎头解读", content: insightPanel("平台吸引力", field("platformAttractiveness")) },
      { title: "科室资料", content: departmentLinks },
    ],
    relatedTitle: "相关岗位",
    relatedJobs: jobs,
  });
}

function renderDepartmentDetail(jobId) {
  const sourceJob = state.data.jobs.find((job) => job.id === jobId);
  if (!sourceJob?.department) return navigate("organizations");
  const jobs = state.data.jobs.filter((job) => job.organization === sourceJob.organization && job.department === sourceJob.department);
  const field = (name) => firstAvailable(jobs, `sections.platform.${name}`);
  const departmentFacts = [
    ["科室名称", sourceJob.department], ["所在院区或位置", field("departmentLocation")],
    ["团队规模", field("team")], ["职称结构", field("titleStructure")],
    ["科室床位", field("departmentBeds")], ["业务量", field("departmentVolume")],
    ["亚专科与方向", field("specialties")], ["特色技术", field("technology")],
    ["学科或专科情况", field("discipline")], ["教学科研基础", field("teaching")],
  ];
  referenceDetailPage({
    backAction: "back-organization",
    backLabel: "返回医院资料",
    kicker: `${sourceJob.organization} · 科室资料`,
    title: sourceJob.department,
    subtitle: field("departmentSummary"),
    metrics: [["团队规模", field("team")], ["科室床位", field("departmentBeds")], ["关联岗位", `${jobs.length} 条`]],
    sections: [
      { title: "科室概况", content: `<div class="fact-grid">${departmentFacts.map(([label, value]) => factItem(label, value)).join("")}</div>` },
      { title: "所属医院", content: `<button class="organization-banner" type="button" data-action="view-organization" data-id="${escapeHTML(sourceJob.organization)}"><span>${escapeHTML(sourceJob.city)}</span><strong>${escapeHTML(sourceJob.organization)}</strong><small>查看完整医院资料 →</small></button>` },
    ],
    relatedTitle: "相关岗位",
    relatedJobs: jobs,
  });
}

function renderCities() {
  const cityGroups = new Map();
  state.data.jobs.forEach((job) => {
    const city = canonicalCityLabel(job.city);
    if (!city) return;
    const jobs = cityGroups.get(city) || [];
    jobs.push(job);
    cityGroups.set(city, jobs);
  });
  for (const { name } of archiveCities()) {
    if (![...cityGroups.keys()].some(key => normalizeCityKey(key) === normalizeCityKey(name))) cityGroups.set(name, []);
  }
  const provinceGroups = new Map();
  [...cityGroups.entries()]
    .sort(([left], [right]) => left.localeCompare(right, "zh-CN"))
    .forEach(([city, jobs]) => {
      const province = cityProvince(city);
      const cities = provinceGroups.get(province) || [];
      cities.push([city, jobs]);
      provinceGroups.set(province, cities);
    });
  page(`
    <div class="page-heading"><div><p class="eyebrow">Cities</p><h1>城市资料</h1><p>城市信息会被同一城市的不同岗位重复调用。</p></div></div>
    ${[...provinceGroups.entries()].map(([province, cities]) => `
      <section class="province-section">
        <div class="province-heading"><div><span>PROVINCE</span><h2>${escapeHTML(province)}</h2></div><small>${cities.length} 个城市 · ${cities.reduce((count, [, jobs]) => count + jobs.length, 0)} 条岗位资料</small></div>
        <div class="summary-grid">
          ${cities.map(([city, jobs]) => `<button class="surface summary-card" type="button" data-action="view-city" data-id="${escapeHTML(city)}"><span>${escapeHTML(province)}</span><strong>${escapeHTML(city)}</strong><small>关联 ${jobs.length} 条岗位资料</small><b>查看城市资料 →</b></button>`).join("")}
        </div>
      </section>`).join("") || `<section class="surface empty-state"><strong>暂无城市资料</strong><p>建立岗位后，城市资料会自动出现在这里。</p></section>`}
  `);
}

function renderOrganizations() {
  const grouped = new Map();
  for (const { name } of archiveHospitals()) grouped.set(name, []);
  state.data.jobs.forEach((job) => {
    if (!grouped.has(job.organization)) grouped.set(job.organization, []);
    grouped.get(job.organization).push(job);
  });
  page(`
    <div class="page-heading"><div><p class="eyebrow">Organizations</p><h1>医院科室</h1><p>查看医院、科室与岗位之间的关联关系。</p></div></div>
    <section class="surface reference-list">
      ${[...grouped.entries()].map(([organization, jobs]) => `<button class="reference-row" type="button" data-action="view-organization" data-id="${escapeHTML(organization)}"><div><strong>${escapeHTML(organization)}</strong><small>${escapeHTML([...new Set(jobs.map((job) => job.department).filter(Boolean))].join("、") || "尚未补充科室")}</small></div><span class="reference-row-end"><span class="status-pill">${jobs.length} 条岗位</span><b>查看 →</b></span></button>`).join("") || `<div class="empty-state"><strong>暂无医院资料</strong><p>建立岗位后，医院和科室会自动汇总。</p></div>`}
    </section>
  `);
}

function renderSettings() {
  const settings = state.data.settings;
  page(`
    <div class="page-heading"><div><p class="eyebrow">Settings</p><h1>个人设置</h1><p>联系人和应聘流程会自动出现在所有岗位资料中。</p></div></div>
    <section class="surface settings-form">
      <div class="surface-header"><strong>顾问信息</strong><span>全局统一使用</span></div>
      <form class="form-body" id="settings-form">
        <p class="settings-note">修改后会同步更新所有岗位资料的“应聘方式”，不需要逐条修改。</p>
        <div class="form-grid">
          ${inputField("consultantName", "顾问姓名", "", settings.consultantName, true)}
          ${inputField("consultantTitle", "身份", "", settings.consultantTitle, true)}
          ${inputField("phone", "联系电话", "", settings.phone)}
          ${inputField("wechat", "微信", "", settings.wechat)}
          <div class="field-group full"><label for="applicationFlow">统一应聘流程</label><textarea class="field-textarea" id="applicationFlow" name="applicationFlow">${escapeHTML(settings.applicationFlow)}</textarea></div>
        </div>
        <div class="button-row" style="margin-top:16px"><button class="primary-button" type="submit">保存个人设置</button></div>
      </form>
    </section>
  `);
}

function plainText(job) {
  return outreachPresentation(job).introduction;
}

async function copyJob(job) {
  const text = plainText(job);
  if (!text) return;
  try {
    await navigator.clipboard.writeText(text);
    showToast("对外岗位介绍已复制");
  } catch {
    showToast("浏览器未允许复制，可使用对外介绍预览或导出 Word");
  }
}

async function copyOutreachScript(job, kind, selection = "") {
  if (!["short", "long", "phone", "afterAdd"].includes(kind)) return;
  const text = selectedOutreachPresentation(job, selection)?.scripts[kind];
  const limit = kind === "short" ? (selection === "" ? 150 : 45) : kind === "long" || kind === "afterAdd" ? 200 : null;
  if (!text || (limit && [...text].length > limit)) return;
  try {
    await navigator.clipboard.writeText(text);
    showToast("已复制当前预览话术");
  } catch {
    showToast("浏览器未允许复制，可选中对外预览文字手动复制");
  }
}

function exportWord(job) {
  const module = globalThis.JobMaterialsOutreach;
  const output = outreachPresentation(job);
  if (!module || !output.introduction) return;
  try {
    const safeTitle = [output.identity.organization, output.identity.role]
      .filter(Boolean).join("_").replace(/[\\/:*?"<>|]/g, "_").slice(0, 96) || "岗位对外介绍";
    const blob = new Blob([module.createDocx(job)], { type: module.DOCX_MIME });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `${safeTitle}.docx`;
    anchor.click();
    setTimeout(() => URL.revokeObjectURL(url), 30_000);
    showToast("对外岗位介绍已导出为 Word");
  } catch {
    showToast("暂无法生成 Word 文件，可使用对外介绍预览");
  }
}

function parseSmartIntake(rawText) {
  const text = String(rawText || "").replace(/\r/g, "").trim();
  const fields = {};
  if (!text) return { fields, count: 0 };

  const clauses = text
    .split(/[\n。；;，,]+/)
    .map((item) => item.trim())
    .filter(Boolean);
  const put = (path, value) => {
    const cleanValue = String(value || "").trim().replace(/^[：:、\s]+|[：:、\s]+$/g, "");
    if (cleanValue) fields[path] = cleanValue;
  };
  const matchingClauses = (keywords) => clauses.filter((clause) => keywords.some((keyword) => clause.includes(keyword)));
  const combineClauses = (keywords) => [...new Set(matchingClauses(keywords))].join("；");
  const firstMatch = (patterns) => {
    for (const pattern of patterns) {
      const match = text.match(pattern);
      if (match?.[1]) return match[1];
    }
    return "";
  };

  const headcount = firstMatch([
    /(?:招聘|引进|拟招|急招|需求|招)\s*[^，。；;\n]{0,30}?(\d+|[一二三四五六七八九十两]+)\s*(?:名|人)/,
    /(?:招聘人数|需求人数|人数)\s*[：:]?\s*(\d+|[一二三四五六七八九十两]+)\s*(?:名|人)?/,
  ]);
  if (headcount) put("sections.position.headcount", `${headcount}人`);

  const direction = firstMatch([
    /(?:招聘|引进|拟招|急招|招)\s*([\u4e00-\u9fa5A-Za-z0-9·]{2,18}?)(?:学科)?带头人/,
    /([\u4e00-\u9fa5A-Za-z0-9·]{2,18}(?:科|学|专业))(?:相关)?方向/,
    /(?:专业方向|专业要求|学科方向)\s*[：:]\s*([^，。；;\n]{2,24})/,
  ]);
  if (direction) {
    put("sections.position.direction", direction);
    put("sections.requirements.direction", direction);
  }

  const background = combineClauses(["发展需要", "学科发展", "新院区", "扩建", "扩科", "岗位空缺", "人才梯队", "退休", "招聘背景", "引进原因"]);
  if (background) put("sections.position.recruitmentBackground", background);
  const positionSummary = combineClauses(["岗位定位", "岗位职责", "主要职责", "负责", "牵头", "担任"]);
  if (positionSummary) put("sections.position.positionSummary", positionSummary);

  let education = firstMatch([
    /((?:博士|硕士)(?:研究生)?(?:及以上|以上)?学历)/,
    /((?:博士|硕士)研究生(?:及以上|以上)?)/,
    /((?:大学)?本科(?:及以上|以上)?学历)/,
    /(大专(?:及以上|以上)?学历)/,
  ]);
  if (education && !education.includes("学历")) education += "学历";
  const studyMode = firstMatch([
    /((?:接受|可接受)(?:在职|非全日制))/,
    /((?:在职|非全日制)(?:也可|均可|可以|可接受|可))/,
    /((?:在职|非全日制))(?=(?:博士|硕士)研究生)/,
    /(不限全日制)/,
    /(全日制)/,
  ]);
  if (education && studyMode) education = `${education}，${studyMode}`;
  put("sections.requirements.education", education);

  let degree = firstMatch([
    /((?:博士|硕士|学士)(?:及以上|以上)?学位)/,
    /学位(?:要求)?\s*[：:]\s*([^，。；;\n]{2,16})/,
  ]);
  if (!degree && education) {
    const level = education.match(/(博士|硕士)/)?.[1];
    if (level) degree = level === "博士" ? "博士学位" : `${level}${education.includes("及以上") || education.includes("以上") ? "及以上" : ""}学位`;
  }
  put("sections.requirements.degree", degree);
  put("sections.requirements.title", firstMatch([
    /((?:主任医师|副主任医师|主治医师|正高级|副高级|高级)(?:职称)?(?:及以上|以上|优先)?)/,
    /职称(?:要求)?\s*[：:]\s*([^，。；;\n]{2,18})/,
  ]));
  put("sections.requirements.age", firstMatch([
    /(\d{2}\s*(?:周?岁)?(?:及以下|以下|以内|左右))/,
    /年龄(?:要求)?\s*[：:]?\s*([^，。；;\n]{2,18})/,
  ]));

  const requirementRules = [
    ["sections.requirements.qualifications", ["执业医师", "医师资格", "资格证", "执业资格", "规培证", "住院医师规范化培训"]],
    ["sections.requirements.clinicalExperience", ["临床经验", "临床工作", "临床和", "三甲医院工作", "三级医院工作"]],
    ["sections.requirements.managementExperience", ["科室管理", "医院管理", "团队管理", "管理经验"]],
    ["sections.requirements.disciplineExperience", ["学科建设", "团队建设", "人才梯队", "专科建设"]],
    ["sections.requirements.clinicalSkills", ["临床技术", "技术专长", "手术能力", "熟练掌握", "擅长"]],
    ["sections.requirements.teaching", ["教学", "带教", "博士生导师", "硕士生导师", "博导", "硕导"]],
  ];
  requirementRules.forEach(([path, keywords]) => put(path, combineClauses(keywords)));
  const researchRequirement = matchingClauses(["科研", "课题", "基金", "论文", "科研成果"])
    .filter((clause) => !/(科研经费|启动经费|科研平台|资源支持)/.test(clause))
    .join("；");
  put("sections.requirements.research", researchRequirement);

  const otherParts = [combineClauses(["其他要求", "其他条件", "特别优秀", "优先考虑"]), !education ? studyMode : ""].filter(Boolean);
  const other = [...new Set(otherParts)].join("；");
  if (other) put("sections.requirements.other", other);

  const salaryEmployment = combineClauses(["年薪", "月薪", "薪酬", "工资", "待遇", "绩效", "事业编", "编制", "聘用", "合同制"]);
  if (salaryEmployment) put("sections.compensation.salaryEmployment", salaryEmployment);
  const developmentSupport = combineClauses(["科研经费", "启动经费", "团队配置", "团队支持", "科研平台", "发展平台", "晋升", "职称评聘"]);
  if (developmentSupport) put("sections.compensation.developmentSupport", developmentSupport);
  const policy = combineClauses(["安家费", "人才补贴", "生活补贴", "购房补贴", "住房", "落户", "子女入学", "子女教育", "配偶安置", "人才政策"]);
  if (policy) put("sections.policy.text", policy);

  return { fields, count: Object.keys(fields).length };
}

function mergeMissing(target, source) {
  Object.entries(source).forEach(([key, value]) => {
    if (value && typeof value === "object") {
      if (!target[key]) target[key] = {};
      mergeMissing(target[key], value);
    } else if (!target[key] && value) {
      target[key] = value;
    }
  });
}

const AI_WECHAT_SHORT_LIMIT = 150;
const AI_WECHAT_LIMIT = 200;
const WECHAT_FIELD_LIMITS = Object.freeze({
  communicationWechatShort: AI_WECHAT_SHORT_LIMIT,
  communicationWechatLong: AI_WECHAT_LIMIT,
  communicationWechatAfterAdd: AI_WECHAT_LIMIT,
});
const AI_CITY_FIELDS = Object.freeze({
  briefTalkTrack: "3句话极简口播版：恰好三行，每行一句自然短句。依次讲区位通勤、生活氛围、回到具体医院科室与家庭落地；不用链接、数字或统计",
  briefCommute: "区位与通勤：只留已核实的跨城联系、交通方式或市内通勤要点；具体时长写明已核实的起终点及口径",
  briefMedical: "本地医疗生态位：主要医疗平台和有依据的就医流向；区分全市概况和某家医院的条件",
  briefFamily: "安家与子女教育：已核实的教育资源、入学和安居信息；政策注明适用时点",
  briefCost: "生活成本与节奏：只留会影响生活选择的事实，价格注明时点和口径",
  briefSettlement: "配偶发展与城市印象：保留已有依据的产业、就业与定居考虑，区分事实与观察",
});
const AI_UPDATE_FIELDS = Object.freeze({
  position: Object.freeze({
    briefSummary: "一句话定性：招聘方向、角色、最重要的明确要求",
    briefHighlights: "核心亮点：已核实的机会和平台优势，内部背景只留在简报",
    briefAudience: "适合挖谁：建议的目标候选人画像，不是新增筛选门槛",
    briefVerification: "沟通与核实重点：明确可协商项；待院方核实的院区、待遇、聘用、编制、资源和存疑术语",
    briefPlatform: "平台精简档案：医院与科室已核实的床位口径、院区、特色或医联体，区分医院与科室数据",
    briefTerms: "岗位精简档案：实际角色、岗位工作和已确认的协商空间，不替代原需求",
    briefSources: "核验与溯源：仅列输入中有依据的来源、日期及未核实事项",
    communicationWechatShort: "微信破冰短版：不超过150字，一段纯文本，可供顾问核对后发送",
    communicationWechatLong: "微信详版：不超过200字，一段纯文本，侧重已核实的平台背景和建科空间",
    communicationWechatAfterAdd: "加上微信后 · 首次沟通与征得推荐同意：不超过200字。介绍已获准对外的岗位，了解当前专业与意向，明确询问是否同意推荐；不预设已取得同意，不虚构资历或承诺，不附私密联系方式",
  }),
  city: AI_CITY_FIELDS,
});

const AI_CITY_BRIEF_RULES = `先读已有城市资料；如本次获得联网查证授权，优先查官方统计公报、政府区位介绍、交通与当期政策的原始来源，核对适用范围、数据年份、来源标题、链接和查阅日期。不能核实就列跟进动作，不编造数字、网址、时长、房价或政策。不把某家医院、科室或院区的情况当成全城事实。
先写三句能直接对医生说的话：第一句讲区位与通勤，第二句讲生活氛围，第三句把话题拉回具体医院、科室和家庭落地。恰好三行，每行一句，用定性表述，不放数字、链接或公报语句。缺少某项事实时，可以用下一步核对的安排句。
再写精简沟通档案，只留沟通与核查有用的事实，同一提醒归并到一个最相关字段。每个待核项另起一行，写成「跟进：动词＋对象＋怎么查」，例如「跟进：按实际工作院区和居住地核对通勤路线」；避免反复写“待确认”“不承诺”。
详细统计、政府原文、来源链接、日期和数据口径归「原始公报与来源备查」，不搬进简报 JSON，也不覆盖原字段。有新核实的原始材料时，核对后通过现有城市编辑栏补充；保留历史数据和链接。`;

function buildAiUpdatePrompt(mode) {
  if (mode === "city") return `你是一位中国医疗健康猎头顾问。请将本次有权读取和核实的城市资料整理为医生沟通简稿。

${AI_CITY_BRIEF_RULES}

只返回以下格式的 JSON，不加 Markdown 或说明。每个值是字符串，三句之间用换行，没有依据的字段用空字符串。以下值是字段说明，不是答案。

${JSON.stringify({ city: AI_CITY_FIELDS }, null, 2)}

【已授权城市资料】
（补充城市、现有公开资料及原始来源；仅提供获准处理的内容。）`;

  return `你是一位经验丰富的中国医疗健康猎头顾问，熟悉公立医院高层次人才引进及医生沟通。请只根据我随后粘贴的本岗位已授权资料，为顾问生成一份实战简报。

1. 表达短、专业、有交流感，像岗前对齐。简报用四个短要点写清招什么人、卖点与机会、建议找谁、沟通排雷；择要提炼医院与科室档案（床位口径、院区、特色、医联体）和岗位协商空间。不要堆公报或年鉴数字，原始资料由平台原样保留。
2. 微信短版不超过${AI_WECHAT_SHORT_LIMIT}字，详版和加上微信后首次沟通均不超过${AI_WECHAT_LIMIT}字。三版各写一段能直接复制的纯文本；详版侧重已核实的平台背景和建科空间。加上微信后首次沟通须自然介绍岗位、了解候选人意向并明确征询推荐同意，不把微信通过、收悉或沉默视为同意。只写已核实并获准对外的信息；勿写内部评价、隐私、保密客户院名等限制披露内容。不作未经确认的待遇、职务或资源承诺。无法确定信息是否允许外发就省略；无足够信息则留空。
3. 城市资料可能在同城共享。${AI_CITY_BRIEF_RULES}
4. 以最新明确需求为准，区分硬条件、优先项、参考项和待核实项。写明「可协商」但不保证放宽，不把推荐画像或历史口径变成门槛。未证实的院区、术语、资质、待遇、聘用、编制和资源只归入内部待核项或溯源。严禁编造金额、时长、政策、网址和承诺。
5. 只返回下面格式的 JSON 对象，不加 Markdown 或说明；每个值是字符串，没有依据用空字符串，勿新增字段。下列字段值是说明，不是可复制答案。

${JSON.stringify(AI_UPDATE_FIELDS, null, 2)}

【本岗位已授权资料】
（在此补充医院、科室、岗位、最新已确认条件、城市资料和来源；请仅提供本次可供所选工具处理的信息。）`;
}

function parseAiUpdateDraft(rawText, mode) {
  let text = String(rawText || "").trim();
  if (!text) throw new Error("请先粘贴 AI 返回的 JSON 草稿。");
  if (text.length > 40000) throw new Error("草稿过长，请让 AI 仅输出要求的精简字段。");
  const fenced = text.match(/^```(?:json)?\s*([\s\S]*?)\s*```$/i);
  if (fenced) text = fenced[1];
  let parsed;
  try {
    parsed = JSON.parse(text);
  } catch {
    throw new Error("无法读取草稿，请粘贴完整的 JSON 对象。");
  }
  const acceptedFields = mode === "city" ? { city: AI_CITY_FIELDS } : AI_UPDATE_FIELDS;
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)
    || Object.keys(parsed).some((section) => !Object.hasOwn(acceptedFields, section))) {
    throw new Error(mode === "city" ? "城市草稿仅支持 city 字段，请按城市提示词重新生成。" : "草稿仅支持 position 和 city 两组字段，请按提示词重新生成。");
  }

  const draft = { position: {}, city: {} };
  for (const [section, group] of Object.entries(parsed)) {
    if (!group || typeof group !== "object" || Array.isArray(group)
      || Object.keys(group).some((field) => !Object.hasOwn(acceptedFields[section], field))) {
      throw new Error("草稿包含无法导入的字段，原资料未修改；请按提示词重新生成。");
    }
    for (const [field, value] of Object.entries(group)) {
      if (typeof value !== "string") throw new Error("每个草稿字段须为文字；没有资料时请用空字符串。");
      const clean = value.trim();
      if (!clean) continue;
      const limit = WECHAT_FIELD_LIMITS[field];
      if (limit && Array.from(clean).length > limit) {
        const label = WECHAT_FIELDS.find((item) => item.key === field)?.label || "微信话术";
        throw new Error(`${label}超过 ${limit} 字，请缩短后再导入。`);
      }
      if (field === "briefTalkTrack" && !globalThis.JobMaterialsCityBrief.validateCityTalkTrack(clean)) {
        throw new Error("城市口播请填写三行，每行一句，去掉数字、统计和网址。");
      }
      draft[section][field] = clean;
    }
  }
  if (!Object.keys(draft.position).length && !Object.keys(draft.city).length) {
    throw new Error("草稿没有可导入的文字。");
  }
  return draft;
}

function createAiUpdateWorkingJob(job, draft, includeCity) {
  const updates = [["position", draft.position]];
  if (includeCity) updates.push(["city", draft.city]);
  if (!updates.some(([, fields]) => Object.keys(fields).length)) {
    throw new Error("草稿只有城市精简内容。如需导入，请勾选同城共享资料选项。");
  }
  const workingJob = clone(job);
  for (const [section, fields] of updates) {
    for (const [field, value] of Object.entries(fields)) setAt(workingJob, `sections.${section}.${field}`, value);
  }
  return workingJob;
}

function openAiUpdate(job, mode = "job") {
  const cityOnly = mode === "city";
  const previous = document.getElementById("ai-update-dialog");
  if (previous?.open) return;
  previous?.remove();
  const dialog = document.createElement("dialog");
  dialog.id = "ai-update-dialog";
  dialog.className = "smart-intake-dialog ai-update-dialog";
  dialog.dataset.jobId = job.id;
  dialog.dataset.mode = mode;
  dialog.setAttribute("aria-labelledby", "ai-update-title");
  dialog.innerHTML = `
    <div class="dialog-header">
      <div><h2 id="ai-update-title">${cityOnly ? "城市资料 AI 整理" : "AI 更新"}</h2><p class="dialog-intro">${cityOnly ? escapeHTML(canonicalCityLabel(job.city)) : `${escapeHTML(job.organization)} · ${escapeHTML(job.role)}`}</p></div>
      <button class="dialog-close" type="button" data-action="close-ai-update" aria-label="关闭">×</button>
    </div>
    <div class="dialog-body">
      <p class="dialog-intro">${cityOnly ? "复制城市提示词，在 Codex 或获准使用的 AI 中核实资料，再粘贴城市 JSON。只回填口播与精简档案；保存后同城岗位共用，原始公报和来源不受影响。" : "复制通用提示词，在 Codex 或获准使用的 AI 中补充经授权的资料，再将返回的 JSON 粘贴到这里。提示词不会附带本岗位的真实内容。"}</p>
      <button class="secondary-button" type="button" data-action="copy-ai-update-prompt">复制 AI 提示词</button>
      <details class="ai-update-prompt"><summary>查看完整提示词</summary>
        <textarea id="ai-update-prompt" rows="5" readonly aria-label="AI 更新提示词">${escapeHTML(buildAiUpdatePrompt(mode))}</textarea>
      </details>
      <label for="ai-update-result">AI 返回的 JSON 草稿</label>
      <textarea id="ai-update-result" rows="5" placeholder="在这里粘贴 AI 返回的 JSON" spellcheck="false"></textarea>
      ${cityOnly ? "" : `<label class="ai-update-city-option"><input id="ai-update-include-city" type="checkbox" disabled> 同时导入城市精简资料（保存后同城岗位共用）</label>`}
      <p class="dialog-intro" id="ai-update-feedback" role="status" aria-live="polite">导入只进入编辑草稿，核对后再保存。</p>
    </div>
    <div class="dialog-actions">
      ${cityOnly ? "" : `<button class="quiet-button" type="button" data-action="ai-update-fill-framework">补齐原资料框架</button>`}
      <button class="primary-button" type="button" data-action="apply-ai-update">载入草稿去检查</button>
    </div>`;
  const result = dialog.querySelector("#ai-update-result");
  const includeCity = dialog.querySelector("#ai-update-include-city");
  result.addEventListener("input", () => {
    if (includeCity) {
      let hasCity = false;
      try {
        hasCity = Object.keys(parseAiUpdateDraft(result.value, mode).city).length > 0;
      } catch {
        // Invalid or incomplete JSON is reported when the user chooses to import it.
      }
      includeCity.disabled = !hasCity;
      if (!hasCity) includeCity.checked = false;
    }
    setAiUpdateFeedback(dialog, "导入只进入编辑草稿，核对后再保存。");
  });
  dialog.addEventListener("close", () => dialog.remove(), { once: true });
  document.getElementById("app-main").appendChild(dialog);
  dialog.showModal();
}

function setAiUpdateFeedback(dialog, message) {
  dialog.querySelector("#ai-update-feedback").textContent = message;
}

async function copyAiUpdatePrompt(dialog) {
  const textarea = dialog.querySelector("#ai-update-prompt");
  try {
    await navigator.clipboard.writeText(textarea.value);
    setAiUpdateFeedback(dialog, "通用提示词已复制。");
  } catch {
    textarea.closest("details").open = true;
    textarea.focus();
    textarea.select();
    setAiUpdateFeedback(dialog, "已选中完整提示词，请手动复制。");
  }
}

document.addEventListener("click", (event) => {
  const actionButton = event.target.closest("[data-action]");
  if (actionButton?.dataset.action === "reload-app") return location.reload();
  if (actionButton?.dataset.action === "logout") return void logout();
  if (!activeWorkspace?.ready) return;
  const routeButton = event.target.closest("[data-route]");
  if (routeButton) return navigate(routeButton.dataset.route);

  const anchor = event.target.closest("[data-anchor]");
  if (anchor) {
    event.preventDefault();
    const target = document.getElementById(anchor.dataset.anchor);
    if (target?.tagName === "DETAILS") target.open = true;
    target?.scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }

  if (!actionButton) return;
  const { action, id, section } = actionButton.dataset;

  if (action?.startsWith("directory-")) return handleMaterialsDirectoryAction(action, id, actionButton);
  if (action === "outreach-tab") return globalThis.JobMaterialsDetailView?.selectScriptTab(actionButton);
  if (action === "new-job") return navigate("new");
  if (action === "import-source-job") {
    const sourceJob = state.sourceJobs.find((job) => job.id === id);
    if (!sourceJob) return;
    state.workingJob = buildImportedJob(sourceJob);
    state.editorSection = "city";
    showToast("已带入岗位运营基础信息，并生成待检查的资料草稿");
    return navigate(`edit/${id}`);
  }
  if (action === "new-organization-job") return navigate(`new/${encodeURIComponent(id)}`);
  if (action === "go-jobs") return navigate("jobs");
  if (action === "go-cities") return navigate("cities");
  if (action === "go-organizations") return navigate("organizations");
  if (action === "view-job") return navigate(`job/${id}`);
  if (action === "view-city") return navigate(`city/${encodeURIComponent(id)}`);
  if (action === "edit-city-details") {
    const job = state.data.jobs.find((item) => item.id === id);
    if (!job) return;
    state.workingJob = clone(job);
    state.editorSection = "city";
    state.cityEditorReturnRoute = `city/${encodeURIComponent(canonicalCityLabel(job.city))}`;
    return navigate(`edit/${job.id}`);
  }
  if (action === "view-organization") return navigate(`organization/${encodeURIComponent(id)}`);
  if (action === "view-department") return navigate(`department/${encodeURIComponent(id)}`);
  if (action === "back-organization") {
    const sourceJob = state.data.jobs.find((job) => job.id === parseRoute().id);
    return navigate(sourceJob ? `organization/${encodeURIComponent(sourceJob.organization)}` : "organizations");
  }
  if (action === "edit-job") return navigate(`edit/${id}`);
  if (action === "edit-job-inline") {
    const job = state.data.jobs.find((item) => item.id === id);
    if (!job || parseRoute().id !== id) return;
    state.workingJob = clone(job);
    state.editorSection = "communication";
    state.inlineEditorJobId = id;
    renderJobDetail(id, true);
    return document.getElementById("inline-job-editor")?.scrollIntoView?.({ block: "start" });
  }
  if (action === "archive-job") {
    const job = state.data.jobs.find((item) => item.id === id);
    if (!job || !window.confirm("确认停止本岗寻访并归档？工作台会将本岗设为暂停，岗位资料和历史仍保留。")) return;
    job.archivedFromStatus = job.status;
    job.status = "archived";
    job.updatedAt = today();
    saveData();
    showToast("岗位已停止招聘并移入归档");
    return renderJobDetail(id);
  }
  if (action === "restore-job") {
    const job = state.data.jobs.find((item) => item.id === id);
    if (!job) return;
    job.status = job.archivedFromStatus === "draft" ? "draft" : "saved";
    delete job.archivedFromStatus;
    job.updatedAt = today();
    saveData();
    showToast("岗位已恢复招聘");
    return renderJobDetail(id);
  }
  if (action === "go-settings") return navigate("settings");
  if (action === "open-smart-intake") {
    const dialog = document.getElementById("smart-intake-dialog");
    if (!dialog) return;
    dialog.showModal();
    requestAnimationFrame(() => document.getElementById("smart-intake-text")?.focus());
    return;
  }
  if (action === "close-smart-intake") {
    document.getElementById("smart-intake-dialog")?.close();
    return;
  }
  if (action === "apply-smart-intake") {
    const textarea = document.getElementById("smart-intake-text");
    const text = textarea?.value.trim() || "";
    if (!text) {
      showToast("请先粘贴客户发来的岗位需求");
      textarea?.focus();
      return;
    }
    const result = parseSmartIntake(text);
    Object.entries(result.fields).forEach(([path, value]) => setAt(state.workingJob, path, value));
    state.workingJob.sourceBrief = text;
    document.getElementById("smart-intake-dialog")?.close();
    state.editorSection = "requirements";
    renderEditor();
    showToast(result.count ? `已识别并填入 ${result.count} 个字段，请检查确认` : "已保留客户原文，暂未识别到明确字段");
    return;
  }
  if (action === "cancel-edit") {
    const existing = state.data.jobs.some((job) => job.id === state.workingJob?.id);
    const returnRoute = state.cityEditorReturnRoute;
    state.workingJob = null;
    state.cityEditorReturnRoute = "";
    state.inlineEditorJobId = "";
    if (returnRoute) return navigate(returnRoute);
    return navigate(existing ? `job/${id || parseRoute().id}` : "jobs");
  }
  if (action === "editor-section") {
    state.editorSection = section;
    return renderEditor();
  }
  if (action === "previous-section") {
    const index = SECTION_ORDER.indexOf(state.editorSection);
    if (index > 0) state.editorSection = SECTION_ORDER[index - 1];
    return renderEditor();
  }
  if (action === "next-section") {
    const index = SECTION_ORDER.indexOf(state.editorSection);
    if (index === SECTION_ORDER.length - 1) return saveWorkingJob();
    state.editorSection = SECTION_ORDER[index + 1];
    return renderEditor();
  }
  if (action === "save-job") return saveWorkingJob();
  if (action === "clear-section") {
    if (state.editorSection === "platform") {
      showToast("医院与科室资料会被关联岗位共用，请逐项修改或清空");
      return;
    }
    clearJobSection(state.workingJob, state.editorSection);
    return renderEditor();
  }
  if (action === "blank-draft") {
    const base = readNewJobForm();
    if (!base) return;
    state.workingJob = { ...base, id: makeId(base), status: "draft", updatedAt: today(), sections: buildNewJobSections(base, false) };
    state.editorSection = "city";
    return navigate("edit/new");
  }
  if (["copy-facts", "facts-docx", "facts-markdown"].includes(action)) return outputArchive(action, section, id);
  if (action === "copy-job") {
    const job = state.data.jobs.find((item) => item.id === id);
    if (job) copyJob(job);
    return;
  }
  if (action === "copy-outreach-script") {
    const job = state.data.jobs.find((item) => item.id === id);
    const stage = actionButton.closest("[data-outreach-job]");
    if (job && stage?.dataset.outreachJob === id) {
      const selection = stage.querySelector("[data-outreach-expert]")?.value || "";
      void copyOutreachScript(job, actionButton.dataset.script, selection);
    }
    return;
  }
  if (action === "export-word") {
    const job = state.data.jobs.find((item) => item.id === id);
    if (job) exportWord(job);
    return;
  }
  if (action === "ai-update" || action === "ai-update-city") {
    const job = state.data.jobs.find((item) => item.id === id);
    if (job) openAiUpdate(job, action === "ai-update-city" ? "city" : "job");
    return;
  }
  if (action === "close-ai-update") return actionButton.closest("dialog")?.close();
  if (action === "copy-ai-update-prompt") {
    const dialog = actionButton.closest("dialog");
    if (dialog) void copyAiUpdatePrompt(dialog);
    return;
  }
  if (action === "apply-ai-update" || action === "ai-update-fill-framework") {
    const dialog = actionButton.closest("dialog");
    const job = dialog && state.data.jobs.find((item) => item.id === dialog.dataset.jobId);
    if (!job) return;
    const cityOnly = dialog.dataset.mode === "city";
    if (action === "ai-update-fill-framework") {
      if (cityOnly) return;
      state.workingJob = clone(job);
      state.workingJob.sections ||= {};
      mergeMissing(state.workingJob.sections, createCollectedSections(job));
      state.editorSection = "city";
      showToast("已补齐空白资料框架，请检查后保存");
    } else {
      try {
        const rawResult = dialog.querySelector("#ai-update-result");
        const includeCity = dialog.querySelector("#ai-update-include-city");
        const draft = parseAiUpdateDraft(rawResult.value, dialog.dataset.mode);
        state.workingJob = createAiUpdateWorkingJob(job, draft, cityOnly || (!includeCity?.disabled && includeCity?.checked));
        state.editorSection = Object.keys(draft.position).length ? "position" : "city";
        if (cityOnly) state.cityEditorReturnRoute = `city/${encodeURIComponent(canonicalCityLabel(job.city))}`;
        showToast("已载入草稿，请按栏核对再保存");
      } catch (error) {
        setAiUpdateFeedback(dialog, error.message);
        return;
      }
    }
    dialog.close();
    if (!cityOnly && parseRoute().name === "job" && parseRoute().id === job.id) {
      state.inlineEditorJobId = job.id;
      renderJobDetail(job.id, true);
      return document.getElementById("inline-job-editor")?.scrollIntoView?.({ block: "start" });
    }
    return navigate(`edit/${job.id}`);
  }
});

document.addEventListener("keydown", (event) => {
  if (!activeWorkspace?.ready || !["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
  const tab = event.target.closest?.('[data-action="outreach-tab"]');
  if (!tab) return;
  event.preventDefault();
  globalThis.JobMaterialsDetailView?.selectScriptTab(tab, event.key);
});

document.addEventListener("input", (event) => {
  if (!activeWorkspace?.ready) return;
  if (event.target.matches("[data-field]") && state.workingJob) {
    setAt(state.workingJob, event.target.dataset.field, event.target.value);
  }
  if (event.target.id === "job-search") {
    state.search = event.target.value;
    clearTimeout(window.__jobSearchTimer);
    window.__jobSearchTimer = setTimeout(renderRoute, 120);
  }
});

document.addEventListener("change", (event) => {
  if (!activeWorkspace?.ready) return;
  if (event.target.matches?.("[data-outreach-expert]")) {
    const select = event.target;
    const stage = select.closest("[data-outreach-job]");
    const job = stage && state.data.jobs.find((item) => item.id === stage.dataset.outreachJob);
    if (!job) return;
    const output = selectedOutreachPresentation(job, select.value);
    if (!output) {
      select.value = "";
      globalThis.JobMaterialsDetailView?.updateScriptControls?.(stage, job, outreachPresentation(job));
      return;
    }
    globalThis.JobMaterialsDetailView?.updateScriptControls?.(stage, job, output);
    return;
  }
  if (event.target.id === "city-filter") {
    state.cityFilter = event.target.value;
    renderJobs();
  }
  if (event.target.id === "status-filter") {
    state.statusFilter = event.target.value;
    renderJobs();
  }
});

document.addEventListener("submit", (event) => {
  if (!activeWorkspace?.ready) return;
  if (event.target.id === "new-job-form") {
    event.preventDefault();
    const base = readNewJobForm();
    if (base) startCollection(base);
  }
  if (event.target.id === "settings-form") {
    event.preventDefault();
    const data = new FormData(event.target);
    state.data.settings = {
      consultantName: String(data.get("consultantName") || "").trim(),
      consultantTitle: String(data.get("consultantTitle") || "").trim(),
      phone: String(data.get("phone") || "").trim(),
      wechat: String(data.get("wechat") || "").trim(),
      applicationFlow: String(data.get("applicationFlow") || "").trim(),
    };
    saveData();
    document.getElementById("header-consultant-name").textContent = state.data.settings.consultantName;
    showToast("个人设置已更新，正在保存到云端");
  }
});

document.getElementById("mobile-menu").addEventListener("click", (event) => {
  const open = document.getElementById("app-sidebar").classList.toggle("open");
  event.currentTarget.setAttribute("aria-expanded", String(open));
});

window.addEventListener("hashchange", renderRoute);
window.addEventListener("storage", (event) => {
  const helper = materialsDirectoryHelper();
  if (!helper || !activeWorkspace?.ready) return;
  const { userId } = activeWorkspace;
  if (event.key === null || event.key === helper.preferencesStorageKey(userId)) readMaterialsDirectoryPreferences();
  else if (event.key !== helper.focusScopeStorageKey(userId)) return;
  // Match the other tab's visible directory without closing an active editor.
  refreshMaterialsDirectory();
});
// Account changes in another tab and page restoration must not resurrect old drafts.
window.materialsCloud?.watchAccount?.((userId) => {
  if (!activeWorkspace || activeWorkspace.userId === userId) return;
  resetWorkspace();
  clearLegacyWorkspaceCache();
  location.replace(userId ? "./index.html" : "./login.html");
});
window.addEventListener("pagehide", (event) => { if (event.persisted) resetWorkspace(); });
window.addEventListener("pageshow", (event) => { if (event.persisted) void bootstrapApp(); });
bootstrapApp();
