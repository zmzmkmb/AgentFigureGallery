const state = {
  lang: localStorage.getItem("afg_lang") || "zh",
  sessions: [],
  session: null,
  evolution: null,
  remoteMediaBase: "",
  activePack: "",
  selectedTags: new Set(),
  filter: "all",
  query: "",
  source: "all",
};

const I18N = {
  zh: {
    pageTitle: "AgentFigureGallery — 自进化科研绘图参考库",
    langToggleBtn: "EN",
    rootSubtitle: "自进化科研绘图审美记忆",
    remoteModeTag: "远程图床模式",
    localModeTag: "本地图库模式",
    sessionLabel: "筛查会话",
    refreshBtn: "刷新列表",
    plotTypeLabel: "图表类型",
    countLabel: "候选数量",
    minQualityLabel: "最低质量分",
    visualFilterLabel: "视觉质检过滤",
    strategyLabel: "采样策略",
    taskLabel: "绘图任务描述",
    defaultTask: "选择 Nature 风格的科研参考图。",
    generateBtn: "生成候选画廊",
    generatingBtn: "正在生成...",
    reasonTagLabel: "快捷原因标签（可选，点击喜欢/拒绝时自动附带）",
    quickNotePlaceholder: "可选简短偏好备注（如：避免密集网格线）",
    exportBundleBtn: "导出参考上下文包",
    clearRejectedBtn: "清空本页已拒绝",
    livingStyleGuideBtn: "实时风格指南",
    evolveBtn: "进化 +1",
    closeBtn: "关闭",
    noSessionLoaded: "尚未加载会话",
    loadingMemory: "正在加载审美记忆...",
    tabAll: "全部",
    tabOpen: "待筛查",
    tabTypeLiked: "本类喜欢",
    tabGlobalLiked: "全局喜欢",
    tabSelected: "已选中",
    tabRejected: "已拒绝",
    searchPlaceholder: "按编号、仓库、子类型、审美匹配或摘要筛选",
    allSources: "全部来源",
    emptyGallery: "当前筛选条件下暂无候选参考图。",
    iterationBadge: (n) => `第 ${n} 代`,
    evoStats: (likes, rejects, anti, approved) =>
      `已学习：${likes} 次喜欢 · ${rejects} 次拒绝 · ${anti} 条反模式 · ${approved} 个金标范例`,
    sessionMeta: (plotType, count, gLiked, gRejected) =>
      `${plotType} | ${count} 张候选 | 全局喜欢 ${gLiked}，全局拒绝 ${gRejected}`,
    tasteScore: (score) => `品味分 ${score > 0 ? "+" : ""}${score.toFixed(1)}`,
    qualityLabel: (q) => `质量分 ${q}`,
    visualLabel: (c, r, col) => `视觉指标：色彩密度 ${c}，行占空 ${r}，列占空 ${col}`,
    matchLabel: (m) => `匹配：${m}`,
    btnLike: "喜欢",
    btnReject: "拒绝",
    btnSelect: "选中",
    btnClear: "清除",
    btnGLike: "全局喜欢",
    btnGReject: "全局拒绝",
    btnGClear: "清除全局",
    statusMap: {
      candidate: "待筛查",
      liked: "已喜欢",
      rejected: "已拒绝",
      selected: "已选中",
      global_liked: "全局喜欢",
      global_rejected: "全局拒绝",
    },
    imageLoadFailed: "预览图加载失败（请检查本地资源或远程图床地址）",
    msgSessionsRefreshed: "会话列表已刷新。",
    msgGenerating: "正在生成候选画廊...",
    msgGeneratingDetail: "正在生成会话，视觉质检可能需要几秒钟。",
    msgGenerated: (id) => `已生成会话：${id}`,
    msgGeneratedDetail: (id, count) => `已生成 ${id}（共 ${count} 张候选图）。`,
    msgExporting: "正在导出参考上下文包...",
    msgExported: (path) => `已导出参考包：${path}`,
    msgEvolved: (gen, path) => `已进化至第 ${gen} 代：${path}`,
    options: {
      plot_bar_chart: "柱状图 (bar_chart)",
      plot_box_violin_distribution: "箱线/小提琴分布图 (box_violin_distribution)",
      plot_heatmap_matrix: "热图矩阵 (heatmap_matrix)",
      plot_embedding_plot: "嵌入图 / UMAP (embedding_plot)",
      plot_scatter_plot: "散点图 (scatter_plot)",
      plot_line_chart: "折线图 (line_chart)",
      plot_benchmark_performance: "基准性能对比 (benchmark_performance)",
      plot_multi_panel_figure: "多面板组合图 (multi_panel_figure)",
      plot_spatial_map: "空间图谱 (spatial_map)",
      plot_microscopy_panel: "显微图像面板 (microscopy_panel)",
      filter_balanced: "均衡过滤 (Balanced)",
      filter_off: "关闭 (Off)",
      strategy_explore: "探索推荐 (Explore)",
      strategy_top: "高分优先 (Top)",
      strategy_random: "随机抽样 (Random)",
    },
    tags: {
      clean_palette: "+ 清爽配色",
      high_density: "+ 高信息密度",
      clear_hierarchy: "+ 层次清晰",
      zoom_detail: "+ 局部放大细节",
      direct_labels: "+ 直接标注",
      compact_layout: "+ 紧凑排版",
      harsh_colors: "- 配色刺眼",
      too_sparse: "- 过于稀疏",
      cluttered: "- 杂乱拥挤",
      label_overlap: "- 标签重叠",
      heavy_grid: "- 网格过重",
      monotone_style: "- 风格单调",
    },
  },
  en: {
    pageTitle: "AgentFigureGallery — Self-Evolving Reference Gallery",
    langToggleBtn: "中文",
    rootSubtitle: "Self-evolving taste memory",
    remoteModeTag: "Remote media",
    localModeTag: "Local pack",
    sessionLabel: "Session",
    refreshBtn: "Refresh",
    plotTypeLabel: "Plot Type",
    countLabel: "Count",
    minQualityLabel: "Min Quality",
    visualFilterLabel: "Visual Filter",
    strategyLabel: "Strategy",
    taskLabel: "Task",
    defaultTask: "Choose Nature-style references.",
    generateBtn: "Generate",
    generatingBtn: "Generating...",
    reasonTagLabel: "Quick Reason Tags (optional, applied on next click)",
    quickNotePlaceholder: "Optional short rule note (e.g. avoid heavy grid)",
    exportBundleBtn: "Export Bundle",
    clearRejectedBtn: "Clear Rejected",
    livingStyleGuideBtn: "Living Style Guide",
    evolveBtn: "Evolve +1",
    closeBtn: "Close",
    noSessionLoaded: "No session loaded",
    loadingMemory: "Loading taste memory...",
    tabAll: "All",
    tabOpen: "Open",
    tabTypeLiked: "Type Liked",
    tabGlobalLiked: "G Liked",
    tabSelected: "Selected",
    tabRejected: "Rejected",
    searchPlaceholder: "Filter by id, repo, subtype, taste match, summary",
    allSources: "All sources",
    emptyGallery: "No candidates match the current filters.",
    iterationBadge: (n) => `Iteration ${n}`,
    evoStats: (likes, rejects, anti, approved) =>
      `Learned: ${likes} likes · ${rejects} rejects · ${anti} anti-patterns · ${approved} gold anchors`,
    sessionMeta: (plotType, count, gLiked, gRejected) =>
      `${plotType} | ${count} candidates | global liked ${gLiked}, global rejected ${gRejected}`,
    tasteScore: (score) => `Taste ${score > 0 ? "+" : ""}${score.toFixed(1)}`,
    qualityLabel: (q) => `quality: ${q}`,
    visualLabel: (c, r, col) => `visual: color ${c}, rows ${r}, cols ${col}`,
    matchLabel: (m) => `match: ${m}`,
    btnLike: "Like",
    btnReject: "Reject",
    btnSelect: "Select",
    btnClear: "Clear",
    btnGLike: "G Like",
    btnGReject: "G Reject",
    btnGClear: "G Clear",
    statusMap: {
      candidate: "candidate",
      liked: "liked",
      rejected: "rejected",
      selected: "selected",
      global_liked: "global liked",
      global_rejected: "global rejected",
    },
    imageLoadFailed: "Preview image failed to load (check local assets or remote media URL)",
    msgSessionsRefreshed: "Sessions refreshed.",
    msgGenerating: "Generating session...",
    msgGeneratingDetail: "Generating session. Visual filtering may take a few seconds.",
    msgGenerated: (id) => `Generated ${id}.`,
    msgGeneratedDetail: (id, count) => `Generated ${id} (${count} candidates).`,
    msgExporting: "Exporting bundle...",
    msgExported: (path) => `Bundle exported: ${path}`,
    msgEvolved: (gen, path) => `Evolved to Iteration ${gen}: ${path}`,
    options: {
      plot_bar_chart: "bar_chart",
      plot_box_violin_distribution: "box_violin_distribution",
      plot_heatmap_matrix: "heatmap_matrix",
      plot_embedding_plot: "embedding_plot",
      plot_scatter_plot: "scatter_plot",
      plot_line_chart: "line_chart",
      plot_benchmark_performance: "benchmark_performance",
      plot_multi_panel_figure: "multi_panel_figure",
      plot_spatial_map: "spatial_map",
      plot_microscopy_panel: "microscopy_panel",
      filter_balanced: "Balanced",
      filter_off: "Off",
      strategy_explore: "Explore",
      strategy_top: "Top",
      strategy_random: "Random",
    },
    tags: {
      clean_palette: "+ Clean palette",
      high_density: "+ High density",
      clear_hierarchy: "+ Clear hierarchy",
      zoom_detail: "+ Zoom detail",
      direct_labels: "+ Direct labels",
      compact_layout: "+ Compact layout",
      harsh_colors: "- Harsh colors",
      too_sparse: "- Too sparse",
      cluttered: "- Cluttered",
      label_overlap: "- Label overlap",
      heavy_grid: "- Heavy grid",
      monotone_style: "- Monotone style",
    },
  },
};

