[![Review Assignment Due Date](https://classroom.github.com/assets/deadline-readme-button-22041afd0340ce965d47ae6ef1cefeee28c7c493a6346c4f15d667ab976d596c.svg)](https://classroom.github.com/a/YHSq4TPZ)

# 📝 TaskManager – NAVER Vietnam AI Hackathon Preliminary Assignment

> **Smart Time Management Solution for University Students**

## 🚀 Setup & Usage

### Prerequisites
- Node.js (v16+)
- npm or yarn

### Installation
```bash
git clone https://github.com/NAVER-Vietnam-AI-Hackathon/web-track-naver-vietnam-ai-hackathon-chudu2110.git
cd web-track-naver-vietnam-ai-hackathon-chudu2110
npm install
npm run dev
```

👉 **Build for production:** `npm run build`

## 🔗 Deployed Web URL

👉 **[TaskManager Live Demo](https://naver-ai-chudu2110.netlify.app/)**

## 🎥 Demo Video

👉 **[YouTube Demo](https://youtu.be/zMM-V2TgmMo)**

---

## 💻 Project Introduction

### a. Overview

**TaskManager** is a web app designed to help students manage their daily tasks and avoid forgetting important work who juggling multiple browser tab. It reduces stress from juggling assignments, projects, part-time jobs, and daily routines by offering a clean interface, reminders, and motivation-focused notifications.

### b. Key Features

**Core:** Full CRUD for tasks/subtasks, persistent storage (LocalStorage), multiple views (List / Table / Calendar).

**Smart Tools:** Reminders (5–60 mins), overdue alerts, filtering by name/date/priority.

**Motivation:** Dynamic quotes (every 5s), achievement notifications, contribution streaks.

**Analytics:** Productivity dashboard, completion rates, anniversary tracking.

**UI/UX:** Glassmorphism design, dark mode, drag & drop, responsive layout.

### c. Unique Points

**Auto-Save & Resilience:** Data persists even with sudden power/network loss.

**Motivation-Centric:** Encouragement over pressure, with quotes + progress celebration.

**Flow Management:** Completed tasks auto-move down to maintain focus.

### d. Tech Stack

**Frontend:** React 19 + TypeScript + Vite

**Styling:** TailwindCSS, Framer Motion

**State Management:** React Context API

**Libraries:** @dnd-kit (drag/drop), react-hot-toast (notifications), recharts (analytics)

**Storage:** LocalStorage (auto-save)

**Routing:** React Router DOM

### e. Architecture & Data

Client-side only with LocalStorage as DB.

Data model (simplified):

```typescript
interface Task {
  id: string;
  title: string;
  description?: string;
  deadline?: string;
  priority?: 'low' | 'medium' | 'high';
  completed: boolean;
  subtasks?: Task[];
}
```

**Flow:** React Context → LocalStorage persistence → Optimized re-render with memoization.

---

## 🧠 Reflection & Future Vision

### a. Future Expansion

- Cloud sync (Firebase/Supabase) & PWA support.
- Multi-user + group task management (assign, comment, @mention).
- Export/import templates, custom themes.

### b. AI Integration

**AI Prioritization:** Recommend task order based on habits.

**Smart Suggestions:** Auto-generate subtasks or study plans.

**AI Assistant:** Research/translate inside tasks.

**Predictive Analytics:** Forecast productivity trends.

---

## ✅ Checklist

- ✅ CRUD for tasks/subtasks
- ✅ Persistent storage with auto-save
- ✅ Multiple views (List, Table, Calendar)
- ✅ Time/date handling with reminders & overdue alerts
- ✅ Handles 20+ tasks smoothly (optimized rendering)
- ✅ Clean TypeScript code, React + Vite template

---

*Developed with ❤️ by @ChuDu2110 for NAVER Vietnam AI Hackathon 2025*
