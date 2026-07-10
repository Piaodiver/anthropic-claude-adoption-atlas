/* ============================================================
   BUILDING DATA — single source of truth for all panel content.
   Keys match each card's data-building attribute exactly.
   ============================================================ */

const buildingData = {

  "whispering-hall": {
    name:    "The Whispering Hall",
    product: "Claude.ai — Free, Pro, and Team",
    tagline: "Where every conversation begins.",
    url:     "https://claude.ai",

    whatItDoes: [
      "Chat directly with Claude through a browser or the Claude desktop app — no setup required",
      "Create Projects: upload files and set custom instructions that persist across every conversation in that workspace",
      "Generate Artifacts — working code files, formatted documents, and live interactive React components rendered in-chat",
      "Research feature (Pro+): Claude browses the web and synthesises findings into a structured answer"
    ],

    whoEnters: [
      "The knowledge worker at any organization — corporate, public sector, education, or non-profit — who processes high volumes of text daily and needs a thinking partner that holds context across sessions",
      "The team member whose work overlaps with colleagues — whether on a campaign, a curriculum, a policy brief, or a product — and needs shared Projects so the whole team works from the same context"
    ],

    theAbility: [
      "A 200K context window holds an entire 80-page RFP, a full codebase, or three contracts at once — Claude reads everything, you skip the pre-summarising",
      "Projects persist your instructions and uploaded files across every chat — define your role once, and every new conversation starts with full context automatically",
      "Artifacts turn responses into usable files: not just text, but working code, exportable documents, and interactive components you can use immediately"
    ],

    tiers: [
      {
        feature: "Usage",
        free:    "Limited, resets on rolling 5-hour window",
        pro:     "Substantially more than Free",
        team:    "Per seat, same capacity as Pro"
      },
      {
        feature: "Projects",
        free:    "Up to 5, personal only",
        pro:     "Unlimited, personal only",
        team:    "Unlimited + shared across team members"
      },
      {
        feature: "Admin & billing",
        free:    "—",
        pro:     "—",
        team:    "Admin console, SSO, central billing"
      }
    ]
  },

  "observatory": {
    name:       "The Observatory",
    product:    "Claude for Enterprise — Organisation-Wide Deployments",
    tagline:    "Surveying intelligence at scale.",
    url:        "https://www.anthropic.com/enterprise",

    whatItDoes: [
      "Deploy Claude across an entire organization with centralised administration — manage users at scale, enforce usage policies, and control access from one console, with SAML SSO and SCIM-based automated provisioning",
      "Process larger, more complex material with a 500K context window — twice the capacity of Claude Team — for codebases, multi-hundred-page contracts, and multi-source enterprise analysis in a single session",
      "Apply organization-wide data governance: configurable retention policies, zero data retention mode, and an org-level guarantee that Claude does not train on your organization's content",
      "Set organization-wide custom system prompts — behavioural guardrails applied to every employee's Claude session, ensuring compliant, on-brand, and policy-aligned responses company-wide"
    ],

    whoEnters: [
      "The CIO, IT director, or enterprise security leader who needs to deploy AI at organization scale — with the compliance certifications, audit trails, and identity controls required before any tool touches sensitive data",
      "The department head at a regulated institution — financial services, healthcare, legal, public sector — who cannot accept standard SaaS data handling and needs verifiable controls, configurable retention, and documented certification",
      "The VP of Engineering or Head of AI overseeing a company-wide rollout — needing shared context, role-based admin controls, and meaningful usage visibility that individual Team plans cannot provide"
    ],

    theAbility: [
      "The 500K context window processes entire codebases, multi-hundred-page legal suites, full audit trails, and multiple large documents simultaneously — what previously required days of manual review or breaking work into pieces becomes one complete conversation",
      "Organisation-level custom system prompts mean Claude behaves consistently with company policy for every employee: compliance guardrails, legal caveats, and brand tone rules apply automatically at every session — not through model training, but through admin-controlled instructions",
      "Audit logs give a complete record of who did what, when, and from where — sign-ins, file uploads, project changes, API key activity, org settings — so security and compliance teams have the evidence chain they need, not a black box"
    ],

    enterpriseTiers: [
      {
        feature:    "Context window",
        team:       "200K tokens",
        enterprise: "500K tokens"
      },
      {
        feature:    "Data retention",
        team:       "Standard Anthropic policy",
        enterprise: "Configurable; zero data retention available"
      },
      {
        feature:    "User provisioning",
        team:       "Manual seat management",
        enterprise: "SCIM automated provisioning via identity provider"
      },
      {
        feature:    "Audit & compliance",
        team:       "Basic admin console",
        enterprise: "Audit logs, Compliance API, IP allowlisting"
      },
      {
        feature:    "Administration",
        team:       "SSO, central billing, team admin",
        enterprise: "Custom roles, role-based permissions, tenant restrictions"
      },
      {
        feature:    "Support",
        team:       "Standard",
        enterprise: "Dedicated CSM, priority support, SLAs"
      }
    ],

    securityChecklist: [
      "SSO and SAML",
      "Audit Logs",
      "Custom Usage Policies",
      "Data not used for training",
      "Admin controls and permissions"
    ]
  },

  "scriptorium": {
    name:       "The Scriptorium",
    product:    "Claude API — Build with Claude Programmatically",
    tagline:    "Where builders inscribe their own magic.",
    url:        "https://www.anthropic.com/api",

    whatItDoes: [
      "Send a structured request to Claude from any codebase — one REST endpoint (POST /v1/messages) handles conversational AI, document processing, structured data extraction, and agentic workflows",
      "Give Claude tools to call during reasoning — connect it to databases, internal APIs, search indexes, or code execution environments so it can take actions and return results, not just generate text",
      "Pass images, PDFs, and long documents alongside text in one request — the 1M token context window handles entire codebases or multi-hundred-page contracts without chunking"
    ],

    whoEnters: [
      "The engineer wiring Claude into a product or pipeline — building a chat interface, document processor, code reviewer, or autonomous agent and needing direct control over model choice, system prompts, tool access, and context",
      "The technical PM or architect evaluating Claude for a production workload — comparing model tiers for cost and latency, assessing context window fit, and deciding whether the API or Claude for Enterprise is the right architecture for the use case"
    ],

    theAbility: [
      "Tool use (function calling) works as a loop: Claude returns a tool_use block with arguments, your code runs the function and sends back the result, and Claude continues until it has what it needs — giving it the ability to call your APIs, query databases, and execute code mid-reasoning",
      "Prompt caching lets you write a large system prompt or reference document to cache once, then reuse it across thousands of requests at roughly one-tenth the base input price — the biggest cost lever for production workloads",
      "The Batch API processes up to 100,000 requests asynchronously at 50% cost reduction — purpose-built for classification, evaluation, transformation, and any workflow that does not need a synchronous response"
    ],

    codePreview: `// REQUEST
POST /v1/messages
{
  "model": "claude-opus-4-8",
  "max_tokens": 1024,
  "messages": [
    { "role": "user", "content": "Summarise this contract." }
  ]
}

// RESPONSE
{
  "content": [
    { "type": "text", "text": "This contract covers..." }
  ],
  "usage": {
    "input_tokens": 1284,
    "output_tokens": 312
  }
}`,

    modelTiers: [
      {
        model:    "Claude Haiku 4.5",
        strength: "Speed — fastest and most affordable",
        context:  "200K tokens",
        cost:     "$1 / $5 per MTok"
      },
      {
        model:    "Claude Sonnet 4.6",
        strength: "Balance — best speed-to-intelligence ratio",
        context:  "1M tokens",
        cost:     "$3 / $15 per MTok"
      },
      {
        model:    "Claude Opus 4.8",
        strength: "Power — most capable, long-horizon agentic tasks",
        context:  "1M tokens",
        cost:     "$5 / $25 per MTok"
      },
      {
        model:    "Claude Fable 5",
        strength: "Most capable — hardest reasoning and long-horizon agents",
        context:  "1M tokens",
        cost:     "$10 / $50 per MTok"
      }
    ],

    showFlowDiagram: true
  },

  "forge": {
    name:       "The Forge",
    product:    "Claude Code — AI-Powered CLI & IDE Companion",
    tagline:    "Crafting tools from the raw material of intelligence.",
    whatItDoes: [],
    whoEnters:  [],
    theAbility: []
  },

  "founders-vault": {
    name:       "The Founder's Vault",
    product:    "Anthropic Mission & Safety — The Foundation of the Realm",
    tagline:    "Guarding the principles that guide all magic.",
    whatItDoes: [],
    whoEnters:  [],
    theAbility: []
  }

};


