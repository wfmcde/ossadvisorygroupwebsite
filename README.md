# Operating Support Services, LLC (`ossadvisorygroup.com`)

**Live Website:** [https://ossadvisorygroup.com](https://ossadvisorygroup.com)  
**Tax Planner Advisory & Intake Page:** [https://ossadvisorygroup.com/advisory.html](https://ossadvisorygroup.com/advisory.html)  
**Primary Contact:** `bill@ossadvisorygroup.com`

---

## Overview

Corporate website and advisory intake portal for **Operating Support Services, LLC**, an Arizona-domiciled consulting and financial analytics practice operated by William McDermott and Debra McDermott.

The site showcases the firm's enterprise program delivery, applied AI governance, financial analytics capabilities, and **Seven-Year Rolling Tax Planner** pre-CPA advisory service for households, S-Corporation owners, and retirees.

---

## Repository Structure

* `index.html` — Main corporate landing page (Philosophy, Capabilities, AI Feed, Leadership, and consultation modal), styled with Tailwind CSS.
* `advisory.html` — Standalone **Seven-Year Rolling Tax Planner** service overview, tiered advisory pricing (`Tier 1: Household 1040 & Retirement`, `Tier 2: S-Corp & Pass-Through Owner`, `Tier 3: Defined Benefit & Complex Exit`), interactive annual/monthly billing toggles, live cost calculator, and client onboarding intake form.
* `README.md` — Repository documentation and live deployment links.

---

## Deployment & Hosting

* **Hosting:** Deployed via Cloudflare Pages directly from the `main` branch of `ossadvisorygroupwebsite`.
* **Updates:** Any commit pushed to `main` automatically triggers a live production deployment to `https://ossadvisorygroup.com`.
* **Form Handling (`advisory.html`):** Works out of the box via pre-formatted email handoff (`bill@ossadvisorygroup.com`) and clipboard summary export, with optional support for a direct Formspree or Web3Forms endpoint via the `FORM_ENDPOINT` constant in `advisory.html`.# ossadvisorygroupwebsite