function dict() {
  return I18N[state.lang] || I18N.zh;
}

function t(key, ...args) {
  const entry = dict()[key];
  if (typeof entry === "function") return entry(...args);
  return entry !== undefined ? entry : key;
}

const POSITIVE_TAGS = new Set([
  "clean_palette",
  "high_density",
  "clear_hierarchy",
  "zoom_detail",
  "direct_labels",
  "compact_layout",
]);

const el = {
  rootLabel: document.getElementById("rootLabel"),
  langToggle: document.getElementById("langToggle"),
  sessionSelect: document.getElementById("sessionSelect"),
  reloadSessions: document.getElementById("reloadSessions"),
  plotType: document.getElementById("plotType"),
  candidateLimit: document.getElementById("candidateLimit"),
  minQuality: document.getElementById("minQuality"),
  visualFilter: document.getElementById("visualFilter"),
  strategySelect: document.getElementById("strategySelect"),
  taskInput: document.getElementById("taskInput"),
  generateSession: document.getElementById("generateSession"),
  generateStatus: document.getElementById("generateStatus"),
  reasonTagTray: document.getElementById("reasonTagTray"),
  quickNoteInput: document.getElementById("quickNoteInput"),
  evoGenBadge: document.getElementById("evoGenBadge"),
  evoStatsText: document.getElementById("evoStatsText"),
  toggleStyleGuide: document.getElementById("toggleStyleGuide"),
  triggerEvolve: document.getElementById("triggerEvolve"),
  styleGuideDrawer: document.getElementById("styleGuideDrawer"),
  styleGuidePath: document.getElementById("styleGuidePath"),
  styleGuideContent: document.getElementById("styleGuideContent"),
  closeStyleGuide: document.getElementById("closeStyleGuide"),
  exportBundle: document.getElementById("exportBundle"),
  clearRejected: document.getElementById("clearRejected"),
  message: document.getElementById("message"),
  sessionTitle: document.getElementById("sessionTitle"),
  sessionMeta: document.getElementById("sessionMeta"),
  gallery: document.getElementById("gallery"),
  searchInput: document.getElementById("searchInput"),
  sourceFilter: document.getElementById("sourceFilter"),
  filters: document.querySelectorAll(".filter"),
  countAll: document.getElementById("countAll"),
  countCandidate: document.getElementById("countCandidate"),
  countLiked: document.getElementById("countLiked"),
  countGlobalLiked: document.getElementById("countGlobalLiked"),
  countSelected: document.getElementById("countSelected"),
  countRejected: document.getElementById("countRejected"),
};