/* ============================================================
   SELECT elements
   ============================================================ */

const panel       = document.querySelector('#detail-panel');
const overlay     = document.querySelector('#overlay');
const closeBtn    = document.querySelector('#close-button');
const buildings   = document.querySelectorAll('.building');
const panelHeader = document.querySelector('#panel-header');  // fixed zone
const panelBody   = document.querySelector('#panel-body');    // scrollable zone


/* ============================================================
   HELPER — renderList(items)
   Returns an HTML string: a <ul> list if the array has content,
   or a placeholder paragraph if it is empty.
   Safe to use with innerHTML because buildingData is developer-
   controlled — it never contains user input.
   ============================================================ */

function renderList(items) {
  if (items.length === 0) {
    return '<p class="placeholder">— coming soon —</p>';
  }
  const listItems = items.map(function(item) {
    return '<li>' + item + '</li>';
  }).join('');
  return '<ul>' + listItems + '</ul>';
}


/* ============================================================
   HELPER — renderTiersTable(tiers)
   Returns an HTML string for the tier comparison table.
   Only called when a building's data object has a tiers array.
   ============================================================ */

function renderTiersTable(tiers) {
  const rows = tiers.map(function(row) {
    return '<tr>'
      + '<td class="tier-feature">' + row.feature + '</td>'
      + '<td>' + row.free    + '</td>'
      + '<td>' + row.pro     + '</td>'
      + '<td>' + row.team    + '</td>'
      + '</tr>';
  }).join('');

  return ''
    + '<p class="panel-label">Free · Pro · Team</p>'
    + '<table class="tier-table">'
    +   '<thead><tr>'
    +     '<th>Feature</th><th>Free</th><th>Pro</th><th>Team</th>'
    +   '</tr></thead>'
    +   '<tbody>' + rows + '</tbody>'
    + '</table>';
}


