# exp — Node.js Module System (CommonJS)

This folder demonstrates the **CommonJS** module system in Node.js, using `require()` to import and `module.exports` to export values between files. It shows how modular code can be composed from small, focused units.

## Tech Stack

- **Node.js CommonJS** module system (no external dependencies)

## File Structure

```
exp/
├── index.js     # Main entry point — requires and combines both fruit modules
├── mango.js     # Exports a mango object (color + name)
└── banana.js    # Exports a banana object (color + name)
```

## File Descriptions

### `mango.js`
Defines a fruit object with `color` and `name` properties, then exports it:

```js
const mango = {
    color: "yellow",
    name: "mango"
}
module.exports = mango;
```

### `banana.js`
Identical pattern — defines and exports a banana object:

```js
const banana = {
    color: "yellow",
    name: "banana"
}
module.exports = banana;
```

### `index.js`
Imports both fruit objects using `require()` and combines them into an array exported as the module's output:

```js
const mango = require('./mango.js');
const banana = require('./banana.js');
let fruits = [mango, banana];
module.exports = [mango, banana];
```

## Module System Overview

This project uses **CommonJS**, which is the original module system for Node.js. Key characteristics:

- **`require(module)`** — Synchronously loads and returns the exported value of a module.
- **`module.exports`** — The object that gets exported when the module is required. By default, it is an empty `{}`. Assigning a value to it replaces the export.
- **`exports`** — A convenience alias for `module.exports` (use with caution: reassigning `exports` itself breaks the link).

### Why Two Module Systems?

Node.js initially shipped with CommonJS. The JavaScript language later standardized **ES Modules (ESM)** with `import`/`export` syntax. ESM features:
- **Static analysis** — Imports/exports are determined at parse time, enabling tree-shaking
- **Asynchronous loading** — Supports dynamic `import()` for on-demand loading
- **Browser compatibility** — Works in modern browsers natively

To use ESM in Node.js, you either:
1. Set `"type": "module"` in `package.json`, or
2. Use the `.mjs` file extension

This folder uses CommonJS `.js` files (the Node.js default), while the parent project root uses ESM via `"type": "module"` in its `package.json`.

## How to Run

```bash
node index.js
```

The exported `fruits` array can be required by other modules in a parent project.