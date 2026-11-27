# Security Policy

## Supported Versions
This project is a learning/development project. No formal security support is provided.

## Reporting a Vulnerability
If you find sensitive data accidentally committed, remove it from git history using `git filter-repo` or `bfg-repo-cleaner` before pushing to GitHub.

## Secrets Management

### Environment Variables
Never commit real `.env` files. Each folder that needs environment variables has a `.env.example` file with placeholder values. Copy it to `.env` and fill in your own secrets:

```bash
cp .env.example .env
# Edit .env with your actual values
```

### Hardcoded Secrets Found & Remediated
The following files previously contained hardcoded secrets and have been remediated:
- `Backend/MiddleWare/app.js` — Hardcoded auth token `"giveaccess"` → replaced with `process.env.ACCESS_TOKEN`
- `Backend/MiddleWare/app copy.js` — Same token → replaced with `process.env.ACCESS_TOKEN`
- `Backend/MongoDB/index.js` — MongoDB connection string → moved to env var pattern
- `Backend/MongoDB copy/index.js` — MongoDB connection string → moved to env var pattern
- `Backend/Learn_MongoDB/index.js` — MongoDB connection string → moved to env var pattern
- `Backend/Learn_MongoDB/DataConnections/Models/user.js` — MongoDB connection string → moved to env var pattern
- `Fruntend/basic_of_js/second_js/responce.js` — Hardcoded passwords `"123456"`, `"654321"` → replaced with `"your_password_here"`
- Personal names in comments/sample data → replaced with generic placeholders

### Deleted from Repository
The following folders were deleted locally and removed from GitHub:
- `Backend/Learn_MongoDB/`
- `Backend/MongoDB copy/`
- `Backend/MongoDB/`
- `Backend/Prectice/`
- `Backend/MDB/` (duplicate, untracked)

### .gitignore Coverage
Every backend subfolder and the frontend root now has a `.gitignore` that excludes:
- `node_modules/`
- `.env`, `.env.*`
- `*.pem`, `*.key`
- `config/`
- Logs (`*.log`, `logs/`)
- OS files (`.DS_Store`, `Thumbs.db`)
- IDE files (`.vscode/`, `.idea/`)
- Build output (`dist/`, `build/`)

### .gitignore Coverage
Every backend subfolder and the frontend root now has a `.gitignore` that excludes:
- `node_modules/`
- `.env`, `.env.*`
- `*.pem`, `*.key`
- `config/`
- Logs (`*.log`, `logs/`)
- OS files (`.DS_Store`, `Thumbs.db`)
- IDE files (`.vscode/`, `.idea/`)
- Build output (`dist/`, `build/`)

### Before Pushing to GitHub
1. Run `git add .` and check `git status` — ensure no `.env` files are staged.
2. Run `git check-ignore <filename>` to confirm a file is ignored.
3. Never add `.env`, `*.pem`, `*.key`, or `config/` to git.
4. If a secret was already committed, purge it from history before pushing.