/* ============================================================
   HELPER — renderEnterpriseTable(rows)
   Returns an HTML string for a two-column Team / Enterprise
   comparison table. Used by buildings whose data has an
   `enterpriseTiers` array rather than a standard `tiers` array.
   ============================================================ */

function renderEnterpriseTable(rows) {
  const tableRows = rows.map(function(row) {
    return '<tr>'
      + '<td class="tier-feature">' + row.feature    + '</td>'
      + '<td>'                      + row.team       + '</td>'
      + '<td>'                      + row.enterprise + '</td>'
      + '</tr>';
  }).join('');

  return ''
    + '<p class="panel-label">Team · Enterprise</p>'
    + '<table class="tier-table">'
    +   '<thead><tr>'
    +     '<th>Feature</th><th>Team</th><th>Enterprise</th>'
    +   '</tr></thead>'
    +   '<tbody>' + tableRows + '</tbody>'
    + '</table>';
}


/* ============================================================
   HELPER — renderCodePreview(code)
   Returns an HTML string for a dark terminal-style code block.
   Used by buildings that have a `codePreview` string.
   ============================================================ */

function renderCodePreview(code) {
  return ''
    + '<p class="panel-label">Quick Start</p>'
    + '<div class="code-preview"><code>' + code + '</code></div>';
}


/* ============================================================
   HELPER — renderFlowDiagram()
   Returns an HTML string for the Scriptorium's request→response
   flow diagram — three boxes connected by labelled arrows,
   built with flexbox. No images, no SVG.
   ============================================================ */

