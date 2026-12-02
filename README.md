# CHIRAG WADHWA studio portfolio

Edit the brand, founder, email, booking URL, social links, enabled services and ordered project catalog in `src/data/studio.ts`. Video paths and posters are independent of the scroll animation. Each project can include its creator, verified results and year when supplied. The eight initial entries are portfolio samples. Replacing a video with another aspect ratio works with the player’s contain fit. Add replacement footage and a matching WebP cover under `public/assets/videos` and `public/assets/posters`.

The opening uses an AI-styled editorial portrait based on Chirag’s supplied photo and a generated office desk. His original portrait appears on the ID. The entrance includes an original 14-second jazz-inspired cue with automatic playback and a first-interaction fallback. The laptop has a brief symbol-only gesture demonstration, pinch-to-open, swipe navigation and a zoomable portrait player. Production assets and the Open Graph cover live under `public/assets/hero`. The rotating laptop uses perspective-transformed surfaces around a native video element.

The inquiry form posts to `/api/inquiries`. Validated submissions are stored in the site's D1 `inquiries` table. The site owner can review the table through Sites database tools. The personal email is unconfigured. The inquiry form is the current contact route. Booking and social links appear when configured. No email delivery service is configured.

Use the package scripts for development and build. The SQL migration under `drizzle` provisions the inquiry table. Apply local migrations before testing successful submissions in a development environment.