function setMessage(text) {
  el.message.textContent = text || "";
}

function setGenerateStatus(text) {
  if (el.generateStatus) el.generateStatus.textContent = text || "";
}

function csrfToken() {
  const meta = document.querySelector('meta[name="afg-csrf"]');
  return meta ? meta.getAttribute("content") || "" : "";
}

function updateRootLabel() {
  if (!el.rootLabel) return;
  const mode = state.remoteMediaBase ? t("remoteModeTag") : t("localModeTag");
  el.rootLabel.textContent = `${t("rootSubtitle")} · ${mode}`;
}

function applyI18nStatic() {
  const d = dict();
  document.documentElement.lang = state.lang === "zh" ? "zh-CN" : "en";
  document.title = d.pageTitle;
  if (el.langToggle) el.langToggle.textContent = d.langToggleBtn;
  updateRootLabel();

  for (const node of document.querySelectorAll("[data-i18n]")) {
    const key = node.getAttribute("data-i18n");
    if (d[key] && typeof d[key] === "string") {
      node.textContent = d[key];
    }
  }
  for (const node of document.querySelectorAll("[data-i18n-placeholder]")) {
    const key = node.getAttribute("data-i18n-placeholder");
    if (d[key] && typeof d[key] === "string") {
      node.setAttribute("placeholder", d[key]);
    }
  }
  for (const node of document.querySelectorAll("[data-i18n-option]")) {
    const key = node.getAttribute("data-i18n-option");
    if (d.options && d.options[key]) {
      node.textContent = d.options[key];
    }
  }
  if (el.taskInput) {
    const current = el.taskInput.value.trim();
    const zhDefault = I18N.zh.defaultTask;
    const enDefault = I18N.en.defaultTask;
    if (!current || current === zhDefault || current === enDefault) {
      el.taskInput.value = d.defaultTask;
    }
  }
  renderReasonTagTray();
  if (state.evolution) updateEvolutionBar(state.evolution);
  if (state.session) {
    populateSourceFilter();
    updateSessionHeader();
    render();
  } else if (el.sessionTitle) {
    el.sessionTitle.textContent = d.noSessionLoaded;
  }
}

