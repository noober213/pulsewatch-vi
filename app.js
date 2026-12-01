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
    progress: 65.9,
    stage: "Jogável",
    stepsDone: 5,
    testers: 205,
    amdFps: "AMD · 15.3 fps",
    nvFps: "NVIDIA · 5.8 fps",
    estAmdBase: 15.3,
    estNvBase: 5.8,
    fpsPct: 50,
    fpsText: "15.6 fps (14.7–16.5)",
    fidelityPct: 63,
    fidelityText: "63% · conta 49% abaixo de 20 fps",
    vramReqGb: 13.2,
    ramReqGb: 27,
    memPct: 78,
    notes: "205 testadores, 54 com provas • etapa mais avançada confirmada: Jogável (em 87% dos PCs testados) • 1.39 travamentos por hora",
    verdict: "Exige mais de 13.2 GB de vídeo e 27 GB de RAM; vantagem clara no recorte AMD nos testes atuais.",
    fallbackCommit: "Sincronizando commit de eikkapine/victory-amd..."
  },
  {
    id: "foxhound",
    avatar: "FH",
    name: "foxhound",
    repo: "readmet3xt-lab/foxhound",
    hasRepo: true,
    rtEnabled: false,
    rtLabel: "RT desligado",
    progress: 60.5,
    stage: "Jogável",
    stepsDone: 5,
    testers: 416,
    amdFps: "AMD · 15.8 fps",
    nvFps: "NVIDIA · 14.6 fps",
    estAmdBase: 15.8,
    estNvBase: 14.6,
    fpsPct: 52,
    fpsText: "15.8 fps (AMD) / 14.6 fps (NVIDIA)",
    fidelityPct: 68,
    fidelityText: "68% • iluminação e estabilidade em evolução",
    vramReqGb: 11.4,
    ramReqGb: 21,
    memPct: 65,
    notes: "416 testadores, 80 com provas • etapa mais avançada confirmada: Jogável (em 84% dos PCs testados) • 0.89 travamentos por hora",
    verdict: "Maior base de testadores do ranking (416) e menor taxa de travamentos/hora entre os líderes.",
    fallbackCommit: "Sincronizando commit de readmet3xt-lab/foxhound..."
  },
  {
    id: "victory-nvidia",
    avatar: "VN",
    name: "Victory-NVIDIA",
    repo: "trustno1-coder/VIctory-NVIDIA",
    hasRepo: true,
    rtEnabled: false,
    rtLabel: "RT desligado",
    progress: 58.8,
    stage: "Jogável",
    stepsDone: 5,
    testers: 602,
    amdFps: "AMD · 13.4 fps",
    nvFps: "NVIDIA · 12.4 fps",
    estAmdBase: 13.4,
    estNvBase: 12.4,
    fpsPct: 42,
    fpsText: "12.7 fps (12.3–13.1)",
    fidelityPct: 62,
    fidelityText: "62% · conta 39% abaixo de 20 fps",
    vramReqGb: 13.7,
    ramReqGb: 35,
    memPct: 86,
    notes: "602 testadores, 90 com provas • etapa mais avançada confirmada: Jogável (em 80% dos PCs testados) • 0.98 travamentos por hora",
    verdict: "Maior volume de relatos (602 testadores), porém exige 13.7 GB de VRAM e mais de 35 GB de RAM.",
    fallbackCommit: "Sincronizando commit de trustno1-coder/VIctory-NVIDIA..."
  },
  {
    id: "whiplash-nvidia",
    avatar: "Wh",
    name: "Whiplash-NVIDIA",
    repo: "",
    hasRepo: false,
    rtEnabled: true,
    rtLabel: "RT ligado",
    progress: 58.6,
    stage: "Jogável",
    stepsDone: 5,
    testers: 75,
    amdFps: "AMD · —",
    nvFps: "NVIDIA · 12.3 fps",
    estAmdBase: 10.0,
    estNvBase: 12.3,
    fpsPct: 40,
    fpsText: "12.2 fps (11.2–13.4)",
    fidelityPct: 58,
    fidelityText: "58% · conta 35% abaixo de 20 fps",
    vramReqGb: 13.3,
    ramReqGb: 28,
    memPct: 80,
    notes: "75 testadores, 16 com provas • etapa mais avançada confirmada: Jogável (em 82% dos PCs testados) • 1.92 travamentos por hora",
    verdict: "Requer RT ligado para refletir o comportamento real; consome 13.3 GB de VRAM e 28 GB de RAM.",
    fallbackCommit: "Acompanhamento interno NBS (sem repositório público vinculado)"
  },
  {
    id: "dexnom-vi",
    avatar: "DN",
    name: "DexNom",
    repo: "DexNom/VIctory",
    hasRepo: true,
    rtEnabled: false,
    rtLabel: "RT desligado",
    progress: 45.0,
    stage: "Jogável",
    stepsDone: 5,
    testers: 57,
    amdFps: "AMD · 3.2 fps",
    nvFps: "NVIDIA · 3.2 fps",
    estAmdBase: 3.2,
    estNvBase: 3.2,
    fpsPct: 16,
    fpsText: "3.3 fps (2.8–3.8)",
    fidelityPct: 49,
    fidelityText: "49% · conta 8% abaixo de 20 fps",
    vramReqGb: 12.9,
    ramReqGb: 18,
    memPct: 72,
    notes: "57 testadores, 15 com provas • etapa mais avançada confirmada: Jogável (em 41% dos PCs testados) • 0.66 travamentos por hora",
    verdict: "Taxa de quadros bem baixa nos testes atuais e consumo elevado de memória de vídeo (12.9 GB).",
    fallbackCommit: "Sincronizando commit de DexNom/VIctory..."
  },
  {
    id: "whiplash-amd",
    avatar: "Wh",
    name: "Whiplash-AMD",
    repo: "",
    hasRepo: false,
    rtEnabled: true,
    rtLabel: "RT ligado",
    progress: 42.1,
    stage: "Jogável",
    stepsDone: 5,
    testers: 44,
    amdFps: "AMD · 6.7 fps",
    nvFps: "NVIDIA · —",
    estAmdBase: 6.7,
    estNvBase: 6.0,
    fpsPct: 24,
    fpsText: "6.3 fps (5.3–7.5)",
    fidelityPct: 71,
    fidelityText: "71% · conta 22% abaixo de 20 fps",
    vramReqGb: 11.0,
    ramReqGb: 20,
    memPct: 30,
    notes: "44 testadores, 7 com provas • etapa mais avançada confirmada: Jogável (em 62% dos PCs testados) • 1.22 travamentos por hora",
    verdict: "Fidelidade visual alta nos relatos (71%), mas taxa de quadros ainda baixa e faltam 2 relatórios de memória.",
    fallbackCommit: "Acompanhamento interno NBS (sem repositório público vinculado)"
  },
  {
    id: "nvictory",
    avatar: "NV",
    name: "NVIctory",
    repo: "n-romanovich/NVIctory",
    hasRepo: true,
    rtEnabled: true,
    rtLabel: "RT ligado",
    progress: 41.1,
    stage: "Jogável",
    stepsDone: 5,
    testers: 27,
    amdFps: "AMD · —",
    nvFps: "NVIDIA · 2.1 fps",
    estAmdBase: 2.0,
    estNvBase: 2.1,
    fpsPct: 12,
    fpsText: "2.2 fps (1.9–2.6)",
    fidelityPct: 50,
    fidelityText: "50% · conta 6% abaixo de 20 fps",
    vramReqGb: 13.6,
    ramReqGb: 26,
    memPct: 77,
    notes: "27 testadores, 12 com provas • etapa mais avançada confirmada: Jogável (em 57% dos PCs testados) • 0.9 travamentos por hora",
    verdict: "Focado em NVIDIA com RT ligado; exige 13.6 GB de VRAM e 26 GB de RAM com FPS inicial baixo.",
    fallbackCommit: "Sincronizando commit de n-romanovich/NVIctory..."
  },
  {
    id: "revictory",
    avatar: "RV",
    name: "ReVIctory",
    repo: "ReTerryDavis/ReVIctory",
    hasRepo: true,
    rtEnabled: false,
    rtLabel: "RT desligado",
    progress: 39.2,
    stage: "Jogável",
    stepsDone: 5,
    testers: 29,
    amdFps: "AMD · 18.9 fps",
    nvFps: "NVIDIA · 3 fps",
    estAmdBase: 18.9,
    estNvBase: 3.0,
    fpsPct: 45,
    fpsText: "18.9 fps AMD / 3 fps NVIDIA (falta 1 relatório)",
    fidelityPct: 72,
    fidelityText: "72% · conta 0% abaixo de 20 fps",
    vramReqGb: 12.0,
    ramReqGb: 23,
    memPct: 68,
    notes: "29 testadores, 13 com provas • etapa mais avançada confirmada: Jogável (em 78% dos PCs testados) • 0.04 travamentos por hora",
    verdict: "Excelente estabilidade (0.04 travamentos/h) e bom desempenho em AMD (18.9 fps), exigindo 12 GB VRAM e 23 GB RAM.",
    fallbackCommit: "Sincronizando commit de ReTerryDavis/ReVIctory..."
  },
  {
    id: "slaktarn-vi",
    avatar: "SV",
    name: "SlaktarnVI",
    repo: "Slaktarn700/SlaktarnVI",
    hasRepo: true,
    rtEnabled: false,
    rtLabel: "RT desligado",
    progress: 37.9,
    stage: "Jogável",
    stepsDone: 5,
    testers: 28,
    amdFps: "AMD · 23.4 fps",
    nvFps: "NVIDIA · 3.1 fps",
    estAmdBase: 23.4,
    estNvBase: 3.1,
    fpsPct: 55,
    fpsText: "23.4 fps AMD / 3.1 fps NVIDIA (faltam 2 relatórios)",
    fidelityPct: 80,
    fidelityText: "80% · conta 0% abaixo de 20 fps",
    vramReqGb: 12.0,
    ramReqGb: 29,
    memPct: 74,
    notes: "28 testadores, 12 com provas • etapa mais avançada confirmada: Jogável (em 73% dos PCs testados) • 0.03 travamentos por hora",
    verdict: "Maior média de FPS em AMD (23.4 fps) e baixíssima taxa de crashes (0.03/h), exigindo 12 GB VRAM e 29 GB RAM.",
    fallbackCommit: "Sincronizando commit de Slaktarn700/SlaktarnVI..."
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

 // Progresso geral espelha exatamente a maior percentagem entre os projetos
  const leaderVal = Number(leader.progress);
  const nbsTotal = Number(Math.min(100, Math.max(0, leaderVal)).toFixed(1));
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
    else info.textContent = `Atualizado há ${Math.floor(agoSec / 60)} min • Auto 60s`;
  }
}

