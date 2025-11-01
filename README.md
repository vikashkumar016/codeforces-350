# DSA Tracker — Codeforces Top 350

This is a small React app (Vite) that helps you track solved Codeforces problems (top 350 list). Progress is saved locally in your browser using `localStorage` under the key `cfProgress`.

Features
- View the curated list of problems
- Mark problems as solved (saved to localStorage)
- Progress bar and stat cards
- Search, filter by rating and solved/unsolved
- A small fire celebration when you solve a problem

How to run locally

Requirements
- Node.js (16+ recommended)

Install and run

```powershell
npm install
npm run dev

# build for production
npm run build
```

Notes about persistence
- Progress is stored in the browser's `localStorage` under the key `cfProgress` as a JSON object of problem ids (string) to `true`.
- Use the "Reset All" button in the UI to clear saved progress.

Publishing
- This project can be published to GitHub. If you want me to create the repo and push code, allow the tool to run or run the following locally:

```powershell
git init
git add .
git commit -m "Initial commit"
# Create repo on GitHub (example with gh CLI):
gh repo create dsa-tracker --public --source=. --remote=origin --push -y
```

License
- MIT (feel free to change)
# Codeforces Top Tracker (React)

A React conversion of your Codeforces Top problems tracker. Uses Vite for fast development.

## Setup (Windows PowerShell)

# Install dependencies
npm install

# Run dev server
npm run dev

# Open in browser
http://localhost:5173

Notes:
- Progress is stored in `localStorage` under the key `cfProgress`.
- The app contains the full question list converted into React components.
