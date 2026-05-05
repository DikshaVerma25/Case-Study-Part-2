const accounts = [
  {
    name: "Eleven Birch Restaurant",
    meta: "New American · Brooklyn",
    status: "At Risk",
    border: "risk-border",
    badge: "risk",
    temp: 38,
    signal: "Order frequency drop",
    insight: "Order frequency dropped from weekly to bi-weekly over the last 3 weeks. No complaint filed. AM Jamie last contacted 18 days ago.",
    draft: "Hi Lena — I noticed your orders have slowed a bit over the last few weeks, so I wanted to check in before your Thursday prep. Are there any substitutions or availability issues we should clean up for you? I can also send over a few alternatives based on what you usually keep on hand.",
    memory: ["Avoids last-minute substitutions", "Prefers proactive inventory updates", "Usually orders weekly on Mondays"]
  },
  {
    name: "The Gramercy Table",
    meta: "Fine dining · Midtown Manhattan",
    status: "Cooling",
    border: "warn-border",
    badge: "warn",
    temp: 64,
    signal: "Seasonal reorder risk",
    insight: "Hasn't reordered truffle oil in 6 weeks. Historically orders 3 cases ahead of seasonal menu launches.",
    draft: "Hi Marco — white truffle season starts Thursday, and I noticed you haven’t restocked the Rustichella truffle oil in a few weeks. Last year you typically moved 3 cases ahead of the seasonal menu launch. Want me to reserve the same quantity for Thursday delivery?",
    memory: ["Usually pre-orders seasonal Italian items", "Prefers Rustichella over generic substitutes", "Responds best to concise, direct notes"]
  },
  {
    name: "Café Marigold",
    meta: "French bistro · Upper West Side",
    status: "Stable",
    border: "good-border",
    badge: "good",
    temp: 82,
    signal: "Upsell opportunity",
    insight: "New spring menu launching next week. Past behavior: typically expands artisan cheese orders by 40% for seasonal menus.",
    draft: "Hi Amélie — saw your spring menu is coming up next week. In past seasonal launches, you’ve increased artisan cheese orders by about 40%, especially the Époisses and aged Comté. Want me to put together a spring cheese allocation for review?",
    memory: ["Expands cheese orders during seasonal menu changes", "Likes curated recommendations", "Tone: warm, polished, slightly conversational"]
  }
];

let selectedAccount = accounts[0];
let activePulseFilter = "All";

function showToast(text = "Draft sent. Feedback captured.") {
  const toast = document.getElementById("toast");
  toast.textContent = text;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2300);
}

function setTab(tabName) {
  document.querySelectorAll(".tab-page").forEach(p => p.classList.remove("active"));
  document.getElementById(tabName).classList.add("active");

  document.querySelectorAll(".nav-item").forEach(b => b.classList.remove("active"));
  document.querySelector(`[data-tab="${tabName}"]`).classList.add("active");
}

document.querySelectorAll(".nav-item").forEach(button => {
  button.addEventListener("click", () => setTab(button.dataset.tab));
});

function header(title, subtitle, kicker = "Foodie AM Workspace") {
  return `
    <div class="header">
      <div>
        <div class="kicker">${kicker}</div>
        <h1>${title}</h1>
        <p class="sub">${subtitle}</p>
      </div>
    </div>
  `;
}

function metric(label, value, tone = "") {
  return `<div class="card"><div class="metric ${tone}">${value}</div><div class="metric-label">${label}</div></div>`;
}

