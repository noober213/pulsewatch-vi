// Altera "progress", "stage" e "stepsDone" aqui sempre que uma build avançar de verdade.
const BUILDS = [
  {
    id: "victory-amd",
    avatar: "NBS-01",
    name: "Eikkapine's AMD Victory Build",
    repo: "eikkapine/victory-amd",
    rtEnabled: false,
    rtLabel: "RT desligado",
    progress: 64.4,
    stage: "Jogável",
    stepsDone: 3,
    amdFps: "AMD · 14.9 fps",
    nvFps: "NVIDIA · 5.7 fps",
    fpsPct: 48,
    fpsText: "14.8 fps (13.8–15.9)",
    fidelityPct: 63,
    fidelityText: "63% • 47% das amostras abaixo de 20 fps",
    vramReqGb: 13.2,
    ramReqGb: 27,
    memPct: 76,
    notes: "145 testadores • 39 com provas • etapa mais avançada confirmada: Jogável (85% dos relatos) • 1.24 travamentos/h",
    verdict: "Exige bastante memória de vídeo e RAM; desempenho relativo mais alto em AMD nos relatos atuais.",
    fallbackCommit: "A aguardar sincronização com a API pública do GitHub"
  },
  {
    id: "foxhound",
    avatar: "NBS-02",
    name: "foxhound",
    repo: "readmet3xt-lab/foxhound",
    rtEnabled: true,
    rtLabel: "RT ligado",
    progress: 61.8,
    stage: "Jogável",
    stepsDone: 3,
    amdFps: "AMD · 16.8 fps",
    nvFps: "NVIDIA · 12.0 fps",
    fpsPct: 54,
    fpsText: "16.2 fps (12.0–18.4)",
    fidelityPct: 68,
    fidelityText: "68% • iluminação e estabilidade em evolução",
    vramReqGb: 11.4,
    ramReqGb: 21,
    memPct: 65,
    notes: "Testes contínuos de estabilidade e iluminação • foco em reduzir pressão de memória e quebras bruscas",
    verdict: "Menor exigência de RAM/VRAM que a build principal, ainda em faixa baixa de fotogramas para sessões longas.",
    fallbackCommit: "A aguardar sincronização com a API pública do GitHub"
  }
];

const STAGES = ["Exe a correr", "Primeiro frame", "Menu principal", "No mundo", "Jogável"];
const MILESTONE_START_MS = new Date("2026-11-23T11:36:00-03:00").getTime();

const state = {
  rt: "all",
  sort: "progress",
  gpu: "amd",
  vram: 12,
  ram: 24,
  selectedId: "victory-amd",
  obs: false,
  autoRotate: false,
  route: "race",
  latestCommits: {}
};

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
}

function showToast(msg) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => toast.classList.remove("show"), 2200);
}

