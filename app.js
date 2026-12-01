// Porcentagens e estágios atualizados sob demanda quando você pedir para ajustar.
const BUILDS = [
  {
    id: "victory-amd",
    avatar: "VA",
    name: "Eikkapine's AMD Victory Build",
    repo: "eikkapine/victory-amd",
    hasRepo: true,
    rtEnabled: false,
    rtLabel: "RT desligado",
    progress: 64.4,
    stage: "Jogável",
    stepsDone: 3,
    testers: 145,
    amdFps: "AMD · 14.9 fps",
    nvFps: "NVIDIA · 5.7 fps",
    estAmdBase: 14.9,
    estNvBase: 5.7,
    fpsPct: 48,
    fpsText: "14.8 fps (13.8–15.9)",
    fidelityPct: 63,
    fidelityText: "63% • 47% das amostras abaixo de 20 fps",
    vramReqGb: 13.2,
    ramReqGb: 27,
    memPct: 76,
    notes: "145 testadores • 39 com provas • etapa confirmada: Jogável (85% dos relatos) • 1.24 travamentos/h",
    verdict: "Exige bastante memória de vídeo e RAM; vantagem clara no recorte AMD nos testes atuais.",
    fallbackCommit: "Sincronizando commit de eikkapine/victory-amd..."
  },
  {
    id: "foxhound",
    avatar: "FH",
    name: "foxhound",
    repo: "readmet3xt-lab/foxhound",
    hasRepo: true,
    rtEnabled: true,
    rtLabel: "RT ligado",
    progress: 61.8,
    stage: "Jogável",
    stepsDone: 3,
    testers: 112,
    amdFps: "AMD · 16.8 fps",
    nvFps: "NVIDIA · 12.0 fps",
    estAmdBase: 16.8,
    estNvBase: 12.0,
    fpsPct: 54,
    fpsText: "16.2 fps (12.0–18.4)",
    fidelityPct: 68,
    fidelityText: "68% • iluminação e estabilidade em evolução",
    vramReqGb: 11.4,
    ramReqGb: 21,
    memPct: 65,
    notes: "Testes contínuos de estabilidade e iluminação • foco em reduzir pressão de memória e quedas bruscas",
    verdict: "Menor exigência de RAM/VRAM que a build principal, ainda em faixa baixa de quadros para sessões longas.",
    fallbackCommit: "Sincronizando commit de readmet3xt-lab/foxhound..."
  },
  {
    id: "dexnom-vi",
    avatar: "DN",
    name: "DexNom",
    repo: "DexNom/VIctory",
    hasRepo: true,
    rtEnabled: false,
    rtLabel: "RT desligado",
    progress: 44.8,
    stage: "Jogável",
    stepsDone: 3,
    testers: 56,
    amdFps: "AMD · 13.4 fps",
    nvFps: "NVIDIA · 8.9 fps",
    estAmdBase: 13.4,
    estNvBase: 8.9,
    fpsPct: 41,
    fpsText: "12.6 fps (10.5–14.8)",
    fidelityPct: 57,
    fidelityText: "57% • otimização de shaders em andamento",
    vramReqGb: 10.5,
    ramReqGb: 20,
    memPct: 58,
    notes: "56 testadores • foco em carregamento rápido e redução de stutters iniciais",
    verdict: "Consumo intermediário de memória; bom candidato para acompanhar evolução em setups médios.",
    fallbackCommit: "Sincronizando commit de DexNom/VIctory..."
  },
  {
    id: "whiplash-proj",
    avatar: "Wh",
    name: "Project Whiplash",
    repo: "",
    hasRepo: false,
    rtEnabled: false,
    rtLabel: "RT desligado",
    progress: 38.2,
    stage: "No mundo",
    stepsDone: 3,
    testers: 88,
    amdFps: "AMD · 11.8 fps",
    nvFps: "NVIDIA · 9.4 fps",
    estAmdBase: 11.8,
    estNvBase: 9.4,
    fpsPct: 36,
    fpsText: "11.2 fps (9.0–13.5)",
    fidelityPct: 52,
    fidelityText: "52% • exploração aberta com quedas em áreas densas",
    vramReqGb: 9.8,
    ramReqGb: 18,
    memPct: 52,
    notes: "88 testadores • exploração em mundo aberto em validação contínua",
    verdict: "Exigência mais moderada de memória, mas ainda sensível a áreas de alta densidade.",
    fallbackCommit: "Acompanhamento interno NBS (sem repositório público vinculado)"
  },
  {
    id: "dark-victory",
    avatar: "DV",
    name: "Dark Victory",
    repo: "",
    hasRepo: false,
    rtEnabled: true,
    rtLabel: "RT ligado",
    progress: 32.5,
    stage: "No mundo",
    stepsDone: 2,
    testers: 64,
    amdFps: "AMD · 10.5 fps",
    nvFps: "NVIDIA · 11.2 fps",
    estAmdBase: 10.5,
    estNvBase: 11.2,
    fpsPct: 32,
    fpsText: "10.8 fps (8.5–12.9)",
    fidelityPct: 59,
    fidelityText: "59% • reflexos e sombras sob ajuste",
    vramReqGb: 12.0,
    ramReqGb: 22,
    memPct: 68,
    notes: "64 testadores • testes de renderização noturna e reflexos ativos",
    verdict: "Peso extra de memória por conta de recursos de iluminação/reflexos ativos.",
    fallbackCommit: "Acompanhamento interno NBS (sem repositório público vinculado)"
  },
  {
    id: "nbs-pulse-core",
    avatar: "PC",
    name: "Pulse Core",
    repo: "",
    hasRepo: false,
    rtEnabled: false,
    rtLabel: "RT desligado",
    progress: 24.0,
    stage: "Menu principal",
    stepsDone: 2,
    testers: 42,
    amdFps: "AMD · 19.0 fps",
    nvFps: "NVIDIA · 16.5 fps",
    estAmdBase: 19.0,
    estNvBase: 16.5,
    fpsPct: 28,
    fpsText: "18.0 fps (menus/transição)",
    fidelityPct: 45,
    fidelityText: "45% • em transição para testes de mundo",
    vramReqGb: 8.0,
    ramReqGb: 16,
    memPct: 44,
    notes: "42 testadores • foco em estabilidade de inicialização e telemetria limpa",
    verdict: "Perfil leve em memória de referência, ainda em fase inicial de exploração.",
    fallbackCommit: "Acompanhamento interno NBS (sem repositório público vinculado)"
  },
  {
    id: "vortex-loader",
    avatar: "VL",
    name: "Vortex Compatibility Layer",
    repo: "",
    hasRepo: false,
    rtEnabled: true,
    rtLabel: "RT ligado",
    progress: 15.6,
    stage: "Primeiro frame",
    stepsDone: 1,
    testers: 29,
    amdFps: "AMD · 9.2 fps",
    nvFps: "NVIDIA · 10.1 fps",
    estAmdBase: 9.2,
    estNvBase: 10.1,
    fpsPct: 20,
    fpsText: "9.6 fps (testes iniciais)",
    fidelityPct: 38,
    fidelityText: "38% • estágio inicial de captura de frame",
    vramReqGb: 8.5,
    ramReqGb: 16,
    memPct: 46,
    notes: "29 testadores • validação inicial de pipeline e captura de quadros",
    verdict: "Ainda em estágio inicial; acompanhar commits futuros antes de tirar conclusões de jogabilidade.",
    fallbackCommit: "Acompanhamento interno NBS (sem repositório público vinculado)"
  }
];