function renderDashboard() {
  document.getElementById("dashboard").innerHTML = `
    ${header("Good morning, Sarah.", "Your AI workspace summary for today. Relationship Pulse is surfacing the accounts that need human attention first.")}
    <div class="grid grid-3">
      ${metric("Inbound drafts waiting", "7", "warn")}
      ${metric("AM time saved this month", "148 hrs", "good")}
      ${metric("Accounts needing attention", "3", "risk")}
    </div>

    <div class="grid grid-2" style="margin-top:18px;">
      <div class="card">
        <div class="kicker">Today’s priority</div>
        <h2>Relationship Pulse</h2>
        <p class="sub">Three accounts show early signs of relationship drift or opportunity. These are ranked by relationship temperature, not message volume.</p>
        <div class="actions">
          <button class="btn" onclick="setTab('pulse')">Open Relationship Pulse</button>
          <button class="btn secondary" onclick="setTab('inbound')">Review inbound queue</button>
        </div>
      </div>
      <div class="card">
        <div class="kicker">Business outcomes</div>
        <table class="table">
          <tr><td>Workflow 1 reorder rate</td><td class="risk"><b>44%</b></td></tr>
          <tr><td>Workflow 2 conversion</td><td class="good"><b>12%</b></td></tr>
          <tr><td>Campaign time saved</td><td class="good"><b>62%</b></td></tr>
          <tr><td>Unsubscribe rate</td><td class="warn"><b>3.1%</b></td></tr>
        </table>
      </div>
    </div>
  `;
}

function renderAccounts() {
  document.getElementById("accounts").innerHTML = `
    ${header("My Accounts", "A buyer-level view of preferences, order behavior, and relationship health.")}
    <div class="toolbar">
      <input class="search" placeholder="Search account name, city, product preference..." oninput="filterAccounts(this.value)" />
    </div>
    <div id="accountList"></div>
  `;
  renderAccountList(accounts);
}

function renderAccountList(list) {
  document.getElementById("accountList").innerHTML = list.map(a => `
    <div class="card account-card ${a.border}">
      <div class="row">
        <div>
          <div class="account-title">${a.name}</div>
          <div class="account-meta">${a.meta}</div>
        </div>
        <span class="badge ${a.badge}">${a.status}</span>
      </div>
      <p class="insight">${a.insight}</p>
      <div class="temp-bar">
        <div class="temp-label"><span>Relationship temperature</span><span>${a.temp}/100</span></div>
        <div class="bar"><div class="fill" style="width:${a.temp}%"></div></div>
      </div>
    </div>
  `).join("");
}

function filterAccounts(value) {
  const q = value.toLowerCase();
  renderAccountList(accounts.filter(a => `${a.name} ${a.meta} ${a.insight}`.toLowerCase().includes(q)));
}

function renderInbound() {
  const messages = [
    ["The Gramercy Table", "Do you have Rustichella paccheri in stock for delivery Thursday?", "AI found 22 units available. Buyer prefers Rustichella over De Cecco."],
    ["Maison Lark", "Can you suggest a substitute for the aged Comté?", "AI flagged low confidence: buyer rejected Swiss-style substitutes twice."],
    ["Eleven Birch", "Any update on the backordered olive oil?", "AI recommends AM-written response due to recent substitution friction."]
  ];

  document.getElementById("inbound").innerHTML = `
    ${header("Inbound Queue", "AI-assisted order and substitution inquiries with buyer memory included before drafting.")}
    ${messages.map(m => `
      <div class="message">
        <div class="row">
          <div>
            <b>${m[0]}</b>
            <p>${m[1]}</p>
            <p><b>Context:</b> ${m[2]}</p>
          </div>
          <span class="badge neutral">Needs review</span>
        </div>
        <div class="actions">
          <button class="btn" onclick="showToast('Response sent. AM edits captured as feedback.')">Send AI draft</button>
          <button class="btn secondary">Edit draft</button>
        </div>
      </div>
    `).join("")}
  `;
}