async function api(path, options = {}) {
  const headers = {
    "Content-Type": "application/json",
    ...(options.headers || {}),
  };
  const token = csrfToken();
  if (token) {
    headers["X-AFG-CSRF"] = token;
  }
  const response = await fetch(path, {
    ...options,
    headers,
  });
  const text = await response.text();
  let payload = {};
  try {
    payload = text ? JSON.parse(text) : {};
  } catch {
    if (!response.ok) {
      throw new Error(`Request failed: ${response.status}`);
    }
    throw new Error("Server returned non-JSON response.");
  }
  if (!response.ok || payload.error) {
    throw new Error(payload.error || `Request failed: ${response.status}`);
  }
  return payload;
}

function activeSessionValue() {
  return el.sessionSelect.value || (state.session && state.session.session_json) || "";
}

async function loadSessions(preferred) {
  const payload = await api("/api/sessions");
  state.sessions = payload.sessions || [];
  state.remoteMediaBase = payload.remote_media_base || "";
  state.activePack = payload.active_pack || "";
  updateRootLabel();
  el.sessionSelect.innerHTML = "";
  for (const session of state.sessions) {
    const option = document.createElement("option");
    option.value = session.session_json;
    option.textContent = `${session.session_id} (${session.plot_type || "unknown"}, ${session.candidate_count})`;
    el.sessionSelect.appendChild(option);
  }
  if (preferred) {
    const match = state.sessions.find((session) => session.session_json === preferred || session.session_id === preferred);
    if (match) el.sessionSelect.value = match.session_json;
  }
  if (!el.sessionSelect.value && state.sessions[0]) {
    el.sessionSelect.value = state.sessions[0].session_json;
  }
  if (el.sessionSelect.value) {
    await loadSession(el.sessionSelect.value);
  }
}

