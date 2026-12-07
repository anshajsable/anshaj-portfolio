# ANSHAJ SABLE — Interactive 3D Scroll Portfolio

A high-performance, interactive 3D scroll-driven developer portfolio engineered with an editorial dark-mode aesthetic, smooth canvas frame scrubbing, and zero external video-encoding overhead.

---

## ✨ Visual & Architectural Highlights

- **Signature Three-Color Palette:**
  - **Obsidian Black (`#050507`)** — Deep matte canvas base with dark contrast scrims.
  - **Acid Lime (`#BEF264`)** — Primary CTAs, active status pills, and scroll progress indicator.
  - **Metallic Gold (`#D4AF37`)** — Section index numerals (`01`–`08`), category badges, and micro-highlights.
- **Kinetic Canvas Frame Scrubbing:** Driven by pre-extracted WebP frame sequences (`assets/frames/` and `assets/frames-mobile/`) rendered onto an HTML5 `<canvas>` using damped `requestAnimationFrame` interpolation (`lerp`) — zero FFmpeg or build dependencies.
- **8-Part Frameless Alternating Editorial Rail:** Smooth, alternating left/right rotational upward entrances (`cubic-bezier(0.22, 1, 0.36, 1)`) across all eight chapters:
  1. `01` — **LinkedIn**
  2. `02` — **GitHub** (with live public repository activity feed)
  3. `03` — **LeetCode** (DSA & Algorithms)
  4. `04` — **Live Project Demos** (Interactive Architecture & Pipeline Drawer)
  5. `05` — **Competitive Programming**
  6. `06` — **Kaggle & Hugging Face**
  7. `07` — **Build in Public / Socials**
  8. `08` — **Direct Contact** (One-Click Email Copy + Quick Inquiry Form)

---

## 🛠️ Interactive Features

- **`Ctrl + K` / `⌘ + K` Command Palette:** Instant keyboard-driven navigation to any section, quick email copy, and social links.
- **Desktop Chapter Rail (`01`–`08`):** Fixed vertical progress tracker with smooth scroll-to-section support.
- **Project Architecture & Pipeline Drawer:** Inspect project tech stack pills (`Python`, `Streamlit`, `LangChain / RAG`, `ChromaDB`, `Web / AI`) and end-to-end execution stages without leaving the page.
- **Certificate & Credential Modal Viewer:** Clean in-page modal for viewing verified hackathon and workshop proofs.
- **Accessibility & Responsiveness:** Full support for `prefers-reduced-motion: reduce` and responsive layouts across desktop and mobile viewports.

---

## 🚀 Local Development

This is a zero-dependency, static HTML/CSS/JS site (no build step required):

1. **Clone the repository:**
   ```bash
   git clone https://github.com/anshajsable/<YOUR_REPO_NAME>.git
   cd <YOUR_REPO_NAME>
   ```

2. **Configure links & credentials:**
   Update any `YOUR_` placeholders in `js/config.js`.

3. **Start a local static server:**
   ```bash
   python -m http.server 5173
   ```
   Open `http://localhost:5173` in your browser.

---

## 🌐 Deployment (Vercel / Netlify)

This repository is structured for zero-config static deployment:
1. Import the repository from [github.com/anshajsable](https://github.com/anshajsable) into **Vercel** (or **Netlify**).
2. Select **Framework Preset: Other**, leave **Build Command** empty (none), and set **Output / Publish Directory** to `.`.
3. Deploy — every subsequent push to `main` automatically triggers a production update.

---

## 🔗 Connect

- **GitHub:** [github.com/anshajsable](https://github.com/anshajsable)
- **LinkedIn:** [linkedin.com/in/anshaj-sable-5b50b432a](https://www.linkedin.com/in/anshaj-sable-5b50b432a/)
- **Instagram:** [@_.anshajsable](https://www.instagram.com/_.anshajsable/)
- **Email:** `anshajsable17@gmail.com`
