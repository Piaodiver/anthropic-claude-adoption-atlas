# Day 6 Learning Log
**Project:** The Anthropic Vintage Parchment Map
**Date:** 2026-06-14
**Topic:** Claude API — Programmatic Access, Tool Use, Vision, Prompt Caching

---

## Q&A Session

*Questions and verified answers recorded as we go.*

---

## Category A — Core Concepts

**Q1. What is the Claude API, conceptually, and how is it different from using Claude.ai?**

The Claude API is a REST interface — one endpoint (`POST /v1/messages`) — that lets any piece of software send messages to Claude and receive responses programmatically. The developer controls everything: which model, what instructions, what context, what output format. Claude.ai is a finished chat application built on top of that same API, but with no programmability — you can type, Claude responds, and Anthropic controls all the configuration underneath.

**One-sentence version:** Claude.ai is for people; the API is for software.

---

**Q2. What are "models" in the API context — what model families exist, and what trade-offs do they represent?**

| Model | Context | Price (in/out per MTok) | Best for |
|---|---|---|---|
| Haiku 4.5 | 200K | $1 / $5 | High-volume, simple tasks — triage, classification, routing |
| Sonnet 4.6 | 1M | $3 / $15 | Default — most coding, writing, analysis |
| Opus 4.8 | 1M | $5 / $25 | Complex reasoning, hard coding, long-horizon agents |
| Fable 5 | 1M | $10 / $50 | Most capable — hardest multi-step reasoning tasks |

Trade-off: moving Haiku → Opus, you gain reasoning depth and lose cost efficiency. Most apps use Sonnet as the default and drop to Haiku for volume, or up to Opus/Fable for tasks where quality matters more than cost.

---

**Q3. What is a token, concretely? How does token-based pricing actually work?**

A token is a chunk of text — roughly 3-4 English characters, or about ¾ of a word. Models read and write in tokens, not characters or words.

Pricing has two components: **input tokens** (everything you send — system prompt, conversation history, your message) and **output tokens** (what Claude writes back). Output costs more because generation is computationally heavier than reading.

The math: if Sonnet is $3/$15 per MTok and you send 10K tokens and receive 1K tokens:
- Input: 10,000 / 1,000,000 × $3 = **$0.03**
- Output: 1,000 / 1,000,000 × $15 = **$0.015**
- Total: **$0.045**

Key implication: in multi-turn chat, every turn resends the full history as input. Costs compound. Prompt caching exists to solve this.

---

**Q4. What is a "context window" in the API, and why does it matter for both cost and the kinds of tasks a developer can build?**

The context window is the total number of tokens Claude can hold in one request — input + output combined. Haiku 4.5 caps at 200K; Sonnet 4.6, Opus 4.8, and Fable 5 support 1M.

**Why it matters for what you can build:** larger context means you can pass entire documents, codebases, or conversation histories without splitting, summarizing, or building retrieval systems. The 1M window makes whole-codebase analysis and full-document reasoning possible in a single call — a different category of task, not just "more of the same."

**Why it matters for cost:** you pay for every token sent. A 200K-token request costs more than a 1K-token request — more context, more input tokens, more dollars. The trade-off: more context = more power and more cost.

---

## Category B — Developer and Use-Case Questions

**Q5. What are three common categories of things companies build with the Claude API? Give a real example of each.**

**1. Customer-facing AI agents** — software that handles a specific job end-to-end on behalf of users. Example: Crowdin's AI agent for localization managers — analyzes translation issues at scale, surfaces actionable questions. The end user sees Crowdin's product, not Claude.

**2. Document analysis and compliance tools** — Claude's reasoning pointed at high-stakes, document-heavy domains. Example: PwC's Regulatory Pathfinder — feeds entire regulatory documents into Claude to identify compliance gaps for financial institutions. Large context window is not optional here.

**3. Developer tools and code automation** — code review, bug detection, migration agents. Example: Graphite's AI code reviewer; Spotify using Claude Agent SDK for cross-repository code migrations.

**Bonus category:** Internal knowledge tools — employees querying private documents, policies, or past work through a Claude-powered interface. Often the first integration a mid-size company builds.

## Category C — CSM-Relevant Questions

**Q8. What does healthy API usage look like from a CSM's perspective, versus usage that signals a problem?**

| Signal | Healthy | Problem |
|---|---|---|
| Usage pattern | Regular and growing | One-time spike, then drop |
| Business context | Tied to real workflows | Random experimentation |
| Ownership | Clear business owner | No clear owner |
| Expansion | Spreading across teams | Stuck with one champion |
| Measurement | Quality and ROI tracked | Only API volume tracked |
| Model choice | Intentional (right model for the task) | Expensive model used for everything |
| Error rate | Low, understood | Frequent failures or confusion |
| Engagement | Customer asks optimization questions | Customer goes quiet |
| Cost awareness | Using prompt caching, watching token costs | Surprised by bills, no optimization |

