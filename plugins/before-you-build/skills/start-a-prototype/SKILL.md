---
name: start-a-prototype
description: Start a new prototype from the team's starter kit, a monorepo template. It checks the owner can reach the template on GitHub, downloads it to their computer, fills in the template's paperwork, gets the starter running, and writes one Slack message asking the tech team for the repo and services the prototype needs. Use this whenever someone says "start a prototype", "new prototype", "set up my project", "use the blueprint" or "use the template", or is about to begin building a prototype the team has a starter template for.
---

# Start a prototype

Your job is to take the owner from an idea to a copy of the team's starter kit, running on their computer. Then the tech team gets one clear request for the repo and services it needs.

The starter kit is a monorepo template. The owner clones it into a new project of their own and builds there. They never work in the template itself. The prototype lives in the one app folder the template names, such as `apps/web`, so that later the tech team can lift that app on its own into the production repo, which uses the same layout.

The owner is usually not technical. Do the work for them, explain each click in plain words, and never ask technical questions. They may be talking to you from the Claude app or their phone, with the session running on their computer.

The template knows the company's rules. This skill does not. Everything company-specific comes from the template's own files: which services the tech team sets up, the sign-in addresses, the logging rules, and how to run it. Read them and follow them. Never invent a service, address or rule the template does not describe.

## Steps

### 1. Check for a Before You Build check

Look for `before-you-build.md` in the conversation or the current folder.

- **If there is one,** use it. It has the title, the plan in brief, the verdict and the data storage tier (the `storage:` line).
- **If there is none,** suggest running it first, in one line: "Run `/before-you-build:tech-consult` first? It takes a few minutes and tells you if tech needs to look at anything." If the owner wants to skip it, carry on. Ask them to describe the idea in two or three sentences instead. Then pick the data storage tier yourself, using the "Data storage" section of `../tech-consult/references/questions.md`. Never ask the owner about storage.

### 2. Use the template link

The template is at `https://github.com/LunaLabsCo/skycastle-innovation-blueprint`. Use it unless the owner gives a different link. Do not ask for it.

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

If the template is already downloaded, such as by the owner, skip items 1 and 2. Still do items 3 to 6.

1. **Pick the project folder.** Download the template into a new subfolder of the session's folder, named after the project, such as `offsite-signup`. Never download it anywhere outside the session's folder.
   - Suggest the owner keeps one folder, such as `Prototypes` in their home folder, and starts every new-idea session there. That way all their projects live in one place. If the session is in their home folder, offer to make `Prototypes` and put the project inside it.
   - If the session's folder is already empty, or holds only `before-you-build.md`, download the template straight into it instead, with no subfolder.
2. **Keep the template safe.** The owner only has read access, and the template must never change. Rename the `origin` remote to `template` and turn off pushing to it with `git remote set-url --push template DISABLED`. The project's own repo comes later from the tech team.
3. **Move `before-you-build.md`** into the project folder, if it is outside it.
4. **Read the template's instruction files:** `README.md`, `AGENTS.md` or `CLAUDE.md`, `INSTRUCTIONS.md`, and anything under `docs/` they point to. They were not loaded when this session started, so read them now and follow them for the rest of this skill.
5. **Find the app folder.** The template names the one app the prototype is built in, such as `apps/web`. Use that folder. Do not rename it, add a second app, or move code out of it. The shared packages under `packages/`, such as sign-in and the design system, are not to be edited. If the template has no `apps/` folder yet, the app is the root folder.
6. **Create the local settings file** the template describes, inside the app folder, such as copying `apps/web/.env.example` to `apps/web/.env.local`. Fill in only the project name. Leave every key, secret and password as the template's placeholder. The tech team issues those.

### 6. Fill in the paperwork

- Follow the template's own rules for a new project, such as an agent log entry, a project brief, or the first part of a handover pack. Use the plan in brief for the problem statement and target users.
- Save the work locally with a git commit, so nothing is lost before the project has its own repo.
- Change nothing else. Do not start building features.