function renderCampaigns() {
  document.getElementById("campaigns").innerHTML = `
    ${header("Campaigns", "Seasonal pre-order campaigns personalized by account fit, buyer tone, and unsubscribe risk.")}
    <div class="grid grid-3">
      ${metric("White truffle campaign", "12%", "good")}
      ${metric("Historical baseline", "11%")}
      ${metric("Unsubscribe risk", "3.1%", "warn")}
    </div>
    <div class="card" style="margin-top:18px;">
      <table class="table">
        <thead><tr><th>Campaign</th><th>Status</th><th>Fit</th><th>Action</th></tr></thead>
        <tbody>
          <tr><td>White Truffle Season</td><td><span class="badge good">Live</span></td><td>High-fit: 217 buyers</td><td><button class="btn secondary">Review</button></td></tr>
          <tr><td>Holiday Charcuterie</td><td><span class="badge neutral">Draft</span></td><td>Medium-fit: 311 buyers</td><td><button class="btn secondary">Edit</button></td></tr>
          <tr><td>Spring Olive Oil Harvest</td><td><span class="badge warn">Risk check</span></td><td>Low-fit buyers removed</td><td><button class="btn secondary">Approve</button></td></tr>
        </tbody>
      </table>
    </div>
  `;
}

function renderPulseCards() {
  const q = (document.getElementById("pulseSearch")?.value || "").toLowerCase();
  const list = accounts.filter(a => {
    const matchesFilter = activePulseFilter === "All" || a.status === activePulseFilter;
    const matchesSearch = `${a.name} ${a.meta} ${a.insight}`.toLowerCase().includes(q);
    return matchesFilter && matchesSearch;
  });

  document.getElementById("pulseCards").innerHTML = list.map((a, index) => `
    <div class="card account-card ${a.border} ${a.name === selectedAccount.name ? 'selected-card' : ''}" onclick="selectPulseAccount(${accounts.indexOf(a)})">
      <div class="row">
        <div>
          <div class="account-title">${a.name}</div>
          <div class="account-meta">${a.meta}</div>
        </div>
        <span class="badge ${a.badge}">${a.status}</span>
      </div>
      <p class="insight">${a.insight}</p>
      <div class="temp-bar">
        <div class="temp-label"><span>Relationship temperature</span><span>${a.temp}/100</span></div>
        <div class="bar"><div class="fill" style="width:${a.temp}%"></div></div>
      </div>
      <div class="actions" onclick="event.stopPropagation()">
        <button class="btn" onclick="selectPulseAccount(${accounts.indexOf(a)}); showToast('Draft sent. Positive signal captured.')">Send draft</button>
        <button class="btn secondary" onclick="selectPulseAccount(${accounts.indexOf(a)})">Edit first</button>
      </div>
    </div>
  `).join("");

  renderPulseDetail();
}

function selectPulseAccount(index) {
  selectedAccount = accounts[index];
  renderPulseCards();
}

function setPulseFilter(filter) {
  activePulseFilter = filter;
  document.querySelectorAll(".filter").forEach(b => b.classList.remove("active"));
  document.querySelector(`[data-filter="${filter}"]`).classList.add("active");
  renderPulseCards();
}

function renderPulseDetail() {
  const a = selectedAccount;
  const panel = document.getElementById("pulseDetail");
  if (!panel) return;

  const dotClass = a.badge === "risk" ? "dot-risk" : a.badge === "warn" ? "dot-warn" : "dot-good";
  const confidence = a.status === "At Risk" ? "Low confidence: recommend human review before sending" : a.status === "Cooling" ? "Medium confidence: buyer history supports this draft" : "High confidence: strong pattern match from buyer memory";

  panel.innerHTML = `
    <div class="card detail-panel switching">
      <div class="row">
        <div>
          <div class="pulse-orb ${a.badge}">${a.temp}</div>
          <div class="kicker">Account Intelligence</div>
          <h2 style="margin-bottom:4px;">${a.name}</h2>
          <p class="sub" style="margin-top:0;">${a.meta}</p>
        </div>
        <span class="badge ${a.badge}">${a.status}</span>
      </div>

      <div class="ai-note">
        <b><span class="confetti-dot ${dotClass}"></span>${a.signal}</b>
        <p style="margin:8px 0 0;line-height:1.5;color:rgba(255,255,255,0.82);">${confidence}</p>
      </div>

      <div class="grid grid-2" style="margin-top:16px;">
        <div class="card" style="box-shadow:none;padding:15px;background:#fffdf8;">
          <div class="metric" style="font-size:24px;">${a.temp}/100</div>
          <div class="metric-label">Relationship temperature</div>
        </div>
        <div class="card" style="box-shadow:none;padding:15px;background:#fffdf8;">
          <div class="metric" style="font-size:18px;">${a.signal}</div>
          <div class="metric-label">Primary signal</div>
        </div>
      </div>

      <h3>Why this surfaced</h3>
      <p class="insight">${a.insight}</p>

      <h3>Buyer memory used</h3>
      <div class="memory-list">
        ${a.memory.map(m => `<div class="memory-item">✓ ${m}</div>`).join("")}
      </div>

      <h3>Draft outreach</h3>
      <textarea id="draftText">${a.draft}</textarea>
      <div class="actions">
        <button class="btn" onclick="showToast('Draft sent. This action improves future recommendations.')">Send draft</button>
        <button class="btn secondary" onclick="showToast('Edit saved as feedback signal.')">Save edit</button>
      </div>
    </div>
  `;
}