function showToast(msg) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => toast.classList.remove("show"), 2300);
}

function moveCursorPop(e) {
  const pop = document.getElementById("cursorPop");
  if (!pop || !pop.classList.contains("visible")) return;

  const pad = 16;
  const w = pop.offsetWidth || 260;
  const h = pop.offsetHeight || 86;

  let x = e.clientX + pad;
  let y = e.clientY + pad;

  if (x + w > window.innerWidth - 10) x = e.clientX - w - pad;
  if (y + h > window.innerHeight - 10) y = e.clientY - h - pad;

  pop.style.transform = `translate3d(${Math.max(8, x)}px, ${Math.max(8, y)}px, 0)`;
}

function showCursorPopForBuild(build, e) {
  const pop = document.getElementById("cursorPop");
  if (!pop || !build) return;

  const cpTitle = document.getElementById("cpTitle");
  const cpPct = document.getElementById("cpPct");
  const cpSub = document.getElementById("cpSub");
  const cpFps = document.getElementById("cpFps");

  if (cpTitle) cpTitle.textContent = build.name;
  if (cpPct) cpPct.textContent = `${Number(build.progress).toFixed(1)}%`;
  if (cpSub) cpSub.textContent = `${build.stage} • ${build.rtLabel} • ${build.testers} testadores`;
  if (cpFps) cpFps.textContent = `${build.amdFps}  |  ${build.nvFps}`;

  pop.classList.add("visible");
  if (e) moveCursorPop(e);
}

