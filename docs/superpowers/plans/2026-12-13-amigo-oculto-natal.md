# Amigo oculto de Natal Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (- [ ]) syntax for tracking.

**Goal:** Create a mobile friendly Christmas reveal page with 11 individual links and ready-to-send WhatsApp messages, then publish the page on GitHub Pages.

**Architecture:** A vanilla static page in site/ reads an opaque query code and reveals its mapped recipient only after a button click. The page contains no phone numbers. A separate, gitignored local HTML handout contains phones and prefilled WhatsApp links. A GitHub Actions workflow deploys only site/ to GitHub Pages.

**Tech Stack:** HTML, CSS, vanilla JavaScript, GitHub Actions, GitHub Pages.

---

### Task 1: Build the reveal page and draw

**Files:**
- Create: site/index.html
- Create: site/styles.css
- Create: site/app.js
- Create: site/assets/papai-noel.webp
- Create: site/assets/papai-noel-poster.png

- [x] **Step 1: Add the accessible page structure**

Create a Portuguese page with a semantic main, a Christmas greeting, a short prompt, a button labeled “Revelar meu amigo oculto”, an initially hidden result region with aria-live="polite", and a friendly invalid-link message. Load styles.css and app.js with relative paths so the page works under a GitHub Pages project path.

- [x] **Step 2: Crop and mask the Santa animation**

Use the provided docs/assets/TwerkSanta_Video_x3tbmu.mp4: crop the central light panel around the Santa (source crop x=320, y=430, width=640, height=640), remove only the connected light background with a flood-fill matte so white parts inside the outlined drawing remain opaque, and encode a transparent animated WebP at a compact display size. Save the first clean frame as site/assets/papai-noel-poster.png. The original video remains unchanged.

- [x] **Step 3: Style the reveal scene**

Use a warm cream background, evergreen and cranberry accents, gentle snow, and responsive spacing. Add a short reveal/confetti state. Under prefers-reduced-motion: reduce, show the poster instead of animated WebP and remove other continuous/transitional animation.

- [x] **Step 4: Freeze the one-to-one draw and reveal behavior**

Use a Fisher–Yates shuffle and repeat until no participant is assigned themselves. Store each participant's drawn recipient with a separate cryptographically random URL-safe code in site/app.js. Read chave with URLSearchParams; keep a matching result hidden until the reveal button is activated, then load the transparent Santa WebP, set the live result text, and trigger the short reveal/confetti animation. Use the static poster for reduced-motion users. Do not start loading the animated asset before the click. An absent or invalid code shows the friendly error and no result. Do not put phone numbers in site/.

### Task 2: Prepare private WhatsApp handout and deployment files

**Files:**
- Create: links-whatsapp.html (local only)
- Create: .gitignore
- Create: README.md
- Create: .github/workflows/deploy-pages.yml

- [ ] **Step 1: Create the private handout**

Create links-whatsapp.html outside site/. For each participant, show their name, a wa.me link using a digits-only international number, and a prefilled Portuguese message containing the public reveal URL https://vitdias.github.io/amigo-oculto-natal-2026/ plus that participant's individual ?chave= code. Use 55 for Brazilian numbers and 1 for Vitor Americano. Add /links-whatsapp.html to .gitignore before saving the file. The user opens each conversation and sends manually; no message is sent automatically.

- [ ] **Step 2: Add the GitHub Pages workflow and README**

Create a workflow triggered by pushes to master and workflow_dispatch. It checks out the repository, configures Pages, uploads only site/ with actions/upload-pages-artifact@v4, then deploys with actions/deploy-pages@v4 using pages: write, id-token: write, and the github-pages environment. Document the URL, the deploy workflow, and the static-source privacy limit in README.md.

- [ ] **Step 3: Inspect and commit the deployment files**

Read the handout, workflow, README, and git diff. Confirm each giver has the correct opaque key and recipient in the handout, the 11 WhatsApp numbers are formatted in international digits, no phone numbers appear under site/, and the handout is ignored and untracked. Do not send any WhatsApp message. Commit the public workflow and README plus .gitignore; keep the handout local and untracked.

### Task 3: Publish the site

**Files:** No source files change during publication.

- [ ] **Step 1: Publish the public repository**

Create the public GitHub repository vitdias/amigo-oculto-natal-2026 if it does not exist, push master to it, and configure GitHub Pages to use GitHub Actions.

- [ ] **Step 2: Confirm the deployment**

Wait for the Pages workflow to finish successfully and confirm the public reveal page opens at https://vitdias.github.io/amigo-oculto-natal-2026/. Do not send WhatsApp messages.