function renderPulse() {
  document.getElementById("pulse").innerHTML = `
    ${header("Relationship Pulse", "Daily account intelligence that helps AMs scale personalization without adding more manual work.")}
    <div class="toolbar">
      <input id="pulseSearch" class="search" placeholder="Search accounts, products, or signals..." oninput="renderPulseCards()" />
      ${["All", "At Risk", "Cooling", "Stable"].map(f => `<button class="filter ${f === "All" ? "active" : ""}" data-filter="${f}" onclick="setPulseFilter('${f}')">${f}</button>`).join("")}
    </div>
    <div class="grid grid-2">
      <div id="pulseCards"></div>
      <div id="pulseDetail"></div>
    </div>
  `;
  renderPulseCards();
}

function renderPulseboard() {
  document.getElementById("pulseboard").innerHTML = `
    ${header("PulseBoard", "Leadership view focused on business outcomes, not blended AI accuracy scores.")}
    <div class="grid grid-3">
      ${metric("Reorder rate trend", "44%", "risk")}
      ${metric("Campaign conversion", "12%", "good")}
      ${metric("AM hours recovered", "148", "good")}
    </div>
    <div class="grid grid-2" style="margin-top:18px;">
      <div class="card">
        <div class="kicker">Reorder rate</div>
        <h2>Workflow 1 needs recovery</h2>
        <div class="chart">
          <div style="height: 92%;"><span>61%</span></div>
          <div style="height: 84%;"><span>56%</span></div>
          <div style="height: 74%;"><span>50%</span></div>
          <div style="height: 65%;"><span>44%</span></div>
        </div>
      </div>
      <div class="card">
        <div class="kicker">Recommendation narrative</div>
        <h2>What the VP should see</h2>
        <p class="sub">The product is saving AM time in outbound campaigns, but inbound personalization is damaging repeat purchase behavior. The recovery plan is focused on buyer memory, AM trust, and reorder stabilization.</p>
        <table class="table" style="margin-top:12px;">
          <tr><td>Accuracy score</td><td class="risk">Remove from top view</td></tr>
          <tr><td>Replacement metric</td><td class="good">Business outcomes</td></tr>
          <tr><td>Renewal story</td><td>Efficiency + relationship recovery</td></tr>
        </table>
      </div>
    </div>
  `;
}

renderDashboard();
renderAccounts();
renderInbound();
renderCampaigns();
renderPulse();
renderPulseboard();


/* --- User guide / walkthrough --- */

