/* The Next workbench and the static materials site read the same browser-only directory preferences. */
(function exposeDirectoryFocus(root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.DxyDirectoryFocus = api;
})(globalThis, function createDirectoryFocus() {
  "use strict";

  // Blinded membership only. Account-specific default matches require all three
  // anchors from an authenticated owner-scoped jobs read; no real names or IDs
  // are included in static distribution.
  const BUILT_IN_DAILY_FOCUS = Object.freeze({
    anchorFingerprints: Object.freeze([
      "0aa8b3606086d625e106340429c99b8bda7451471c617de83977b999384367e2",
      "edeaabd58489a93895e95c078bb4a13558fb8261627205bda67d4170e7d0d428",
      "fcf3dd48144b2c47aa512f5bc5bf8ee14ec1e429d3b3a036e4ddb2f73827862a",
    ]),
    hospitalTags: Object.freeze([
      "019ae6b985874ca9634d81ee82a709e50490f18d4570e652a854edd1e3310a2d",
      "0bc4774b0394113e6366dbe14764e89bcb93cb41bdeca0cd9143011a454f9c2c",
      "1102e99c6da2bbf0b83ca36450216c291098b03cf46a83627a1b3aaee0b26a06",
      "204924d6fe4568c6f76ffba613d51a253ce972c91ee705f4dd4e506c6f080bdb",
      "58074147d9fa334ff7388df88fa3494e883042dd227ef1c8d0facc7b6d461e2d",
      "60928c787b2b6e75f279146b5db353e3b63cafb91a84ae389b8a52b3513be4f4",
      "7fceeba2c5c3e311145102d53dc7296c68cc34759e49a8a210d071249405cb8d",
      "b1c953d9d054acb3b6b970754bcb6b52179efe9783d9e054456f29272c633b55",
      "c9833a9a4f37a8b45893f76bffc06d7f8767f298cfcbea9abbcc7f050235c431",
      "cec3a79680883edd9b06560b446c8f223d90af4388fd9835e60cbb3d1b1278a1",
      "ded24a84789f706693af3d7d5b8ea866b37f9661eb1194f96a45c2ed27a81acf",
    ]),
  });

  const V4_ID = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  const hex = (bytes) => Array.from(new Uint8Array(bytes), (byte) => byte.toString(16).padStart(2, "0")).join("");
  const encode = (text) => new TextEncoder().encode(text);
  const hospitalKey = (name) => typeof name === "string" ? name.normalize("NFKC").replace(/\s+/gu, "") : "";

  /** Determine defaults from an already authenticated workbench snapshot, with no browser setup or new read. */
  async function resolveBuiltInDailyFocus(
    ownedJobs,
    policy = BUILT_IN_DAILY_FOCUS,
    subtle = globalThis.crypto?.subtle,
  ) {
    if (!subtle) return null;
    try {
      return await matchOwnedFocus(ownedJobs, policy, subtle);
    } catch {
      // No secure context or crypto failure must not widen the view to the full library.
      return null;
    }
  }

  async function matchOwnedFocus(
    ownedJobs, policy, subtle,
  ) {
    const expected = new Set(policy.anchorFingerprints);
    const hospitalTags = new Set(policy.hospitalTags);
    if (expected.size !== 3 || policy.anchorFingerprints.length !== 3 || !hospitalTags.size) return null;
    const ids = [...new Set(ownedJobs.map(({ id }) => id.toLowerCase()).filter((id) => V4_ID.test(id)))];
    if (ids.length < expected.size) return null;
    const found = [];
    // Closed or paused jobs can still be anchors. Only eligible current jobs
    // below can contribute actual capsules.
    for (let offset = 0; offset < ids.length && found.length < expected.size; offset += 64) {
      await Promise.all(ids.slice(offset, offset + 64).map(async (id) => {
        const fingerprint = hex(await subtle.digest("SHA-256", encode(`dxy-focus-anchor:v1\0${id}`)));
        if (expected.has(fingerprint)) found.push(id);
      }));
    }
    if (found.length !== expected.size) return null;
    const key = await subtle.digest("SHA-256", encode(`dxy-focus-key:v1\0${found.sort().join("\0")}`));
    const signer = await subtle.importKey("raw", key, { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
    const byHospital = new Map();
    for (const { id, hospital, status, requirementVersion } of ownedJobs) {
      const name = hospitalKey(hospital);
      if (!name || (status !== "招聘中" && status !== "储备")) continue;
      let scope = byHospital.get(name);
      if (!scope) {
        scope = { label: hospital.trim(), jobs: [] };
        byHospital.set(name, scope);
      }
      scope.jobs.push({ jobId: id, requirementVersion });
    }
    const projects = await Promise.all([...byHospital].map(async ([name, project]) => {
      const tag = hex(await subtle.sign("HMAC", signer, encode(`dxy-focus-hospital:v1\0${name}`)));
      return hospitalTags.has(tag) ? project : null;
    }));
    return projects.filter((project) => project !== null);
  }

  const DEFAULT_DIRECTORY_PREFERENCES = Object.freeze({
    mode: "focus",
    hiddenJobIds: Object.freeze([]),
    hiddenHospitals: Object.freeze([]),
  });
  const MAX_PREFERENCE_ITEMS = 10000;
  const MAX_CUSTOM_JOBS = 1500; // Matches the existing Daily Focus picker.
  const eligible = (job) => job.status === "招聘中" || job.status === "储备";

  function accountKey(prefix, accountId) {
    if (typeof accountId !== "string" || !accountId.trim()) throw new TypeError("目录偏好缺少登录账号");
    return `${prefix}:${encodeURIComponent(accountId)}`;
  }

  function preferencesStorageKey(accountId) {
    return accountKey("dxy:directory-focus:v1", accountId);
  }

  function focusScopeStorageKey(accountId) {
    return accountKey("dxy:daily-focus-scope:v1", accountId);
  }

  function readJson(storage, key) {
    // A corrupt value is an empty preference, but unavailable storage is
    // distinct: callers can preserve this tab's in-memory changes.
    const raw = storage.getItem(key);
    try { return JSON.parse(raw || "null"); } catch { return null; }
  }

  function normalizeIdentifier(value, normalize) {
    if (typeof value !== "string" || !value.trim() || value.length > 160 || /[\p{Cc}\p{Cf}]/u.test(value)) return "";
    return normalize(value);
  }

  const jobIdKey = (id) => normalizeIdentifier(id, (value) => value.trim());
  const hiddenHospitalKey = (hospital) => normalizeIdentifier(hospital, hospitalKey);

  function identifiers(values, normalize, limit = MAX_PREFERENCE_ITEMS) {
    return Array.isArray(values) ? [...new Set(values.slice(0, limit).map(normalize).filter(Boolean))] : [];
  }

  function normalizePreferences(value) {
    return {
      mode: value?.mode === "all" ? "all" : "focus",
      hiddenJobIds: identifiers(value?.hiddenJobIds, jobIdKey),
      hiddenHospitals: identifiers(value?.hiddenHospitals, hiddenHospitalKey),
    };
  }

  function readPreferences(storage, accountId) {
    return normalizePreferences(readJson(storage, preferencesStorageKey(accountId)));
  }

  function savePreferences(storage, accountId, preferences) {
    const value = normalizePreferences(preferences);
    storage.setItem(preferencesStorageKey(accountId), JSON.stringify(value));
    return value;
  }

  function readManualJobIds(storage, accountId) {
    // The user's explicit picks survive Daily Focus switching between focus,
    // all and custom; showing all is never itself a manual pick.
    return identifiers(readJson(storage, focusScopeStorageKey(accountId))?.customJobIds, jobIdKey, MAX_CUSTOM_JOBS);
  }

  function changePreferences(preferences, action) {
    const next = normalizePreferences(preferences);
    if (action.type === "mode" && (action.mode === "all" || action.mode === "focus")) next.mode = action.mode;
    if (action.type === "restore-all") {
      next.hiddenJobIds = [];
      next.hiddenHospitals = [];
    }
    if (action.type === "hide-job" || action.type === "restore-job") {
      const key = jobIdKey(action.jobId);
      if (key) next.hiddenJobIds = changeHidden(next.hiddenJobIds, key, action.type === "hide-job");
    }
    if (action.type === "hide-hospital" || action.type === "restore-hospital") {
      const key = hiddenHospitalKey(action.hospital);
      if (key) next.hiddenHospitals = changeHidden(next.hiddenHospitals, key, action.type === "hide-hospital");
    }
    return next;
  }

  function changeHidden(items, key, hide) {
    if (!hide) return items.filter((item) => item !== key);
    return items.includes(key) ? items : [...items, key];
  }

  function focusHospitalKeys(jobs, projects, manualJobIds) {
    const byId = new Map(jobs.map((job) => [job.id, job]));
    const focused = new Set();
    function add(job) {
      const key = job && hospitalKey(job.hospital);
      if (key) focused.add(key);
    }
    for (const project of projects ?? []) {
      for (const ref of project.jobs) {
        const job = byId.get(ref.jobId);
        if (job && eligible(job) && job.requirementVersion === ref.requirementVersion) add(job);
      }
    }
    for (const id of manualJobIds ?? []) add(byId.get(id));
    return focused;
  }

  function selectVisibleJobs(jobs, preferences, focusedHospitals) {
    const { mode, hiddenJobIds, hiddenHospitals } = normalizePreferences(preferences);
    const hiddenIds = new Set(hiddenJobIds);
    const hidden = new Set(hiddenHospitals);
    return jobs.filter((job) => {
      const key = hospitalKey(job.hospital);
      return !hiddenIds.has(job.id) && !hidden.has(key) &&
        (mode === "all" || (eligible(job) && focusedHospitals.has(key)));
    });
  }

  function chooseNextVisibleJob(previousIds, visibleIds, activeId) {
    if (visibleIds.length === 0) return null;
    const visible = new Set(visibleIds);
    if (activeId && visible.has(activeId)) return activeId;
    const index = previousIds.indexOf(activeId);
    if (index >= 0) {
      // First continue forward in the displayed tree, then use the nearest
      // preceding item if the hidden item was the last visible one.
      for (let i = index + 1; i < previousIds.length; i += 1) {
        if (visible.has(previousIds[i])) return previousIds[i];
      }
      for (let i = index - 1; i >= 0; i -= 1) {
        if (visible.has(previousIds[i])) return previousIds[i];
      }
    }
    return visibleIds[0];
  }

  return Object.freeze({
    BUILT_IN_DAILY_FOCUS,
    DEFAULT_DIRECTORY_PREFERENCES,
    hospitalKey,
    preferencesStorageKey,
    focusScopeStorageKey,
    readPreferences,
    savePreferences,
    readManualJobIds,
    changePreferences,
    focusHospitalKeys,
    selectVisibleJobs,
    chooseNextVisibleJob,
    resolveBuiltInDailyFocus,
  });
});