const LOG_ENTRIES = [
  {
    id: "l1",
    cat: "memoria",
    tag: "MEMÓRIA • VRAM & RAM",
    time: "Radar GTA VI • NBS",
    text: "Builds no topo do ranking ainda exigem bastante RAM e VRAM; setups com 16 GB de RAM e 8 GB de VRAM costumam ter margem apertada."
  },
  {
    id: "l2",
    cat: "estabilidade",
    tag: "ESTABILIDADE • FPS",
    time: "Radar GTA VI • NBS",
    text: "Mesmo quando uma build atinge o estágio Jogável, a taxa média de quadros ainda fica baixa para sessões longas."
  },
  {
    id: "l3",
    cat: "memoria",
    tag: "PISTA • INTERATIVA",
    time: "Radar GTA VI • NBS",
    text: "Passe o mouse nos marcadores da pista para abrir o pop-up rápido ao lado do cursor e clique nos projetos com repositório para abrir o GitHub."
  }
];

const STAGES = ["Exe rodando", "Primeiro frame", "Menu principal", "No mundo", "Jogável"];
const VALID_TABS = ["race", "pc-check", "compare", "logs"];
const MILESTONE_START_MS = new Date("2026-11-23T11:36:00-03:00").getTime();
const AUTO_SYNC_MS = 60 * 1000;

