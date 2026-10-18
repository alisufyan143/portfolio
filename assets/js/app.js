/**
 * Muhammad Ali Sufyan — Editorial Developer Lab Engine
 * Fast, tactile micro-interactions (zero external dependencies)
 */

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initEmailCopy();
  initPostcodeSimulator();
  initFastScrubSandbox();
});

/* ==========================================================================
   THEME TOGGLE (Dark Obsidian / Light Paper)
   ========================================================================== */
function initTheme() {
  const toggleBtn = document.getElementById("theme-toggle");
  if (!toggleBtn) return;

  const html = document.documentElement;
  const saved = localStorage.getItem("ali-theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const initial = saved || (prefersDark ? "dark" : "dark");

  html.setAttribute("data-theme", initial);
  renderThemeIcon(toggleBtn, initial);

  toggleBtn.addEventListener("click", () => {
    const cur = html.getAttribute("data-theme") || "dark";
    const next = cur === "dark" ? "light" : "dark";
    html.setAttribute("data-theme", next);
    localStorage.setItem("ali-theme", next);
    renderThemeIcon(toggleBtn, next);
  });
}

function renderThemeIcon(btn, theme) {
  if (theme === "dark") {
    btn.innerHTML = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>`;
    btn.setAttribute("title", "Switch to light mode");
  } else {
    btn.innerHTML = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>`;
    btn.setAttribute("title", "Switch to dark mode");
  }
}

/* ==========================================================================
   COPY EMAIL CLIPBOARD TOAST
   ========================================================================== */
function initEmailCopy() {
  const btns = document.querySelectorAll(".btn-copy-email");
  const toast = document.getElementById("toast");
  let timer = null;

  if (!btns.length || !toast) return;

  btns.forEach((btn) => {
    btn.addEventListener("click", async () => {
      const email = "alisufyan3333@gmail.com";
      try {
        await navigator.clipboard.writeText(email);
        showToast("Copied alisufyan3333@gmail.com");
      } catch (e) {
        showToast("alisufyan3333@gmail.com");
      }
    });
  });

  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add("show");
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => toast.classList.remove("show"), 2400);
  }
}

/* ==========================================================================
   INTERACTIVE DEMO 1: LOCATION ANALYZER v4 PLAYGROUND
   ========================================================================== */
const POSTCODE_DATA = {
  "E1 6AN": {
    city: "London (Shoreditch)",
    revenue: "£174k",
    type: "High-Density Commercial Core",
    footfall: "94 / 100",
    studentDensity: "High (Campus Hub)",
    shap: [
      { label: "Student & Youth Footfall", val: "+41%", pct: 88, neg: false },
      { label: "Transit Hub Proximity", val: "+26%", pct: 60, neg: false },
      { label: "Household Income Level", val: "+19%", pct: 45, neg: false },
      { label: "Post-Holiday Decay Factor", val: "-11%", pct: 26, neg: true }
    ]
  },
  "M1 1AD": {
    city: "Manchester (Piccadilly)",
    revenue: "£148k",
    type: "Central Retail & Transit Corridor",
    footfall: "82 / 100",
    studentDensity: "Medium-High",
    shap: [
      { label: "Student & Youth Footfall", val: "+34%", pct: 72, neg: false },
      { label: "Transit Hub Proximity", val: "+28%", pct: 64, neg: false },
      { label: "Household Income Level", val: "+14%", pct: 35, neg: false },
      { label: "Post-Holiday Decay Factor", val: "-14%", pct: 32, neg: true }
    ]
  },
  "EH1 1YZ": {
    city: "Edinburgh (Old Town)",
    revenue: "£136k",
    type: "Historic Tourism & Student Core",
    footfall: "78 / 100",
    studentDensity: "High (Uni Proximity)",
    shap: [
      { label: "Student & Youth Footfall", val: "+38%", pct: 80, neg: false },
      { label: "Tourist Footfall Proxy", val: "+24%", pct: 55, neg: false },
      { label: "Household Income Level", val: "+12%", pct: 30, neg: false },
      { label: "Winter Seasonal Variance", val: "-18%", pct: 42, neg: true }
    ]
  },
  "CF10 1EP": {
    city: "Cardiff (Queen Street)",
    revenue: "£119k",
    type: "Pedestrian High-Street Anchor",
    footfall: "69 / 100",
    studentDensity: "Moderate",
    shap: [
      { label: "Student & Youth Footfall", val: "+28%", pct: 60, neg: false },
      { label: "Transit Hub Proximity", val: "+21%", pct: 48, neg: false },
      { label: "Household Income Level", val: "+15%", pct: 36, neg: false },
      { label: "Post-Holiday Decay Factor", val: "-12%", pct: 28, neg: true }
    ]
  }
};

