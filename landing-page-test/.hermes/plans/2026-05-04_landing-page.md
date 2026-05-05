# Landing Page Implementation Plan

> **For Hermes:** Use subagent-driven-development skill to implement this plan task-by-task.

**Goal:** Build a single landing page for testing the multi-agent workflow

**Architecture:** Static HTML page with Tailwind CSS (CDN) for styling and vanilla JavaScript for interactivity. All in one page or minimal file split.

**Tech Stack:**
- HTML5
- Tailwind CSS (CDN via `<script>`)
- Vanilla JavaScript
- No build tools, no frameworks

---

### Task 1: Project Scaffold

**Objective:** Create the base HTML file with Tailwind CDN, viewport meta, font imports, and empty JS + CSS sections.

**Files:**
- Create: `~/landing-page-test/index.html`
- Create: `~/landing-page-test/js/main.js`
- Create: `~/landing-page-test/css/style.css`

**Details:**
1. Create `index.html` with:
   - HTML5 boilerplate
   - Tailwind CDN script tag (`<script src="https://cdn.tailwindcss.com"></script>`)
   - Custom CSS link (`css/style.css`)
   - JS script tag (`js/main.js`)
   - Google Fonts import (Inter or Poppins)
   - Dark theme config via Tailwind CDN `tailwind.config`
2. Create empty `js/main.js` with a console.log("ready")
3. Create empty `css/style.css` with a basic body reset

---

### Task 2: Navigation & Hero Section

**Objective:** Build a sticky top navigation bar and a full-window hero section with headline, subtext, and CTA button.

**Files:**
- Modify: `~/landing-page-test/index.html`
- Modify: `~/landing-page-test/css/style.css`

**Details:**
- Nav: Fixed/sticky top, dark transparent background, logo text on left, 3 nav links (Features, About, Contact) on right
- Hero: Full viewport height (`min-h-screen`), centered content, gradient or dark background
- Headline: Large bold text "Build Something Amazing"
- Subtext: Smaller gray text about the product
- CTA: Two buttons — "Get Started" (primary) and "Learn More" (outline)

---

### Task 3: Features Section

**Objective:** Build a 3-column features grid showing key benefits with icons.

**Files:**
- Modify: `~/landing-page-test/index.html`
- Modify: `~/landing-page-test/css/style.css`

**Details:**
- Section with heading "Features" and subtitle
- Responsive grid: 1 column on mobile, 2 on tablet, 3 on desktop (`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3`)
- 3 feature cards, each with:
  - Icon (use emoji or simple SVG)
  - Title
  - Short description
- Cards have hover effect (subtle scale/glow)
- Use `gap-8` or similar for spacing

---

### Task 4: Footer Section

**Objective:** Build a simple footer with links and copyright.

**Files:**
- Modify: `~/landing-page-test/index.html`
- Modify: `~/landing-page-test/css/style.css`

**Details:**
- Dark background matching nav
- 3 columns: Company info, Quick Links, Social/Contact
- Copyright line at the bottom
- Responsive: stacks on mobile

---

### Task 5: JavaScript Interactivity

**Objective:** Add smooth scrolling for nav links, mobile hamburger menu, and scroll-based nav background opacity.

**Files:**
- Modify: `~/landing-page-test/js/main.js`
- Modify: `~/landing-page-test/index.html`

**Details:**
- Smooth scroll when clicking nav anchor links
- Mobile hamburger menu toggle (show/hide nav links on small screens)
- Nav background becomes opaque on scroll (adds `bg-opacity-100` class when scrolled past 50px)
- Scroll reveal: feature cards fade in when they enter the viewport (Intersection Observer)
- Console logs for debugging