const state = {
  tab: "race",
  rt: "all",
  sort: "progress",
  gpu: "amd",
  vram: 12,
  ram: 24,
  logcat: "all",
  selectedId: "victory-amd",
  obs: false,
  autoRotate: false,
  lastSyncAt: null,
  latestCommits: {}
};

function computeOverallMetrics() {
  const sorted = [...BUILDS].sort((a, b) => Number(b.progress) - Number(a.progress));
  const leader = sorted[0] || BUILDS[0];
  const top3 = sorted.slice(0, 3);
  const others = sorted.slice(1);

  const top3Avg = top3.reduce((acc, item) => acc + Number(item.progress), 0) / Math.max(1, top3.length);
  const allAvg = sorted.reduce((acc, item) => acc + Number(item.progress), 0) / Math.max(1, sorted.length);
  const othersAvg = others.length
    ? others.reduce((acc, item) => acc + Number(item.progress), 0) / others.length
    : 0;

  // Base do líder + contribuição moderada das demais builds (limitado a 100%)
  const leaderVal = Number(leader.progress);
  const contributionFromOthers = (othersAvg / 100) * 3.5;
  const nbsTotal = Number(Math.min(100, leaderVal + contributionFromOthers).toFixed(1));
  const testersSum = BUILDS.reduce((acc, item) => acc + (item.testers || 0), 0);

  return {
    leader,
    top3Avg,
    allAvg,
    nbsTotal,
    testersSum,
    count: BUILDS.length
  };
}

function getGitHubUrl(build) {
  if (!build || !build.hasRepo || !build.repo) return "";
  return `https://github.com/${build.repo}`;
}

function pad2(n) {
  return String(Math.max(0, Math.floor(n))).padStart(2, "0");
}

function updateLiveTimer() {
  const diffSec = Math.max(0, Math.floor((Date.now() - MILESTONE_START_MS) / 1000));
  const days = Math.floor(diffSec / 86400);
  const hours = Math.floor((diffSec % 86400) / 3600);
  const mins = Math.floor((diffSec % 3600) / 60);
  const secs = diffSec % 60;

  const dEl = document.getElementById("tDays");
  const hEl = document.getElementById("tHours");
  const mEl = document.getElementById("tMins");
  const sEl = document.getElementById("tSecs");

  if (dEl) dEl.textContent = pad2(days);
  if (hEl) hEl.textContent = pad2(hours);
  if (mEl) mEl.textContent = pad2(mins);
  if (sEl) sEl.textContent = pad2(secs);

  const info = document.getElementById("syncInfo");
  if (info && state.lastSyncAt) {
    const agoSec = Math.max(0, Math.floor((Date.now() - state.lastSyncAt) / 1000));
    if (agoSec < 10) info.textContent = "Atualizado agora • Auto 60s";
    else if (agoSec < 60) info.textContent = `Atualizado há ${agoSec}s • Auto 60s`;
    else info.textContent = `Atualizado há ${Math.floor(agoSec / 60)} min • Auto 60s`; } }  function showToast(msg) { const toast = document.getElementById("toast"); if (!toast) return; toast.textContent = msg; toast.classList.add("show"); clearTimeout(showToast._t); showToast._t = setTimeout(() => toast.classList.remove("show"), 2300); }  function moveCursorPop(e) { const pop = document.getElementById("cursorPop"); if (!pop \vert{}\vert{} !pop.classList.contains("visible")) return;  const pad = 16; const w = pop.offsetWidth \vert{}\vert{} 260; const h = pop.offsetHeight \vert{}\vert{} 86;  let x = e.clientX + pad; let y = e.clientY + pad;  if (x + w > window.innerWidth - 10) x = e.clientX - w - pad; if (y + h > window.innerHeight - 10) y = e.clientY - h - pad;  pop.style.transform = `translate3d(${Math.max(8, x)}px, ${Math.max(8, y)}px, 0)`; }  function showCursorPopForBuild(build, e) { const pop = document.getElementById("cursorPop"); if (!pop \vert{}\vert{} !build) return;  const cpTitle = document.getElementById("cpTitle"); const cpPct = document.getElementById("cpPct"); const cpSub = document.getElementById("cpSub"); const cpFps = document.getElementById("cpFps");  if (cpTitle) cpTitle.textContent = build.name; if (cpPct) cpPct.textContent = `${Number(build.progress).toFixed(1)}%`;
  if (cpSub) cpSub.textContent = `${build.stage} •${build.rtLabel} • ${build.testers} testadores`; if (cpFps) cpFps.textContent = `${build.amdFps}  |  ${build.nvFps}`;  pop.classList.add("visible"); if (e) moveCursorPop(e); }  function hideCursorPop() { const pop = document.getElementById("cursorPop"); if (!pop) return; pop.classList.remove("visible"); pop.style.transform = "translate3d(-9999px, -9999px, 0)"; }  function setActiveTab(tabName, updateHash = true) { hideCursorPop(); const nextTab = VALID_TABS.includes(tabName) ? tabName : "race"; state.tab = nextTab;  document.querySelectorAll(".tab-btn").forEach((btn) => { btn.classList.toggle("active", btn.dataset.tab === nextTab); });  document.querySelectorAll(".tab-panel").forEach((panel) => { panel.classList.toggle("active", panel.id === `tab-${nextTab}`);
  });

  if (updateHash && window.location.hash !== `#${nextTab}`) { history.replaceState(null, "", `#${nextTab}`);
  }
}

