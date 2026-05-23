# Habit Tracker 📊

A beautiful, responsive weekly habit tracker with streak counting and persistent storage. Track your daily habits, watch streaks build, and stay consistent.

## Features

✨ **Core Functionality**
- Add, rename, and delete habits
- Weekly grid view with daily checkmarks
- Streak counter for consecutive completed days
- Week navigation (previous, next, back to today)
- Persistent storage across page reloads
- Empty state guidance

🎨 **Design & UX**
- Responsive design: 360px phone to 1440px+ laptop
- Dark theme with gradient accents
- Today's column highlighted for clear context
- Smooth animations and transitions
- Accessible keyboard navigation
- Mobile-optimized touch targets

## Quick Start

### Prerequisites
- Node.js 16+ and npm (or yarn/pnpm)

### Installation & Running

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Open browser to http://localhost:3000
```

The dev server will automatically open your browser and hot-reload on changes.

### Building for Production

```bash
npm run build
npm run preview
```

## Project Structure

```
.
├── index.html           # HTML entry point
├── main.jsx            # React app initialization
├── HabitTracker.jsx    # Main component with all logic
├── package.json        # Dependencies
├── vite.config.js      # Build configuration
└── ANSWERS.md          # Assessment responses
```

## How to Use

1. **Add a Habit**: Type a habit name (e.g., "Read 30 min", "Exercise") and click "Add Habit" or press Enter
2. **Track Daily**: Click the checkmark cell for each habit-day combo. Green checkmark = completed
3. **View Streaks**: The 🔥 badge shows consecutive days completed (from today backwards)
4. **Navigate Weeks**: Use Previous/Next buttons to view past weeks or upcoming weeks
5. **Edit Habits**: Click the habit name to rename it
6. **Delete Habits**: Hover over a habit and click the ✕ button

## Key Design Decisions

### Week Starts on Monday
- Aligns with business/work mindset (Monday = fresh start)
- Standard in many productivity apps
- Easier to see "work week" at a glance
- Symmetric calendar view

### Streak Definition
- Counts **from today backwards** to consecutive completion days
- A broken day (not checked) breaks the streak immediately
- Enables users to see current momentum, not historical perfection
- If today is unchecked, yesteryear's streak is still counted

### Responsive Strategy
- **Mobile (360px)**: Compact grid, hidden streak tooltips, touch-friendly targets
- **Tablet (768px)**: Full grid with readable habit names
- **Desktop (1440px)**: Spacious layout, all features visible

### Information Hierarchy
1. **Habit name** — What is this?
2. **Streak badge** — How am I doing?
3. **Today's column** (blue border) — Where am I in time?
4. **Checkmarks** (green if checked) — What have I done?

## Technology Stack

- **React 18** — Component-based UI with hooks for state management
- **Vite** — Lightning-fast dev server and optimized builds
- **CSS-in-JS** — Styled components within the JSX for portability
- **LocalStorage API** — Persistent client-side storage

### Why React?
- Component architecture is clear for a feature-rich UI (add/edit/delete habits)
- Hooks (`useState`, `useEffect`) are perfect for localStorage integration
- Easy to reason about state updates and re-renders
- Fast dev experience with Vite + HMR
- Scales well from 3 to 50+ habits

### Why Vite?
- 10–100x faster than Create React App
- Near-instant HMR for development
- Tree-shakable, optimized production builds
- Zero configuration for standard React setup

## Accessibility Features

✅ **Implemented**
- Semantic `role="button"` and `aria-label` on interactive elements
- Keyboard navigation: Tab through elements, Enter/Space to toggle checkmarks
- Focus-visible outlines (blue) for keyboard users
- Color contrast meets WCAG AA standards
- Form labels and ARIA attributes for screen readers
- Proper heading hierarchy (h1, h2)

⏭️ **Not Implemented & Why**
- **Screen reader announcements on streak changes**: Would require ARIA live regions; low priority because streaks are read-only
- **Dark mode toggle**: App is dark-first by design; users can enable system dark mode
- **High contrast mode**: Color palette is intentional; would require separate stylesheet

## Performance

- **Zero external dependencies** (except React): Minimal bundle size
- **LocalStorage for persistence**: Instant save, no server round-trip
- **CSS animations**: GPU-accelerated (transform, opacity only)
- **Grid layout**: CSS Grid natively handles layout, no JavaScript overhead

## Deployment

### Vercel (Recommended)
```bash
npm run build
vercel deploy
```

### Netlify
```bash
npm run build
# Drag & drop the `dist/` folder to Netlify
```

### GitHub Pages
1. Update `vite.config.js`: Add `base: '/repo-name/'`
2. Build: `npm run build`
3. Push `dist/` to `gh-pages` branch

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Future Enhancements

- 📈 Statistics dashboard (completion %, best streak, etc.)
- 🎯 Habit categories/tags
- 📱 Progressive Web App (offline support)
- 🔔 Daily reminders (browser notifications)
- 🎨 Theme customization
- 📤 Export/import habit data
- 🌍 Multi-language support

## License

MIT — Use freely for personal or commercial projects.

---

**Questions?** This is a submission for a frontend assessment. See `ANSWERS.md` for detailed design rationale.
