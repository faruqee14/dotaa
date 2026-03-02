# 🔍 Findings & Discovery

## Research
- [ ] Strategic API selection: OpenDota vs Stratz vs Dotabuff.
- [ ] Firebase setup requirements for Next.js/Vite.
- [ ] eSport aesthetic UI themes (Dark mode, neon accents, high contrast).

## Constraints & Discoveries
- **Outcome:** Dota 2 Counter Pick & Meta Build Platform.
- **Source:** Competitive meta (Dotabuff as ref).
- **Link Phase:** Stratz API handshake successful, but Next.js `fetch` encountered 403. Switched initial hero list to **OpenDota API** (public) to ensure landing page stability.
- **Service Layer:** `src/lib/stratz.ts` now uses `https` module for counters to bypass `fetch` interception.