function hideCursorPop() {
  const pop = document.getElementById("cursorPop");
  if (!pop) return;
  pop.classList.remove("visible");
  pop.style.transform = "translate3d(-9999px, -9999px, 0)";
}

function setActiveTab(tabName, updateHash = true) {
  hideCursorPop();
  const nextTab = VALID_TABS.includes(tabName) ? tabName : "race";
  state.tab = nextTab;

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tab === nextTab);
  });

  document.querySelectorAll(".tab-panel").forEach((panel) => {
    panel.classList.toggle("active", panel.id === `tab-${nextTab}`);
  });

  if (updateHash && window.location.hash !== `#${nextTab}`) {
    history.replaceState(null, "", `#${nextTab}`);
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
  return val >= 0 ? `+${val} ${unit}` : `${val} ${unit}`;
}

function renderOverallAndKpis() {
  const m = computeOverallMetrics();

  const overallPctEl = document.getElementById("overallPct");
  const leaderNameEl = document.getElementById("leaderName");
  const leaderRtEl = document.getElementById("leaderRt");
  const leaderStageEl = document.getElementById("leaderStage");
  const leaderPctEl = document.getElementById("leaderPct");

  if (overallPctEl) overallPctEl.textContent = `${m.nbsTotal.toFixed(1)}%`;
  if (leaderNameEl) leaderNameEl.textContent = m.leader.name;
  if (leaderRtEl) leaderRtEl.textContent = m.leader.rtLabel;
  if (leaderStageEl) leaderStageEl.textContent = `“${m.leader.stage}”`;
  if (leaderPctEl) leaderPctEl.textContent = `${Number(m.leader.progress).toFixed(1)}%`;

  const stageEl = document.getElementById("kpiStage");
  const avgEl = document.getElementById("kpiAvg");
  const testersEl = document.getElementById("kpiTesters");
  const countEl = document.getElementById("kpiCount");

  if (stageEl) stageEl.textContent = m.leader?.stage || "Jogável";
  if (avgEl) avgEl.textContent = `${m.top3Avg.toFixed(1)}%`;
  if (testersEl) testersEl.textContent = m.testersSum.toLocaleString("pt-BR");
  if (countEl) countEl.textContent = String(m.count);
}