**The one CSM instinct to internalize:** healthy customers optimize. They ask about caching, model selection, and cost architecture. A customer who never asks those questions isn't healthy — they're either not using it seriously or heading toward a bill shock that becomes a churn conversation.

---

**Q9. From a buyer's perspective, what is the practical difference between using the raw API and using Claude for Enterprise?**

**Claude for Enterprise** = a finished product for employees. The claude.ai interface with enterprise controls layered on: SSO, SCIM, audit logs, HIPAA-readiness, larger context window. Employees log in and use it — no engineering required. Anthropic owns the interface and the infrastructure. Subscription-based pricing.

**Raw API** = building blocks for engineers. Engineers write the code, build the interface, handle conversation storage, error handling, and UX. End users may never know Claude is involved — it's invisible infrastructure. Pure pay-per-token. A production integration typically takes 200–400 engineering hours.

**When each wins:** API economics win for high-volume, automated pipelines. Enterprise wins where you want org-wide access without an engineering project.

**The real answer for large buyers:** most run both — Enterprise for the workforce, API for the automated pipelines engineering builds. The question is rarely "which one" — it's "which use case for each."

---

**Q10. As a CSM, when would you suggest a customer explore Claude Code in addition to, or instead of, their direct API usage?**

**In addition to API:** The customer is already building a product on the API, but engineering team velocity is the bottleneck. Claude Code is a developer productivity tool — lives in the terminal and IDE, reads and writes files, runs commands, manages git. The engineers use it to build faster. One customer, two products: API for what they're building, Claude Code for the people doing the building.

**Instead of API:** The customer's actual problem is developer productivity, not product integration. If they say "we want Claude to help with our software development" — that's Claude Code, not an API integration. An API integration requires engineers to build a product around Claude; Claude Code is the product, already built.

**The CSM framing:**
- API = Claude becomes part of something your users experience
- Claude Code = Claude helps your engineers work faster
- Goal is "our developers should move faster" → Claude Code
- Goal is "our product should be smarter" → API

**Red flag:** a customer building a custom internal coding assistant on the raw API when Claude Code already does exactly that out of the box. That's wasted engineering hours. Surface Claude Code early.

---

## Supplementary Questions

**Q11. What is the difference between a GET request and a POST request, and which does the Claude API mostly use?**

**GET** asks the server for something that already exists. No body — parameters go in the URL. Read-only and idempotent: calling it ten times changes nothing on the server.

**POST** sends data to the server and asks it to do something with it. Carries a JSON body. Not idempotent — each call creates or triggers something new.

**Claude API:** mostly POST. `POST /v1/messages` is the primary endpoint — you send a payload (model, messages, system prompt, tools) and the server runs inference and returns a response. Each call produces a new result.

GET endpoints exist for reads: `GET /v1/models` to list available models, `GET /v1/messages/batches/{id}` to check batch status. No body, no side effects.

**Rule of thumb:** asking Claude to *do something* → POST. Asking the API to *tell you something about itself* → GET.

---

## Debug and Deepen Session

**D1. What is the Claude API, and how would you explain "using the API" versus "using Claude.ai" to someone with no technical background?**

Claude.ai is like walking into a coffee shop that Anthropic built and ordering off their menu. Everything is ready — you just show up and use it.

The API is like buying the espresso machine and the beans wholesale. Your company installs it in your own kitchen, your chefs decide what to make with it, and your customers never know where the coffee came from — they just drink it as part of your restaurant experience.

Claude.ai is for people who want to use Claude directly. The API is for companies who want to put Claude's intelligence inside something they're building — so their customers experience their product, powered by Claude underneath.

**Why the analogy matters:** non-technical stakeholders — a CFO approving budget, a legal team reviewing contracts — will make decisions about the API without ever understanding what a REST endpoint is. The analogy gives them a mental model that holds up.

---

**D2. What is a token? Why does a pricing model based on tokens behave differently — for both the customer and the CSM — than a pricing model based on seats?**

A token is a small chunk of text — roughly 3-4 English characters. Models read and write in tokens. Input tokens are everything you send; output tokens are everything Claude writes back. Output costs more because generating text is computationally heavier than reading it.

**For the customer:** seat pricing is predictable — same amount every month, budget once and forget it. Token pricing is variable — a busy month costs more, a quiet month costs less. The risk: a customer who doesn't monitor consumption can receive a bill 3x what they expected. That surprise becomes a trust problem.

