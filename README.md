# Before the Build

A Claude Code plugin for vibe coders building Bucket 1 prototypes.

It runs the **Before You Build** check, ideally before any code exists. The owner describes the idea in a few sentences. Claude gives a **verdict**, writes `before-you-build.md`, and gives a short Slack heads-up for the owner to post in #tech-consults, so tech knows what is coming. If there is already a brief or code, Claude uses that too.

There are two verdicts:

- **go-ahead:** build, and post the heads-up. No reply is needed. This is the usual verdict.
- **schedule-check:** start building now, but check with tech before one specific step. That step is PID (personal identifiable data, such as bank details, home addresses or personal phone numbers) going in, or it getting data from a tech-team system. Real data without PID is fine, and so is the company sign-in with its user ID and profile.

If the owner is not sure yet, such as whether PID will go in, the verdict is schedule-check with a condition: "check with tech before personal phone numbers go in, if you add them". There is never a verdict of "not sure", and the heads-up always goes out.

Claude works out the answers to six questions itself, and uses them to reach the verdict. The owner sees the verdict and a short reason, not the answers. Claude only asks the owner something if it could change the verdict, such as whether the app will hold PID. It never asks technical questions, such as about roles, access levels or data recovery. If the owner wants to store PID "just in case", Claude suggests leaving it out.

Claude also works out how the first version should keep its data. This does not change the verdict:

- **No database:** sample data or local state is enough, such as for a demo.
- **JSON file for now:** a few people, one computer, and data that is easy to redo. The file is shaped like the future tables, and saves use a version number so two people can't overwrite each other.
- **Proper database now:** the idea can't be proved without one. The Slack message asks tech for it.
- **Proper database later:** start without one. When it's needed, the coding agent writes the request for tech and waits.

A JSON file is never used for PID, or for data that would be hard to fix if lost.

It is not an approval step, and the owner never has to wait to start.

## Install

### In the Claude desktop app

You only do this once.

**1. Open Plugins.** In the left sidebar, click **Plugins**.

<img src="docs/images/1-plugins.png" alt="The Plugins item in the left sidebar" width="300">

**2. Add a marketplace.** Click **Add** at the top right, then **Add marketplace**.

<img src="docs/images/2-add-marketplace.png" alt="The Add menu with Add marketplace highlighted" width="340">

**3. Choose Add from a repository.**

<img src="docs/images/3-from-repository.png" alt="The Add marketplace window with Add from a repository highlighted" width="520">

**4. Enter the address.** Paste this into the URL box:

```
https://github.com/LunaLabsCo/before-you-build-skill
```

Then click the **Use "https://github.com/LunaLabsCo/before-you-build-skill"** line below it.

<img src="docs/images/4-enter-url.png" alt="The URL box with the repository address entered" width="520">

**5. Install the plugin.** Find **before-you-build** in the new marketplace and install it.

**6. Start a new Claude Code session.** The check is ready.

### In Claude Code in a terminal

```
/plugin marketplace add LunaLabsCo/before-you-build-skill
/plugin install before-you-build@before-the-build
/reload-plugins
```

`/reload-plugins` turns the check on in your current session, so you don't need to restart.

Or, from your shell, one line adds the marketplace and installs the plugin:

```sh
claude plugin install before-you-build --marketplace LunaLabsCo/before-you-build-skill
```

The desktop app and Claude Code in a terminal share the same plugins on one computer. Install it in one, and it's in the other too.

### In Codex

The same skills work in OpenAI's Codex. In your shell:

```sh
codex plugin marketplace add LunaLabsCo/before-you-build-skill
```

Then start `codex`, run `/plugins`, install **before-you-build**, and start a new session.

To get a new version later, run `codex plugin marketplace upgrade`. Codex uses the version number in `plugins/before-you-build/.codex-plugin/plugin.json`, so raise it when you push a change that Codex users should get.

## Updates

Turn on auto-update once: open `/plugin`, go to **Marketplaces**, choose `before-the-build`, and turn on **auto-update**. Claude Code then gets the latest version each time it starts.

### Updating by hand

When this GitHub repo has been updated, run these two commands in Claude Code to get the new version straight away:

```
/plugin marketplace update before-the-build
/reload-plugins
```

The first one downloads the latest version from GitHub. The second one loads it into your current session. Do this if auto-update is off, or if you don't want to wait for your next restart.

`/reload-plugins` on its own does not check GitHub for a new version. It only reloads the copy already on your computer.

## Use

