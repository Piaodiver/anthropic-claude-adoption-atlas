# Day 1 Learning Log
**Date:** 2026-06-04  
**Project:** Anthropic Vintage Parchment Map  
**Session focus:** Prompt engineering practice + HTML fundamentals

---

## What I Did Today

### Part 1 — Prompt Engineering Practice
Built three versions of the same page to compare how prompt quality affects output:

| File | Prompt type | Key outcome |
|---|---|---|
| `practice_vague.html` | Vague | Impressive result, but Claude made every decision |
| `practice_specific.html` | Specific | Closer to my vision — parchment map, 5 products, scattered layout, mouse sparkles |
| `precise_index.html` | Precise | Clean HTML skeleton, exactly what I asked for, nothing more |

### Part 2 — HTML Improvements on `index.html`
Applied semantic HTML, accessibility attributes, and data structure improvements to the main file.

### Part 3 — Debug & Deepen Practice
Created `Debug and Deepen_Index_Practice.html` as a safe sandbox. Deliberately broke things and fixed them.

---

## What I Learned Today

### Prompt Engineering
- A vague prompt gives impressive output I didn't design — it's Claude's vision, not mine
- A specific prompt is better, but fragments across messages cause drift
- A precise prompt with constraints gives me exactly what I envisioned
- The single biggest upgrade: **tell Claude what NOT to do**
- For complex tasks: **ask Claude to plan first, confirm, then build**

### HTML Concepts
- **Semantic elements** — `<article>`, `<aside>`, `<section>` carry meaning; `<div>` does not
- **`id` vs `class`** — `id` is a unique passport number (one per page); `class` is a job title (shared by many)
- **`aria-hidden`** — tells screen readers to skip hidden elements; JavaScript toggles it when a panel opens/closes
- **`data-` attributes** — invisible storage slots on HTML elements; JavaScript reads them to populate the UI
- **Dummy text** — placeholder content that must be replaced before shipping

### Debugging
- Missing closing tags are invisible in the browser but break the DOM structure underneath
- The browser silently auto-corrects broken HTML — the bug hides itself
- A broken closing tag (`/article>` instead of `</article>`) is not recognised at all by the browser
- Inconsistent `id` attributes — some elements having them and others not — will cause JavaScript to fail

### Tools & Workflow
- **IDE** = VS Code — the code editor; `Cmd + S` to save, `Cmd + R` to refresh browser
- Practice in a separate file — never experiment directly on the reference file
- Tell Claude in the terminal to add new buildings — faster and safer than copy-pasting manually

---

## Mistakes I Made & What I Learned From Them

| Mistake | What happened | Lesson |
|---|---|---|
| Applied changes to wrong file | Made semantic improvements to `precise_index.html` instead of `index.html` | Always confirm which file before saying "go ahead" |
| Deleted closing tags without saving | Changes didn't appear in browser — thought nothing broke | Always `Cmd + S` after editing, then `Cmd + R` to refresh |
| Wrote `/article>` instead of `</article>` | Browser didn't recognise it as a closing tag | Closing tags always need `</` at the start |
| Added Building 6 without an `id` | Inconsistent with the other buildings | Every building needs an `id` — follow the existing pattern |

---

## Questions I Asked Today (Worth Remembering)
- *What is an IDE?* → A code editor built for writing code (VS Code in my case)
- *What is dummy text?* → Placeholder content — must be replaced before going live
- *What is `id` vs `class`?* → `id` = unique (one element); `class` = shared (many elements)
- *What does `aria-hidden` do?* → Hides elements from screen readers; toggled by JavaScript

---

## Files Changed Today
| File | Change |
|---|---|
| `index.html` | Semantic HTML + accessibility attributes + `id` on all 5 buildings |
| `practice_specific.html` | Parchment redesign, scattered map layout, ancient symbols, mouse sparkles |
| `precise_index.html` | Clean HTML skeleton built from scratch |
| `Debug and Deepen_Index_Practice.html` | Practice sandbox — bugs introduced and fixed |
| `study-notebook.md` | Updated with Session 2 concepts and lessons |

---

## Tomorrow / Next Steps
- [ ] Add CSS to `precise_index.html` — parchment styling, scattered building layout
- [ ] Add JavaScript — click a building to open the detail panel
- [ ] Replace dummy text in Building 6 (The Forbidden Tower)
- [ ] Remove teaching comments from `index.html` before shipping
- [ ] Practice writing a CSS-only prompt using the precise prompt structure

---

## End-of-Day Reflection — Five Questions

**Completed:** 2026-06-04

---

**Q1. What is an HTML file at its most basic level?**

> "An HTML file is the skeleton of each website. It has the most major and important structure and components of each website."

