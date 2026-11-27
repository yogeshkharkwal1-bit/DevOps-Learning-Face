# DataBase — MySQL + Express CRUD Application

This folder contains a complete Express.js web application that demonstrates a full CRUD (Create, Read, Update, Delete) workflow backed by a MySQL database. It uses the **EJS** (Embedded JavaScript) templating engine for rendering dynamic HTML pages and includes a faker-based data seeding script.

## Tech Stack

- **Express.js 5.x** — Web framework
- **MySQL2** — MySQL database driver
- **EJS** — Templating engine
- **faker** — Fake data generation for seeding
- **uuid** — Unique ID generation for user records
- **method-override** — Enables HTTP PATCH/DELETE methods via form `_method` query parameter

## File Structure

```
DataBase/
├── index.js            # Main server: Express app with MySQL connection & all CRUD routes
├── index copy.js       # Seed script: inserts 100 fake users into the database
├── Lecture1.js         # Basic MySQL connection test with faker data
├── schema.sql          # SQL schema definition for the `fakedata` table
├── package.json        # Project config & dependencies
├── package-lock.json   # Pinned dependency versions
├── public/             # Static assets served by Express
│   └── css/
│       ├── home.css    # Styles for the home/dashboard page
│       ├── users.css   # Styles for the user directory/listing page
│       ├── edit.css    # Styles for the edit user page
│       └── newuser.css # Styles for the create new user page
└── views/              # EJS template files
    ├── home.ejs        # Dashboard: shows total user count + action cards
    ├── users.ejs       # User directory table with edit/delete actions
    ├── edit.ejs        # Form to edit username (requires password confirmation)
    └── newuser.ejs     # Form to create a new user (username, email, password)
```

## Database Schema

The application uses a MySQL database named `sigma` with a single table `fakedata`:

```sql
CREATE TABLE fakedata(
    id VARCHAR(50) primary key,
    username VARCHAR(50) UNIQUE,
    email VARCHAR(50) UNIQUE NOT NULL,
    password VARCHAR(50) NOT NULL
);
```

## Application Workflow

1. **Home Route (`GET /`)** — Displays a dashboard with the total count of users in the database.
2. **User Directory (`GET /user`)** — Fetches all users and renders them in a table with edit/delete buttons.
3. **Create User (`GET /newuser` → `POST /newdata`)** — Form to add a new user with UUID-generated ID.
4. **Edit User (`GET /user/:id/edit` → `PATCH /user/:id`)** — Form to update username; requires password confirmation.
5. **Delete User (`DELETE /user/:id`)** — Removes a user from the database.

## Database Connection

The MySQL connection is configured directly in `index.js` with hardcoded credentials:

```js
const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    database: 'sigma',
    password: 'Mniysk@2006'
});
```

> **Security Note:** These credentials are hardcoded for learning. In production, use environment variables and restrict database user permissions.

## How to Run

```bash
npm install
# Ensure MySQL is running and the 'sigma' database exists:
# mysql -u root -p -e "CREATE DATABASE sigma;"
# mysql -u root -p sigma < schema.sql
node index.js          # Start the server on port 8000
```

The app will be available at http://localhost:8000.

---

## Theoretical Background: HTTP Methods & REST

HTTP defines a set of **request methods** that indicate the desired action for a resource. In RESTful web applications:

| HTTP Method | CRUD Action | Purpose |
|-------------|-------------|---------|
| `GET`       | Read        | Retrieve data (safe, idempotent) |
| `POST`      | Create      | Submit new data |
| `PATCH`     | Update (partial) | Modify part of a resource |
| `PUT`       | Update (full) | Replace an entire resource |
| `DELETE`    | Delete      | Remove a resource |
| `HEAD`      | —           | Same as GET but returns headers only |
| `OPTIONS`   | —           | Describe supported methods |

Since HTML forms only support `GET` and `POST`, this project uses **method-override** to simulate `PATCH` and `DELETE` requests via a `_method` query parameter. For example:

```html
<form method="POST" action="/user/123?_method=PATCH">
```

This pattern is common in traditional server-rendered applications that don't use a JavaScript frontend framework.