# Amigo oculto de Natal Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Create a mobile friendly Christmas reveal page with 11 individual links and ready-to-send WhatsApp messages.

**Architecture:** A vanilla static page in `site/` reads an opaque query code and reveals its mapped recipient only after a button click. A separate, gitignored local HTML file contains the phone numbers and prefilled WhatsApp links so those details never enter the published folder.

**Tech Stack:** HTML, CSS, vanilla JavaScript, GitHub Pages, PowerShell for local file generation.

---

### Task 1: Build the reveal page

**Files:**
- Create: `site/index.html`
- Create: `site/styles.css`
- Create: `site/app.js`

- [ ] **Step 1: Add the accessible page structure**

Create a Portuguese page with a semantic `<main>`, a Christmas greeting, a short prompt, a button labeled “Revelar meu amigo oculto”, an initially hidden result region with `aria-live="polite"`, and a friendly invalid-link message. Load `styles.css` and `app.js` with relative paths so the page works under a GitHub Pages project path.

- [ ] **Step 2: Style the reveal scene**

Use a warm cream background, evergreen and cranberry accents, a comical reindeer-and-gift illustration made with inline CSS/HTML, gentle falling snow, and responsive spacing. Add a gift-opening and confetti reveal state. Under `@media (prefers-reduced-motion: reduce)`, remove continuous and transition animations while keeping the same content and controls.

- [ ] **Step 3: Add query-code lookup and reveal behavior**

Store 11 entries in `app.js`, each with a unique cryptographically random URL-safe code and a drawn recipient name. Read `chave` with `URLSearchParams`; if it matches, keep the result hidden until the button is activated, then set the live result text and trigger the short animation. If it does not match, show the invalid-link message and hide the button and result. Do not store or expose participant phone numbers in `site/`.

### Task 2: Generate the draw and private WhatsApp links

**Files:**
- Create: `links-whatsapp.html` (local only)
- Modify: `.gitignore`
- Modify: `site/app.js`

- [ ] **Step 1: Make one no-self-draw permutation**

Shuffle the 11 participant names with Fisher–Yates and repeat until each participant differs from their assigned recipient. Freeze the resulting one-to-one mapping in `site/app.js`, then assign a separate random code to each participant. The result names must contain every participant exactly once.

- [ ] **Step 2: Build the private WhatsApp handout**

Create `links-whatsapp.html` outside `site/`. For each participant, show their name, a `wa.me` link using a digits-only international number, and a prefilled Portuguese message containing the public reveal URL plus that participant’s individual `?chave=` code. Use `55` for Brazilian numbers and `1` for Vitor Americano. Add `/links-whatsapp.html` to `.gitignore` before saving the file.

- [ ] **Step 3: Keep only public files deployable**

Make sure the Pages source directory is `site/`; keep names-to-phone-number data exclusively in the ignored handout generation step. No message is sent automatically: opening a WhatsApp link only opens a compose screen for the user to review and send.

### Task 3: Document GitHub Pages setup and handoff

**Files:**
- Create: `README.md`
- Modify: `docs/superpowers/plans/2026-12-13-amigo-oculto-natal.md`

- [ ] **Step 1: Document publication**

Explain how to set GitHub Pages to deploy the `site/` directory from the selected branch, and how to open `links-whatsapp.html` locally after substituting the final Pages base URL. Clearly state that static-site source inspection can reveal the draw mapping.

- [ ] **Step 2: Review the deliverable by inspection**

Read the final HTML, CSS, JavaScript, handout, README, and `git diff --check`. Confirm there are 11 distinct codes, no names in URL codes, no self-draws or duplicate recipients, 11 WhatsApp links with the correct international phone formats, and no phone numbers inside `site/`. Do not send any WhatsApp message.

- [ ] **Step 3: Commit the implementation**

Commit the page, README, and implementation plan updates. Keep `links-whatsapp.html` ignored and untracked.
