# LaunchLab – Startup Concept Builder

A single-page React web application that generates creative startup ideas using randomized logic.

## 24BCE0500 – Chinmay P Akula | Web Programming Lab Project

---

## Tech Stack
- React 18 (Vite)
- HTML5 / CSS3
- JavaScript (ES6+)
- Component-based architecture with useState hooks

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx       # Top navigation bar
│   ├── Hero.jsx         # Heading + Generate button
│   ├── IdeaCard.jsx     # Displays generated startup idea
│   ├── SavedIdeas.jsx   # List of saved ideas
│   └── Toast.jsx        # Notification popup
├── utils/
│   └── generator.js     # Randomized idea generation logic
├── App.jsx              # Root component + state management
└── App.css              # Global styles
```

## Features
- Random startup idea generation (industry × problem × audience × revenue model)
- Estimated valuation in ₹ Crores
- Success probability meter with animated bar
- Market size estimate
- Save / Delete / Clear saved ideas
- Copy to clipboard
- Responsive layout
- Smooth fade-in animations

## Getting Started

```bash
npm install
npm run dev
```

Then open http://localhost:5173 in your browser.

## Build for Production

```bash
npm run build
```
