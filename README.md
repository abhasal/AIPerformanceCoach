# Recover — AI Performance Coach

**Live app:** https://abhasal.github.io/AIPerformanceCoach/

An AI workout recovery & nutrition planner. Log a workout and get a complete, personalized recovery plan — the goal isn't calorie counting, it's optimizing recovery, muscle growth, endurance and long-term health.

## Features

- **Workout logging** — 12 workout types (running, cycling, strength, HIIT, swimming, hiking, tennis, cricket, yoga, CrossFit…) with duration, distance, heart rate, elevation, temperature, humidity, sweat level, intensity, sleep, stress and soreness.
- **Nutrition engine** — BMR (Mifflin-St Jeor / Katch-McArdle), TDEE, goal-adjusted calorie targets, protein (ISSN 1.4–2.2 g/kg with post-workout and per-meal splits), carbs scaled to endurance load (3–10 g/kg), fats and omega-3 guidance — each with a "why" explanation.
- **Hydration & electrolytes** — sweat-loss estimate from duration, intensity, heat and humidity; replacement schedule; sodium, potassium, magnesium, calcium and chloride targets.
- **Recovery analysis** — recovery score (0–100), glycogen depletion and refill time, muscle damage rating, CNS fatigue, recovery timeline and a suggested next session.
- **AI recommendations & insights** — personalized guidance ("eat within 45 min", "you lost ~900 mg sodium") plus pattern insights across your training week.
- **Meal planner** — full day of meals (post-workout, breakfast, lunch, snack, dinner, bedtime) across 6 cuisines (Indian, American, Mediterranean, Mexican, Italian, Asian), filtered by diet preference (vegetarian, vegan, Indian vegetarian, non-veg, keto…), with macros, electrolytes, micronutrients, prep time and a shopping list.
- **Coach chat** — ask "Is pizza okay today?", "Can I run tomorrow?", "Why do I feel tired?" — answers use your actual day's numbers.
- **Trends** — training load, recovery score, calories and weight charts over the week.
- **Design** — Apple-style glassmorphism UI, dark/light mode, progress rings, fully responsive.

## Privacy

**Session-only by design.** All data — profile, workouts, and Oura integration data — lives only in your browser session (sessionStorage) and is erased when you close the tab. Nothing is sent to or stored on any server, no accounts exist, and no data is retained or shared across users or sessions. The optional Oura connection talks directly from your browser to Oura's API and its token is likewise session-only.

## Oura integration note (CORS relay)

Browsers block direct JavaScript calls to `api.ouraring.com` because Oura's API doesn't send CORS headers. To sync Oura data, deploy the included `oura-proxy-worker.js` to [Cloudflare Workers](https://workers.cloudflare.com) (free, ~2 minutes — instructions are at the top of the file) and paste the worker URL into the app when prompted. The relay is stateless: it forwards requests only to Oura's API, adds the CORS header, and stores/logs nothing.

## Running locally

Just open `index.html` in any modern browser. No build step, no dependencies beyond Chart.js loaded from CDN.

## Tech

Single-file app: vanilla JS + Chart.js. Calculations follow published sports-nutrition guidelines (ISSN / ACSM).

> ⚠️ This app provides general sports-nutrition guidance, not medical advice.