function initPostcodeSimulator() {
  const chips = document.querySelectorAll(".postcode-chip");
  const revEl = document.getElementById("sim-rev");
  const cityEl = document.getElementById("sim-city");
  const typeEl = document.getElementById("sim-type");
  const footfallEl = document.getElementById("sim-footfall");
  const studentEl = document.getElementById("sim-student");
  const shapContainer = document.getElementById("shap-bars");

  if (!chips.length || !revEl || !shapContainer) return;

  function renderPostcode(code) {
    const data = POSTCODE_DATA[code];
    if (!data) return;

    revEl.textContent = data.revenue;
    cityEl.textContent = data.city;
    typeEl.textContent = data.type;
    footfallEl.textContent = data.footfall;
    studentEl.textContent = data.studentDensity;

    shapContainer.innerHTML = data.shap.map(item => `
      <div class="shap-row">
        <span class="shap-label" title="${item.label}">${item.label}</span>
        <div class="shap-bar-track">
          <div class="shap-bar-fill ${item.neg ? 'negative' : ''}" style="width: ${item.pct}%;"></div>
        </div>
        <span class="shap-val">${item.val}</span>
      </div>
    `).join("");
  }

  chips.forEach(chip => {
    chip.addEventListener("click", () => {
      chips.forEach(c => c.classList.remove("active"));
      chip.classList.add("active");
      const code = chip.getAttribute("data-code");
      renderPostcode(code);
    });
  });

  renderPostcode("E1 6AN");
}

/* ==========================================================================
   INTERACTIVE DEMO 2: FASTSCRUB LIVE SANDBOX
   ========================================================================== */
function initFastScrubSandbox() {
  const scrubBtn = document.getElementById("btn-run-scrub");
  const resetBtn = document.getElementById("btn-reset-scrub");
  const outputText = document.getElementById("scrub-output-text");
  const latencyBadge = document.getElementById("scrub-latency");
  const countBadge = document.getElementById("scrub-count");

  if (!scrubBtn || !outputText) return;

  const rawState = `POST /v1/chat/completions HTTP/1.1\nAuthorization: Bearer <span class="target-raw">sk-live_948f21e09bc294a81</span>\nPayload: {"user": "Ali Sufyan", "email": "<span class="target-raw">alisufyan3333@gmail.com</span>", "phone": "<span class="target-raw">+92 316 0663810</span>", "query": "audit deal records"}`;

  const cleanState = `POST /v1/chat/completions HTTP/1.1\nAuthorization: Bearer <span class="target-clean">[REDACTED_API_KEY]</span>\nPayload: {"user": "Ali Sufyan", "email": "<span class="target-clean">[REDACTED_EMAIL]</span>", "phone": "<span class="target-clean">[REDACTED_PHONE]</span>", "query": "audit deal records"}`;

  let isScrubbed = false;

  scrubBtn.addEventListener("click", () => {
    if (isScrubbed) return;
    const latency = (0.14 + Math.random() * 0.07).toFixed(2);
    outputText.innerHTML = cleanState;
    latencyBadge.innerHTML = `Latency: <strong>${latency}ms</strong>`;
    countBadge.innerHTML = `Sanitized: <strong>3 Entities</strong>`;
    isScrubbed = true;
    scrubBtn.style.display = "none";
    resetBtn.style.display = "inline-flex";
  });

  resetBtn.addEventListener("click", () => {
    outputText.innerHTML = rawState;
    latencyBadge.innerHTML = `Engine: <strong>C++ Stream Parser</strong>`;
    countBadge.innerHTML = `Targets: <strong>3 Detected</strong>`;
    isScrubbed = false;
    resetBtn.style.display = "none";
    scrubBtn.style.display = "inline-flex";
  });
}