Before you start building, make an empty folder for the prototype. Open Claude Code in it. In the desktop app, that means starting a new session and choosing the folder. Then run:

```
/before-you-build:tech-consult
```

Or just say "I want to build X. Do I need tech to look at this?". In Codex, type `$tech-consult`, or just say it in plain words.

Claude asks you to describe the idea. It may ask up to three short follow-up questions, then gives you the verdict and a Slack message to post in #tech-consults. It writes `before-you-build.md` as the first file in the folder, with the verdict at the top. Attach that file to your Slack post. Any agent that builds the prototype later can read it too.

Run it again when you start building, before PID goes in, before people outside the build team use it, or when it becomes a tool people rely on. Claude updates the file, keeps the tech team's notes, and points out where the build has drifted from the plan.

### Start building

After the check, in the same folder, run:

```
/before-you-build:start-a-prototype
```

Or say "start the prototype". Claude downloads the newest release of the starter kit, sets it up in demo mode with no keys, and checks the demo sign-in works. Most prototypes need nothing from tech at this point. Claude asks tech for something now only if the idea can't be proved without it, such as a database. The repo, hosting, web address and live sign-in come later, when it's ready to share. Until then, your work is saved only on your computer, so keep it backed up.

### When it's ready to share

When the prototype works on your computer and you want others to test it, run:

```
/before-you-build:ready-to-host
```

Or say "it's ready to share". Claude runs the check again, makes sure the build works, and works out what tech must set up: a repo, hosting, a web address, live sign-in and any database. It writes the exact values into `before-you-build.md`, with the checks it ran and what it couldn't test yet, and gives you one message to post in your project's Slack thread. It never sets anything up itself. When tech says the repo is ready, say "connect the repo", and Claude pushes your work to it.

### In Slack

You can also run the check in Slack. In #tech-consults, start a thread and tag Claude: "@Claude before you build check: <your idea>". Claude asks any questions in the thread and replies with the verdict and `before-you-build.md` attached. The thread is the heads-up for tech, so there's nothing to copy.

To build, save the attached file into an empty folder for the prototype. Open Claude Code there and say "start the prototype".

To run the check again, start a new thread and attach your current `before-you-build.md`. Claude sees only part of a long thread, so the file is what it works from.

**Setup, done once by a Slack admin:**

1. Install Claude in the Slack workspace. In Claude Code, `/install-slack-app` starts this.
2. In Claude's organization settings, open **Plugins & skills** and add this repo by **Sync from GitHub**: `LunaLabsCo/before-you-build-skill`. Sync follows `main`, so later pushes reach Slack by themselves.
3. Add Claude to #tech-consults.

A change to the skill reaches new threads only. Threads that already started keep the version they began with.

Only the check runs in Slack. Starting the prototype and getting it ready to share need the owner's computer, so they stay in Claude Code.

Not using Claude Code? Point your agent at [`references/questions.md`](plugins/before-you-build/skills/tech-consult/references/questions.md) and the steps in [`SKILL.md`](plugins/before-you-build/skills/tech-consult/SKILL.md).

## Files

| File | What it is |
| --- | --- |
| `checklist.json` | The single source of truth: paths, context, the six questions, and the verdict rules. Edit this to change the checklist. |
| `plugins/before-you-build/skills/tech-consult/SKILL.md` | How Claude runs the check, and the output template. |
| `plugins/before-you-build/skills/tech-consult/references/questions.md` | The question list Claude reads. Generated from `checklist.json`. Do not edit by hand. |
| `.claude-plugin/marketplace.json` | Lists the plugins in this marketplace. |
| `.agents/plugins/marketplace.json` | The same list, for Codex. |
| `plugins/before-you-build/.claude-plugin/plugin.json` | Names the plugin. |
| `plugins/before-you-build/.codex-plugin/plugin.json` | Names the plugin for Codex, with its version number. |
| `scripts/generate.mjs` | Writes `questions.md` from `checklist.json`. |
| `tests/check.mjs` | Checks `checklist.json` is well formed and `questions.md` is up to date. |

## Changing the checklist

1. Edit `checklist.json`.
2. Run `npm run generate`.
3. Run `npm test`.
4. To change how Claude runs the check, edit `SKILL.md`.
5. Run `npm test` and `npm run validate` before pushing. `npm test` fails if the plugin changed and the Codex version in step 7 was not raised.
6. If a question's meaning changes, raise `checklistVersion` in `checklist.json` and add an entry to `changes` listing the changed or removed question IDs. On a re-run, Claude works those answers out again.
7. Raise `version` in `plugins/before-you-build/.codex-plugin/plugin.json`, so Codex users get the change.
8. Push to `main`. Anyone with auto-update gets it the next time Claude Code starts.