**For the CSM:** seat pricing tells you almost nothing about whether the customer is getting value — they could be paying for 500 seats with 50 active users. Token pricing is a usage signal. Consumption growing month-over-month means adoption is real. Consumption flat for two months after a spike means something stalled. Token data is the health monitor — but only if you're watching it proactively, not waiting for the customer to raise a billing concern.

**One sentence:** seat pricing sells access; token pricing sells consumption — and consumption data is the most honest signal you have about whether the product is working.

---

**D3. Pick one use-case category and explain it as if to a CSM teammate who has never heard of it.**

Developer tools and code automation — but the critical framing: the API buyer is a **company building a coding tool as a product**, not an individual engineer using Claude directly.

Example: Graphite built an AI code reviewer on top of the Claude API. Graphite's users are engineering teams at other companies. They open a pull request, Graphite reviews it, catches bugs, suggests fixes. Those engineers never interact with Claude — they interact with Graphite's product. Claude is invisible infrastructure underneath.

Spotify used Claude's Agent SDK to automate large-scale code migrations across many repositories. Not one engineer asking Claude to review code — an automated pipeline running thousands of operations.

**The CSM implication:** the buyer is the company building the tool, not the engineers using it. The conversation is about scale, reliability, model choice, and cost per API call — not individual productivity. If a customer says "our developers want to use Claude for coding," that's a Claude Code conversation, not an API conversation.

---

**D4. What does your Request to Response diagram show, and why might walking a non-technical stakeholder through it help them understand consumption-based pricing?**

The diagram shows the three-step cycle: your app builds and sends a request, Claude processes it, and the response comes back. Input tokens are counted on the way in — everything your app sends. Output tokens are counted on the way out — everything Claude writes back.

**Why it helps non-technical stakeholders:** consumption-based pricing is abstract until you can point to the mechanism. When a CFO asks "why did our bill go up 40% last month?" the answer isn't "we used more tokens." The answer is: every time a user submitted a request in our product, that's a round trip. We had 40% more user activity. More activity → more requests → more tokens on both sides of the arrow.

The diagram turns a billing conversation into a business conversation. The cost isn't arbitrary — it's directly proportional to usage, and usage is directly proportional to value delivered.

**It also shows the levers:** if costs are too high, you can reduce how much you send per request, reduce how often requests are made, or switch to a cheaper model. The diagram shows where those levers live.

---

**D5. CSM scenario: a startup's API usage grew quickly for a month, then has been flat for two months. What do you want to find out before the call?**

**1. What changed two months ago?** Pull the usage data and find the exact date growth stopped. Check: did they change models? Did error rates spike? Did a key contact leave? Did they hit a billing surprise? The data tells the story before the call does.

**2. Is this a build stall or an adoption stall?** If they're building a product on the API, flat usage might mean engineering is heads-down and the integration isn't live yet — no end users generating tokens. That's very different from a deployed product whose usage dropped. Is there something in production, or are they still building?

**3. Who is on the call?** If the technical founder isn't there, you can't diagnose a technical stall. If only the business lead is present, frame the conversation around outcomes, not API metrics. Knowing who's in the room shapes every question you ask.

**The pre-call instinct:** the health signals — ownership, ROI tracking, model choice — are the right things to explore on the call. But pre-call prep is about narrowing the hypothesis so you're not fishing blind. Something caused the inflection. Find out what before you walk in.

---

## API vs. Claude.ai — Three-Angle Quiz

---

**Q7. What is a system prompt, and what role does it play in an API integration?**

A system prompt is a top-level instruction block sent with every API request, separate from the user's message. It defines persona, tone, scope, output format, guardrails, and company-specific context. It is invisible to the end user — they see only the conversation.

Role in an integration: the system prompt is what transforms a general-purpose model into a specific product. Without it, you have Claude. With it, you have "Acme's support assistant that speaks formally, only answers billing questions, and always ends responses with a support ticket link."

Division of labor: system prompt = how Claude should behave; user message = what to do right now.

---

**Q6. What does "prompt" mean in API terms, compared to typing into Claude.ai?**

On Claude.ai, a prompt is the message you type. Via the API, a prompt is the full structured payload your application assembles — system instructions, conversation history, documents, formatting rules, examples, business rules — sent as a `messages` array with a separate `system` field. Every component is under the developer's explicit control.

```json
{
  "system": "You are a helpful assistant for Acme Corp...",
  "messages": [
    {"role": "user", "content": "What is our refund policy?"},
    {"role": "assistant", "content": "Our policy is..."},
    {"role": "user", "content": "What about international orders?"}
  ]
}
```

---