*Note to self:* At its most literal level, an HTML file is just a plain text file — the same as a `.txt` file. The only thing that makes it special is that browsers know how to read its tags and turn them into a visual page. There's no magic inside — just text with angle brackets that a browser agrees to interpret.

---

**Q2. What is a `data-` attribute and why did we use them instead of plain class names?**

> "Data attributes are used to define the nature of data in HTML. Anything starting with `data-` is self-defined. It won't directly show on the website, but JavaScript can read them in the backend."

*Note to self:* A class name (`class="building"`) only says what *type* of thing an element is — it can't store content. A `data-` attribute stores actual information JavaScript needs to display. In our map, `data-product` and `data-tagline` hold the real text that gets injected into the detail panel when a building is clicked.

---

**Q3. What is the detail panel right now — and what will it eventually do?**

> "The detail panel is a special area of the page reserved for showing more information when the user clicks a building. As for now, it's mainly a prepared HTML container. But it will eventually become interactive — after adding JavaScript, when the user clicks a building, the detail panel will update to show that building's product name, tagline, and more details."

*Note to self:* This is the full lifecycle: prepared container (HTML) → styled panel (CSS) → interactive display (JavaScript reading `data-` attributes). All three layers working together.

---

**Q4. What would you change about how you wrote your first prompt today?**

> "My first prompt in `practice_vague.html` was vague, not showing much detail or direction, and showed no constraints. So Claude self-interpreted and filled out all the details based on its own assumptions."

*Note to self:* The single fix — add constraints. Tell Claude what NOT to build. One sentence of constraints cuts out an entire category of guessing.

---

**Q5. How does an Anthropic CSM use Claude Code?**

> "Understanding Claude Code is important for a CSM because it's one of Anthropic's most important products — a lot of customer conversations will involve touch points around it. A CSM can also use Claude Code to investigate, analyse, and summarise a client's performance, goals, and areas for improvement — and build something at their fingertips for a customer meeting."

*Note to self:* Today was a direct example of this. Building an interactive product map from scratch in one session — that's a deliverable a CSM could bring into a customer conversation. The skill compounds fast.

**Dario's answer (imagined):**

> *"Claude Code is one of the most direct expressions of what we believe AI can do — not just answer questions, but work alongside you as a genuine collaborator. For a Customer Success Manager at Anthropic, that means something specific: you're not just explaining our products to customers, you're demonstrating them through your own work.*
>
> *When a CSM uses Claude Code to build a client-facing asset — an analysis, a visualisation, a summary deck — before a meeting, they're showing the customer something more powerful than any slide: they're showing them what's possible. That's the adoption flywheel. The best CSMs at Anthropic won't just talk about Claude Code. They'll show up to every customer conversation having already used it."*

*The connection:* What we built today is exactly that flywheel in motion — a product adoption map *about* Anthropic products, built *using* Claude Code. The pitch and the proof in the same artifact.

---

## Detailed Reference Notes

### Lesson 1 — The Three Prompt Levels

#### Vague Prompt
> *"I am building an interactive website to show Claude roadmap, I want it to look magical, and show all the anthropic product lines."*

**What happened:** Claude made every decision. The result looked impressive but was entirely Claude's interpretation — not my vision.

**Key problem:** No layout, no specific products, no definition of "magical." Zero control over the output.

#### Specific Prompt
> *"Based on practice_vague.html, keep only these five products: Claude.ai, Claude API, Claude for Enterprise, Claude Code, and Anthropic Mission & Safety."*

**What happened:** Better. Named exactly what to keep. But requests came in fragments across multiple messages, and visual details (how aged? how scattered?) still required guessing.

**Key problem:** Came in pieces, not one clear request. Still left too much to interpretation.

#### Precise Prompt
> *"I am building an interactive website for Claude Products Adoption. Inspired by the Marauder's Map. Five buildings representing 5 products. Plan the structure first before building. Build HTML only — no CSS, no JavaScript."*

**What happened:** Almost nothing left to guess. Claude had a clear concept, exact content, explicit constraints, and a sequenced approach (plan → confirm → build).

