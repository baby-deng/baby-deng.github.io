(function initializeCloudClient() {
  const config = window.JOB_MATERIALS_CONFIG;
  if (!config?.supabaseUrl || !config?.supabasePublishableKey || !window.supabase?.createClient) {
    throw new Error("Supabase 云端配置未正确加载");
  }

  const client = window.supabase.createClient(config.supabaseUrl, config.supabasePublishableKey, {
    auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true },
  });

  function wait(delay) {
    return new Promise((resolve) => setTimeout(resolve, delay));
  }

  function isTransientNetworkError(error) {
    const message = String(error?.message || error || "");
    return error?.name === "TypeError" || /Failed to fetch|NetworkError|Load failed|fetch failed/i.test(message);
  }

  async function requestWithNetworkRetry(request, attempts = 4) {
    let lastResult;
    for (let attempt = 0; attempt < attempts; attempt += 1) {
      try {
        lastResult = await request();
        if (!lastResult?.error || !isTransientNetworkError(lastResult.error)) return lastResult;
      } catch (error) {
        if (!isTransientNetworkError(error) || attempt === attempts - 1) throw error;
        lastResult = { data: null, error };
      }

      if (attempt < attempts - 1) await wait(500 * (2 ** attempt));
    }
    return lastResult;
  }

  function readableError(error, fallback) {
    const message = String(error?.message || "");
    if (message.includes("Invalid login credentials")) return "登录账号或密码不正确";
    if (message.includes("Email not confirmed")) return "该账号尚未完成邮箱验证";
    if (message.includes("MATERIAL_VERSION_CONFLICT")) return "资料已在其他设备更新，请刷新后再编辑";
    if (message.includes("get_job_materials_workspace") || message.includes("save_job_materials_workspace")) {
      return "岗位资料数据库尚未初始化，请先执行数据库迁移";
    }
    return message || fallback;
  }

  async function readSession() {
    const { data, error } = await requestWithNetworkRetry(() => client.auth.getSession());
    if (error) throw new Error(readableError(error, "无法读取登录状态"));
    return data.session;
  }

  async function workspaceAuthorization(userId) {
    const session = await readSession();
    if (!userId || session?.user?.id !== userId || !session.access_token) {
      const error = new Error("登录账号已变更，请重新打开资料库");
      error.code = "MATERIAL_ACCOUNT_CHANGED";
      throw error;
    }
    // Pin this set of requests to the session that owns the workspace. The
    // shared client's session can change while work is queued or retried.
    return `Bearer ${session.access_token}`;
  }

  async function loadOwnedJobDirectory(materialJobs, userId, authorization) {
    const [jobsResult, hospitalsResult, requirementsResult, cityResult] = await Promise.all([
      requestWithNetworkRetry(() => client
        .from("jobs")
        .select("id, hospital_id, department, role, status, requirement_version, raw_text, compensation_policy, updated_at")
        .eq("created_by", userId)
        .order("updated_at", { ascending: false })
        .setHeader("Authorization", authorization)),
      requestWithNetworkRetry(() => client
        .from("hospitals")
        .select("id, standard_name, city, hospital_profiles(facts:content->encyclopedia)")
        .eq("created_by", userId)
        .setHeader("Authorization", authorization)),
      requestWithNetworkRetry(() => client
        .from("job_requirements")
        .select("job_id, kind, dimension, normalized_value, source_text")
        .eq("created_by", userId)
        .eq("is_active", true)
        .setHeader("Authorization", authorization)),
      requestWithNetworkRetry(() => client
        .from("city_profiles")
        .select("name, facts:content->encyclopedia")
        .eq("created_by", userId)
        .setHeader("Authorization", authorization)),
    ]);

    const error = jobsResult.error || hospitalsResult.error || requirementsResult.error;
    if (error) throw new Error(readableError(error, "暂时无法读取岗位运营数据"));

    const materialJobIds = new Set(materialJobs.map((job) => job.id));
    const hospitals = new Map((hospitalsResult.data || []).map((hospital) => [hospital.id, hospital]));
    const requirementsByJob = new Map();
    (requirementsResult.data || []).forEach((requirement) => {
      const items = requirementsByJob.get(requirement.job_id) || [];
      items.push({
        kind: requirement.kind || "",
        dimension: requirement.dimension || "",
        value: requirement.normalized_value || "",
        sourceText: requirement.source_text || "",
      });
      requirementsByJob.set(requirement.job_id, items);
    });

    const sourceJobs = [];
    const directoryJobs = [];
    const seenJobs = new Set();
    (jobsResult.data || []).forEach((job) => {
      const hospital = hospitals.get(job.hospital_id) || {};
      const directoryRow = {
        id: job.id,
        city: hospital.city || "",
        organization: hospital.standard_name || "医院待补充",
        hospital: hospital.standard_name || "医院待补充",
        department: job.department || "",
        role: job.role || "",
        status: job.status || "",
        requirementVersion: Number(job.requirement_version || 0),
        updatedAt: String(job.updated_at || "").slice(0, 10),
      };
      directoryJobs.push(directoryRow);
      if (job.status !== "招聘中" || materialJobIds.has(job.id)) return;
      const identity = [job.hospital_id, job.department, job.role].join("::");
      if (seenJobs.has(identity)) return;
      seenJobs.add(identity);
      sourceJobs.push({
        ...directoryRow,
        operationsStatus: job.status || "",
        sourceBrief: job.raw_text || "",
        compensationPolicy: job.compensation_policy || "",
        requirements: requirementsByJob.get(job.id) || [],
      });
    });
    const atlas = cityResult.error ? null : {
      cities: (cityResult.data || []).filter(row => Array.isArray(row.facts?.rows)),
      hospitals: [...hospitals.values()].flatMap(row => {
        const entry = Array.isArray(row.hospital_profiles) ? row.hospital_profiles[0] : row.hospital_profiles;
        return Array.isArray(entry?.facts?.rows) ? [{ name: row.standard_name, city: row.city, facts: entry.facts }] : [];
      }),
    };
    return { sourceJobs, directoryJobs, atlas };
  }

  window.materialsCloud = Object.freeze({
    session: readSession,

    watchAccount(listener) {
      const { data } = client.auth.onAuthStateChange((_event, session) => listener(session?.user?.id || ""));
      return () => data.subscription.unsubscribe();
    },

    async signIn(email, password) {
      const { data, error } = await client.auth.signInWithPassword({ email, password });
      if (error) throw new Error(readableError(error, "登录失败，请稍后重试"));
      return data.session;
    },

    async signOut() {
      const { error } = await client.auth.signOut();
      if (error) throw new Error(readableError(error, "退出登录失败"));
    },

    async loadWorkspace(userId) {
      const authorization = await workspaceAuthorization(userId);
      const { data, error } = await requestWithNetworkRetry(() => client.rpc("get_job_materials_workspace")
        .setHeader("Authorization", authorization));
      if (error) throw new Error(readableError(error, "暂时无法读取岗位资料"));
      const workspace = data && typeof data === "object" ? data : {};
      const jobs = Array.isArray(workspace.jobs) ? workspace.jobs : [];
      let sourceJobs = [];
      let directoryJobs = [];
      let atlas = null;
      try {
        ({ sourceJobs, directoryJobs, atlas } = await loadOwnedJobDirectory(jobs, userId, authorization));
      } catch (sourceError) {
        console.warn("岗位运营数据暂时无法读取", sourceError);
      }
      await workspaceAuthorization(userId);
      return {
        data: {
          jobs,
          sourceJobs,
          directoryJobs,
          atlas,
          settings: workspace.settings && typeof workspace.settings === "object" ? workspace.settings : {},
        },
        revision: Number(workspace.revision || 0),
      };
    },

    async saveWorkspace(data, expectedRevision, userId) {
      const authorization = await workspaceAuthorization(userId);
      const { data: result, error } = await client.rpc("save_job_materials_workspace", {
        p_workspace: data,
        p_expected_revision: expectedRevision,
      }).setHeader("Authorization", authorization);
      if (error) throw new Error(readableError(error, "岗位资料保存失败"));
      return {
        revision: Number(result?.revision || expectedRevision + 1),
        updatedAt: result?.updatedAt || new Date().toISOString(),
      };
    },
  });
})();
