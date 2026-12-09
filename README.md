# Digital Saathi — KHOJ Exhibition Prototype (KHJ227)

**Navrachna University • KHOJ Exhibition Project (KHJ227)**  
**Purpose:** Digital Literacy and Cyber Safety Awareness for **Children**, **Women**, and **Elderly People**

---

## Key Features

- **No Login / No Personal Data Collection:** Every lesson, game, simulator, and quiz is open and public. Progress is saved locally in `localStorage` only.
- **Multilingual Interface:** Live switching between **English**, **हिंदी (Hindi)**, and **ગુજરાતી (Gujarati)** across the navbar, homepage, lessons, games, scam simulator, 40 quiz questions, help guide, and placeholders.
- **Accessibility Support:**
  - Larger Text toggle (`A+` / `Larger Text`) in the navbar.
  - Text-to-Speech (`Read Aloud` / `Stop Speaking`) powered by the browser `SpeechSynthesis` API with graceful fallback.
  - Full keyboard navigation, visible focus rings, icon + text feedback (never colour-only), and responsive mobile drawer navigation.
- **Complete Kids Learning Portal (`/kids`):**
  - Friendly **Cyber Buddy** mascot & quick Kids sub-navigation.
  - **8 Complete Lessons** with learning objectives, simple explanations, real-life examples, Do's & Don'ts, quick knowledge checks, Prev/Next navigation, and Read Aloud.
  - **4 Interactive Games:** *Real or Fake?*, *Password Builder*, *Safe or Unsafe?*, and *Cyber Safety Challenge (5 sequential unlockable levels)*.
  - **Spot the Scam Simulator:** *Can You Spot the Scam?* with fictional scenarios, red-flag explanations, and safety actions.
  - **Quiz Time:** 8 lesson quizzes × 5 questions = **40 questions** with instant feedback, explanations, percentage score, and Try Again.
  - **Kids Progress & Reset:** Stars, badges, completed lessons/games/quizzes, and confirmation-guarded reset.
  - **Get Help Section:** Reassuring 5-step safety plan ("Need Help? You Are Not Alone!").
- **Modular Team Architecture:**
  - `/women` and `/elderly` are isolated in `src/features/women/` and `src/features/elderly/` so Team 2 and Team 3 can build their modules independently without affecting the Kids portal.

---

## Installation & Running Locally (Windows / VS Code)

1. Open the project folder in **VS Code**:
   ```powershell
   cd C:\Users\amaan\OneDrive\Documents\Digital-Saathi-Prototype
   ```
2. Install dependencies:
   ```powershell
   npm install
   ```
3. Start the Vite development server:
   ```powershell
   npm run dev
   ```
4. Open the local URL shown in the terminal (usually `http://localhost:5173`) in your browser.
5. Build for production:
   ```powershell
   npm run build
   ```

---

## Modular Architecture for Team 2 & Team 3

- `src/pages/Women.jsx` renders `src/features/women/WomenPlaceholder.jsx`.
  - **Team 2** can add components, data files, and styles inside `src/features/women/` (and `src/data/` if desired) and replace `WomenPlaceholder` inside `src/pages/Women.jsx` without touching `src/features/kids/`.
- `src/pages/Elderly.jsx` renders `src/features/elderly/ElderlyPlaceholder.jsx`.
  - **Team 3** can add components, data files, and styles inside `src/features/elderly/` and replace `ElderlyPlaceholder` inside `src/pages/Elderly.jsx` without touching `src/features/kids/`.
- Shared UI (`Navbar`, `Footer`, `LanguageSelector`, `AccessibilityToolbar`, `ProgressBar`, `GameFeedback`, `QuizCard`, `LessonCard`, `SpeechButton`) lives in `src/components/` and is ready for all three teams to reuse.