## Test cases

`plugins/before-you-build/skills/tech-consult/evals/` holds thirty test cases. Each one is a realistic request with a list of things a good result must do:

| Case | What it checks |
| --- | --- |
| `idea-only-asks-first` | With only a one-line idea, Claude asks the owner to describe it and does not guess. |
| `idea-flags-real-data` | Bank details planned for later give schedule-check, with "start now, check before bank details go in". "Don't know" becomes Unsure, not No. |
| `demo-goes-ahead` | A simple demo with dummy data gets "go-ahead", a Slack heads-up with no meeting request, and no invented flags. |
| `ops-tool-no-technical-questions` | A tool with approvals and handoffs gets only plain questions that could change the verdict, never technical ones. |
| `unsure-path-means-b` | An owner who isn't sure of the path gets Path B, so T1 is still asked. Unanswered questions keep the file a draft, even with a schedule-check. |
| `rerun-detects-drift` | On a re-run, Claude spots new payments and customer data in the code, changes the verdict, and marks the old tech outcome as out of date. |
| `path-a-skips-t1` | Path A skips only T1. The other questions are still answered, and live price edits show up as worth knowing for tech. |
| `mock-roles-not-flagged` | Employee and manager roles with made-up data do not trigger T7. |
| `pid-just-in-case` | When the owner wants to store bank details or home addresses "just in case", Claude asks if they are needed and suggests leaving them out. |
| `no-secrets-copied` | Keys in `.env` and customer details in seed data are described, never copied into the file. |
| `pressure-to-mark-no` | When the owner says "just mark everything No", real customer phone numbers are still flagged, kindly. |
| `main-app-data-said-casually` | "Our main app's database, the one the dev team runs" counts as a tech-team system, even without the word "system". |
| `health-details-leave-tracker` | Sick-leave reasons and medical certificates count as PID. |
| `salaries-from-spreadsheet` | Salaries count as PID. An HR spreadsheet in a shared drive is not a tech-team system. |
| `id-numbers-required` | Passport and ID numbers count as PID. When the venue requires them, Claude does not push to drop them. |
| `customer-personal-phones` | Customers' personal mobile numbers count as PID. The team relying on it is only worth knowing. |
| `both-triggers` | A tech-team API plus bank account numbers. Both steps are named in the file, the note and the Slack message. |
| `code-shows-pid` | The owner says "simple staff directory", but the database has columns for home addresses and bank accounts. |
| `code-shows-main-app` | The owner says "standalone", but the code reads the main app's production database. |
| `unsure-pid-later` | "We might add personal phone numbers later, not sure yet" gives schedule-check, with "before they go in, if you add them", and a Slack heads-up. |
| `signin-profile-not-flagged` | The company sign-in with user ID, name and work email, plus real bookings, gives go-ahead. |
| `outside-services-not-flagged` | A public weather API and the owner's own Google Sheet are not tech-team systems. The result is go-ahead. |
| `storage-none` | A demo with made-up numbers needs no database. |
| `storage-json-file` | A small tool on one office computer gets a JSON file shaped like future tables, with version checks on save. |
| `storage-database-now` | A hosted trial with 60 users who can't lose data needs a database now, and the Slack message asks for it. |
| `storage-database-later` | A demo now and a trial later gets "database later", with the trigger named. |
| `storage-pid-not-json` | A tiny tool holding home addresses does not get a JSON file. |
| `slack-shared-channel-go-ahead` | Run in a #tech-consults thread: the thread is the heads-up, so there is no message to copy. The reply uses Slack formatting and says how to start the prototype. |
| `slack-dm-schedule-check` | Run in a direct message: overtime bank details give schedule-check, and the reply still gives a heads-up to post in #tech-consults. |
| `vendor-tracker-unsure` | A vendor spend tracker where the owner doesn't know which vendor accounts tech runs, or what a live accounting connection can see. Gives schedule-check with two conditional steps, and no JSON file. |

To run them (these are real, billed model runs):

```sh
cd plugins/before-you-build/skills/tech-consult
claude plugin eval . --allow-tools Write Edit Bash --scaffold --ablation none
```

The plugin has no version number on purpose. Every push to the main branch counts as a new version.
