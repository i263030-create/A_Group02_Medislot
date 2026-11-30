# AI Usage Log — MediSlot (`A_Group02_Medislot`)

**Project:** MediSlot — Clinic Appointment Booking & Health Hub  
**Date:** November 30, 2026  

## Overview

This document transparently records how AI tools (**Antigravity CLI / Gemini**) were used during the frontend development of the MediSlot multi-page web application, in accordance with course and project guidelines. AI assistance was used to accelerate scaffolding, semantic HTML/CSS/JavaScript implementation from the team's UI prototypes, and documentation updates, while all design direction, review, and final acceptance remained under human supervision.

## Summary of AI Usage

| Date / Stage | Tool Used | Prompt / Task Summary | Files Affected | Human Review & Verification |
| :--- | :--- | :--- | :--- | :--- |
| **Stage 1: Project Scaffolding & Directory Setup** | Antigravity CLI / Gemini | Organized the static frontend folder hierarchy (`css/`, `js/`, `pages/`, `images/`, `docs/`), placeholder structure, and baseline project documentation. | `index.html`, `css/styles.css`, `js/main.js`, `pages/.gitkeep`, `images/`, `docs/README.md` | Directory structure, relative asset paths, and no-build static setup reviewed and approved by the team leader. |
| **Stage 2: Page 1 (`index.html`) — Health Articles** | Antigravity CLI / Gemini | Built the Health Hub (`index.html`) layout, responsive header/navigation, footer, and interactive JS (`initPage1`) from desktop and mobile UI prototypes: category filter pills, live search, 18-article grid with 6-per-page pagination, `localStorage`-backed `Saved (N)` dropdown, full article reader modal, and upcoming-link toast notices. | `index.html`, `css/styles.css`, `js/main.js`, `images/article-*.svg` | Layout fidelity against UI prototypes, responsive mobile menu behavior, `localStorage` persistence, and accessibility attributes checked by the team. |
| **Stage 3: Page 2 (`pages/page2.html`) — Health Packages** | Antigravity CLI / Gemini | Implemented the Health Packages page layout, styling, and interactive features (`initPage2`): checkup package cards grid, selection and confirmation bar, side-by-side package comparison table (`Compare Selected` for 2–3 packages), and BMI Calculator with input range validation (`50–250 cm`, `20–300 kg`). | `pages/page2.html`, `css/styles.css`, `js/main.js` | Package comparison logic, BMI formula and validation messages, and desktop/mobile responsiveness tested and verified manually. |
| **Stage 4: Page 3 (`pages/page3.html`) — FAQ & Insurance** | Antigravity CLI / Gemini | Created the FAQ & Insurance page layout, styling, cross-page navigation links, and interactive JS (`initPage3`): searchable FAQ accordion, Accepted Insurers card grid with custom SVG emblems, and validated patient feedback form (`name`, `email`, `message`). | `pages/page3.html`, `css/styles.css`, `js/main.js`, `images/insurer-*.svg`, `index.html`, `pages/page2.html` | Navigation consistency across all three pages, FAQ filtering, form validation feedback, and visual alignment reviewed by the team. |
| **Stage 5: Asset, Branding & Documentation Updates** | Antigravity CLI / Gemini | Replaced the site logo references across all HTML pages (favicons and `.brand-icon` header images) with `images/logo.jpeg` using accurate relative paths, verified `.brand-icon` CSS sizing (`height: 40px; width: auto; max-width: 120px; object-fit: contain`), and documented AI usage in `docs/AI_LOG.md`. | `index.html`, `pages/page2.html`, `pages/page3.html`, `css/styles.css`, `docs/AI_LOG.md`, `docs/README.md` | Verified header logo scaling without distortion across all pages, confirmed documentation accuracy, and managed final Git commits locally. |

## Human Contributions & Verification

- **UI Prototypes & Design Decisions:** All page layouts, visual hierarchy, color palette, typography, and clinic copy/requirements originated from the group's UI prototypes and design specifications.
- **Code Review & Testing:** Generated HTML, CSS, and JavaScript were inspected, cross-checked against browser behavior on desktop and mobile viewports, and adjusted where needed before acceptance.
- **Version Control:** Repository branching, staging, commit history, and submission management were handled and verified directly by the team/group leader.