function renderFlowDiagram() {
  return ''
    + '<p class="panel-label">Request → Response Flow</p>'
    + '<div class="flow-diagram">'
    +   '<div class="flow-node">'
    +     '<div class="flow-box">Your App</div>'
    +     '<span class="flow-sub">builds the request</span>'
    +   '</div>'
    +   '<div class="flow-connector-v">'
    +     '<span class="flow-v-arrow">↓</span>'
    +     '<span class="flow-v-label">input tokens counted</span>'
    +   '</div>'
    +   '<div class="flow-node">'
    +     '<div class="flow-box">Claude API</div>'
    +     '<span class="flow-sub">POST /v1/messages</span>'
    +   '</div>'
    +   '<div class="flow-connector-v">'
    +     '<span class="flow-v-arrow">↓</span>'
    +     '<span class="flow-v-label">output tokens counted</span>'
    +   '</div>'
    +   '<div class="flow-node">'
    +     '<div class="flow-box">Response</div>'
    +     '<span class="flow-sub">streams back</span>'
    +   '</div>'
    + '</div>';
}


/* ============================================================
   HELPER — renderModelTable(tiers)
   Returns an HTML string for the Claude API model comparison table.
   Used by buildings whose data has a `modelTiers` array.
   ============================================================ */

function renderModelTable(tiers) {
  const rows = tiers.map(function(row) {
    return '<tr>'
      + '<td class="tier-feature">' + row.model    + '</td>'
      + '<td>'                      + row.strength  + '</td>'
      + '<td>'                      + row.context   + '</td>'
      + '<td>'                      + row.cost      + '</td>'
      + '</tr>';
  }).join('');

  return ''
    + '<p class="panel-label">Model Tiers</p>'
    + '<table class="tier-table">'
    +   '<thead><tr>'
    +     '<th>Model</th><th>Best For</th><th>Context</th><th>Pricing (In / Out)</th>'
    +   '</tr></thead>'
    +   '<tbody>' + rows + '</tbody>'
    + '</table>';
}


/* ============================================================
   HELPER — renderSecurityChecklist(items)
   Returns an HTML string for a green-checkmark feature list.
   Used by buildings that have a `securityChecklist` array.
   ============================================================ */

function renderSecurityChecklist(items) {
  const listItems = items.map(function(item) {
    return '<li><span class="check-mark">✓</span>' + item + '</li>';
  }).join('');
  return '<ul class="security-checklist">' + listItems + '</ul>';
}


/* ============================================================
   renderPanel(key)
   Takes a building key, looks up buildingData, and returns the
   complete panel HTML as a single string.

   This is data-driven rendering: the data object is the source
   of truth, and this function's only job is to translate that
   data into HTML. If the data changes, the panel updates
   automatically — no other code needs to change.
   ============================================================ */

function renderPanel(key) {
  const data = buildingData[key];

  /* Header zone — stays fixed at the top while body scrolls */
  const header = ''
    + '<h2 id="detail-title">'  + data.name    + '</h2>'
    + '<p id="detail-product">' + data.product + '</p>'
    + '<p id="detail-tagline">' + data.tagline + '</p>';

  /* Body zone — sections, table, and learn more button */
  let body = ''
    + '<p class="panel-label">What It Does</p>'  + renderList(data.whatItDoes)
    + '<p class="panel-label">Who Enters</p>'    + renderList(data.whoEnters)
    + '<p class="panel-label">The Ability</p>'   + renderList(data.theAbility);

  if (data.tiers && data.tiers.length > 0) {
    body += renderTiersTable(data.tiers);
  }

  if (data.enterpriseTiers && data.enterpriseTiers.length > 0) {
    body += renderEnterpriseTable(data.enterpriseTiers);
  }

  if (data.modelTiers && data.modelTiers.length > 0) {
    body += renderModelTable(data.modelTiers);
  }

  if (data.showFlowDiagram) {
    body += renderFlowDiagram();
  }

  if (data.codePreview) {
    body += renderCodePreview(data.codePreview);
  }

  if (data.securityChecklist && data.securityChecklist.length > 0) {
    body += '<p class="panel-label">Security at a Glance</p>';
    body += renderSecurityChecklist(data.securityChecklist);
  }

  /* Ghost button — only rendered when the building has a URL */
  if (data.url) {
    body += '<a class="learn-more-btn" href="' + data.url + '" target="_blank" rel="noopener noreferrer">Learn More →</a>';
  }

  return { header: header, body: body };
}


