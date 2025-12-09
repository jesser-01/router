# Movie App (minimal)

This is a minimal React + Vite app demonstrating routing and a movie detail page with embedded trailers.

Quick start (Windows PowerShell):

```powershell
cd "c:\Users\jesse\Documents\go my code\react\app8"
npm install
npm run dev
```

Open http://localhost:5173 in your browser.

Notes:
- Movie data lives in `src/data/movies.js` and includes `description` and `trailer` (YouTube embed URL).
- Clicking a movie card navigates to `/movie/:id` showing description and embedded trailer.
- The detail page has a back button to return to the previous page.
