# FitFusion AI — Frontend React Client

This directory contains the user interface for FitFusion AI, built as a React Single Page Application utilizing Vite, Tailwind CSS v4, and Recharts.

---

## Technical Features

1. **Vibrant & Premium Design**:
   - Outfitted with curated color palettes, custom gradients, dynamic hover effects, and modern typography (using fonts like Outfit and Inter).
   - Dynamic dark mode toggle implemented natively without screen flash, leveraging Tailwind v4 custom property variables.
2. **Automated Token Refresh & Retry**:
   - Axios request and response interceptors automatically process access token expiration.
   - Detects `401 AccessTokenExpired` exceptions and calls `/auth/refresh` silently.
   - Employs a request-queuing mechanism that pauses and queues concurrent outgoing calls during token renewal, retrying them in sequence once refreshed.
3. **Data Visualization**:
   - Fully customizable Recharts Area, Line, and Bar diagrams showing weight velocities, muscle size trajectories, and training volumes.
   - Styled directly via SVG color properties linked to theme variables so charts adapt instantly during dark/light shifts.
4. **Custom Component Architecture**:
   - Modular, theme-reactive input components (`Input.jsx`, `Select.jsx`, `Textarea.jsx`, `Badge.jsx`, `Modal.jsx`, `Progress.jsx`).
   - Unified Layout architecture (`AppLayout.jsx`) providing sidebar access to all screens.

---

## Directory Structure

```
├── public/                 # Static assets and site manifest
└── src/
    ├── components/
    │   ├── layout/         # AppLayout containing sidebar navigation
    │   └── ui/             # Core custom components (Button, Card, Input, Select, textareas)
    ├── contexts/           # Contexts managing Auth sessions, Theme options, and Toast alerts
    ├── features/           # AI coach dialog modules and workout logger forms
    ├── lib/                # Axios instance configuration and interceptor retry logic
    ├── pages/              # Primary dashboard screens and protected routes
    ├── routes/             # Client-side router path setup
    ├── App.jsx             # Root entry React wrapper
    └── index.css           # Styling directives, Tailwind v4 theme, and CSS variables
```

---

## Key Pages

- **Dashboard**: Central overview summarizing today's training split, metabolic targets, daily sleep/readiness score, and weekly progress charts.
- **Workout Plan**: View active training splits, modify exercises, and request AI to synthesize a personalized 4-day split based on biometrics.
- **Workout Logs**: Log sets, reps, and weights completed for any exercise with a dynamic input row adder.
- **Diet Studio**: Track daily calorie targets, view detailed custom meals, and generate custom diet plans with the AI Synthesizer.
- **Recovery & Sleep Tracker**: Log sleep durations, muscle soreness, fatigue, and stress levels to calculate CNS readiness.
- **AI Coach**: A direct interactive chat interface with your fitness coach to audit plateau states, ask training questions, or generate splits.
- **Data & Analytics**: Aggregate weight progression, body metrics trajectory, volume charts, and sleep tracking in a single panel.
- **Profile & Parameters**: Configure physical biometrics (age, weight, height, goal, experience) utilized by backend AI engines.
- **Settings**: Manage application parameters, units standards (metric vs imperial), and view primary models status.

---

## Setup & Running

1. **Install Modules**:
   ```bash
   npm install
   ```
2. **Start Dev Server**:
   ```bash
   npm run dev
   ```
   The client will serve at `http://localhost:5173`.
3. **Build Production Assets**:
   ```bash
   npm run build
   ```
   This compiles assets into the static `dist/` directory.
