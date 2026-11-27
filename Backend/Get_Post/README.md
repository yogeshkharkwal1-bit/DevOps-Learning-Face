# Get_Post — HTTP GET vs POST Methods

This folder demonstrates the difference between **HTTP GET** and **HTTP POST** methods in Express.js. Both methods send data from the client to the server, but they do so in fundamentally different ways.

## Tech Stack

- **Express.js 5.x** — Web framework
- **EJS 7.x** — Templating engine (installed as a dependency but minimal usage)

## File Structure

```
Get_Post/
├── index.js            # Main server: demonstrates GET vs POST on /register
├── package.json        # Project config & dependencies (ejs, express)
├── package-lock.json   # Pinned dependency versions
└── views/
    └── page.ejs        # Minimal HTML view (basic page)
```

## `index.js` — Server Code

The server defines two routes at `/register`:

### GET `/register`
```js
app.get("/register", (req, res) => {
    let { user, password } = req.query;
    res.send(`Get req accepted for user: ${user}, password: ${password}`);
});
```
- Data is received via **query string parameters** (`req.query`)
- Visible in the URL: `http://localhost:8080/register?user=alice&password=123`
- Used for retrieving data — should be **safe** and **idempotent**

### POST `/register`
```js
app.post("/register", (req, res) => {
    let { user, password } = req.body;
    res.send(`Post req accepted for user: ${user}, password: ${password}`);
});
```
- Data is received via the **request body** (`req.body`)
- Hidden from the URL — must be sent via form submission or API client
- Requires body-parsing middleware: `express.urlencoded({ extended: true })` and `express.json()`

## Middleware Used

```js
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
```

- `express.urlencoded()` — Parses URL-encoded form data (from HTML `<form method="POST">` submissions)
- `express.json()` — Parses JSON request bodies (from `fetch()` or API clients)

Without these middlewares, `req.body` would be `undefined`.

## How to Run

```bash
npm install
node index.js
```

Server runs on port **8080**.

### Testing GET
Open in browser:
```
http://localhost:8080/register?user=alice&password=secret123
```

### Testing POST
Using curl:
```bash
curl -X POST -d "user=bob&password=mypassword" http://localhost:8080/register
```

---

## Theoretical Background: HTTP Methods — GET vs POST

| Feature | GET | POST |
|---------|-----|------|
| Data location | URL query string | Request body |
| Visible to user | Yes | No |
| Can be bookmarked | Yes | No |
| Cached by browser | Yes | No |
| Length restrictions | Yes (URL length limits) | No (body can be large) |
| Security | Low (data in URL history, logs) | Higher (data not in URL) |
| Use case | Fetching data | Submitting data (forms, logins, file uploads) |

### Query Parameters (`req.query`)

GET parameters are appended to the URL after `?`:
```
/user?id=1&sort=asc
       ↑ query string
```

In Express:
```js
app.get("/user", (req, res) => {
    let id = req.query.id;     // "1"
    let sort = req.query.sort; // "asc"
});
```

### Request Body (`req.body`)

POST data is sent in the request body. For form submissions:
```
POST /register HTTP/1.1
Content-Type: application/x-www-form-urlencoded

user=alice&password=secret123
```

For JSON APIs:
```
POST /register HTTP/1.1
Content-Type: application/json

{"user": "alice", "password": "secret123"}
```

In Express, `req.body` is populated by the `express.urlencoded()` and `express.json()` body-parsing middlewares. Without them, the body is not parsed and `req.body` is `undefined`.

> **Security Note:** Passwords sent via GET query strings are visible in browser history, server logs, and referrer headers. Always use POST for sensitive data.