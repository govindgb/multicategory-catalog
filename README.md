# CatalogHub — Dynamic Multi-Category Catalog

Frontend Developer Assignment — React + Tailwind CSS + Framer Motion

---

## 🚀 Two Ways to Run

### Option A: Standalone (No Install Required)
Open `index.html` directly in your browser. Works immediately — no server, no npm.

### Option B: React Dev Build
```bash
npm install
npm start        # dev server at localhost:3000
npm run build    # production build
```

---

## 📁 Project Structure

```
src/
├── data/
│   └── products.json        # Bundled JSON data source
├── lib/
│   └── slugify.js           # URL slug helper
├── hooks/
│   └── useTheme.js          # Dark/light theme toggle (localStorage)
├── components/
│   ├── Navbar.jsx           # Fixed navbar with search + theme toggle
│   ├── HeroSection.jsx      # Landing hero with animated title
│   ├── Controls.jsx         # Category pills + sort dropdown
│   ├── ProductCard.jsx      # Item card with hover effects
│   ├── CategorySection.jsx  # Grouped category section
│   ├── ScrollToTop.jsx      # Floating scroll-to-top button
│   └── Footer.jsx           # Site footer
├── pages/
│   ├── HomePage.jsx         # Catalog home (search, filter, sort)
│   ├── DetailPage.jsx       # Item detail with dynamic props
│   └── NotFoundPage.jsx     # 404 fallback
├── App.js                   # Router + global state
└── index.css                # CSS variables + Tailwind base
```

---

## ✅ Features

- **Dynamic rendering** — all `itemprops` rendered from JSON, no hardcoded fields
- **Category filter** — pill-style toggle for All / Cars / Bikes / Phones / Computers
- **Search** — filters by name, category, or any spec label/value
- **Sort** — A→Z and Z→A alphabetical sort
- **Dark / Light mode** — persisted to `localStorage`
- **Detail page** — full spec grid + related items in same category
- **Responsive** — mobile, tablet, desktop layouts
- **Animations** — fade-up stagger on cards, page transitions, hover effects
- **Image fallback** — graceful `?` placeholder on broken images
- **Scroll to top** — floating button appears after 400px scroll

---

## 🛠 Tech Stack

| Tool | Purpose |
|------|---------|
| React 18 | UI framework |
| React Router v6 | SPA routing |
| Framer Motion | Animations |
| Tailwind CSS | Utility styling |
| CSS Variables | Theming |
| Lucide React | Icons |
| Google Fonts | Typography (Instrument Serif + Outfit + JetBrains Mono) |

---

## 📐 Design Decisions

- **Instrument Serif** for headings — editorial feel
- **Outfit** for body — clean and modern
- **JetBrains Mono** for labels/specs — technical detail feel
- **#E8FF5A** accent — sharp, energetic, memorable
- Dark-first with full light mode support
- Category sections auto-collapse when empty (search/filter state)
