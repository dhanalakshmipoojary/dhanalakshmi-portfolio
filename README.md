# Dhanalakshmi Poojary — Senior Frontend Engineer Portfolio

A modern, responsive developer portfolio built with **React**, **TypeScript**, and **Tailwind CSS**, showcasing **6.7+ years** of frontend engineering experience across enterprise mobility portals, real-time integrations, design systems, and end-to-end automated testing.

---

## ✨ Key Features

- **Modular React + TypeScript Architecture:** Clean separation of concerns across `components/`, `hooks/`, `data/`, and `types/`.
- **Interactive Project Case Studies:** Filterable showcase (`Enterprise Portals` & `Performance & Design Systems`) with browser-framed previews and accessible technical deep-dive modals (`Escape` key & focus management).
- **Dark & Light Theme Support:** Persistent color theme toggle backed by memoized Tailwind theme tokens (`useTheme`).
- **60fps Custom Animations & Micro-Interactions:**
  - Scroll-spy navigation & reading progress bar (`useActiveSection`)
  - IntersectionObserver scroll-reveal sections (`useScrollReveal`)
  - GPU-accelerated desktop cursor spotlight & trailing ring (`useMousePointer`)
- **Direct Contact & Resume Delivery:**
  - Validated contact form with direct background email delivery via FormSubmit + one-click **Compose in Gmail** fallback
  - One-click email copy with toast feedback
  - Direct PDF resume download (`Dhanalakshmi_6+_Resume.pdf`)

---

## 🛠️ Tech Stack

- **Core:** React 18+, TypeScript, Vite
- **Styling:** Tailwind CSS, Lucide React Icons
- **State & Hooks:** Custom React Hooks (`useTheme`, `useActiveSection`, `useScrollReveal`, `useMousePointer`)
- **Deployment:** Vercel (CI/CD via GitHub `main` branch)

---

## 📂 Project Structure

```text
dhanalakshmi-portfolio/
├── public/
│   ├── images/                # Static profile & branding assets
│   ├── resume/                # Downloadable PDF resume
│   └── screenshots/           # Project UI screenshots
├── src/
│   ├── assets/                # Brand SVGs & bundled images
│   ├── components/
│   │   ├── layout/            # Navbar, Footer
│   │   ├── sections/          # Hero, About, Skills, Projects, Experience, Contact
│   │   └── ui/                # SelectedProject modal, Reveal, MousePointerEffect
│   ├── data/                  # Structured profile, skills, projects & experience data
│   ├── hooks/                 # Custom reusable React hooks
│   ├── types/                 # Shared TypeScript interfaces
│   ├── App.tsx                # Root application layout
│   ├── main.tsx               # React DOM entry point
│   └── index.css              # Tailwind CSS configuration & base styles
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## 🚀 Getting Started Locally

### 1. Clone the repository
```bash
git clone https://github.com/dhanalakshmipoojary/dhanalakshmi-portfolio.git
cd dhanalakshmi-portfolio
```

### 2. Install dependencies
```bash
npm install
```

### 3. Start the development server
```bash
npm run dev
```

### 4. Build for production
```bash
npm run build
```

---

## 📬 Contact

- **Email:** [dhanalakshmi6121998@gmail.com](mailto:dhanalakshmi6121998@gmail.com)
- **LinkedIn:** [linkedin.com/in/dhanalakshmi-poojary-6171551b2](https://www.linkedin.com/in/dhanalakshmi-poojary-6171551b2)
- **GitHub:** [github.com/dhanalakshmipoojary](https://github.com/dhanalakshmipoojary)
- **Location:** Mangaluru, Karnataka, India
