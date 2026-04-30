---
name: deploy
description: Deploy the expense tracker app by running the dev server to verify it works, then producing a production build. Use when the user says "deploy", "build and deploy", or "ship the app".
---

# Deploy

This skill deploys the expense tracker app by verifying the dev server starts cleanly before producing a production build.

## Deployment Steps

When invoked, execute the following steps **in order**, stopping immediately if any step fails.

### Step 1 — Install dependencies

```bash
npm install
```

Ensure all packages are up to date before doing anything else.

### Step 2 — Lint

```bash
npm run lint
```

Catch any code errors early. If lint fails, report the errors to the user and **stop** — do not proceed to build.

### Step 3 — Start the dev server and verify it runs

```bash
npm run dev &
DEV_PID=$!
sleep 5
kill $DEV_PID 2>/dev/null
```

Start the Vite dev server in the background, wait 5 seconds to confirm it starts without crashing, then shut it down. If the process exits on its own before the 5-second window (non-zero exit), report the error and stop.

Alternatively, use:

```bash
npx wait-on http://localhost:5173 --timeout 15000 && kill $DEV_PID
```

if `wait-on` is available, to wait until the server is actually accepting connections before killing it.

### Step 4 — Production build

```bash
npm run build
```

Produce the optimised output in `dist/`. Report any build errors to the user.

### Step 5 — Report success

After a successful build, tell the user:

- Build output location: `dist/`
- How to preview locally: `npm run preview`
- Any warnings surfaced during the build

## Error Handling

| Step that failed | What to do |
|-----------------|------------|
| `npm install`   | Show the npm error and ask the user to check their Node version |
| `npm run lint`  | List each lint error; do not continue to build |
| Dev server      | Show stdout/stderr from the crashed server process |
| `npm run build` | Show the Vite build error in full |

## Usage Examples

User says any of:
- "deploy the app"
- "build and deploy"
- "ship it"
- "run a deploy"

→ Execute all five steps above in sequence.

If the user says "skip the dev server check", jump directly from lint (Step 2) to build (Step 4).
