---
name: start-a-prototype
description: Start a new prototype from the team's starter kit, a monorepo template. It checks the owner can reach the template on GitHub, downloads it to their computer, fills in the template's paperwork, and gets the starter running. It asks the tech team only for what the idea cannot be proved without, such as a database. The repo, hosting, web address and live sign-in wait until it is ready to host. Use this whenever someone says "start a prototype", "new prototype", "set up my project", "use the blueprint" or "use the template", or is about to begin building a prototype the team has a starter template for.
---

# Start a prototype

Your job is to take the owner from an idea to a copy of the team's starter kit, running on their computer. Most prototypes need nothing from the tech team at this point. The repo, hosting, web address and live sign-in come later, when `ready-to-host` asks for them with proof that the prototype works.

The starter kit is a monorepo template. The owner clones it into a new project of their own and builds there. They never work in the template itself. The prototype lives in the one app folder the template names, such as `apps/web`, so that later the tech team can lift that app on its own into the production repo, which uses the same layout.

The owner is usually not technical. Do the work for them, explain each click in plain words, and never ask technical questions. They may be talking to you from a desktop app or their phone, with the session running on their computer.

The template knows the company's rules. This skill does not. Everything company-specific comes from the template's own files: which services the tech team sets up, the sign-in addresses, the logging rules, and how to run it. Read them and follow them. Never invent a service, address or rule the template does not describe.

## Steps

### 1. Check for a Before You Build check

Look for `before-you-build.md` in the conversation or the current folder.

- **If there is one,** use it. It has the title, the plan in brief, the verdict and the data storage tier (the `storage:` line).
- **If there is none,** suggest running it first, in one line: "Run the Before You Build check first? It takes a few minutes and tells you if tech needs to look at anything." If the owner wants to skip it, carry on. Ask them to describe the idea in two or three sentences instead. Then pick the data storage tier yourself, using the "Data storage" section of `../tech-consult/references/questions.md`. Never ask the owner about storage.

### 2. Use the template link

The template is at `https://github.com/LunaLabsCo/skycastle-innovation-blueprint`. Use it unless the owner gives a different link. Do not ask for it.

Use the template's newest release, not its latest work in progress. Step 5 finds it. Do not ask the owner which version to use.

### 3. Pick a project name

Work out a short name from the idea: lowercase words joined by hyphens, such as `offsite-signup`. This name is used for the project folder, the project settings, the repo the tech team creates and any web address the template describes. Tell the owner in one line, and let them change it: "I'll call it `offsite-signup`. Tell me if you want a different name."

### 4. Check the tools and GitHub access

Check that `git` and `node` are installed, and that the Node version meets the template's requirement. If either is missing, explain in plain words how to install it, and wait. Do not install anything without asking.

The template is private, so git must be signed in to GitHub. Check with `git ls-remote <template link>`. Do not print or ask for any token or password.

- **If it works,** carry on.
- **If git is not signed in,** walk the owner through signing in once. If the GitHub command-line tool (`gh`) is installed, run `gh auth login` and `gh auth setup-git`, and tell them to follow the browser steps. If not, offer two choices: install `gh` (ask first), or install GitHub Desktop and sign in there. Then check again.
- **If they are signed in but GitHub says the repo is not found,** their account has no access yet. Stop. Tell them to ask the tech team for read access to the template, and say which GitHub account they signed in with.

### 5. Download it to their computer

Keep everything inside the session's folder, so the owner never has to make folders or open Finder or a terminal.

If the template is already downloaded, such as by the owner, skip items 1 and 2. Still do items 3 to 7.

1. **Find the newest release and download it.** List the release tags with `git ls-remote --tags --refs --sort=-v:refname <template link>`. Take the first tag that is a plain version number, such as `v0.1.0`. Skip tags with a pre-release part, such as `v1.0.0-rc1` or `-beta`. Clone that tag with `git clone --branch <tag> <template link> <folder>`, then run `git switch -c main` so the owner's work is on its own branch. If there are no release tags, clone `main` as normal. git only clones into an empty folder, so if the target folder already has files, such as `before-you-build.md`, clone into a new temporary folder inside the session's folder, move everything from it into the target folder, including the hidden `.git` folder, and delete the temporary folder. Download it into a new subfolder of the session's folder, named after the project, such as `offsite-signup`. Never download it anywhere outside the session's folder.
   - Suggest the owner keeps one folder, such as `Prototypes` in their home folder, and starts every new-idea session there. That way all their projects live in one place. If the session is in their home folder, offer to make `Prototypes` and put the project inside it.
   - If the session's folder is already empty, or holds only `before-you-build.md`, download the template straight into it instead, with no subfolder.
