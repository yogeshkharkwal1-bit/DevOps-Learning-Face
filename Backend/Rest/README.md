# Rest — RESTful CRUD API with Express

This folder contains a **RESTful** Express.js application that implements full CRUD operations (Create, Read, Update, Delete) on a `posts` resource. It uses EJS for rendering views, UUID for generating unique post IDs, and method-override to simulate HTTP PUT/PATCH/DELETE via HTML forms.

## Tech Stack

- **Express.js 5.x** — Web framework
- **EJS 7.x** — Templating engine
- **method-override** — Enables HTTP verbs (PATCH, DELETE) via `_method` query param
- **uuid** — Generates unique IDs (v4) for each post

## File Structure

```
Rest/
├── index.js             # Main server: Express app with all REST routes
├── package.json         # Project config & dependencies
├── package-lock.json    # Pinned dependency versions
├── public/              # Static assets served by Express
│   ├── style.css        # Global styles (nav, footer, stats, buttons)
│   └── css/
│       ├── index.css    # Feed page specific styles
│       ├── new.css      # Create post page specific styles
│       ├── edit.css     # Edit post page specific styles
│       └── show.css     # Post detail page specific styles
│   └── js/
│       └── notifications.js  # Toast notification system for user feedback
└── views/               # EJS template files
    ├── index.ejs        # List all posts (feed) — shows all posts with view/edit/delete
    ├── show.ejs         # Single post detail page
    ├── new.ejs          # Form to create a new post
    └── edit.ejs         # Form to edit an existing post
```

## RESTful Routes

This application follows REST conventions by mapping HTTP methods + URL patterns to CRUD operations:

| HTTP Method | Route | Action | Description |
|-------------|-------|--------|-------------|
| `GET` | `/posts` | Read (all) | Display all posts |
| `GET` | `/posts/new` | Create (form) | Show form to create a new post |
| `POST` | `/posts` | Create | Add a new post to the data store |
| `GET` | `/posts/:id` | Read (one) | Show details of a single post |
| `GET` | `/posts/:id/edit` | Update (form) | Show form to edit a post |
| `PATCH` | `/posts/:id` | Update | Update a post's content |
| `DELETE` | `/posts/:id` | Delete | Remove a post |

## Data Store

Posts are stored in an **in-memory array** (not a database):

```js
let posts = [
    { id: uuidv4(), username: "demo user", content: "i am learning backend rest topic" },
    { id: uuidv4(), username: "rahul singh", content: "i am learing a fruntend" },
    { id: uuidv4(), username: "manish singh", content: "i am learing a AI" },
];
```

Each post has:
- `id` — UUID v4 (unique identifier)
- `username` — Author name
- `content` — Post text content

Since data is stored in-memory, it resets on server restart.

## Method Override

HTML forms only support `GET` and `POST`. To perform PATCH and DELETE operations via forms, this app uses **method-override**:

```js
const methodOverride = require("method-override");
app.use(methodOverride("_method"));
```

Then in views, forms include `?_method=PATCH` or `?_method=DELETE` in the action URL:

```html
<form method="POST" action="/posts/<%= post.id %>?_method=PATCH">
<form method="POST" action="/posts/<%= post.id %>?_method=DELETE">
```

## Notifications System

The `public/js/notifications.js` file implements a toast notification system. When a user is redirected (e.g., after creating, editing, or deleting a post), a `?notice=created` or `?notice=edited` query parameter triggers a brief on-screen toast message.

## Styling

The application uses CSS custom properties (variables) for theming, with a **dark-mode aware** design system in `style.css` (900+ lines). Features include:
- CSS variables for colors, fonts, spacing
- Responsive design with media queries
- Dark mode support via `@media (prefers-color-scheme: dark)`
- Reduced motion support via `@media (prefers-reduced-motion: reduce)`

## How to Run

```bash
npm install
node index.js
```

The app runs on port **8000**. Navigate to:
- `http://localhost:8000/posts` — View all posts
- `http://localhost:8000/posts/new` — Create a new post

---

## Theoretical Background: REST Architecture

**REST** (Representational State Transfer) is an architectural style for designing networked applications. A RESTful API adheres to these principles:

### 1. Client-Server
Clients and servers evolve independently — clients handle the UI, servers handle data storage and processing.

### 2. Stateless
Each request contains all the information needed to process it. No session state is stored on the server between requests.

### 3. Cacheable
Responses must define themselves as cacheable or not, improving performance by avoiding redundant requests.

### 4. Uniform Interface
All interactions follow consistent patterns:
- **Resources** are identified by URLs (URIs)
- **Standard methods** (GET, POST, PUT, DELETE, etc.)
- **Representations** of resources (HTML, JSON, XML)
- **Hypermedia** links guide available actions

### 5. Layered System
A client cannot tell whether it's talking to the actual server, a proxy, or a load balancer.

### 6. Code-on-Demand (optional)
Server can temporarily extend client functionality by transferring executable code (e.g., JavaScript).

### Resource-Oriented Thinking

REST treats everything as a **resource** (e.g., `posts`, `users`, `comments`). Operations on these resources map to HTTP verbs:

| Verb | Collection URI (`/posts`) | Item URI (`/posts/:id`) |
|------|---------------------------|-------------------------|
| GET | List all posts | Read a single post |
| POST | Create a new post | (not used) |
| PUT | (bulk replace) | Replace a post |
| PATCH | (not used) | Partial update |
| DELETE | (delete all) | Delete a post |

This is the pattern implemented in this application's routes, making it a textbook REST design.