function renderRaceway() {
  const markersEl = document.getElementById("racewayMarkers");
  const connectorsEl = document.getElementById("racewayConnectors");
  const fillEl = document.getElementById("racewayFill");
  const pctLabel = document.getElementById("racewayPctLabel");
  if (!markersEl || !connectorsEl) return;

  const m = computeOverallMetrics();
  const overallClamped = Math.min(100, Math.max(0, m.nbsTotal));

  const sortedAsc = [...BUILDS].sort((a, b) => Number(a.progress) - Number(b.progress));

  const rawPositions = sortedAsc.map((b) => {
    const pct = Math.min(100, Math.max(0, Number(b.progress) || 0));
    return {
      build: b,
      truePct: pct,
      barPct: 2 + (pct / 100) * 96
    };
  });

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

  const wrapElForWidth = document.querySelector(".raceway-wrap");
  const trackElForWidth = document.getElementById("racewayBar");
  const lastBarPosPct = rawPositions.length
    ? rawPositions[rawPositions.length - 1].barPct
    : overallClamped;

  let targetBarWidth = lastBarPosPct;
  if (wrapElForWidth && trackElForWidth) {
    const wrapW = wrapElForWidth.getBoundingClientRect().width;
    const trackW = trackElForWidth.getBoundingClientRect().width;
    if (wrapW > 0 && trackW > 0) {
      targetBarWidth = ((lastBarPosPct / 100) * wrapW / trackW) * 100;
    }
  }
  targetBarWidth = Math.min(100, Math.max(0, targetBarWidth));

  if (fillEl) fillEl.style.width = `${targetBarWidth}%`;
  if (pctLabel) pctLabel.textContent = `${overallClamped.toFixed(1)}%`;

  let svgPaths = "";
  const markerHtml = rawPositions.map((item, idx) => {
    const b = item.build;
    const isSel = b.id === state.selectedId;
    const chipX = chipPctList[idx];
    const barX = item.barPct;

    const x1 = (chipX / 100) * 1000;
    const x2 = (barX / 100) * 1000;
    const y1 = 2;
    const y2 = 46;
    const midY = (y1 + y2) / 2;
    const strokeColor = isSel ? "#60a5fa" : "rgba(148, 163, 184, 0.42)";
    const strokeWidth = isSel ? "2.4" : "1.6";

    svgPaths += `
      <path d="M ${x1.toFixed(1)} ${y1} C ${x1.toFixed(1)} ${midY.toFixed(1)}, ${x2.toFixed(1)} ${midY.toFixed(1)}, ${x2.toFixed(1)} ${y2}"
            fill="none" stroke="${strokeColor}" stroke-width="${strokeWidth}" />
      <circle cx="${x2.toFixed(1)}" cy="${y2}" r="${isSel ? "3.8" : "2.6"}"
              fill="${isSel ? "#60a5fa" : "#94a3b8"}" />
    `;

    return `
      <div class="marker-node ${isSel ? "active" : ""}" style="left:${chipX}%;" data-id="${b.id}" title="${b.name} (${Number(b.progress).toFixed(1)}%)">
        <div class="marker-chip">${b.avatar}</div>
      </div>
    `;
  }).join("");

  connectorsEl.innerHTML = svgPaths;
  markersEl.innerHTML = markerHtml;

  const lastMarkerCircle = connectorsEl ? connectorsEl.querySelector("circle:last-of-type") : null;
  if (fillEl && trackElForWidth && lastMarkerCircle) {
    const trackRect = trackElForWidth.getBoundingClientRect();
    const circleRect = lastMarkerCircle.getBoundingClientRect();
    const circleCenterX = circleRect.left + circleRect.width / 2;
    const widthPx = Math.max(0, Math.min(trackRect.width, circleCenterX - trackRect.left));
    fillEl.style.width = `${widthPx}px`;
  }

  const activeBuild = BUILDS.find((b) => b.id === state.selectedId) || BUILDS[0];
  const popTitle = document.getElementById("popTitle");
  const popMeta = document.getElementById("popMeta");
  if (popTitle) popTitle.textContent = `${activeBuild.name} · ${Number(activeBuild.progress).toFixed(1)}%`;
  if (popMeta) popMeta.textContent = `${activeBuild.stage} • ${activeBuild.rtLabel} • ${activeBuild.testers} testadores`;

  markersEl.querySelectorAll(".marker-node").forEach((node) => {
    const build = BUILDS.find((item) => item.id === node.dataset.id);
    node.addEventListener("mouseenter", (e) => {
      if (build) showCursorPopForBuild(build, e);
    });
    node.addEventListener("mousemove", (e) => {
      if (build) showCursorPopForBuild(build, e);
    });
    node.addEventListener("click", (e) => {
      state.selectedId = node.dataset.id;
      renderRaceway();
      renderInspector();
      renderBuilds();
      if (build) showCursorPopForBuild(build, e);
    });
  });

  const wrapEl = document.querySelector(".raceway-wrap");
  if (wrapEl && !wrapEl.dataset.bound) {
    wrapEl.dataset.bound = "1";
    wrapEl.addEventListener("mouseleave", hideCursorPop);
  }

  const barEl = document.getElementById("racewayBar");
  if (barEl && !barEl.dataset.bound) {
    barEl.dataset.bound = "1";
    barEl.addEventListener("mousemove", (e) => {
      const rect = barEl.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      const hoverPct = ratio * 100;
      const closest = BUILDS.reduce((prev, curr) =>
        Math.abs(curr.progress - hoverPct) < Math.abs(prev.progress - hoverPct) ? curr : prev
      );
      showCursorPopForBuild(closest, e);
    });
  }
}

