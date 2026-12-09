# JSON Content Guide

All text, schedules, event themes, and venue coordinates are loaded from `data/weddingData.json` and typed in `types/wedding.ts`.

## Main Sections
- `meta`: Page title, meta description, couple initials, and hashtag
- `couple`: Bride/groom names, `weddingDateISO` (used by `useCountdown` and `.ics` calendar export), location, and hero quote
- `story`: Narrative header and pages rendered by `StoryBook`
- `groom` / `bride`: Portrait paths (`/images/groom.jpg`, `/images/bride.jpg`) and family details
- `events`: Ceremony metadata (`haldi`, `mehendi`, `sangeet`, `wedding`) with theme colors and wardrobe notes
- `schedules`: Tabbed ceremony timelines for `bride` and `groom`
- `venue`: Address, Google Maps short link, and embed URL
