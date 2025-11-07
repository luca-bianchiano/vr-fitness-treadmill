# VR Treadmill Fitness System - Development Plan

## 🏗 Project Overview

A modern **fullscreen desktop app** for VR treadmill fitness with:

- Embedded Unity VR app
- User stats and achievements
- Social features (friends, chat)
- Place management (running locations)

---

## 📂 File Structure (Max 8 files)

### 1. `src/pages/Index.tsx`

- Main application layout
- Top bar with title and close button
- Three-column layout: left sidebar, center Unity embed, right stats panel
- Handles navigation between different views

### 2. `src/components/Sidebar.tsx`

- Left sidebar navigation menu
- Menu items: Dashboard, Stats, Run Alone/Run Together, Places, Friends, Settings
- Active state highlighting
- Clean, high-tech design

### 3. `src/components/StatsPanel.tsx`

- Right panel component
- Displays user goals, achievements, progress bars, session info
- Cards with graphs and metrics
- Real-time session tracking

### 4. `src/components/UnityEmbed.tsx`

- Center main content area
- Embed Unity VR app (simulated with iframe/placeholder)
- Fullscreen capable
- Media player-like controls

### 5. `src/components/RunMode.tsx`

- Run Alone / Run Together selection
- Friend invitation system (email input)
- Place selection/creation
- Start run button

### 6. `src/components/PlacesView.tsx`

- Display available running places
- Create new place functionality
- Join existing places
- Place cards with details

### 7. `src/components/FriendsView.tsx`

- Friends list display
- Invite friends via email
- Friend status (online/offline)
- Chat interface integration

### 8. `src/components/LoginScreen.tsx`

- Initial login screen
- User authentication UI
- Transition to main app after login

---

## ✅ Key Features to Implement

- Fullscreen desktop layout
- Top bar with close button
- Three-panel layout (sidebar, main, stats)
- Navigation system
- User stats display with graphs
- Run mode selection (alone/together)
- Place management (create/join)
- Friend system with email invites
- Embedded Unity VR area
- Chat functionality
- High-tech, clean design with cards and buttons

---

## 🎨 Design Guidelines

- Dark theme with neon accents for a high-tech feel
- Card-based layouts
- Smooth animations
- Clear visual hierarchy
- Focus on embedded VR area
- Use gradients and modern UI patterns
- Responsive graphs and charts

```

```
