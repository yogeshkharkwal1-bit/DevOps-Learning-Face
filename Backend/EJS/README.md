# EJS — Express.js with Embedded JavaScript Templating

This folder contains an Express.js server application built using **CommonJS** modules and the **EJS** (Embedded JavaScript) templating engine. EJS allows you to generate dynamic HTML by embedding JavaScript directly inside `<% %>` tags.

## Tech Stack

- **Express.js 5.x** — Web framework
- **EJS** — Templating engine for rendering dynamic HTML
- **Node.js CommonJS** (`require` / `module.exports`)

## File Structure

```
EJS/
├── index.cjs            # Main server file — Express app with EJS setup and routes
├── data.json            # JSON data file used as a fake data source for the Instagram route
├── package.json         # Project config & dependencies (ejs, express)
├── package-lock.json    # Pinned dependency versions
├── public/              # Static assets
│   ├── css/
│   │   ├── home.css       # Dark-theme animated dashboard styles (particles, orbs, gradients)
│   │   └── instastyle.css  # Instagram-like profile feed styles
│   ├── js/
│   │   └── home-bg.js     # Background particle animation script
│   └── Vesper/
│       └── index.html     # Full standalone landing page (black-first design, video background)
└── views/               # EJS template files
    ├── home.ejs          # Main dashboard page with animated background
    ├── dice.ejs          # Simple page that displays a random dice number (commented out)
    ├── error.ejs         # Error/page-not-found template
    └── instagram.ejs     # Instagram-like profile page rendered from data.json
```

## Key Concepts Demonstrated

### 1. **EJS Templating**
EJS lets you embed JavaScript in your HTML using tags:
- `<% %>` — Execute JavaScript (no output)
- `<%= %>` — Output escaped HTML value
- `<%- %>` — Output unescaped HTML value

Example from `home.ejs`:
```html
<h1 class="hero-title">Sigma Express Portal</h1>
<p>Server status: <%= someVariable %></p>
```

### 2. **Dynamic Routing with Parameters**
The Instagram route demonstrates dynamic URL parameters:
```js
app.get("/ig/:userData", (req, res) => {
    const { userData } = req.params;        // Extracts "cats" or "dogs" from URL
    const instaData = require("./data.json");
    const data = instaData[userData];        // Looks up JSON entry
    res.render("instagram.ejs", { data }); // Passes data to EJS template
});
```

### 3. **Static File Serving**
The `public/` folder is served statically:
```js
app.use(express.static(path.join(__dirname, "/public/css")));
app.use(express.static(path.join(__dirname, "/public/js")));
```

### 4. **Template Reuse via Views Directory**
The `views/` folder contains all `.ejs` files that are rendered server-side and sent as HTML to the client.

## Data Source (`data.json`)

Contains two profile objects — `cats` and `dogs` — each with:
- `name`, `followers`, `following` counts
- An array of `posts`, each with an image URL, likes, and comments

This simulates an Instagram profile API response.

## Vesper Landing Page

The `public/Vesper/index.html` file is a self-contained, production-ready landing page template with:
- Black-first dark design
- Video hero background
- CSS grain overlay
- Entrance animations via `@keyframes`
- Responsive design across all screen sizes
- No external dependencies

## How to Run

```bash
npm install
node index.cjs
```

Available at http://localhost:8000. Try navigating to:
- `/` — Home dashboard
- `/ig/cats` — Cat profile page
- `/ig/dogs` — Dog profile page

---

## Theoretical Background: Server-Side Rendering (SSR) vs Client-Side Rendering (CSR)

**Server-Side Rendering (SSR)** generates the full HTML page on the server for each request. When a user visits a URL, the server renders the template with data, combines it with CSS/JS, and sends a complete HTML document to the browser.

The alternative is **Client-Side Rendering (CSR)**, where the browser receives a minimal HTML shell and a JavaScript bundle. The JS bundle then fetches data from an API and dynamically builds the DOM in the browser.

| Aspect | SSR (EJS) | CSR (React/Vue/Angular) |
|--------|-----------|------------------------|
| Initial load speed | Faster (full HTML returned) | Slower (must download & execute JS) |
| Server CPU usage | Higher (per-request rendering) | Lower (static files only) |
| SEO | Better (search engines see full HTML) | Requires extra setup (SSR/Prerendering) |
| Interactivity | Requires additional JS for interactions | Built-in (everything handled client-side) |
| Caching | Per-page or per-user complex | Can aggressively cache API + bundle |
| Navigation | Full page reloads between routes | Smooth SPA transitions |

EJS is a good fit for learning, content-heavy sites, and applications where SEO matters. For highly interactive single-page applications, a client-side framework with an API backend is more appropriate.