function renderInspector() {
  const selected = BUILDS.find((b) => b.id === state.selectedId) || BUILDS[0];
  const fit = evaluateFit(selected);
  const titleEl = document.getElementById("selectedTitle");
  const sumEl = document.getElementById("communitySummary");
  const boxEl = document.getElementById("inspectorBox");
  const cmpTag = document.getElementById("cmpSetupTag");

  const gpuLabel = state.gpu === "amd" ? "AMD Radeon" : "NVIDIA GeForce";
  if (cmpTag) cmpTag.textContent = `${gpuLabel} • ${state.vram} GB VRAM • ${state.ram} GB RAM`;

  if (titleEl) titleEl.textContent = `${selected.name} • NBS`;
  if (sumEl) {
    sumEl.textContent = `Setup selecionado: ${gpuLabel} • ${state.vram} GB VRAM • ${state.ram} GB RAM.`;
  }
  if (boxEl) {
    boxEl.innerHTML = `
      <div><strong>Diagnóstico NBS:</strong> ${selected.verdict}</div>
      <div style="margin-top:6px;color:#cbd5e1;">
        Margem vs. build: <strong>VRAM ${formatDelta(fit.vramDiff, "GB")}</strong> •
        <strong>RAM ${formatDelta(fit.ramDiff, "GB")}</strong> •
        <strong>${fit.label}</strong>
      </div>
      <div style="margin-top:6px;color:#fde68a;">
        Estimativa de referência: <strong>~${fit.estFps} fps</strong> (${fit.bottleneck})
      </div>
    `;
  }
}

function renderCompare() {
  const tbody = document.getElementById("compareBody");
  if (!tbody) return;

  tbody.innerHTML = BUILDS.map((b) => {
    const fit = evaluateFit(b);
    const ghUrl = getGitHubUrl(b);
    const titleCell = ghUrl
      ? `<a href="${ghUrl}" target="_blank" rel="noopener noreferrer" style="color:#ffffff;font-weight:800;text-decoration:none;">${b.name} ↗</a>
         <div style="font-size:11px;color:#94a3b8;">${b.repo}</div>`
      : `<strong style="color:#ffffff;">${b.name}</strong>
         <div style="font-size:11px;color:#64748b;">Acompanhamento NBS</div>`;

    return `
      <tr>
        <td>${titleCell}</td>
        <td><strong>${Number(b.progress).toFixed(1)}%</strong> <span style="color:#22d3ee;">(${b.stage})</span></td>
        <td>${b.rtLabel}</td>
        <td>${b.vramReqGb} GB / ${b.ramReqGb} GB</td>
        <td><span class="badge ${fit.cls}">${fit.label}</span></td>
        <td><strong>~${fit.estFps} fps</strong></td>
      </tr>
    `;
  }).join("");
}

