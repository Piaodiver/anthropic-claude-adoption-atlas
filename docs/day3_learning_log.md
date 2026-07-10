# Day 3 Learning Log
**Project:** The Anthropic Vintage Parchment Map
**Date:** 2026-06-09

---

## JavaScript Concepts Learned Today

- Event listeners and the click event
- `event.target` and click-outside logic
- JavaScript objects as a data layer (`buildingData`)
- `classList.add` / `classList.remove` for class toggling
- `dataset` for reading HTML data attributes
- Semi-transparent overlay pattern
- `keydown` vs `keypress` vs `keyup`
- `event.stopPropagation()` and `event.preventDefault()`

---

## Reflection Questions

---

### Q1. What is an event listener? Walk me through everything that happens from the moment you click a building to the moment the panel is fully open.

**Your answer:**

An event listener is a piece of JavaScript that waits for something to happen. When someone clicks this building, run this function. So an event listener is like a tiny watcher. In our case, it is watching for a click on each building.

What happens when I click a building:

```
I click a building
↓
the building's event listener hears the click
↓
JavaScript runs the click function
↓
JavaScript reads data-product and data-tagline from that building
↓
JavaScript updates the detail panel text
↓
JavaScript adds an open class to the panel
↓
JavaScript changes aria-hidden from true to false
↓
CSS sees the open class
↓
CSS moves the panel from off-screen to on-screen
↓
the panel is fully open
```

**Claude's addition:**

That is exactly right — every step, correct order. Here is the same chain with the technical names filled in:

```
You click a building card
↓
The browser fires a "click" event on that <article> element
↓
addEventListener catches it and calls openPanel(clickedCard)
↓
openPanel reads clickedCard.dataset.building  ←  the key "whispering-hall"
↓
buildingData["whispering-hall"] returns the full content object
↓
detailTitle.textContent, detailProduct.textContent etc. are updated
↓
panel.classList.add('panel-open') attaches the CSS class
↓
panel.setAttribute('aria-hidden', 'false') opens it to screen readers
↓
The browser sees the new class and applies:
  #detail-panel.panel-open { transform: translateX(0) }
↓
The CSS transition animates it from translateX(100%) to translateX(0)
over 0.3 seconds
↓
Panel is fully visible
```

One correction to the earlier version: JavaScript no longer reads `data-product` and `data-tagline` directly from the HTML. The HTML now only provides the key (`data-building="whispering-hall"`), and that key unlocks the full content from the `buildingData` object in JavaScript. The HTML is structural; the data lives in JavaScript.

**Simple metaphor:**

Think of the building as a doorbell.

- Event listener = someone waiting to hear the doorbell
- Click = pressing the doorbell
- JavaScript function = the person answering the door
- CSS animation = the door smoothly opening

The event listener itself does not create the visual design. It just says: *"When this thing happens, run this code."*

---

### Q2. What is `event.target`? Why do we need it for "click outside closes panel"?

**Your answer:**

`event.target` is the exact thing the user actually clicked.

We need it because: listen for clicks anywhere on the page. When a click happens, check what exact thing was clicked. If the detail panel does not contain that clicked thing, then the click was outside the panel, so close the panel.

**Claude's addition:**

Exactly right. Here is the same logic with the code names:

```
document.addEventListener('click', ...)
↓
a click happens anywhere on the page
↓
event.target = the exact element the user clicked
↓
panel.contains(event.target)
asks: "is that element inside the panel?"
↓
if NO → the click was outside → closePanel()
if YES → the click was inside → do nothing
```

One thing to add: we also had to add a second check — if the click landed on a building card, also do nothing. Without that guard, clicking a card would open the panel and then the document listener would immediately close it again, because the card is also "not inside the panel."

So the full check is three questions in order:

```
1. Is the panel even open?           → if not, stop
2. Did the click land inside panel?  → if yes, stop
3. Did the click land on a card?     → if yes, stop
otherwise → close the panel
```

---

### Q3. What is a JavaScript object? How is `buildingData` structured, and why is it better than keeping content in the HTML?

**Your answer:**

A JavaScript object is a container for organised information. `buildingData` is your central content library for each building.

- HTML says: this is a building.
- JavaScript object says: here is all the information about that building.

Why is this better than keeping all the content in the HTML? Because it separates structure from content logic. Keeps the page cleaner, easier to update, and easier to make interactive.

