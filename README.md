# CHIRAG WADHWA studio portfolio

Edit the brand, founder, email, booking URL, social links, enabled services and ordered project catalog in `src/data/studio.ts`. Video paths and posters are independent of the scroll animation. Each project can include its creator, verified results and year when supplied. The eight initial entries are portfolio samples. Replacing a video with another aspect ratio works with the player’s contain fit. Add replacement footage and a matching WebP cover under `public/assets/videos` and `public/assets/posters`.

The opening uses an AI-styled editorial portrait based on Chirag’s supplied photo and a generated office desk. His original portrait appears on the ID. The entrance includes an original 14-second jazz-inspired cue with automatic playback and a first-interaction fallback. The laptop has a brief symbol-only gesture demonstration, pinch-to-open, swipe navigation and a zoomable portrait player. Production assets and the Open Graph cover live under `public/assets/hero`. The rotating laptop uses perspective-transformed surfaces around a native video element.

The visible inquiry form submits to the existing Web3Forms endpoint in `app/contact.tsx`. A personal email, booking URL and social links can be configured in `src/data/studio.ts`. The original D1 inquiry route and migration are also included for compatibility.

Use Node.js 22.13 or later. From the extracted project folder, run `npm ci` and `npm run dev`, then open the URL printed by the development server. For a production build run `npm run build`. Use `npm start` to preview the built Worker locally.

The timecoded notes live in `src/data/edit-notes.ts`, and their stills are extracted from the corresponding MP4 files in `public/assets/notes`. The five-stage Anatomy of Attention is a fictional editorial demonstration. The separate client experience section describes real engagements.