function renderLogs() {
  const container = document.getElementById("logsList");
  if (!container) return;

  const filtered = LOG_ENTRIES.filter((item) => state.logcat === "all" || item.cat === state.logcat);
  container.innerHTML = filtered.map((item) => `
    <article class="log-item">
      <div class="log-meta">
        <span class="log-cat">${item.tag}</span>
        <span>${item.time}</span>
      </div>
      <p class="log-body">${item.text}</p>
    </article>
  `).join("");
}

function renderBuilds() {
  const list = document.getElementById("buildsList");
  if (!list) return;

  const items = BUILDS
    .filter((b) => {
      if (state.rt === "on") return b.rtEnabled;
      if (state.rt === "off") return !b.rtEnabled;
      return true;
    })
    .map((b) => ({ build: b, fit: evaluateFit(b) }))
    .sort((a, b) => {
      if (state.sort === "fit") return b.fit.score - a.fit.score;
      return b.build.progress - a.build.progress;
    });

  list.innerHTML = items.map(({ build: b, fit }, idx) => {
    const isSelected = b.id === state.selectedId;
    const ghUrl = getGitHubUrl(b);
    const bars = STAGES.map((_, i) => {
      const w = i < b.stepsDone ? 100 : (i === b.stepsDone ? 45 : 0);
      return `<div class="step-bar"><i style="width:${w}%"></i></div>`;
    }).join("");

    const legends = STAGES.map((label, i) => {
      const c = i <= b.stepsDone ? "#a78bfa" : "#64748b";
      return `<span><strong style="color:${c}">•</strong> ${label}</span>`;
    }).join("");

    const commitText = state.latestCommits[b.repo] || b.fallbackCommit;

    const headerTitleHtml = ghUrl
      ? `<a href="${ghUrl}" target="_blank" rel="noopener noreferrer" class="build-title" style="color:#ffffff;text-decoration:none;">
           ${b.name} ↗
         </a>
         <div class="build-repo">
           <a href="${ghUrl}" target="_blank" rel="noopener noreferrer" style="color:inherit;text-decoration:none;">
             ${b.repo}
           </a>
         </div>`
      : `<div class="build-title">${b.name}</div>
         <div class="build-repo" style="color:#64748b;">Monitoramento NBS</div>`;

    const selectBtnHtml = ghUrl
      ? `<button type="button" class="select-only-btn" data-select-id="${b.id}" style="padding:4px 10px;font-size:11px;border-radius:999px;">
           Selecionar no Simulador
         </button>`
      : "";

    return `
      <article class="build-card ${isSelected ? "selected" : ""}" data-id="${b.id}" data-gh="${ghUrl}">
        <div class="build-head">
          <div class="build-id">
            <div class="rank">#${idx + 1}</div>
            <div class="avatar">${b.avatar}</div>
            <div>${headerTitleHtml}</div>
          </div>
          <div class="score-box">
            <div class="score-num">${Number(b.progress).toFixed(1)}%</div>
            <div class="score-stage">${b.stage}</div>
          </div>
        </div>

        <div class="badges">
          <span class="badge rt">${b.rtLabel}</span>
          <span class="badge amd">${b.amdFps}</span>
          <span class="badge nv">${b.nvFps}</span>
          <span class="badge ${fit.cls}">${fit.label}</span>
          ${selectBtnHtml}
        </div>

        <p class="notes">${b.notes}</p>

        <div class="steps">${bars}</div>
        <div class="step-labels">${legends}</div>

        <div class="metrics">
          <div>
            <div class="m-top"><span class="m-name">Taxa de quadros</span><span class="m-val">${b.fpsText}</span></div>
            <div class="track"><div class="fill" style="width:${b.fpsPct}%;background:linear-gradient(90deg,#8b5cf6,#22d3ee);"></div></div>
          </div>
          <div>
            <div class="m-top"><span class="m-name">Fidelidade gráfica</span><span class="m-val">${b.fidelityText}</span></div>
            <div class="track"><div class="fill" style="width:${b.fidelityPct}%;background:linear-gradient(90deg,#f59e0b,#8b5cf6);"></div></div>
          </div>
          <div>
            <div class="m-top"><span class="m-name">Uso de memória</span><span class="m-val">${b.vramReqGb} GB VRAM • ${b.ramReqGb} GB RAM</span></div>
            <div class="track"><div class="fill" style="width:${b.memPct}%;background:linear-gradient(90deg,#10b981,#8b5cf6);"></div></div>
          </div>
        </div>

        <div class="commit-box">
          <span><strong>Status / Commit:</strong> <span class="commit-msg">${commitText}</span></span>
          <span>NBS Setup: ${state.ram} GB RAM / ${state.vram} GB VRAM</span>
        </div>
      </article>
    `;
  }).join("");

  list.querySelectorAll(".select-only-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      state.selectedId = btn.dataset.selectId;
      renderRaceway();
      renderInspector();
      renderBuilds();
      showToast("Build selecionada no simulador!");
    });
  });

  list.querySelectorAll(".build-card").forEach((card) => {
    card.addEventListener("click", (e) => {
      if (e.target.closest("a") || e.target.closest("button")) return;
      state.selectedId = card.dataset.id;
      renderRaceway();
      renderInspector();
      renderBuilds();
      if (card.dataset.gh) {
        window.open(card.dataset.gh, "_blank", "noopener,noreferrer");
      }
    });
  });
}