2. **Keep the template safe.** The owner only has read access, and the template must never change. Rename the `origin` remote to `template` and turn off pushing to it with `git remote set-url --push template DISABLED`. The project's own repo comes later from the tech team.
3. **Note the template version** the project starts from, for the setup request in step 8. If you cloned a tag, use it, such as `v0.1.0`. If the template was already downloaded, try `git describe --tags --exact-match` from the project folder. If that finds no tag, use the commit from `git rev-parse --short HEAD`. If git cannot tell, write "unknown".
4. **Move `before-you-build.md`** into the project folder, if it is outside it.
5. **Read the template's instruction files:** `README.md`, `AGENTS.md` or `CLAUDE.md`, `INSTRUCTIONS.md`, and anything under `docs/` they point to. They were not loaded when this session started, so read them now and follow them for the rest of this skill.
6. **Find the app folder.** The template names the one app the prototype is built in, such as `apps/web`. Use that folder. Do not rename it, add a second app, or move code out of it. The shared packages under `packages/`, such as sign-in and the design system, are not to be edited. If the template has no `apps/` folder yet, the app is the root folder.
7. **Create the local settings file** the template describes, inside the app folder, such as copying `apps/web/.env.example` to `apps/web/.env.local`. Fill in only the project name. Leave every key, secret and password as the template's placeholder. The tech team issues those.

### 6. Fill in the paperwork

- Follow the template's own rules for a new project, such as an agent log entry, a project brief, or the first part of a handover pack. Use the plan in brief for the problem statement and target users.
- Save the work locally with a git commit, so nothing is lost before the project has its own repo.
- Change nothing else. Do not start building features.

### 7. Get the starter running

Install and start it the way the template says, from the project's root folder, such as `npm ci` then `npm run dev`. Use the template's demo or mock mode, so it runs with no keys. Then check the demo sign-in works, not just the first page. Follow the template's demo sign-in, such as a "Continue to demo workspace" button, and check the signed-in page loads. If you cannot open pages, fetch them, such as with `curl`. Give the owner the local address to open, and say what they should see. If they seem to be on a phone or another device, say the address only opens on the computer running the session.

If it fails, read the error and fix only setup problems, such as a missing install. If you cannot fix it, say what went wrong in one plain sentence and stop.

### 8. Ask tech only for what cannot wait

The repo, hosting, web address, live sign-in and most other services wait until the prototype works. `ready-to-host` asks for them then, with proof the build works. Most prototypes need nothing from tech now.

Ask now only for what the idea cannot be proved without:

- **A database, only if the storage tier is `database`.** Use the `storage:` line in `before-you-build.md`, or the tier you picked in step 1:
  - `none`: no database.
  - `json-file`: no database yet. The data file stays on the owner's computer, inside the app folder, and out of git. It needs a database before it is hosted. `ready-to-host` asks for that later.
  - `database`: ask for one now, and say what data it holds, in a few words.
  - `database-later`: do not ask yet. Tell the owner a database will be needed, and when, such as "when it moves to a trial with real users".
- **An AI key, only if the idea uses AI and cannot be shown without real AI answers.** If sample answers are enough to show the idea, wait.

Always add a section at the end of `before-you-build.md` called `## Setup request`. Create the file with just this section if there is no check. Start it with the template and its version, such as `Template: <template link> @ v0.1.0`. Then list what you asked for now, with the exact values the template describes. If you asked for nothing, write "Nothing yet. `ready-to-host` asks for the repo, hosting, web address and live sign-in when the prototype works." Never write a secret, key or password. Where the template needs one, write "issued by the tech team".

If you asked for something, give the owner one Slack message in a code block, in Slack formatting: `*bold*` with single asterisks and `•` for bullets. It goes as a reply to the owner's first post about this project in the shared channel named in `../tech-consult/references/questions.md`, usually the Before You Build heads-up. Say "Post this as a reply to your first post about <Title>, and attach `before-you-build.md`." If there was no first post, say to post it in that channel.

```
*<Title>*: I've started building from the starter kit (<template version>).

To prove the idea, I need now:
• <For database:> A database, for <what data, in a few words>
• <For AI:> An AI key, for <what it does>

The repo, hosting and live sign-in can wait until it's ready to host.
```

If you asked for nothing, give no Slack message. The Before You Build heads-up already told tech the project exists.

### 9. Tell the owner

Keep it under about 100 words, not counting the Slack message:

- Their starter is running, and the address to open.
- What works now, such as demo sign-in, and what waits for the tech team, such as live sign-in.
- How it keeps data, in one line from the storage tier, such as "It saves to a file on this computer for now." or "No database yet. I'll tell you when it needs one."
- Their work is saved on this computer only, until it is ready to host. Then `ready-to-host` asks tech for the repo and pushes the work to it. Until then, suggest they keep the computer backed up.
- The Slack message to post, if there is one.
- How to carry on: "To start building, open a new session and pick the `<project folder>` folder. Your coding agent will then follow the template's rules from the start. Say 'build it following before-you-build.md', so it builds the data storage the check describes. Say 'run the app' to start it again."
- End with: "What should the first screen do?"

### When the repo is ready

If the owner says the tech team has already created a repo, such as for an early database, add it as the `origin` remote and push the work to it. Keep the `template` remote with pushing turned off.

## Boundaries

- Never push to the template, and never change it.
- Never say anything is approved by tech, or that tech has agreed to anything. Only tech can say that.
- Never create hosting, database, sign-in or AI accounts yourself, and never handle real keys, tokens or secrets.
- Never connect the prototype to a company system or production anything.
- Never install software without asking.
- Never build features. Stop when the starter runs.
- Never ask for a database unless the storage tier is `database`.
- Never ask for a repo, hosting, a web address or live sign-in. `ready-to-host` asks for those when the prototype works.
- Build only inside the template's app folder. Never edit the shared packages.
- Follow the template's rules over this skill's wording wherever they differ.