**Why it worked:** Named the file, named the reference (Marauder's Map), listed all 5 products, asked for planning first, and set hard constraints on what NOT to build yet.

---

### Lesson 2 — The Ideal Prompt Structure

For any HTML change or build request, use this structure:

```
1. WHAT       — what are you building / which file
2. REFERENCE  — base it on an existing file, or start fresh
3. GOAL       — the purpose or feeling (parchment, magical, professional)
4. CONTENT    — exactly what elements / data to include
5. LAYOUT     — where things go, rough positions
6. CONSTRAINTS — what NOT to do (no JS yet, no animations, keep timeline)
7. CONFIRM BEFORE — ask Claude to plan first if the task is complex
```

---

### Lesson 3 — The Single Biggest Upgrade

**Add constraints — tell Claude what NOT to do.**

Most people only say what they want. The best prompts also say what to leave out.

Examples:
- "Build HTML only, no CSS, no JavaScript"
- "Keep the timeline section unchanged"
- "Do not add any new products"
- "Do not start building until I confirm the plan"

Constraints eliminate an entire category of guessing and keep the output focused.

---

### Lesson 4 — Ask Claude to Plan First

For any complex task, use this two-step approach:

1. Ask Claude to **plan and explain the structure** first
2. **Confirm the plan**, then say "go ahead and build"

This prevents wasted work and keeps you in control of the direction.

Example from this session:
> *"Before starting building the website, I want you to plan the HTML structure with me first... please answer my questions and make a plan first. Before confirming with me, do not build anything."*

---

### Lesson 5 — Protecting Your Work

When practicing or experimenting, always save new attempts as **separate files** instead of overwriting existing ones.

This session's convention:
- `practice_vague.html` — vague attempt
- `practice_specific.html` — specific attempt
- `precise_index.html` — precise attempt
- `index.html` — original, never touched

---

### Concept: Semantic HTML

HTML has two kinds of elements — **generic boxes** (`<div>`, `<span>`) and **meaningful ones** (`<header>`, `<main>`, `<article>`, `<aside>`).

A `<div>` tells the browser: "here is a box."
An `<article>` tells the browser: "here is a self-contained, independent piece of content."

The page looks identical to a visitor either way — but search engines and screen readers understand the structure much better with semantic elements.

**Changes made to `index.html`:**
- Each building: `<div>` → `<article>` (self-contained, independent content)
- Detail panel: `<div>` → `<aside>` (supplementary/secondary content)
- Added `role="region"` + `aria-label` to each building (spoken landmark for screen readers)
- Added `role="dialog"` + `aria-label` to the detail panel

---

### Concept: Accessibility

Some people navigate with a keyboard only, or use a **screen reader** — software that reads the page aloud for visually impaired users.

**`aria-hidden`** — tells screen readers to skip an element entirely.
- `aria-hidden="true"` → screen reader ignores it (used when panel is closed)
- `aria-hidden="false"` → screen reader can read it (JavaScript toggles this when panel opens)

Without `aria-hidden`, a screen reader would find the hidden detail panel and read it aloud — confusing the user.

---

### Concept: `id` vs `class`

| | `id` | `class` |
|---|---|---|
| Uniqueness | One per page — no duplicates | Many elements can share the same class |
| Purpose | Target one specific element | Target a group of similar elements |
| Analogy | Passport number | Job title |

**Rule of thumb:** use `class` for things that belong to the same group. Use `id` for the one specific element JavaScript needs to find.

---

### Concept: `data-` Attributes

Custom storage slots attached to HTML elements. Invisible to visitors, readable by JavaScript.

```html
data-product="Claude.ai — Free, Pro, and Team"
data-tagline="The gateway for every traveller..."
```

When a building is clicked, JavaScript reads `dataset.product` and `dataset.tagline` and injects them into the detail panel — no extra lookup tables needed.

**Key insight:** store display-ready strings in data attributes, not short keys. That way JavaScript can inject them directly without extra logic.

---

### Concept: Dummy Text

Placeholder content put in temporarily while building. The risk: forgetting to replace it before the page goes live.

Example from practice: `data-tagline="blahblahblah."` — real users would see this if not replaced.

---

### Debugging Reference — Bugs Broken & Fixed

**Bug 1 — Missing closing tags**
Deleted `</article>` from buildings 1, 2, and 3. The page looked identical in the browser — because browsers auto-correct broken HTML silently. But the DOM structure was wrong: buildings 2, 3, and 4 were being treated as nested *inside* building 1.

**Lesson:** missing closing tags are invisible to the eye but break the structure that JavaScript and screen readers rely on.

**Bug 2 — Broken closing tag syntax**
Wrote `/article>` instead of `</article>` — missing the `<` at the front. The browser did not recognise it as a closing tag at all.

**Bug 3 — Inconsistent `id` attributes**
Buildings 1–5 had no `id`. Building 6 (added manually) had one. Fixed by adding `id` to all six buildings using a consistent naming pattern: `bld-` prefix + building name in lowercase, no spaces.

---

### What a Professional Developer Would Criticise

1. **Inconsistent `id` attributes** — some buildings had one, others didn't. Fixed.
2. **Dummy text in data attributes** — placeholder content that would show as real UI if not replaced.
3. **Teaching comments in production code** — long block comments explaining what the code does are for learning, not shipping. Production comments should only explain *why* something unusual was done.

---