async function syncGitHub() {
  const info = document.getElementById("syncInfo");
  const banner = document.getElementById("statusBanner");
  if (info) info.textContent = "Sincronizando rápido...";
  if (banner) { banner.style.display = "none"; banner.textContent = ""; }

  const trackedBuilds = BUILDS.filter((b) => b.hasRepo && b.repo);

  const results = await Promise.all(
    trackedBuilds.map(async (b) => {
      try {
        const res = await fetch(`https://api.github.com/repos/${b.repo}/commits?per_page=1`);
        if (!res.ok) return { repo: b.repo, ok: false };
        const data = await res.json();
        const msg = Array.isArray(data) && data[0]?.commit?.message
          ? String(data[0].commit.message).split("\n")[0]
          : "Commit sem mensagem";
        return { repo: b.repo, ok: true, msg };
      } catch {
        return { repo: b.repo, ok: false };
      }
    })
  );

  let errors = 0;
  for (const r of results) {
    if (r.ok && r.msg) state.latestCommits[r.repo] = r.msg;
    else errors++;
  }

  state.lastSyncAt = Date.now();
  updateLiveTimer();

  const footerMeta = document.getElementById("footerSyncMeta");
  if (footerMeta) {
    const hora = new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
    footerMeta.textContent = `Última checagem às ${hora} • ${BUILDS.length} builds monitoradas.`;
  }

  if (errors > 0 && banner) {
    banner.style.display = "block";
    banner.textContent = "Limite temporário da API pública do GitHub atingido em um dos repositórios; os dados de referência continuam ativos.";
  }

  renderBuilds();
}

function applyPreset(presetKey) {
  const vramEl = document.getElementById("vramSelect");
  const ramEl = document.getElementById("ramSelect");

  if (presetKey === "entry16") {
    state.vram = 8;
    state.ram = 16;
  } else if (presetKey === "high32") {
    state.vram = 16;
    state.ram = 32;
  } else {
    state.vram = 12;
    state.ram = 24;
  }

  if (vramEl) vramEl.value = String(state.vram);
  if (ramEl) ramEl.value = String(state.ram);

  document.querySelectorAll(".preset-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.preset === presetKey);
  });

  renderInspector();
  renderCompare();
  renderBuilds();
}

async function copyShareUrl() {
  const base = `${window.location.origin}${window.location.pathname}`;
  const targetUrl = `${base}#${state.tab}`;
  try {
    await navigator.clipboard.writeText(targetUrl);
    showToast(`Link copiado: ${targetUrl}`);
  } catch {
    showToast(targetUrl);
  }
}

async function copyTweetSummary() {
  const m = computeOverallMetrics();
  const fit = evaluateFit(m.leader);
  const base = `${window.location.origin}${window.location.pathname}`;
  const text =
    `Radar GTA VI (NBS) • Índice Geral: ${m.nbsTotal.toFixed(1)}% | Líder: ${m.leader.name} (${Number(m.leader.progress).toFixed(1)}% • ${m.leader.stage})\n` +
    `Setup teste: ${state.gpu.toUpperCase()} ${state.vram}GB VRAM / ${state.ram}GB RAM -> ${fit.label}\n` +
    `${base}#${state.tab}`;

  try {
    await navigator.clipboard.writeText(text);
    showToast("Resumo pronto para colar no X copiado!");
  } catch {
    showToast("Resumo gerado!");
  }
}