**Claude's addition:**

A JavaScript object is a collection of key-value pairs — like a filing cabinet where every drawer has a label and contents inside.

`buildingData` is structured like this:

```javascript
buildingData = {
  "whispering-hall": {        // ← the key (matches data-building in HTML)
    name:       "...",        // ← a value that is a string
    whatItDoes: [...],        // ← a value that is an array
  },
  "observatory": { ... },
  "scriptorium": { ... },
  ...
}
```

Two layers: the outer object holds all five buildings by key. Each inner object holds all the content for one building.

**Why this is better than HTML attributes — the three reasons above, made concrete:**

1. **Structure from content.** The HTML says what exists on the page. The JavaScript object says what that thing means and contains. Mixing them means your HTML becomes a data store, which it was never designed to be.

2. **Easier to update.** Want to change the tagline for The Forge? Open `buildingData`, find `"forge"`, change one line. If it were in the HTML, you'd be editing an attribute buried inside 150 lines of markup.

3. **Easier to make interactive.** Arrays can be looped, filtered, counted, sorted. An HTML attribute is just a string — you can't loop over a string. Storing content as real JavaScript arrays means `renderSection()` can build a proper `<ul>` list automatically, no matter how many items you add.

---

### Q4. You built the project's core interaction today. What surprised you most about how JavaScript works?

**Your answer:**

I was surprised to learn that just the click-on and close-it feature would involve so many logics and steps to design.

**Claude's addition:**

What you experienced today has a name in software: **edge cases**. The happy path — click a building, panel opens — is three lines of code. Everything else is handling all the ways that simple action can go wrong or feel broken:

- What if they click the same building again?
- What if they click outside?
- What if they press Escape?
- What if they click a different building while one is already open?
- What if they click rapidly through all five?

Each one is a small decision. Together they are what separates something that *works in a demo* from something that *feels finished when a real person uses it*.

This is true at every scale in software. The core feature of almost any product is simple. Slack's core feature is "send a message." The engineering is in the ten thousand edge cases around that one action.

There is also something specific to JavaScript worth naming: JavaScript is **reactive**. It does not run top to bottom once and stop. It sits and waits, listening for things to happen, and responds. That mental model — *the code is always listening, not always running* — is the shift that makes JavaScript feel different from the HTML and CSS you learned first. HTML and CSS are declarations: "this is how things should look." JavaScript is behaviour: "when this happens, do this."

---

### Q5. Anthropic's API works on the same event-driven principle: user action triggers request, response triggers UI update. Based on today, how would you explain this pattern to a non-technical customer?

**Your answer:**

Claude does not randomly act on its own. It responds when your application asks it to do something. Your product controls when Claude is called, what information is sent, and how the result is shown to employees.

**Claude's addition:**

That is a sharp, customer-ready answer. Today's project and the Claude API follow identical logic — only the scale changes:

```
Our project:
User clicks building → JavaScript fires → panel updates

Claude API:
User submits a prompt → your application calls the API → Claude responds → your UI updates
```

The pattern is the same. An event happens. Code runs. The interface changes.

What this means for a customer evaluating Claude for their organisation:

**Claude never acts on its own.** There is no background process deciding to send messages to employees. Claude only responds when your application explicitly calls it — with exactly the information you chose to send, nothing more.

**Your application is always in control.** You decide the trigger (a button click, a form submission, a scheduled task). You decide what context Claude receives. You decide how the response is displayed or acted on. Claude is a very capable responder — but it is always your code that starts the conversation.

**This matters for enterprise trust.** A common concern from IT and security teams is: "what is this AI doing when we're not watching?" The answer is: nothing. It has no initiative of its own. It is an event listener — the most powerful one you have ever used, but still just a listener. It waits. You call it. It responds.

---

## Current State of the Project

- Five building cards with click interactions fully wired
- Detail panel slides in from the right on card click
- Semi-transparent overlay fades in behind the panel
- Panel closes via: close button, Escape key, overlay click, same card click
- Active card state highlights the selected building
- `buildingData` object is the single source of truth for all panel content
- Three content sections (What It Does, Who Enters, The Ability) render placeholder text until Day 4 fills the arrays

## Day 4 Preview

Fill the `buildingData` arrays with real content for all five buildings. No HTML or CSS changes needed — `renderSection()` picks up the content automatically the moment the arrays are non-empty.

