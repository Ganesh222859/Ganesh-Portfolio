# Ganesh Singh — Portfolio

Modern portfolio built with **Next.js 14**, **Three.js**, and **Framer Motion**.  
Apple-clean dark aesthetic · WebGL particles · 3D micro-interactions · Google Meet booking.

---

## ⚡ Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Run dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## 🏗 Build for Production

```bash
npm run build
npm start
```

---

## 🚀 Deploy (Recommended: Vercel)

1. Push this folder to a GitHub repo
2. Go to [vercel.com](https://vercel.com) → New Project → Import your repo
3. Click **Deploy** — zero config needed

---

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.js       # Root layout + metadata
│   └── page.js         # Main page assembly
├── components/
│   ├── Cursor.js        # Custom cursor with ring
│   ├── Preloader.js     # Animated name reveal preloader
│   ├── ThreeScene.js    # WebGL particles + floating spheres
│   ├── Nav.js           # Fixed nav + scroll progress bar
│   ├── Hero.js          # Full-viewport hero with Three.js BG
│   ├── About.js         # Bio, skills, marquee strip
│   ├── Work.js          # Experience with 3D tilt cards
│   ├── Projects.js      # Project cards with spotlight effect
│   ├── Education.js     # Education + certifications
│   ├── Contact.js       # Contact section
│   ├── Footer.js        # Footer
│   ├── FloatButton.js   # Floating Google Meet CTA
│   └── BookingModal.js  # Full booking modal → mailto
├── lib/
│   └── data.js          # All content in one place
└── styles/
    └── globals.css      # Design system + animations
```

---

## ✏️ Updating Content

All content lives in **`src/lib/data.js`** — just edit that file.

---

## 🎨 Tech Stack

| Layer | Tech |
|---|---|
| Framework | Next.js 14 (App Router) |
| 3D / WebGL | Three.js + @react-three/fiber |
| Animation | Framer Motion + CSS |
| Styling | Tailwind CSS + CSS Variables |
| Fonts | Bebas Neue · DM Mono · Instrument Sans |
| Deploy | Vercel (recommended) |

---

## 📅 Google Meet Booking

The booking modal pre-fills a `mailto:` with all form data.  
To upgrade to a real calendar system, replace the `mailto` in `BookingModal.js`  
with a **Cal.com** embed or **Google Calendar API** integration.