/* ============================================================
   OPEN PANEL
   ============================================================ */

function openPanel(clickedCard) {
  const key = clickedCard.dataset.building;

  /* renderPanel returns { header, body } — inject each into its zone */
  const rendered = renderPanel(key);
  panelHeader.innerHTML = rendered.header;
  panelBody.innerHTML   = rendered.body;

  /* scroll the body back to the top each time a new building opens */
  panelBody.scrollTop = 0;

  /* Remove active state from previously selected card */
  const previouslyActive = document.querySelector('.building.active');
  if (previouslyActive) previouslyActive.classList.remove('active');

  clickedCard.classList.add('active');

  panel.classList.add('panel-open');
  overlay.classList.add('overlay-active');
  panel.setAttribute('aria-hidden', 'false');
}


/* ============================================================
   CLOSE PANEL
   ============================================================ */

function closePanel() {
  panel.classList.remove('panel-open');
  overlay.classList.remove('overlay-active');
  panel.setAttribute('aria-hidden', 'true');

  const activeCard = document.querySelector('.building.active');
  if (activeCard) activeCard.classList.remove('active');
}


/* ============================================================
   EVENT LISTENERS
   ============================================================ */

buildings.forEach(function(card) {
  card.addEventListener('click', function(event) {
    const clicked = event.currentTarget;
    if (clicked.classList.contains('active')) {
      closePanel();
    } else {
      openPanel(clicked);
    }
  });
});

closeBtn.addEventListener('click', closePanel);

overlay.addEventListener('click', closePanel);

document.addEventListener('keydown', function(event) {
  if (event.key === 'Escape') closePanel();
});


/* ============================================================
   MOUSE TRAIL ANIMATION
   Spawns small fading dots as the cursor moves over the map.
   Distance-throttled: a new dot only appears after the cursor
   has travelled at least MIN_DIST pixels from the last one.
   ============================================================ */

(function() {
  const mapContainer = document.querySelector('#map-container');
  const MAX_DOTS     = 20;
  const MIN_DIST     = 8;    /* px — minimum travel to trigger a new dot */
  const FADE_MS      = 600;  /* ms — must match .trail-dot transition duration */

  const activeDots = [];
  let lastX = -Infinity;
  let lastY = -Infinity;

  mapContainer.addEventListener('mousemove', function(e) {
    /* Distance check — skip if cursor hasn't moved far enough */
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    if (Math.sqrt(dx * dx + dy * dy) < MIN_DIST) return;

    lastX = e.clientX;
    lastY = e.clientY;

    /* 20-dot cap — evict the oldest dot before adding a new one */
    if (activeDots.length >= MAX_DOTS) {
      const oldest = activeDots.shift();
      if (oldest.parentNode) oldest.parentNode.removeChild(oldest);
    }

    /* Create and position the dot */
    const dot = document.createElement('div');
    dot.className  = 'trail-dot';
    dot.style.left = e.clientX + 'px';
    dot.style.top  = e.clientY + 'px';

    document.body.appendChild(dot);
    activeDots.push(dot);

    /* Start fade on the next paint so the browser records opacity 1 first */
    requestAnimationFrame(function() {
      dot.style.opacity = '0';
    });

    /* Remove from DOM and active list after the CSS transition finishes */
    setTimeout(function() {
      if (dot.parentNode) dot.parentNode.removeChild(dot);
      const idx = activeDots.indexOf(dot);
      if (idx !== -1) activeDots.splice(idx, 1);
    }, FADE_MS);
  });
}());
