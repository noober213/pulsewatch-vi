const BUILDS = [
  {
    id: "victory-amd",
    avatar: "VB",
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
    fallbackCommit: "Aguardando sincronização com API pública do GitHub"
  },
  {
    id: "foxhound",
    avatar: "FH",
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
    notes: "Testes contínuos de estabilidade e iluminação • foco em reduzir pressão de memória e quedas bruscas",
    fallbackCommit: "Aguardando sincronização com API pública do GitHub"
  }
];

const STAGES = ["Exe rodando", "Primeiro frame", "Menu principal", "No mundo", "Jogável"];

const state = {
  rt: "all",
  sort: "progress",
  gpu: "amd",
  vram: 12,
  ram: 24,
  obs: false,
  autoRotate: false,
  route: "race",
  latestCommits: {}
};

function syncNavActive() {
  const hash = (window.location.hash || "#race").replace(/^#/, "");
  state.route = hash === "pc-check" ? "pc-check" : "race";
  document.querySelectorAll(".nav-link").forEach((link) => {
    link.classList.toggle("active", link.dataset.route === state.route);
  });
}

function evaluateFit(build) {
  const vramDiff = state.vram - build.vramReqGb;
  const ramDiff = state.ram - build.ramReqGb;
  const score = Math.max(5, Math.min(99, Math.round(70 + vramDiff * 4 + ramDiff * 1.5)));

  if (vramDiff >= 0 && ramDiff >= 0) {
    return { label: `Folga de memória (${score}%)`, cls: "fit-ok", score };
  }
  if (vramDiff >= -2.5 && ramDiff >= -6) {
    return { label: `Aperto moderado (${score}%)`, cls: "fit-warn", score };
  }
  return { label: `Acima da folga (${score}%)`, cls: "fit-tight", score };
}

function renderSummary() {
  const el = document.getElementById("communitySummary");
  if (!el) return;
  const gpuLabel = state.gpu === "amd" ? "AMD" : "NVIDIA";
  el.textContent =
    `Perfil ativo: ${gpuLabel} • ${state.vram} GB VRAM • ${state.ram} GB RAM. ` +
    `As builds atuais ainda operam em taxas baixas de quadros e exigem atenção alta com memória.`;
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
    const bars = STAGES.map((_, i) => {
      const w = i < b.stepsDone ? 100 : (i === b.stepsDone ? 45 : 0);
      return `<div class="step-bar"><i style="width:${w}%"></i></div>`;
    }).join("");

    const legends = STAGES.map((label, i) => {
      const c = i <= b.stepsDone ? "#22d3ee" : "#64748b";
      return `<span><strong style="color:${c}">•</strong> ${label}</span>`;
    }).join("");

    const commitText = state.latestCommits[b.repo] || b.fallbackCommit;

    return `
      <article class="build-card">
        <div class="build-head">
          <div class="build-identity">
            <div class="rank">${idx + 1}</div>
            <div class="avatar">${b.avatar}</div>
            <div>
              <div class="build-title">${b.name}</div>
              <div class="build-repo">${b.repo}</div>
            </div>
          </div>
          <div class="score-box">
            <div class="score-num">${b.progress.toFixed(1)}%</div>
            <div class="score-stage">${b.stage}</div>
          </div>
        </div>

        <div class="badges">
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
            <div class="m-top"><span class="m-name">Taxa de quadros</span><span class="m-val">${b.fpsText}</span></div>
            <div class="track"><div class="fill" style="width:${b.fpsPct}%;background:linear-gradient(90deg,#3b82f6,#a855f7);"></div></div>
          </div>
          <div>
            <div class="m-top"><span class="m-name">Fidelidade gráfica</span><span class="m-val">${b.fidelityText}</span></div>
            <div class="track"><div class="fill" style="width:${b.fidelityPct}%;background:linear-gradient(90deg,#10b981,#22d3ee);"></div></div>
          </div>
          <div>
            <div class="m-top"><span class="m-name">Uso de memória</span><span class="m-val">${b.vramReqGb} GB VRAM • ${b.ramReqGb} GB RAM</span></div>
            <div class="track"><div class="fill" style="width:${b.memPct}%;background:linear-gradient(90deg,#10b981,#6366f1);"></div></div>
          </div>
        </div>

        <div class="commit-box">
          <span><strong>Último commit:</strong> <span class="commit-msg">${commitText}</span></span>
          <span>Referência: ${state.ram} GB RAM / ${state.vram} GB VRAM</span>
        </div>
      </article>
    `;
  }).join("");
}

async function syncGitHub() {
  const info = document.getElementById("syncInfo");
  const banner = document.getElementById("statusBanner");
  if (info) info.textContent = "Consultando repositórios no GitHub...";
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

  const hora = new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
  if (info) info.textContent = `Atualizado às ${hora}`;

  if (errors > 0 && banner) {
    banner.style.display = "block";
    banner.textContent = "Alguns repositórios públicos não responderam ou atingiram limite temporário da API; os dados de referência continuam ativos.";
  }

  renderBuilds();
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
    renderSummary();
    renderBuilds();
  });

  document.getElementById("vramSelect")?.addEventListener("change", (e) => {
    state.vram = Number(e.target.value);
    renderSummary();
    renderBuilds();
  });

  document.getElementById("ramSelect")?.addEventListener("change", (e) => {
    state.ram = Number(e.target.value);
    renderSummary();
    renderBuilds();
  });

  document.getElementById("obsBtn")?.addEventListener("click", (e) => {
    state.obs = !state.obs;
    document.body.classList.toggle("obs-mode", state.obs);
    e.currentTarget.classList.toggle("active", state.obs);
  });

  document.getElementById("rotateBtn")?.addEventListener("click", (e) => {
    state.autoRotate = !state.autoRotate;
    e.currentTarget.textContent = `Rotação de Modo: ${state.autoRotate ? "ON" : "OFF"}`;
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

syncNavActive();
bindEvents();
renderSummary();
renderBuilds();
syncGitHub();
