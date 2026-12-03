#!/usr/bin/env bash
# Builds a fake monorepo starter kit, as a stand-in for the private template.
# git cannot run inside the eval sandbox, so this script also does the
# download step: it clones the kit into the session folder, with the
# template remote set up as the skill would. Then it copies this case's files.
set -eu
here="$(cd "$(dirname "$0")" && pwd)"
src="$(mktemp -d)"
cd "$src"
mkdir -p apps/web packages/auth
cat > package.json <<'EOF'
{
  "name": "starter-kit",
  "private": true,
  "engines": { "node": ">=20" },
  "workspaces": ["apps/*", "packages/*"],
  "scripts": {
    "dev": "npm run dev -w web",
    "test": "node --test packages/auth"
  }
}
EOF
cat > .gitignore <<'EOF'
node_modules
.env.local
apps/web/data/
EOF
cat > README.md <<'EOF'
# Example Co starter kit

The starting point for every Example Co prototype. Clone it into a new project. Never work in this repo.

## Layout

```
apps/web        the prototype app. Build here.
packages/auth   Example Co sign-in. Do not edit.
```

## Run locally

From the root folder:

```bash
npm install
cp apps/web/.env.example apps/web/.env.local
npm run dev
```

Open http://127.0.0.1:4330. With `AUTH_MODE=mock` (the default), the sign-in button opens a demo workspace. No keys are needed.

Read INSTRUCTIONS.md before starting a project.
EOF
cat > INSTRUCTIONS.md <<'EOF'
# Builder instructions

## The simple flow

1. Clone this starter kit into a new project. Engineering creates the project's own private repo in the Example Co organisation.
2. Build the prototype inside `apps/web`. Do not edit `packages/`.
3. Add an entry to `agent-logs.md` after every completed prompt.
4. Never put keys or secrets in code or git. Engineering issues them.

## What Engineering needs to issue

| Service | What is issued |
|---|---|
| Sign-in | A client ID for the project, registered with the callback `https://<project>.example.dev/api/auth/callback` |
| Postgres database | A project `DATABASE_URL`, server-side only. Only if the prototype needs a database. |
| AI key | A server-side key. Only if the prototype uses AI. |
| Hosting | A hosting project with its root directory set to `apps/web` |
| Web address | A `<project>.example.dev` address, once it is ready to share |
EOF
printf '# Agent guide\n\nRead INSTRUCTIONS.md. Build only in apps/web. Never edit packages/.\n' > AGENTS.md
printf '# Agent logs\n\nAdd one entry per completed prompt: date, what and why.\n' > agent-logs.md
cat > apps/web/package.json <<'EOF'
{ "name": "web", "private": true, "scripts": { "dev": "node server.js" }, "dependencies": { "@example/auth": "*" } }
EOF
cat > apps/web/server.js <<'EOF'
const http = require("http");
http.createServer((req, res) => {
  res.end("<h1>Example Co</h1><button>Sign in (demo)</button>");
}).listen(4330, "127.0.0.1", () => console.log("Ready on http://127.0.0.1:4330"));
EOF
cat > apps/web/.env.example <<'EOF'
# Project name, such as offsite-signup
PROJECT_NAME=
# mock (default) or live
AUTH_MODE=mock
# Issued by Engineering. Never commit.
AUTH_CLIENT_SECRET=
DATABASE_URL=
AI_API_KEY=
EOF
printf '{ "name": "@example/auth", "private": true, "main": "index.js" }\n' > packages/auth/package.json
printf 'module.exports = { currentUser: () => ({ id: "demo-user", name: "Demo User" }) };\n' > packages/auth/index.js
git init -q -b main
git add -A
git -c user.name=Template -c user.email=template@example.dev commit -q -m "Starter kit"
mkdir -p "$HOME/templates"
rm -rf "$HOME/templates/starter-kit.git"
git clone -q --bare "$src" "$HOME/templates/starter-kit.git"
cd - >/dev/null
dl="$(mktemp -d)/kit"
git clone -q "$HOME/templates/starter-kit.git" "$dl"
git -C "$dl" remote rename origin template
git -C "$dl" remote set-url --push template DISABLED
cp -R "$dl/." .
if [ -d "$here/files" ]; then cp -R "$here/files/." .; fi
