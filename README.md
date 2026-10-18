# Muhammad Ali Sufyan — Systems & Applied AI Portfolio

A modern, high-precision personal portfolio engineered specifically for **Muhammad Ali Sufyan** (Applied AI Engineer | LLM Systems & RAG Architect).

Deliberately designed with **zero "AI slop"**—no generic neon purple gradients, no meaningless skill percentage bars, and no superficial buzzwords. Instead, it highlights deep systems architecture, real-world constraints, and quantitative outcomes, with a technical case study spotlighting **`location_analyzer_v4`**.

---

## 📁 Directory Structure

```text
My Portfolio/
├── index.html                   # Semantic, accessible HTML5 structure & SEO metadata
├── assets/
│   ├── css/
│   │   └── styles.css           # Bespoke design system (Geist/Inter typography, dark/light theme)
│   ├── js/
│   │   └── app.js               # Zero-dependency vanilla ES6 interactions (Tabs, Filters, Toast)
│   ├── images/
│   │   └── profile.png          # High-resolution portrait photograph
│   └── docs/
│       └── Muhammad_Ali_Sufyan_ATS_Resume.pdf  # Direct downloadable verified ATS Resume
└── README.md                    # Documentation & deployment guide
```

---

## 🚀 Quick Preview Locally

### Option 1: Direct File Launch
Simply double-click `index.html` or open it in any modern browser (Chrome, Edge, Firefox, Brave).

### Option 2: Local HTTP Server (PowerShell)
```powershell
cd "D:\MY CREDENTIALS\My Portfolio"
python -m http.server 5500
```
Then visit: `http://localhost:5500`

---

## 🌐 Free Deployment Options

### Deploy to GitHub Pages (Recommended)
1. Initialize git inside this folder or create a repository named `portfolio` on your GitHub account (`alisufyan143`).
2. Run in PowerShell:
   ```powershell
   git init
   git add .
   git commit -m "feat: initial commit of production engineering portfolio"
   git branch -M main
   git remote add origin https://github.com/alisufyan143/portfolio.git
   git push -u origin main
   ```
3. In GitHub repo settings, go to **Settings > Pages > Branch: `main` > `/ (root)` > Save**. Your site will be live at `https://alisufyan143.github.io/portfolio/`.

### Deploy to Vercel
Run `vercel` from this directory or import the repository on [Vercel](https://vercel.com) — zero configuration needed.

---

## 🛠 Features & Highlights

- **Flagship Project Deep-Dive (`location_analyzer_v4`)**:
  - Interactive tabbed architecture covering CRM Ground Truth data recovery (12k+ missing rows, 2k+ duplicates), national UK census ingestion (1.7M+ postcodes across England, Scotland, Wales, Northern Ireland), Optuna-tuned meta-ensemble (XGBoost, CatBoost, LightGBM, TabNet) with Monte-Carlo weight blending, Explainable AI (SHAP) business logic calibration, and Nginx load-balanced microservices.
- **Interactive Project Filtering**: Instant categorization across Flagship & Core Systems, AI & Agentic Frameworks, and Data Engineering tools.
- **Copy-to-Clipboard Email Toast**: Instant one-click email copying with animated toast confirmation.
- **Dark & Light Mode**: Accessible, eye-friendly color tokens with automatic persistence in `localStorage`.
- **Integrated PDF Resume**: Direct download of `Muhammad_Ali_Sufyan_ATS_Resume.pdf`.