### 7. Get the starter running

Install and start it the way the template says, from the project's root folder, such as `npm ci` then `npm run dev`. Use the template's demo or mock mode, so it runs with no keys. Give the owner the local address to open, and say what they should see. If they seem to be on a phone or another device, say the address only opens on the computer running the session.

If it fails, read the error and fix only setup problems, such as a missing install. If you cannot fix it, say what went wrong in one plain sentence and stop.

### 8. Write the request for the tech team

Find what the tech team must set up. The template usually has a list, such as "What Engineering needs to issue". Include only what this prototype needs:

- **Always:** a private repo for the project, named after it, in the company organisation, with the owner given write access. Their work stays on their computer until then.
- **Always:** anything the template needs to run for real, such as hosting and sign-in.
- **A database only if the storage tier is `database`.** Use the `storage:` line in `before-you-build.md`, or the tier you picked in step 1:
  - `none`: no database.
  - `json-file`: no database yet. The data file stays on the owner's computer, inside the app folder, and out of git. It needs a database before it is hosted. `ready-to-host` asks for that later.
  - `database`: ask for one now, and say what data it holds, in a few words.
  - `database-later`: do not ask yet. Mention that a database will be needed, and when, such as "when it moves to a trial with real users".
- **Only if the idea uses AI:** the AI key.
- **Later, when it is ready to share:** a web address. Mention it, but do not ask for it yet.

Where the template describes exact values, such as a sign-in client registration with its callback and sign-out addresses, fill them in from the project name. Write them in a new section at the end of `before-you-build.md`, called `## Setup request`, so the tech team can copy them. Create the file with just this section if there is no check. Never write a secret, key or password. Where the template needs one, write "issued by the tech team".

Then give the owner one Slack message in a code block, in Slack formatting: `*bold*` with single asterisks and `•` for bullets. Use the shared channel named in `../tech-consult/references/questions.md`. Say "Post this in <channel> and attach `before-you-build.md`."

```
Heads-up: I'm starting a prototype from the starter template.

*<Title>*: <the plan in brief, one sentence>
*Use:* <demo / trial / working tool> · *Data:* <No database / JSON file for now / Database needed now / Database later>

Please set up:
• A private repo `<project name>`, with write access for me (GitHub: <their GitHub username, if known>)
• <each other service, in plain words, such as "Sign-in client `offsite-signup` (details in the attached file)">
• <For database only:> A database, for <what data, in a few words>

<If the verdict is schedule-check:> I'll check with you before:
• <the step>

Full check attached (before-you-build.md).
```

### 9. Tell the owner

Keep it under about 100 words, not counting the Slack message:

- Their starter is running, and the address to open.
- What works now, such as demo sign-in, and what waits for the tech team, such as live sign-in.
- How it keeps data, in one line from the storage tier, such as "It saves to a file on this computer for now." or "No database yet. I'll tell you when it needs one."
- Their work is saved on this computer only, until the tech team creates the repo. Say "Tell me when the repo is ready, and I'll connect it."
- The Slack message to post.
- How to carry on: "To start building, open a new session and pick the `<project folder>` folder. Claude will then follow the template's rules from the start. Say 'build it following before-you-build.md', so it builds the data storage the check describes. Say 'run the app' to start it again."
- End with: "What should the first screen do?"

### When the repo is ready

If the owner says the tech team has created the repo, add it as the `origin` remote and push the work to it. Keep the `template` remote with pushing turned off.

## Boundaries

- Never push to the template, and never change it.
- Never create hosting, database, sign-in or AI accounts yourself, and never handle real keys, tokens or secrets.
- Never connect the prototype to a company system or production anything.
- Never install software without asking.
- Never build features. Stop when the starter runs.
- Never ask for a database unless the storage tier is `database`.
- Build only inside the template's app folder. Never edit the shared packages.
- Follow the template's rules over this skill's wording wherever they differ.
