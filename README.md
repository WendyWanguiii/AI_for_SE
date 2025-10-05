# WoMini E‑Learning Platform

A minimal single‑page e‑learning prototype built with plain HTML, CSS, and JavaScript. It showcases a home page with a list of courses, a course detail view with lessons and progress, and a button to mark each course as completed. Progress is saved to localStorage so it persists across reloads.

## Features
- Home page listing courses with progress
- Course detail page with lesson checkboxes and progress bar
- "Mark course as completed" action
- Clean, modern UI with hover effects
- Responsive layout (cards stack on small screens)
- Progress persistence via `localStorage`

## Tech Stack
- HTML5
- CSS3 (no framework)
- Vanilla JavaScript (hash‑based routing)

## Getting Started
1. Download or clone this repository.
2. Open `index.html` in your browser.
   - No build tools or servers required.

Optional: Serve locally for a nicer URL and caching behavior:
```bash
# Python 3
python -m http.server 8080
# Node.js (if installed)
npx serve . -l 8080 --single
```
Then open `http://localhost:8080`.

## Project Structure
```
.
├─ index.html     # App shell, header/footer, root container
├─ styles.css     # Visual styles, layout, hover effects, progress bar
└─ script.js      # Data model, routing, rendering, localStorage persistence
```

## How It Works
- Courses are defined in a JavaScript array in `script.js` (`const courses = [...]`).
- Hash‑based routes:
  - `#/` → Home (course list)
  - `#/course/:id` → Course detail
- Progress is stored in `localStorage` under the key `mini_elearn_progress_v1`.
- The Reset button in the header clears saved progress and refreshes the UI.

## Customization
- Add or edit courses in `script.js` by modifying the `courses` array. Each course supports:
  - `id` (string), `title`, `description`
  - `lessons`: array of `{ id, title, duration }`
- Update theme colors or spacing in `styles.css` (CSS variables under `:root`).
- Change branding/name in `index.html` (header brand area).

## Accessibility Notes
- Buttons and links include clear hover and focus states.
- Checkboxes have accessible labels via `aria-label`.
- Main content container uses `aria-live="polite"` to announce route changes.

## Screenshots (optional)
Add screenshots or GIFs here to demonstrate the flow.

## License
Provided as a simple prototype. Use, modify, and adapt as needed.
