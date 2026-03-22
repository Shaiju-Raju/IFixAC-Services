# iFix Services ATL — React Landing Page

A modern, fully animated React landing page for iFix Services ATL — AC, Refrigerator & Washing Machine service company based in Attingal, Kerala.

## 📁 Project Structure

```
ifix-react/
├── index.html          # HTML entry point (root div + font imports)
├── vite.config.js      # Vite + React plugin config
├── package.json        # Dependencies & scripts
└── src/
    ├── index.jsx       # React DOM root renderer
    ├── main.jsx        # All React components (App, Navbar, Hero, etc.)
    └── styles.css      # All CSS styles
```

## 🚀 Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Start development server
```bash
npm run dev
```
Opens at http://localhost:5173

### 3. Build for production
```bash
npm run build
```
Output goes to `/dist` folder — ready to deploy.

### 4. Preview production build
```bash
npm run preview
```

## 🧩 Components in main.jsx

| Component | Description |
|-----------|-------------|
| `App` | Root component, composes all sections |
| `Cursor` | Animated custom orange cursor with ring |
| `Navbar` | Fixed nav with scroll effect & Book Now CTA |
| `Hero` | Full-screen hero with stats & contact cards |
| `Services` | 3-column service cards (AC, Fridge, Washing) |
| `About` | Why Choose Us with feature list & floating badges |
| `StatsBar` | Animated counter bar (orange background) |
| `VideoSection` | Instagram link cards + process steps |
| `Testimonials` | Malayalam review carousel with drag/swipe |
| `BookingForm` | WhatsApp form — sends booking to 9037821201 |
| `Contact` | Contact info + booking form side-by-side |
| `Footer` | Links, social icons, copyright |
| `FloatingButtons` | WhatsApp FAB + Call FAB |

## 📱 WhatsApp Form
When the user submits the booking form, it opens WhatsApp with a pre-filled message to **+91 9037821201** containing:
- Customer Name
- Mobile Number
- Service Required
- Location
- Message

## 🎨 Tech Stack
- **React 18** with hooks (useState, useEffect, useRef, useCallback)
- **Vite** for fast dev & build
- **CSS Custom Properties** for theming
- **IntersectionObserver** for scroll reveal animations
- **No external UI libraries** — pure CSS + React