function renderReasonTagTray() {
  if (!el.reasonTagTray) return;
  const tagLabels = dict().tags || {};
  el.reasonTagTray.innerHTML = "";
  for (const [key, label] of Object.entries(tagLabels)) {
    const chip = document.createElement("button");
    chip.type = "button";
    const kind = POSITIVE_TAGS.has(key) ? "pos" : "neg";
    chip.className = `tag-chip ${kind}${state.selectedTags.has(key) ? " active" : ""}`;
    chip.textContent = label;
    chip.addEventListener("click", () => {
      if (state.selectedTags.has(key)) {
        state.selectedTags.delete(key);
      } else {
        state.selectedTags.add(key);
      }
      renderReasonTagTray();
    });
    el.reasonTagTray.appendChild(chip);
  }
}

function updateEvolutionBar(evo) {
  if (!evo) return;
  if (el.evoGenBadge) el.evoGenBadge.textContent = t("iterationBadge", evo.generation || 1);
  const stats = evo.stats || {};
  const antiCount = evo.anti_pattern_count != null
    ? evo.anti_pattern_count
    : (evo.anti_patterns || []).length;
  const approvedCount = evo.approved_count != null
    ? evo.approved_count
    : (evo.approved_anchors || []).length;
  if (el.evoStatsText) {
    el.evoStatsText.textContent = t(
      "evoStats",
      stats.total_likes || 0,
      stats.total_rejects || 0,
      antiCount,
      approvedCount
    );
  }
  if (el.styleGuidePath && evo.living_style_guide_path) {
    el.styleGuidePath.textContent = evo.living_style_guide_path;
  }
  if (el.styleGuideContent && evo.living_style_guide_markdown) {
    el.styleGuideContent.textContent = evo.living_style_guide_markdown;
  }
}

async function refreshEvolution(bump = false) {
  const payload = bump
    ? await api("/api/evolve", { method: "POST", body: JSON.stringify({ bump: true }) })
    : await api("/api/evolution");
  state.evolution = payload;
  updateEvolutionBar(payload);
  return payload;
}

function updateSessionHeader() {
  if (!state.session) return;
  const resolved = state.session.resolved || {};
  const globalCounts = state.session.global_status_counts || {};
  el.sessionTitle.textContent = `${state.session.session_id || "Reference session"}`;
  el.sessionMeta.textContent = t(
    "sessionMeta",
    resolved.plot_type || "unknown",
    state.session.candidates.length,
    globalCounts.global_liked || 0,
    globalCounts.global_rejected || 0
  );
}

async function loadSession(sessionPath) {
  state.session = await api(`/api/session?session=${encodeURIComponent(sessionPath)}`);
  if (state.session.remote_media_base !== undefined) {
    state.remoteMediaBase = state.session.remote_media_base || "";
    updateRootLabel();
  }
  el.sessionSelect.value = state.session.session_json;
  updateSessionHeader();
  if (state.session.evolution) {
    state.evolution = state.session.evolution;
    updateEvolutionBar(state.session.evolution);
  }
  populateSourceFilter();
  render();
}

function populateSourceFilter() {
  if (!state.session) return;
  const current = el.sourceFilter.value || "all";
  const sources = new Set();
  for (const candidate of state.session.candidates || []) {
    if (candidate.source_repo) sources.add(candidate.source_repo);
  }
  el.sourceFilter.innerHTML = `<option value="all">${t("allSources")}</option>`;
  for (const source of Array.from(sources).sort()) {
    const option = document.createElement("option");
    option.value = source;
    option.textContent = source;
    el.sourceFilter.appendChild(option);
  }
  el.sourceFilter.value = Array.from(sources).includes(current) ? current : "all";
  state.source = el.sourceFilter.value;
}

function statusCounts() {
  const candidates = state.session ? state.session.candidates : [];
  const isTypeLiked = (item) => item.status === "liked" || item.status === "selected";
  const isRejected = (item) => item.status === "rejected" || item.global_status === "global_rejected";
  return {
    all: candidates.length,
    candidate: candidates.filter((item) => item.status === "candidate" && item.global_status !== "global_rejected").length,
    liked: candidates.filter(isTypeLiked).length,
    selected: candidates.filter((item) => item.status === "selected").length,
    rejected: candidates.filter(isRejected).length,
    globalLiked: candidates.filter((item) => item.global_status === "global_liked").length,
    globalRejected: candidates.filter((item) => item.global_status === "global_rejected").length,
  };
}

function updateCounts() {
  const counts = statusCounts();
  el.countAll.textContent = counts.all;
  el.countCandidate.textContent = counts.candidate;
  el.countLiked.textContent = counts.liked;
  el.countGlobalLiked.textContent = counts.globalLiked;
  el.countSelected.textContent = counts.selected;
  el.countRejected.textContent = counts.rejected;
}

