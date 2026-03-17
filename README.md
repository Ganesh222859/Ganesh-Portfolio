# 📟 Ganesh Singh — [ GANESH_OS ]

A premium **Retro-Terminal / CRT-Themed** full-stack developer portfolio. Built for high-performance speed, immersive interactions, and showcasing autonomous agent capabilities.

---

## 🌟 Key Features

*   **🖥️ Realistic Boot Sequence**: A high-tech system preloader with sequential logs and absolute full-screen fading reveal powered by `framer-motion`.
*   **📟 Terminal Dashboard**: Module grids including `00_SYSTEM_PROFILE`, `01_SPECIFICATIONS`, and specialized `05_AI_AGENT_ARCH`.
*   **🤖 AI Agent Architecture**: Dedicated showcase highlighting multi-agent pipelines, MCP tools, and autonomous node execution setup.
*   **📅 Secure Meet Booking**: Integrated system layout that allows viewers to seamlessly setup technical sync nodes via Google Meet requests.

---

## 🚀 Setup & Execution

### ⚡ Quick Start (Local)

To run the operating shell locally:

```bash
# 1. Install dependencies
npm install

# 2. Trigger Dev Server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) inside your standard view uplink.

### 🏗️ Production Build

```bash
npm run build
npm start
```

---

## 📁 Environment Tree

```text
src/
├── app/
│   ├── layout.js       # Root wrapper + document CRT filter setup
│   └── page.js         # GaneshOS Control Panel & Dashboard logics
├── components/
│   ├── Preloader.js     # [NEW] Fullscreen typewriter boot overlay
│   ├── cursor.js        # Terminal dot tracking Cursor trigger
...
└── lib/
    └── data.js          # Unified Source of Truth (Bio, Skills, Projects)
```

---

## 🎨 Tech Specifications

| Tier | Tech Spec |
| :--- | :--- |
| **Framework** | Next.js 14 (App Router) |
| **Animation Core** | Framer Motion + CSS Glitch Keyframes |
| **Theming & Color** | Static Custom CRT Overlay (`--term-green`) |
| **Typography** | `VT323` Courier Monospace Layouts |
| **Continuous Sync** | Vercel Serverless Pipelines |

---

## ✏️ Content Management

To update your profile stats, certificates, or AI agents toolkit:
Modify **`src/lib/data.js`** directly. The dashboard dynamic-loads files reactively.

---

## 📅 Contact / Booking

Setup utilizing static requests targeting `BookingModal.js` pre-filled structures.  
Upgrade pipelines utilizing node integrations supported via Google API connections.

