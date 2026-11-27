# Sigma Backend Learning Repository

This folder serves as the root of a Node.js backend learning project. It contains multiple subfolders, each demonstrating a different backend concept or technology.

## Folder Structure

| Folder | Topic | Module System | Description |
|--------|-------|---------------|-------------|
| `DataBase/` | MySQL + Express CRUD | CommonJS | Full database-driven Express app with EJS views, MySQL integration, and CRUD operations |
| `EJS/` | EJS Templating Engine | CommonJS | Express app using EJS (Embedded JavaScript) templates with dynamic routing and data rendering |
| `exp/` | Node.js Modules | CommonJS | Demonstrates CommonJS `require()` / `module.exports` for sharing code between files |
| `Express/` | Express.js Basics | CommonJS | Foundational Express.js concepts: routing, URL params, middlewares |
| `Get_Post/` | HTTP Methods | CommonJS | Demonstrates GET (query params) vs POST (body params) in Express |
| `Rest/` | REST API Design | CommonJS | RESTful CRUD API built with Express, UUID for IDs, and method-override for HTTP verbs |

## Core Files

- **`math.js`** — ES module file exporting two pure functions: `sum(a, b)` and `mul(a, b)`. Uses `export` syntax (ESM).
- **`script.js`** — ES module that imports `sum` from `math.js` and logs the result. Run with Node ESM enabled.
- **`package.json`** — Root project config. Sets `"type": "module"` for ES module support. Includes `@faker-js/faker` as a dependency.
- **`package-lock.json`** — Auto-generated lock file pinning all dependency versions.

## Module Systems in This Project

This project demonstrates **two** Node.js module systems side by side:

1. **ES Modules (ESM)** — Used in the root folder. Files use `import` / `export` syntax.
   - Requires `"type": "module"` in `package.json`.
   - Example: `math.js` uses `export function sum(...)`, and `script.js` uses `import { sum } from "./math.js"`.

2. **CommonJS (CJS)** — Used in all subfolders. Files use `require()` / `module.exports`.
   - This is the default module system in Node.js.
   - Example: `exp/index.js` uses `const mango = require('./mango.js')`.

### Theoretical Background: Modules in Node.js

At its core, a **module** is simply a file containing code that can be imported and reused across different parts of an application. Node.js implements the **Common Module Format** — a specification that standardizes how JavaScript modules are structured and loaded.

- **CommonJS** (`require`/`module.exports`) is the original and most widely used module system in the Node.js ecosystem. It is synchronous, making it well-suited for server-side execution where files are read from the local filesystem. When you call `require()`, Node.js synchronously reads the file, wraps it in a function, and executes it.

- **ES Modules (ESM)** is the standardized module system introduced in ECMAScript 2015 (ES6). It uses `import` and `export` statements, which are statically analyzed at compile time. This enables features like **tree-shaking** (removing unused exports during bundling) and **circular dependency resolution**. ESM is asynchronous, making it suitable for browser environments where loading may need to be deferred.

The key distinction: CommonJS is synchronous and dynamic (`require` can be called conditionally), while ESM is asynchronous and static (`import` statements are hoisted to the top of the file and cannot be used conditionally).

---

## Getting Started

```bash
# Install root dependencies
npm install

# Each subfolder has its own package.json
# Navigate to a subfolder and install its dependencies:
cd DataBase
npm install
npm start  # or: node index.js
```

## Key Dependencies (across all folders)

| Package | Purpose |
|---------|---------|
| `express` | Web application framework for Node.js |
| `ejs` | Embedded JavaScript templating engine |
| `mysql2` | MySQL database driver for Node.js |
| `faker` | Generates fake data for testing/seeding |
| `uuid` | Generates unique IDs |
| `method-override` | Enables HTTP verbs like PATCH/DELETE in forms |
| `path-to-regexp` | URL parameter matching (Express dependency) |

## Notes

- Database credentials (host, user, password) are hardcoded in `index.js` files for learning purposes. Never commit real credentials to version control — see `.gitignore` files and consider environment variables for production.
- The `node_modules/` folder is intentionally excluded from version control via `.gitignore` files in each subfolder.