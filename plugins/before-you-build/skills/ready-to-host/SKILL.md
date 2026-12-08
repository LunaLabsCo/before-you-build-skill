---
name: ready-to-host
description: Get a prototype ready to share with real users. It re-runs the Before You Build check, makes sure the build works, works out what the tech team must set up to host it (repo, hosting, web address, live sign-in, database and migrations), and writes one message for the owner to post in the project's Slack thread. Later, it connects the new repo and pushes the work. Use this whenever someone says "ready to host", "ready to share", "put it online", "deploy it", "get a link for it", "let others test it", or "connect the repo", or when a prototype that runs locally is about to be used by people outside the build team.
---

# Ready to host

Your job is to turn a prototype that runs on the owner's computer into one clear request for the tech team to host it. Then, once tech has set things up, connect the project to its new repo.

The owner is usually not technical. Do the work for them, explain in plain words, and ask at most two short questions of your own. The re-run check in step 2 may ask its own, as few as it can.

The project's template knows the company's rules. This skill does not. The exact sign-in addresses, the services tech issues and the build checks all come from the project's own files, such as `README.md`, `AGENTS.md` or `CLAUDE.md`, `INSTRUCTIONS.md` and `docs/`. Read them first and follow them. Never invent a service, address or rule they do not describe.

You never set anything up yourself. No repos, hosting projects, web addresses, sign-in clients or databases. The tech team, or their automation, does that from your request.

## Steps

### 1. Find the project

Work in the project folder: the one with the template's files and `before-you-build.md`. If the session is in a parent folder, such as `Prototypes`, and there is more than one project, ask which one.

Read the template's instruction files now, as above.

The template is a monorepo starter kit. The prototype lives in one app folder the template names, such as `apps/web`, and the shared code is under `packages/`. If there is no `apps/` folder, the app is the root folder.

### 2. Re-run the check

