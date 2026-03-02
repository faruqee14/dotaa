# 🏗️ Architecture SOP: Frontend & State

## 1. UI Principles (DotaBlast)
- **Aesthetic:** Dark Theme (`gray-900`), Cyan/Neon accents (`cyan-400`), Glassmorphism.
- **Typography:** Inter or Sans-serif, heavy weights for hero names.
- **Responsiveness:** Desktop first, mobile optimized grid.

## 2. Component Structure
- `HeroSearch`: Autocomplete input for 120+ heroes.
- `StatsDashboard`: Main container for results.
- `CounterGrid`: 3-5 high-advantage counters with win-rate bars.
- `BuildSection`: Tabs for Items (Early/Mid/Late) and Skills.

## 3. Data Flow
1. User types hero name.
2. App checks **Firebase Cache** first.
3. If cache miss/stale, query **Stratz Service Layer** (GraphQL).
4. Update Firebase Cache with new data.
5. Render UI.

## 4. State Management
- Use React `useState` and `useEffect` for local session.
- Client-side data fetching for real-time feel.