function candidateText(candidate) {
  return [
    candidate.candidate_id,
    candidate.stable_candidate_id,
    candidate.display_id,
    candidate.session_candidate_id,
    candidate.reference_candidate_id,
    candidate.source_repo,
    candidate.subtype,
    candidate.example_id,
    candidate.why_suggested,
    candidate.script_path,
    candidate.relevance_reasons && candidate.relevance_reasons.join(" "),
    candidate.taste_reasons && candidate.taste_reasons.join(" "),
    candidate.facets && Object.values(candidate.facets).flat().join(" "),
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
}

function visibleCandidates() {
  if (!state.session) return [];
  const query = state.query.trim().toLowerCase();
  return state.session.candidates.filter((candidate) => {
    const typeLiked = candidate.status === "liked" || candidate.status === "selected";
    const globallyRejected = candidate.global_status === "global_rejected";
    if (state.filter === "all" && globallyRejected) return false;
    if (state.filter === "candidate" && (globallyRejected || candidate.status !== "candidate")) return false;
    if (state.filter === "liked" && (!typeLiked || globallyRejected)) return false;
    if (state.filter === "global_liked" && candidate.global_status !== "global_liked") return false;
    if (state.filter === "selected" && (candidate.status !== "selected" || globallyRejected)) return false;
    if (state.filter === "rejected" && candidate.status !== "rejected" && !globallyRejected) return false;
    if (state.source !== "all" && candidate.source_repo !== state.source) return false;
    if (query && !candidateText(candidate).includes(query)) return false;
    return true;
  });
}

function render() {
  updateCounts();
  for (const button of el.filters) {
    button.classList.toggle("active", button.dataset.filter === state.filter);
  }
  const candidates = visibleCandidates();
  el.gallery.innerHTML = "";
  if (!candidates.length) {
    const empty = document.createElement("div");
    empty.className = "empty";
    empty.textContent = t("emptyGallery");
    el.gallery.appendChild(empty);
    return;
  }
  const fragment = document.createDocumentFragment();
  for (const candidate of candidates) {
    fragment.appendChild(candidateCard(candidate));
  }
  el.gallery.appendChild(fragment);
}

function formatStatus(candidate) {
  const map = dict().statusMap || {};
  const localLabel = map[candidate.status] || candidate.status;
  if (candidate.global_status && candidate.global_status !== "none") {
    const globalLabel = map[candidate.global_status] || candidate.global_status.replace("global_", "global ");
    return `${localLabel} · ${globalLabel}`;
  }
  return localLabel;
}

function candidateCard(candidate) {
  const card = document.createElement("article");
  card.className = `candidate-card ${candidate.status} ${candidate.global_status || ""}`;

  const image = document.createElement("img");
  image.className = "candidate-image";
  image.loading = "lazy";
  image.alt = candidate.display_id || candidate.stable_candidate_id || candidate.candidate_id;
  image.src = candidate.preview_url || `/media?path=${encodeURIComponent(candidate.preview_path || "")}`;
  image.addEventListener("error", () => {
    const fallback = document.createElement("div");
    fallback.className = "candidate-image-fallback";
    fallback.textContent = t("imageLoadFailed");
    image.replaceWith(fallback);
  });

  const body = document.createElement("div");
  body.className = "candidate-body";

  const head = document.createElement("div");
  head.className = "candidate-head";
  const id = document.createElement("div");
  id.className = "candidate-id";
  id.textContent = candidate.display_id || candidate.stable_candidate_id || candidate.candidate_id;
  if (candidate.session_candidate_id && candidate.session_candidate_id !== id.textContent) {
    const slot = document.createElement("span");
    slot.className = "session-slot";
    slot.textContent = candidate.session_candidate_id;
    id.appendChild(slot);
  }
  const status = document.createElement("span");
  status.className = `status ${candidate.status}`;
  status.textContent = formatStatus(candidate);
  head.append(id, status);

  const repo = document.createElement("div");
  repo.className = "repo";
  const refId = candidate.reference_candidate_id ? ` | ref ${candidate.reference_candidate_id}` : "";
  repo.textContent = `${candidate.source_repo || "unknown"}${candidate.quality_score ? ` | ${t("qualityLabel", candidate.quality_score)}` : ""}${refId}`;

  const summary = document.createElement("div");
  summary.className = "summary";
  summary.textContent = candidate.why_suggested || candidate.source_output_path || candidate.script_path || "";

  const meta = document.createElement("div");
  meta.className = "summary";
  const facets = candidate.facets || {};
  const facetText = Object.entries(facets)
    .map(([key, values]) => `${key}: ${values.slice(0, 4).join(", ")}`)
    .slice(0, 3)
    .join(" | ");
  const quality = candidate.quality_assessment || {};
  const qualityText = quality.flags && quality.flags.length
    ? t("qualityLabel", quality.flags.join(", "))
    : t("qualityLabel", quality.score || candidate.quality_score || "n/a");
  const visual = candidate.visual_assessment || {};
  const visualText = visual.checked && visual.metrics && visual.metrics.colored_density !== undefined
    ? t("visualLabel", visual.metrics.colored_density, visual.metrics.row_occupancy, visual.metrics.col_occupancy)
    : "";
  const relevanceText = candidate.relevance_reasons && candidate.relevance_reasons.length
    ? t("matchLabel", candidate.relevance_reasons.slice(0, 3).join(" | "))
    : "";
  meta.textContent = [facetText, qualityText, visualText, relevanceText].filter(Boolean).join(" | ");

  const tasteRow = document.createElement("div");
  if (typeof candidate.taste_score === "number" && Math.abs(candidate.taste_score) >= 0.5) {
    const pill = document.createElement("span");
    pill.className = `taste-pill${candidate.taste_score < 0 ? " negative" : ""}`;
    pill.textContent = t("tasteScore", candidate.taste_score);
    tasteRow.appendChild(pill);
    if (candidate.taste_reasons && candidate.taste_reasons.length) {
      const reasonSpan = document.createElement("span");
      reasonSpan.className = "message";
      reasonSpan.textContent = candidate.taste_reasons.slice(0, 2).join(" · ");
      tasteRow.appendChild(reasonSpan);
    }
  }

  const actions = document.createElement("div");
  actions.className = "actions";
  actions.append(
    actionButton(t("btnLike"), "like", candidate),
    actionButton(t("btnReject"), "reject", candidate),
    actionButton(t("btnSelect"), "select", candidate),
    actionButton(t("btnClear"), "clear", candidate),
    actionButton(t("btnGLike"), "global_like", candidate),
    actionButton(t("btnGReject"), "global_reject", candidate),
    actionButton(t("btnGClear"), "global_clear", candidate)
  );

  body.append(head, repo, summary, meta);
  if (tasteRow.childNodes.length) body.append(tasteRow);
  body.append(actions);
  card.append(image, body);
  return card;
}

function actionButton(label, action, candidate) {
  const button = document.createElement("button");
  button.textContent = label;
  button.className = action;
  if (
    (action === "like" && (candidate.status === "liked" || candidate.status === "selected")) ||
    (action === "reject" && candidate.status === "rejected") ||
    (action === "select" && candidate.status === "selected") ||
    (action === "global_like" && candidate.global_status === "global_liked") ||
    (action === "global_reject" && candidate.global_status === "global_rejected")
  ) {
    button.classList.add("active");
  }
  button.addEventListener("click", async () => {
    try {
      button.disabled = true;
      const candidateId = candidate.candidate_id || candidate.stable_candidate_id || candidate.display_id || candidate.session_candidate_id;
      const tags = Array.from(state.selectedTags);
      const note = el.quickNoteInput ? el.quickNoteInput.value.trim() : "";
      state.session = await api("/api/preferences", {
        method: "POST",
        body: JSON.stringify({
          session: activeSessionValue(),
          candidate_id: candidateId,
          action,
          tags,
          note,
          updated_at: new Date().toISOString(),
        }),
      });
      if (tags.length || note) {
        state.selectedTags.clear();
        renderReasonTagTray();
        if (el.quickNoteInput) el.quickNoteInput.value = "";
      }
      if (state.session.evolution) {
        state.evolution = state.session.evolution;
        updateEvolutionBar(state.session.evolution);
      }
      updateSessionHeader();
      populateSourceFilter();
      render();
    } catch (error) {
      setMessage(error.message);
    } finally {
      button.disabled = false;
    }
  });
  return button;
}

if (el.langToggle) {
  el.langToggle.addEventListener("click", () => {
    state.lang = state.lang === "zh" ? "en" : "zh";
    localStorage.setItem("afg_lang", state.lang);
    applyI18nStatic();
  });
}

el.reloadSessions.addEventListener("click", async () => {
  try {
    await loadSessions(activeSessionValue());
    setMessage(t("msgSessionsRefreshed"));
  } catch (error) {
    setMessage(error.message);
  }
});

el.sessionSelect.addEventListener("change", async () => {
  try {
    await loadSession(el.sessionSelect.value);
  } catch (error) {
    setMessage(error.message);
  }
});

el.generateSession.addEventListener("click", async () => {
  try {
    setMessage(t("msgGenerating"));
    setGenerateStatus(t("msgGeneratingDetail"));
    el.generateSession.disabled = true;
    el.generateSession.textContent = t("generatingBtn");
    const plotType = el.plotType.value;
    const limit = Number(el.candidateLimit.value || 100);
    const minQuality = Number(el.minQuality.value || 40);
    const visualFilter = el.visualFilter.value || "balanced";
    const strategy = el.strategySelect.value || "explore";
    const seed = Date.now();
    const sessionId = `gallery_${plotType}_${strategy}_${seed}`;
    const payload = await api("/api/generate", {
      method: "POST",
      body: JSON.stringify({
        plot_type: plotType,
        task: el.taskInput.value,
        limit,
        min_quality: minQuality,
        visual_filter: visualFilter,
        session_id: sessionId,
        strategy,
        seed,
      }),
    });
    const generatedSession = payload.paths && payload.paths.session_json ? payload.paths.session_json : payload.session_id;
    await loadSessions(generatedSession);
    setMessage(t("msgGenerated", payload.session_id));
    setGenerateStatus(t("msgGeneratedDetail", payload.session_id, (payload.candidates || []).length));
  } catch (error) {
    setMessage(error.message);
    setGenerateStatus(error.message);
  } finally {
    el.generateSession.disabled = false;
    el.generateSession.textContent = t("generateBtn");
  }
});

el.exportBundle.addEventListener("click", async () => {
  try {
    setMessage(t("msgExporting"));
    const payload = await api("/api/export", {
      method: "POST",
      body: JSON.stringify({
        session: activeSessionValue(),
        copy_scripts: true,
      }),
    });
    setMessage(t("msgExported", payload.paths.bundle_json));
  } catch (error) {
    setMessage(error.message);
  }
});

el.clearRejected.addEventListener("click", async () => {
  try {
    state.session = await api("/api/preferences", {
      method: "POST",
      body: JSON.stringify({
        session: activeSessionValue(),
        action: "clear_rejected",
        updated_at: new Date().toISOString(),
      }),
    });
    updateSessionHeader();
    render();
  } catch (error) {
    setMessage(error.message);
  }
});

el.searchInput.addEventListener("input", () => {
  state.query = el.searchInput.value;
  render();
});

el.sourceFilter.addEventListener("change", () => {
  state.source = el.sourceFilter.value;
  render();
});

for (const button of el.filters) {
  button.addEventListener("click", () => {
    state.filter = button.dataset.filter;
    render();
  });
}

if (el.toggleStyleGuide) {
  el.toggleStyleGuide.addEventListener("click", async () => {
    try {
      await refreshEvolution(false);
      el.styleGuideDrawer.classList.toggle("hidden");
    } catch (error) {
      setMessage(error.message);
    }
  });
}

if (el.closeStyleGuide) {
  el.closeStyleGuide.addEventListener("click", () => {
    el.styleGuideDrawer.classList.add("hidden");
  });
}

if (el.triggerEvolve) {
  el.triggerEvolve.addEventListener("click", async () => {
    try {
      const evo = await refreshEvolution(true);
      el.styleGuideDrawer.classList.remove("hidden");
      setMessage(t("msgEvolved", evo.generation, evo.living_style_guide_path));
    } catch (error) {
      setMessage(error.message);
    }
  });
}

applyI18nStatic();
refreshEvolution(false).catch(() => {});
loadSessions().catch((error) => setMessage(error.message));