function syncTabFromHash() {
  const raw = (window.location.hash || "#race").replace(/^#/, "");
  setActiveTab(raw, false);
}

function evaluateFit(build) {
  const vramDiff = Number((state.vram - build.vramReqGb).toFixed(1));
  const ramDiff = Number((state.ram - build.ramReqGb).toFixed(1));
  const score = Math.max(5, Math.min(99, Math.round(70 + vramDiff * 4 + ramDiff * 1.5)));

  const baseFps = state.gpu === "amd" ? build.estAmdBase : build.estNvBase;
  const memFactor = Math.max(0.72, Math.min(1.18, 1 + vramDiff * 0.025 + ramDiff * 0.008));
  const estFps = Number((baseFps * memFactor).toFixed(1));

  let bottleneck = "Equilibrado para o perfil atual";
  if (vramDiff < -1.5 && ramDiff < -3) bottleneck = "VRAM e RAM abaixo da referência";
  else if (vramDiff < -1.5) bottleneck = "VRAM é o principal gargalo";
  else if (ramDiff < -3) bottleneck = "RAM do sistema é o principal gargalo";

  if (vramDiff >= 0 && ramDiff >= 0) {
    return { label: `Folga NBS (${score}%)`, cls: "fit-ok", score, vramDiff, ramDiff, estFps, bottleneck };
  }
  if (vramDiff >= -2.5 && ramDiff >= -6) {
    return { label: `Aperto moderado (${score}%)`, cls: "fit-warn", score, vramDiff, ramDiff, estFps, bottleneck };
  }
  return { label: `Acima da folga (${score}%)`, cls: "fit-tight", score, vramDiff, ramDiff, estFps, bottleneck };
}

function formatDelta(val, unit) {
  return val >= 0 ? `+${val}${unit}` : `${val}${unit}`;
}

function renderOverallAndKpis() {
  const m = computeOverallMetrics();

  const overallPctEl = document.getElementById("overallPct");
  const leaderNameEl = document.getElementById("leaderName");
  const leaderRtEl = document.getElementById("leaderRt");
  const leaderStageEl = document.getElementById("leaderStage");
  const leaderPctEl = document.getElementById("leaderPct");

  if (overallPctEl) overallPctEl.textContent = `${m.nbsTotal.toFixed(1)}\%`; if (leaderNameEl) leaderNameEl.textContent = m.leader.name; if (leaderRtEl) leaderRtEl.textContent = m.leader.rtLabel; if (leaderStageEl) leaderStageEl.textContent = `“${m.leader.stage}”`;
  if (leaderPctEl) leaderPctEl.textContent = `${Number(m.leader.progress).toFixed(1)}\%`;  const stageEl = document.getElementById("kpiStage"); const avgEl = document.getElementById("kpiAvg"); const testersEl = document.getElementById("kpiTesters"); const countEl = document.getElementById("kpiCount");  if (stageEl) stageEl.textContent = m.leader?.stage \vert{}\vert{} "Jogável"; if (avgEl) avgEl.textContent = `${m.top3Avg.toFixed(1)}%`;
  if (testersEl) testersEl.textContent = m.testersSum.toLocaleString("pt-BR");
  if (countEl) countEl.textContent = String(m.count);
}

// Calcula a posição real na barra (0..100%) e distribui os chips evitando sobreposição,
// mantendo a linha curva conectada ao ponto exato da % de cada build.
function renderRaceway() {
  const markersEl = document.getElementById("racewayMarkers");
  const connectorsEl = document.getElementById("racewayConnectors");
  const fillEl = document.getElementById("racewayFill");
  const pctLabel = document.getElementById("racewayPctLabel");
  if (!markersEl || !connectorsEl) return;

  const m = computeOverallMetrics();
  const overallClamped = Math.min(100, Math.max(0, m.nbsTotal));

  if (fillEl) fillEl.style.width = `${overallClamped}\%`; if (pctLabel) pctLabel.textContent = `${overallClamped.toFixed(1)}%`;

  // Ordena da menor % para a maior % (ex.: VL no início -> VA no topo da barra)
  const sortedAsc = [...BUILDS].sort((a, b) => Number(a.progress) - Number(b.progress));

  // Posição real na barra em % (com respiro nas pontas 2%..98%)
  const rawPositions = sortedAsc.map((b) => {
    const pct = Math.min(100, Math.max(0, Number(b.progress) || 0));
    return {
      build: b,
      truePct: pct,
      barPct: 2 + (pct / 100) * 96
    };
  });

  // Espaçamento horizontal dos chips acima para não encavalarem, mantendo a ordem ascendente
  const minChipGap = 11.5;
  const chipPctList = [];
  for (let i = 0; i < rawPositions.length; i++) {
    let target = rawPositions[i].barPct;
    if (i > 0) {
      target = Math.max(target, chipPctList[i - 1] + minChipGap);
    }
    chipPctList.push(target);
  }
  const maxAllowedChip = 96.5;
  if (chipPctList.length > 0 && chipPctList[chipPctList.length - 1] > maxAllowedChip) {
    const shift = chipPctList[chipPctList.length - 1] - maxAllowedChip;
    for (let i = 0; i < chipPctList.length; i++) {
      chipPctList[i] = Math.max(3.5, chipPctList[i] - shift);
    }
    for (let i = 1; i < chipPctList.length; i++) {
      if (chipPctList[i] < chipPctList[i - 1] + minChipGap * 0.78) {
        chipPctList[i] = chipPctList[i - 1] + minChipGap * 0.78;
      }
    }
  }

  let svgPaths = "";
  const markerHtml = rawPositions.map((item, idx) => {
    const b = item.build;
    const isSel = b.id === state.selectedId;
    const chipX = chipPctList[idx];
    const barX = item.barPct;

    // Coordenadas no viewBox 1000 x 48: topo (y=2) sai da base do chip, base (y=46) encosta na barra
    const x1 = (chipX / 100) * 1000;
    const x2 = (barX / 100) * 1000;
    const y1 = 2;
    const y2 = 46;
    const midY = (y1 + y2) / 2;
    const strokeColor = isSel ? "#60a5fa" : "rgba(148, 163, 184, 0.42)";
    const strokeWidth = isSel ? "2.4" : "1.6";

    svgPaths += `
      <path d="M ${x1.toFixed(1)}${y1} C ${x1.toFixed(1)}${midY.toFixed(1)}, ${x2.toFixed(1)}${midY.toFixed(1)}, ${x2.toFixed(1)}${y2}"
            fill="none" stroke="${strokeColor}" stroke-width="${strokeWidth}" />
      <circle cx="${x2.toFixed(1)}" cy="${y2}" r="${isSel ? "3.8" : "2.6"}"
              fill="${isSel ? "#60a5fa" : "#94a3b8"}" />
    `;

    return `
      <div class="marker-node ${isSel ? "active" : ""}" style="left:${chipX}%;" data-id
