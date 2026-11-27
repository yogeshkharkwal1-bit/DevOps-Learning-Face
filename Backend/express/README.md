# Express — Express.js Fundamentals

This folder contains two Express.js server files demonstrating core concepts: **routing, middleware, URL parameters, and request handling**. Both files use the **CommonJS** module system.

## Tech Stack

- **Express.js 5.x** — Web application framework for Node.js
- **path-to-regexp** — URL path matching (Express dependency)

## File Structure

```
express/
├── app.js             # Basic Express server: routing, URL params, commented examples
├── index.js           # Express server: GET vs POST, query params vs body params
├── package.json       # Project config & dependencies
└── package-lock.json  # Pinned dependency versions
```

## File Descriptions

### `app.js`
A foundational Express app that demonstrates:
- **App creation** — `const app = express();`
- **Listening** — `app.listen(port, callback)`
- **Static routing** — `app.get("/")`, `app.get("/about")`, `app.get("/contact")`
- **Dynamic URL params** — `app.get("/:username/:id")` extracts segments from the URL
- **Commented examples** of middleware patterns (`# app.use(...)`) showing different response strategies (text, JSON, HTML)
- The server runs on port `8000`

### `index.js`
An Express app focused on the difference between **GET** and **POST**:
- **GET `/register`** — Reads data from `req.query` (visible in the URL)
- **POST `/register`** — Reads data from `req.body` (hidden in the request body)
- Uses `express.urlencoded({ extended: true })` middleware to parse form data
- Uses `express.json()` middleware to parse JSON payloads
- The server runs on port `8080`

## Key Express Concepts

### Middleware

Middleware functions have access to the request object (`req`), the response object (`res`), and the next middleware function in the stack (`next`). They can:
- Execute code
- Modify `req` and `res` objects
- End the request-response cycle
- Call the next middleware via `next()`

```js
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
```

These built-in middlewares are essential for reading data sent in the body of POST requests.

### Routing

Express routing defines how the application responds to a client request at a specific endpoint (URL + HTTP method).

```js
// Static route
app.get("/", (req, res) => res.send("Hello"));

// Dynamic route with URL params
app.get("/:username/:id", (req, res) => {
    let { username, id } = req.params;
    res.send(`Welcome ${username}`);
});
```

### Request vs Response

- **`req` (request)** — Contains information about the incoming request:
  - `req.params` — Route parameters (from URL)
  - `req.query` — Query string parameters (after `?` in URL)
  - `req.body` — Parsed body data (requires body-parsing middleware)

- **`res` (response)** — Used to send data back to the client:
  - `res.send()` — Sends a string, object, or HTML
  - `res.json()` — Sends a JSON response
  - `res.render()` — Renders an EJS template

## How to Run

```bash
npm install

# Run app.js (port 8000)
node app.js

# OR run index.js (port 8080)
node index.js
```

---

## Theoretical Background: The HTTP Request-Response Cycle

The web operates on a **request-response cycle**:

```
Browser/ Client
    │
    │  HTTP Request (GET /about, POST /login, headers, body)
    ▼
  Web Server / Express App
    │
    │  1. Request comes in
    │  2. Express parses the URL and matches a route
    │  3. Middleware runs (e.g., body parsers, auth checks)
    │  4. Route handler executes
    │  5. Response is sent (HTML, JSON, file, redirect)
    ▼
  Browser/Client receives response
```

**GET** requests retrieve data — parameters are passed via the URL query string (`?key=value`). They should be **safe** (no side effects) and **idempotent**.

**POST** requests submit data — parameters are sent in the request body. They typically cause side effects (creating records, processing payments). They are not guaranteed to be idempotent.

Express's `app.use()` runs middleware for every request, while `app.get()` / `app.post()` run only for matching routes and methods.