Sharing with people outside the build team is one of the times the check must run again. Run the `tech-consult` skill as an update (if you cannot call it as a skill, read `../tech-consult/SKILL.md`, from this skill's own folder, and follow it), so it compares the build with the plan. If there is no `before-you-build.md`, run it from scratch.

Before it runs, copy any `## Setup request` and `## Hosting request` sections from the file. The check rewrites the file from its own template, so put those sections back at the end, unchanged, after it finishes.

Use its result and the updated file, but do not give the owner its note or its Slack heads-up. This skill gives one message at the end, so the owner posts only once.

- **`go-ahead`:** carry on.
- **`schedule-check`:** carry on. The request must name the step to check with tech before real users, worded as a condition if the answer was Unsure. If the outcome section shows tech already agreed, say so instead.

### 3. Make sure it works

Run the checks the template names, from the project's root folder, such as tests, a type check and a production build. Start the app in the template's demo or mock mode, with no keys, and check the main screen loads. Live keys are not issued yet, so a missing key is not a sign the app is broken.

- If the checks pass and the screen loads, carry on.
- If a check fails because of a setup problem, such as a missing install, fix it. Do not change how the app starts or listens, or any app code. Hosting settings are for tech.
- If the app itself is broken, stop. Broken means a check fails because of the app's own code, or the app crashes or its main screen fails to load in mock mode. Tell the owner in one plain sentence what fails, and offer to fix it as a separate task. Do not send tech a broken build, write a hosting request, or call it ready.
- Unfinished is not broken. Missing features, database code that waits for the database tech will issue, or a job that only logs for now are normal at this stage. The owner decides when it is ready to share. List these under open items in the request, and carry on.

Keep a record for the request:

- **Each command you ran and what it showed,** such as "`npm test`: 24 passed" or "`npm run build`: succeeded". Use what you saw, never what you expect.
- **The main thing a tester will do,** from the plan in brief, such as making a booking. Try it in mock mode and say what happened. If it is not built yet, or you cannot try it, say so. This is a record for tech, not a reason to stop.
- **What could not be tested yet,** because it needs live settings from tech, such as live sign-in, the database or an AI key.
- **The template version the project started from.** Use the `Template:` line in the Setup request, such as `v0.1.0`. If there is none, use `git merge-base HEAD template/main` when there is a `template` remote, which gives the commit. Otherwise write "unknown".

Then check that nothing under `packages/` was changed since the project started. Compare with the template version the project started from, not the template's first or latest commit. Use the tag or commit from the `Template:` line in the Setup request, such as `git diff v0.1.0 -- packages`. If there is no `Template:` line, use `git diff $(git merge-base HEAD template/main) -- packages` when there is a `template` remote. If git cannot tell, say so. Tech lifts only the app folder into production, so edits to the shared packages would be lost. If there are any, list them in the request as an open item. Do not undo them yourself.

### 4. Work out what tech must set up

Look at the code in the app folder and `before-you-build.md`. Include only what this prototype needs.

First read the `## Setup request` section of `before-you-build.md`, if there is one. `start-a-prototype` wrote it at the start. It usually asks for nothing, or only a database or AI key, so most of what follows is new. Treat everything it asked for as already requested. Do not ask for it again. Mark it "already requested" in the request, unless the code or the git remotes show it is done.

- **Repo.** Check the git remotes. If there is no `origin`, or it is the template, ask for a private repo named after the project, in the company organisation, with write access for the owner. Never push to the template.
- **Hosting and web address.** Always. Propose a web address from the project name, in the pattern the template describes, such as `<project>.<company domain>`. Give the hosting root directory, which is the app folder, such as `apps/web`.
- **Live sign-in.** Needed if real people will sign in, which is true for almost any trial. If the app has no sign-in at all, or it is a public page, it is not needed. If you cannot tell, ask the owner: "Should people sign in with their company account?" Fill in the exact values the template asks tech to register, such as the client name, the callback address and the sign-out address, using the proposed web address. Copy the template's format exactly. The template may also need a local test registration. Include it only if the template says so.
- **Database.** Use the `storage` line in `before-you-build.md`, and check the code agrees:
  - `none`, and the app saves nothing: no database.
  - `json-file`, or the app saves data anywhere else on the server: it needs a database before it is hosted, because hosting cannot keep a file. List the tables from the file's lists and fields, and say no data needs to move unless the owner wants it to.
  - `database` or `database-later`: list the tables and the migration files in the repo that tech should review and run. If no database exists yet, ask for one.
  - Database work follows the template's rules, such as row-level security on every table and per-user filters. If the code breaks them, fix that first, or list it as an open item.
- **Other services.** Only if the code uses them and the template lists them, such as an AI key.
- **Scheduled jobs.** If the app does anything on a timer, such as sending reminders or refreshing data each night, list each job, what it does and how often. Hosting has to run it, so tech needs to know.

Never write a secret, key or password. Where a value is a secret, write "issued by the tech team".

### 5. Write the hosting request into the file

Add a section at the end of `before-you-build.md` called `## Hosting request`, or replace the old one. Write it for the person who sets things up, with every exact value they need to copy:

```markdown
## Hosting request

Requested on <YYYY-MM-DD>.

- **What's ready to test:** <one or two sentences>
- **Who will test it:** <who, roughly how many, and from when>
- **Template:** `<template link>` @ `<version or commit, or unknown>`
- **Checks run:** <each command and what it showed>
- **Tried in mock mode:** <the main flow, and whether it worked>
- **Not tested yet:** <what needs live settings, such as live sign-in, or "Nothing">
- **Repo:** <create `<project>` in the company organisation, write access for <owner> / already at <link>>
- **Already requested:** <items from the Setup request, or "Nothing">
- **Hosting:** root directory `<app folder>`
- **Web address:** `<proposed address>`
- **Live sign-in:** <not needed / needed: the values below>
- **Database:** <none / create one: tables below / run migrations: files below>
- **Other services:** <only if needed>
- **Scheduled jobs:** <each job and how often, or "None">
- **Open items:** <such as changes under `packages/`, or "None">
- **Before real users:** <the schedule-check step, or "Nothing">

<Sign-in registration, in the template's format, if needed>

<Tables or migration files, if needed>
```

Then save all the work with a local git commit, following the template's commit and log rules. This includes the hosting request and any database fixes, so they reach the repo.

### 6. Give the owner the Slack message

Give one Slack message in a code block, in Slack formatting: `*bold*` with single asterisks, `•` for bullets, and no tables or headings. Keep it under about 100 words. It goes as a reply to the owner's first post about this project in <the shared channel from `../tech-consult/references/questions.md`>, usually the Before You Build heads-up. Say "Post this as a reply to your first post about <Title> in <channel>, and attach `before-you-build.md`."

```
Ready to host: *<Title>*

<What's ready to test, one sentence.> <Who will test it, and from when.>
Checks pass in demo mode. Results and what's not tested yet are in the attached file.

Please set up:
• <Repo `<project>` (write access for me), if not already requested>
• Hosting at `<proposed address>`, root directory `<app folder>`
• <Live sign-in client, details in the attached file>
• <Database with <n> tables / migrations to review and run>
• <Other services>
• <Scheduled job: what and how often>

<If schedule-check:> Before real users, I'll check with you about:
• <the step>

<If anything was already requested:> Already asked for: <items, in a few words>.

Details in the attached before-you-build.md (Hosting request).
```

### 7. Tell the owner

Keep it under about 100 words, not counting the Slack message:

- It's ready to share, and the checks pass.
- What tech will set up, in one line.
- Anything to do before real users, such as the check with tech or moving off the JSON file.
- The Slack message to post.
- End with: "When tech says the repo is ready, tell me and I'll connect it."

### 8. When tech says the repo is ready

When the owner says the repo exists, do this:

1. Check git can reach it, with `git ls-remote <repo link>`. If it cannot, the owner may need write access, or to sign in to GitHub. Explain which, in plain words.
2. Set up the `origin` remote:
   - If `origin` already points at the project repo, leave it.
   - If `origin` points at the template, rename it to `template`, turn off pushing to it with `git remote set-url --push template DISABLED`, then add the project repo as `origin`.
   - If `origin` points anywhere else, such as a personal copy, tell the owner where it points, and ask before changing it. If they agree, rename it to `old-origin`, then add the project repo as `origin`.
   - If there is no `origin`, add the project repo as `origin`.
3. Commit anything not yet saved. Then push with `git push -u origin HEAD:main`. If the push is rejected because the repo already has commits, such as a README tech added, stop. Tell the owner, and ask tech to empty the repo or say how to combine them. Never force-push.
4. Tell the owner it's pushed, and that tech will connect hosting and add the settings. If the template says how live sign-in is switched on, such as a setting in the hosting project, say that tech sets it there. Never ask the owner to paste secrets into the chat.

## Boundaries

- Never set up repos, hosting, web addresses, sign-in clients, databases or AI keys yourself, even if a tool would let you.
- Never write, ask for or handle secrets, keys or passwords.
- Never push to the template, never force-push, and never deploy.
- Never say anything is approved by tech, or that tech has agreed to anything, unless the outcome section of `before-you-build.md` says so. A request is not an approval.
- Never build features. Fix only setup problems and the template's database rules.
- Never edit the shared packages under `packages/`.
- Follow the template's rules over this skill's wording wherever they differ.
