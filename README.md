# VR Fitness Treadmill

![Vite](https://img.shields.io/badge/Vite-4A90E2?logo=vite&logoColor=white)  
![React](https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB)  
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)  
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-38B2AC?logo=tailwind-css&logoColor=white)  
![pnpm](https://img.shields.io/badge/pnpm-F69220?logo=pnpm&logoColor=white)  
![Status](https://img.shields.io/badge/Status-In%20Development-yellow)  
![License](https://img.shields.io/badge/License-Proprietary-red)

## 🏃 Overview

**VR Fitness Treadmill** is a cutting-edge **real-time fitness simulation app** that combines virtual reality with treadmill hardware integration.  
Run, train, and compete in immersive VR environments — while staying connected with friends through built-in voice chat and real-time multiplayer sessions.

---

## 🚀 Tech Stack

This project is built with:

- **Vite** — Fast modern frontend tooling
- **TypeScript** — Type-safe development
- **React** — Frontend UI framework
- **Tailwind CSS** — Utility-first CSS styling

---

## 📂 File Structure

```
index.html            # HTML entry point
vite.config.ts        # Vite configuration
tailwind.config.js    # Tailwind configuration
package.json          # Project dependencies and scripts
src/
  ├── App.tsx         # Root React component
  ├── main.tsx        # Project entry point
  ├── index.css       # Global styles
  ├── pages/
  │    └── Index.tsx  # Home page logic
  └── components/     # Reusable React components
```

---

## 🧩 Features

- **VR Simulation Environment** – Immersive virtual running experience
- **Treadmill Hardware Integration** – Real-time treadmill data syncing for speed and motion
- **Multiplayer Mode** – Connect and run with friends in shared VR sessions
- **Voice Chat** – Talk and coordinate with teammates during your runs
- **Dynamic Fitness Tracking** – Live stats including pace, distance, and calories

---

## 🔮 Future Development

- **Electron Desktop App** – Cross-platform desktop build with local device access
- **Leaderboard System** – Track and compare fitness performance globally
- **Facial Expression Sync** – Capture and reflect player emotions in real time through avatars

---

## 🧱 Development

### Install Dependencies

```bash
pnpm install
```

### Add New Dependencies

```bash
pnpm add <package-name>
```

### Start Development Server

```bash
pnpm run dev
```

### Build for Production

```bash
pnpm run build
```

---

## 🎨 Styling

- All global styles are managed in `src/index.css`
- Customize design using Tailwind CSS utilities
- Add new component-specific styles as needed

---

## ⚙️ Notes

- The `@/` alias points to the `src/` directory.  
  Example import:
  ```ts
  import { Header } from "@/components/Header";
  ```
- Keep TypeScript clean by avoiding redundant type re-exports.

---

## 🧠 Author

**Project Owner:** Illia Spasonenko  
**Project Name:** VR Fitness Treadmill  
**License:** Proprietary / All Rights Reserved