function syncNavActive() {
  const hash = (window.location.hash || "#race").replace(/^#/, "");
  state.route = hash === "pc-check" ? "pc-check" : "race";
  document.querySelectorAll(".nav-link").forEach((link) => {
    link.classList.toggle("active", link.dataset.route === state.route);
  });
}

function evaluateFit(build) {
  const vramDiff = Number((state.vram - build.vramReqGb).toFixed(1));
  const ramDiff = Number((state.ram - build.ramReqGb).toFixed(1));
  const score = Math.max(5, Math.min(99, Math.round(70 + vramDiff * 4 + ramDiff * 1.5)));

  if (vramDiff >= 0 && ramDiff >= 0) {
    return { label: `Folga NBS (${score}%)`, cls: "fit-ok", score, vramDiff, ramDiff };
  }
  if (vramDiff >= -2.5 && ramDiff >= -6) {
    return { label: `Aperto moderado (${score}%)`, cls: "fit-warn", score, vramDiff, ramDiff };
  }
  return { label: `Acima da folga (${score}%)`, cls: "fit-tight", score, vramDiff, ramDiff };
}

function formatDelta(val, unit) {
  return val >= 0 ? `+${val} ${unit}` : `${val} ${unit}`;
}

function renderInspector() {
  const selected = BUILDS.find((b) => b.id === state.selectedId) || BUILDS[0];
  const fit = evaluateFit(selected);
  const titleEl = document.getElementById("selectedTitle");
  const sumEl = document.getElementById("communitySummary");
  const boxEl = document.getElementById("inspectorBox");

  if (titleEl) titleEl.textContent = `NBS • ${selected.name}`;
  if (sumEl) {
    const gpuLabel = state.gpu === "amd" ? "AMD Radeon" : "NVIDIA GeForce";
    sumEl.textContent = `Setup selecionado: ${gpuLabel} • ${state.vram} GB VRAM • ${state.ram} GB RAM.`;
  }
  if (boxEl) {
    boxEl.innerHTML = `
      <div><strong>Diagnóstico NBS:</strong> ${selected.verdict}</div>
      <div style="margin-top:6px;color:#cbd5e1;">
        Margem vs. build: <strong>VRAM ${formatDelta(fit.vramDiff, "GB")}</strong> •
        <strong>RAM ${formatDelta(fit.ramDiff, "GB")}</strong> •
        Avaliação: <strong>${fit.label}</strong>
      </div>
    `;
  }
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
    const bars = STAGES.map((_, i) => {
      const w = i < b.stepsDone ? 100 : (i === b.stepsDone ? 45 : 0);
      return `<div class="step-bar"><i style="width:${w}%"></i></div>`;
    }).join("");

    const legends = STAGES.map((label, i) => {
      const c = i <= b.stepsDone ? "#a78bfa" : "#64748b";
      return `<span><strong style="color:${c}">•</strong> ${label}</span>`;
    }).join("");

    const commitText = state.latestCommits[b.repo] || b.fallbackCommit;

    return `
      <article class="build-card ${isSelected ? "selected" : ""}" data-id="${b.id}">
        <div class="build-head">
          <div class="build-id">
            <div class="rank">#${idx + 1}</div>
            <div class="avatar">${b.avatar}</div>
            <div>
              <div class="build-title">${b.name}</div>
              <div class="build-repo">${b.repo}</div>
            </div>
          </div>
          <div class="score-box">
            <div class="score-num">${Number(b.progress).toFixed(1)}%</div>
            <div class="score-stage">${b.stage}</div>
          </div>
        </div>

        <div class="badges">
          <span class="badge nbs-tag">NBS Telemetry</span>
          <span class="badge rt">${b.rtLabel}</span>
          <span class="badge amd">${b.amdFps}</span>
          <span class="badge nv">${b.nvFps}</span>
          <span class="badge ${fit.cls}">${fit.label}</span>
        </div>

        <p class="notes">${b.notes}</p>

        <div class="steps">${bars}</div>
        <div class="step-labels">${legends}</div>

        <div class="metrics">
          <div>
            <div class="m-top"><span class="m-name">Taxa de fotogramas</span><span class="m-val">${b.fpsText}</span></div>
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
          <span><strong>Último commit:</strong> <span class="commit-msg">${commitText}</span></span>
          <span>NBS Setup: ${state.ram} GB RAM / ${state.vram} GB VRAM</span>
        </div>
      </article>
    `;
  }).join("");

  list.querySelectorAll(".build-card").forEach((card) => {
    card.addEventListener("click", () => {
      state.selectedId = card.dataset.id;
      renderInspector();
      renderBuilds();
    });
  });
}

async function syncGitHub() {
  const info = document.getElementById("syncInfo");
  const banner = document.getElementById("statusBanner");
  if (info) info.textContent = "NBS Radar • A consultar o GitHub...";
  if (banner) { banner.style.display = "none"; banner.textContent = ""; }

  let errors = 0;
  for (const b of BUILDS) {
    try {
      const res = await fetch(`https://api.github.com/repos/${b.repo}/commits?per_page=1`);
      if (!res.ok) {
        errors++;
        continue;
      }
      const data = await res.json();
      if (Array.isArray(data) && data[0] && data[0].commit) {
        const msg = String(data[0].commit.message || "").split("\n")[0];
        state.latestCommits[b.repo] = msg || "Commit sem mensagem";
      }
    } catch {
      errors++;
    }
  }

  const hora = new Date().toLocaleTimeString("pt-PT", { hour: "2-digit", minute: "2-digit" });
  if (info) info.textContent = `NBS Telemetry • Atualizado às ${hora}`;

  if (errors > 0 && banner) {
    banner.style.display = "block";
    banner.textContent = "Alguns repositórios públicos não responderam ou atingiram limite temporário da API; os dados de referência continuam ativos.";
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
  renderBuilds();
}

async function copyShareUrl() {
  const base = `${window.location.origin}${window.location.pathname}`;
  const targetUrl = `${base}#${state.route}`;
  try {
    await navigator.clipboard.writeText(targetUrl);
    showToast(`Ligação copiada: ${targetUrl}`);
  } catch {
    showToast(targetUrl);
  }
}

function bindEvents() {
  window.addEventListener("hashchange", syncNavActive);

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
    renderBuilds();
  });

  document.getElementById("vramSelect")?.addEventListener("change", (e) => {
    state.vram = Number(e.target.value);
    document.querySelectorAll(".preset-btn").forEach((b) => b.classList.remove("active"));
    renderInspector();
    renderBuilds();
  });

  document.getElementById("ramSelect")?.addEventListener("change", (e) => {
    state.ram = Number(e.target.value);
    document.querySelectorAll(".preset-btn").forEach((b) => b.classList.remove("active"));
    renderInspector();
    renderBuilds();
  });

  document.querySelectorAll(".preset-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyPreset(btn.dataset.preset));
  });

  document.getElementById("copyLinkBtn")?.addEventListener("click", copyShareUrl);
  document.getElementById("heroShareBtn")?.addEventListener("click", copyShareUrl);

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
}

updateLiveTimer();
setInterval(updateLiveTimer, 1000);
syncNavActive();
bindEvents();
renderInspector();
renderBuilds();
syncGitHub();
