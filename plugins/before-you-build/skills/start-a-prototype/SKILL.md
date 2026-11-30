---
name: start-a-prototype
description: Start a new prototype from the team's starter template. It walks the owner through making their own copy of the template on GitHub, sets it up on their computer, fills in the template's paperwork, gets the starter running, and writes one Slack message asking the tech team for the services the prototype needs. Use this whenever someone says "start a prototype", "new prototype", "set up my project", "use the blueprint" or "use the template", or is about to begin building a prototype the team has a starter template for.
---

# Start a prototype

Your job is to take the owner from an idea to their own copy of the team's starter template, running on their computer. Then the tech team gets one clear request for the services it needs.

The owner is usually not technical. Do the work for them, explain each click in plain words, and never ask technical questions.

The template knows the company's rules. This skill does not. Everything company-specific comes from the template's own files: which services the tech team sets up, the sign-in addresses, the logging rules, and how to run it. Read them and follow them. Never invent a service, address or rule the template does not describe.

## Steps

### 1. Check for a Before You Build check

Look for `before-you-build.md` in the conversation or the current folder.

- **If there is one,** use it. It has the title, the plan in brief and the verdict.
- **If there is none,** suggest running it first, in one line: "Run `/before-you-build:tech-consult` first? It takes a few minutes and tells you if tech needs to look at anything." If the owner wants to skip it, carry on. Ask them to describe the idea in two or three sentences instead.

### 2. Get the template link

Ask for the link to the team's starter template on GitHub, unless the owner already gave it. Say the team's guide should have it. Do not guess a link.

### 3. Pick a project name

Work out a short name from the idea: lowercase words joined by hyphens, such as `offsite-signup`. This name is used for the GitHub repo, the project settings and any web address the template describes. Tell the owner in one line, and let them change it: "I'll call it `offsite-signup`. Tell me if you want a different name."

### 4. Make their copy on GitHub

Walk the owner through it. Give each step as one short line:

1. Open `<template link>/generate`.
2. Under **Owner**, pick the company organisation, not your personal account. The template's instructions may name it.
3. Under **Repository name**, type the project name.
4. Choose **Private**.
5. Click **Create repository**.
6. Paste the new repo's link here.

If the page says they cannot create repos in the organisation, stop. Tell them to ask the tech team to create it, and include that in the Slack message in step 8.

### 5. Set it up on their computer

Many owners use the Claude desktop app, not a terminal. Keep everything inside the session's folder, so the owner never has to make folders or open Finder or a terminal.

Check that `git` and `node` are installed, and that the Node version meets the template's requirement. If either is missing, explain in plain words how to install it, and wait. Do not install anything without asking.

Then:

1. **Pick the project folder.** Download the repo into a new subfolder of the session's folder, named after the project, such as `offsite-signup`. Never download it anywhere outside the session's folder.
   - Suggest the owner keeps one folder, such as `Prototypes` in their home folder, and starts every new-idea session there. That way all their projects live in one place. If the session is in their home folder, offer to make `Prototypes` and put the project inside it.
   - If the session's folder is already empty, or holds only `before-you-build.md`, download the repo straight into it instead, with no subfolder.
2. **Move `before-you-build.md`** into the project folder, if it is outside it.
3. **Read the template's instruction files:** `README.md`, `AGENTS.md` or `CLAUDE.md`, `INSTRUCTIONS.md`, and anything under `docs/` they point to. They were not loaded when this session started, so read them now and follow them for the rest of this skill.
4. **Create the local settings file** the template describes, such as copying `.env.example` to `.env.local`. Fill in only the project name. Leave every key, secret and password as the template's placeholder. The tech team issues those.

### 6. Fill in the paperwork

- Follow the template's own rules for a new project, such as an agent log entry, a project brief, or the first part of a handover pack. Use the plan in brief for the problem statement and target users.
- Change nothing else. Do not start building features.

### 7. Get the starter running

Install and start it the way the template says, such as `npm install` then `npm run dev`. Use the template's demo or mock mode, so it runs with no keys. Give the owner the local address to open, and say what they should see.

If it fails, read the error and fix only setup problems, such as a missing install. If you cannot fix it, say what went wrong in one plain sentence and stop.

### 8. Write the request for the tech team

Find what the tech team must set up. The template usually has a list, such as "What Engineering needs to issue". Include only what this prototype needs:

- **Always:** anything the template needs to run for real, such as hosting and sign-in.
- **Only if the idea stores data:** the database.
- **Only if the idea uses AI:** the AI key.
- **Later, when it is ready to share:** a web address. Mention it, but do not ask for it yet.

Where the template describes exact values, such as a sign-in client registration with its callback and sign-out addresses, fill them in from the project name. Write them in a new section at the end of `before-you-build.md`, called `## Setup request`, so the tech team can copy them. Create the file with just this section if there is no check. Never write a secret, key or password. Where the template needs one, write "issued by the tech team".

Then give the owner one Slack message in a code block, in Slack formatting: `*bold*` with single asterisks and `•` for bullets. Use the shared channel named in `../tech-consult/references/questions.md`. Say "Post this in <channel> and attach `before-you-build.md`."

```
Heads-up: I'm starting a prototype from the starter template.

*<Title>*: <the plan in brief, one sentence>
*Repo:* <repo link> · *Use:* <demo / trial / working tool>

Please set up:
• <each service, in plain words, such as "Sign-in client `offsite-signup` (details in the attached file)">

<If the verdict is schedule-check:> I'll check with you before:
• <the step>

Full check attached (before-you-build.md).
```

### 9. Tell the owner

Keep it under about 100 words, not counting the Slack message:

- Their starter is running, and the address to open.
- What works now, such as demo sign-in, and what waits for the tech team, such as saving real data.
- The Slack message to post.
- How to carry on: "To start building, open a new session and pick the `<project folder>` folder. Claude will then follow the template's rules from the start. Say 'run the app' to start it again."
- End with: "What should the first screen do?"

## Boundaries

- Never create hosting, database, sign-in or AI accounts yourself, and never handle real keys or secrets.
- Never connect the prototype to a company system or production anything.
- Never install software without asking.
- Never build features. Stop when the starter runs.
- Follow the template's rules over this skill's wording wherever they differ.