const tourSteps = [
  {
    tab: "pulse",
    selector: '[data-tab="pulse"]',
    title: "Start with Relationship Pulse",
    text: "This is the heart of the Part 2 mockup. It gives AMs a daily, prioritized list of accounts that need attention instead of asking them to hunt through a CRM."
  },
  {
    tab: "pulse",
    selector: "#pulseCards .account-card",
    title: "Prioritized account queue",
    text: "Accounts are ranked by relationship temperature. The goal is to surface risk and opportunity early — before reorder rate drops or buyers disengage."
  },
  {
    tab: "pulse",
    selector: "#pulseDetail .detail-panel",
    title: "Account Intelligence panel",
    text: "This right-side panel explains why the account was surfaced, what buyer memory was used, and gives the AM an editable AI draft."
  },
  {
    tab: "inbound",
    selector: '[data-tab="inbound"]',
    title: "Inbound Queue",
    text: "This is where the Part 1 fix shows up: AI drafts now use buyer memory before responding to order and substitution questions."
  },
  {
    tab: "campaigns",
    selector: '[data-tab="campaigns"]',
    title: "Campaigns",
    text: "Outbound campaigns still keep the efficiency win, but now use account fit and unsubscribe risk to avoid generic or spam-like outreach."
  },
  {
    tab: "pulseboard",
    selector: '[data-tab="pulseboard"]',
    title: "PulseBoard",
    text: "Leadership sees business outcomes — reorder trends, campaign conversion, and AM hours recovered — instead of a confusing blended accuracy score."
  }
];

let currentTourStep = 0;

function startGuide() {
  currentTourStep = 0;
  document.getElementById("guideOverlay").classList.add("show");
  renderTourStep();
}

function endGuide() {
  document.getElementById("guideOverlay").classList.remove("show");
  document.querySelectorAll(".tour-highlight").forEach(el => el.classList.remove("tour-highlight"));
  localStorage.setItem("foodieGuideSeen", "true");
}

function renderTourStep() {
  const step = tourSteps[currentTourStep];
  setTab(step.tab);

  setTimeout(() => {
    document.querySelectorAll(".tour-highlight").forEach(el => el.classList.remove("tour-highlight"));

    const target = document.querySelector(step.selector);
    const card = document.getElementById("guideCard");
    const spotlight = document.getElementById("guideSpotlight");

    document.getElementById("guideStep").textContent = `${currentTourStep + 1} of ${tourSteps.length}`;
    document.getElementById("guideTitle").textContent = step.title;
    document.getElementById("guideText").textContent = step.text;
    document.getElementById("guideNext").textContent = currentTourStep === tourSteps.length - 1 ? "Finish" : "Next";

    if (!target) return;
    target.classList.add("tour-highlight");

    const rect = target.getBoundingClientRect();
    const pad = 10;

    spotlight.style.left = `${Math.max(8, rect.left - pad)}px`;
    spotlight.style.top = `${Math.max(8, rect.top - pad)}px`;
    spotlight.style.width = `${Math.min(window.innerWidth - 16, rect.width + pad * 2)}px`;
    spotlight.style.height = `${Math.min(window.innerHeight - 16, rect.height + pad * 2)}px`;

    const cardWidth = Math.min(390, window.innerWidth - 34);
    let left = rect.right + 24;
    let top = rect.top;

    if (left + cardWidth > window.innerWidth - 18) {
      left = rect.left - cardWidth - 24;
    }
    if (left < 18) {
      left = 18;
      top = rect.bottom + 22;
    }
    if (top + 260 > window.innerHeight - 18) {
      top = window.innerHeight - 300;
    }
    if (top < 18) top = 18;

    card.style.left = `${left}px`;
    card.style.top = `${top}px`;
  }, 80);
}

document.getElementById("guideNext").addEventListener("click", () => {
  if (currentTourStep === tourSteps.length - 1) {
    endGuide();
  } else {
    currentTourStep += 1;
    renderTourStep();
  }
});

document.getElementById("guideSkip").addEventListener("click", endGuide);
window.addEventListener("resize", () => {
  if (document.getElementById("guideOverlay").classList.contains("show")) renderTourStep();
});

// Open the mockup directly on the main Part 2 experience.
setTab("pulse");

// Show guide on first open. To test again, run localStorage.removeItem("foodieGuideSeen") in browser console.
setTimeout(() => {
  if (localStorage.getItem("foodieGuideSeen") !== "true") {
    startGuide();
  }
}, 450);