function bindEvents() {
  window.addEventListener("hashchange", syncTabFromHash);
  window.addEventListener("scroll", hideCursorPop, { passive: true });
  window.addEventListener("resize", () => {
    renderRaceway();
  }, { passive: true });

  document.addEventListener("mousemove", (e) => {
    const pop = document.getElementById("cursorPop");
    if (!pop || !pop.classList.contains("visible")) return;
    const overTrack = e.target.closest && e.target.closest(".raceway-wrap");
    if (!overTrack) hideCursorPop();
  });

  document.querySelectorAll("[data-tab]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      setActiveTab(el.dataset.tab, true);
    });
  });

  document.getElementById("popInspectBtn")?.addEventListener("click", () => {
    setActiveTab("pc-check", true);
    renderInspector();
  });

  document.querySelectorAll("#rtFilter button").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#rtFilter button").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.rt = btn.dataset.rt;
      renderBuilds();
    });
  });

  document.querySelectorAll("#sortFilter button").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#sortFilter button").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.sort = btn.dataset.sort;
      renderBuilds();
    });
  });

  document.getElementById("gpuVendor")?.addEventListener("change", (e) => {
    state.gpu = e.target.value;
    renderInspector();
    renderCompare();
    renderBuilds();
  });

  document.getElementById("vramSelect")?.addEventListener("change", (e) => {
    state.vram = Number(e.target.value);
    document.querySelectorAll(".preset-btn").forEach((b) => b.classList.remove("active"));
    renderInspector();
    renderCompare();
    renderBuilds();
  });

  document.getElementById("ramSelect")?.addEventListener("change", (e) => {
    state.ram = Number(e.target.value);
    document.querySelectorAll(".preset-btn").forEach((b) => b.classList.remove("active"));
    renderInspector();
    renderCompare();
    renderBuilds();
  });

  document.querySelectorAll(".preset-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyPreset(btn.dataset.preset));
  });

  document.querySelectorAll("#logFilters button").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#logFilters button").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.logcat = btn.dataset.logcat;
      renderLogs();
    });
  });

  document.getElementById("copyLinkBtn")?.addEventListener("click", copyShareUrl);
  document.getElementById("heroShareBtn")?.addEventListener("click", copyShareUrl);
  document.getElementById("copyTweetBtn")?.addEventListener("click", copyTweetSummary);

  document.getElementById("obsBtn")?.addEventListener("click", (e) => {
    state.obs = !state.obs;
    document.body.classList.toggle("obs-mode", state.obs);
    e.currentTarget.classList.toggle("active", state.obs);
  });

  document.getElementById("rotateBtn")?.addEventListener("click", (e) => {
    state.autoRotate = !state.autoRotate;
    e.currentTarget.textContent = `Rotação Automática: ${state.autoRotate ? "ON" : "OFF"}`;
    e.currentTarget.classList.toggle("active", state.autoRotate);
  });

  document.getElementById("syncBtn")?.addEventListener("click", syncGitHub);

  setInterval(() => {
    if (!state.autoRotate) return;
    state.rt = state.rt === "all" ? "off" : (state.rt === "off" ? "on" : "all");
    document.querySelectorAll("#rtFilter button").forEach((b) => {
      b.classList.toggle("active", b.dataset.rt === state.rt);
    });
    renderBuilds();
  }, 15000);

  setInterval(syncGitHub, AUTO_SYNC_MS);
}

function initApp() {
  updateLiveTimer();
  setInterval(updateLiveTimer, 1000);
  bindEvents();
  syncTabFromHash();
  renderOverallAndKpis();
  renderRaceway();
  renderInspector();
  renderCompare();
  renderLogs();
  renderBuilds();
  syncGitHub();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initApp);
} else {
  initApp();
}
  function buildShareText() {
  const sorted = [...BUILDS].sort((a, b) => b.progress - a.progress);
  const leader = sorted[0];
  const siteUrl = window.location.origin;

  const gpuBrand = typeof state !== "undefined" && state.gpuBrand ? state.gpuBrand : "AMD";
  const vramGb = typeof state !== "undefined" && state.vramGb ? state.vramGb : 8;
  const ramGb = typeof state !== "undefined" && state.ramGb ? state.ramGb : 24;

  const bestForPc = sorted.find(
    (b) => vramGb >= b.vramReqGb && ramGb >= b.ramReqGb
  ) || leader;

  return (
    `Radar GTA VI (NBS): líder em ${leader.progress.toFixed(1)}% (${leader.name}). ` +
    `No setup ${gpuBrand} · ${vramGb}GB VRAM / ${ramGb}GB RAM, destaque para ${bestForPc.name} (${bestForPc.progress.toFixed(1)}%). ` +
    `Acompanhe: ${siteUrl}`
  );
}

function shareToX() {
  const text = buildShareText();
  const intentUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`;
  const win = window.open(intentUrl, "_blank", "noopener,noreferrer");
  if (!win) {
    window.location.href = intentUrl;
  }
}
window.shareToX = shareToX;
