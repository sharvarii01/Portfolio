# Sharvari Dhole — Developer Portfolio

Personal portfolio website of **Sharvari Dhole**, B.Tech Computer Science Engineering (SAP) student at Parul University, showcasing projects, verified certifications, technical skills, academic journey, and resume.

**Live Site:** https://sharvari01.vercel.app/  
**Repository:** https://github.com/sharvarii01/Portfolio

---

## Features

- **Light / Dark Theme Toggle** — Persisted in `localStorage` with smooth transitions and theme-aware surfaces.
- **Responsive Layout** — Clean single-page navigation with a sticky top bar and mobile menu drawer.
- **Scroll & Motion Animations** — Powered by **GSAP** and **ScrollTrigger** with `prefers-reduced-motion` support, scroll progress indicator, cursor glow, and back-to-top button.
- **Interactive Certificates Showcase** —
  - 13 credential preview cards across 4 tracks (**SAP / ERP**, **Programming & Data**, **AI & Engineering**, **Web / Frontend**).
  - Real thumbnail previews generated from local PDFs, official SAP badge image, and clean vector previews for online-verified credentials.
  - Animated count-up summary metrics and interactive category filter pills with a sliding indicator.
  - Expandable **`Read more` / `Show less`** descriptions, a full-size **View** lightbox modal (with `Escape` to close and credential IDs), and direct **Verify / PDF** links.
- **Resume Access** — Direct link to the latest PDF resume (`assets/Sharvari_dhole_resume_.pdf`).
- **Contact Form** — Client-side validation with inline status feedback.

---

## Projects Showcased

| Project | Links |
| --- | --- |
| **SentinelAI** | [GitHub](https://github.com/sharvarii01/SentinelAI) |
| **The Date Crew** | [GitHub](https://github.com/sharvarii01/TheDateCrew) · [Live Demo](https://the-date-crew.vercel.app/) |
| **Bitezy** | [GitHub](https://github.com/sharvarii01/Bitezy) · [Live Demo](https://bitezy-one.vercel.app/) |
| **Revora** | [GitHub](https://github.com/sharvarii01/Revora) · [Live Demo](https://revora-drab.vercel.app/) |
| **Nexora** | [GitHub](https://github.com/sharvarii01/Nexora) · [Live Demo](https://nexora-theta-ten.vercel.app/) |
| **Personal Portfolio** | [GitHub](https://github.com/sharvarii01/Portfolio) · [Live Demo](https://sharvari01.vercel.app/) |
| **Medora** | [GitHub](https://github.com/sharvarii01/Medora) · [Live Demo](https://medora-omega.vercel.app/) |
| **Spark-AI** | [GitHub](https://github.com/sharvarii01/Spark-AI) · [Live Demo](https://spark-ai-vmdi.onrender.com) |
| **Student Performance Analysis** | [GitHub](https://github.com/sharvarii01/Student-Performance-Analysis) |
| **TaskFlow** | [GitHub](https://github.com/sharvarii01/taskflow) · [Live Demo](https://taskflow-two-wine-67.vercel.app/login) |

---

## Certifications (13)

- **SAP / ERP (3):** SAP Certified - Joule Studio Developer (SAP / Credly), SAP S/4HANA Essential Training (LinkedIn Learning), SAP ERP Essential Training (LinkedIn Learning)
- **Programming & Data (6):** SQL (Advanced), SQL (Intermediate), SQL (Basic), Python (Basic) (HackerRank), Statistics 101 & Python (IBM Skills Network)
- **AI & Engineering (2):** Claude Code in Action (Claude Academy), Software Engineer Intern (HackerRank)
- **Web / Frontend (2):** HTML and CSS, JavaScript (Certiport / Pearson VUE)

---

## Tech Stack

- **Markup & Styling:** HTML5, CSS3 (custom properties, responsive CSS Grid/Flexbox, backdrop blur)
- **Interactivity & Motion:** Vanilla JavaScript (ES6+), GSAP 3.12.5, ScrollTrigger
- **Typography & Icons:** Google Fonts (`Sora`, `Poppins`), Font Awesome 6.5.2
- **Deployment:** Vercel (connected to `main`)

---

## Project Structure

```text
Portfolio/
├── index.html                  # Main single-page portfolio markup
├── css/
│   └── style.css               # Theme tokens, layout, card styles, modal & responsive rules
├── js/
│   └── script.js               # Theme toggle, GSAP animations, cert filters & lightbox modal
└── assets/
    ├── Main img.jpeg           # Profile image
    ├── Sharvari_dhole_resume_.pdf
    ├── project-*.png / .svg    # Project preview assets
    └── certificates/
        ├── *.pdf               # Local certificate PDFs
        └── previews/           # Certificate thumbnail PNG/SVG previews
```

---

## Running Locally

No build step is required — this is a static site.

```bash
git clone https://github.com/sharvarii01/Portfolio.git
cd Portfolio
```

Open `index.html` directly in a browser, or serve it with any local static server (e.g., VS Code **Live Server** or `npx serve .`).

---

## Contact

- **Email:** dholesharvari81@gmail.com
- **LinkedIn:** https://www.linkedin.com/in/sharvari-dhole-0187422b4/
- **GitHub:** https://github.com/sharvarii01
- **LeetCode:** https://leetcode.com/u/Sharvari_dhole01/
