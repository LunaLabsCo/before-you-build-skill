# Before You Build: questions and rules

Generated from checklist.json. Do not edit by hand.

**Checklist version: 5.** Write this number in the output file.

## Build paths

- **A.** Path A: inside the main codebase. Only for approved builders. Works in the main codebase and database, so it always touches tech-maintained systems. The tech team accepts this risk and catches issues in code review, so T1 does not apply.
- **B.** Path B: outside the main codebase. Own code and own database. Uses the standard company sign-in and saves each user's sign-in ID. Runs on a company subdomain.

## Context to record

- **Title** (`title`): A short title for the prototype. Work it out from the idea. Do not ask.
- **Prototype owner** (`owner`): The person responsible. Use the name from the conversation. If there is none, run `git config user.name` and use that. If both are empty, leave it blank. Never ask.
- **Purpose** (`purpose`): What idea, problem, or workflow are you trying to test?
- **Build path** (`path`): Path A is inside the main codebase (approved builders only). Path B is outside it, and is the default. Use A only when the owner or a plan says it goes inside the main codebase. If they are not sure, or do not say, use B. Never ask. One of: `A` (Path A: inside the codebase), `B` (Path B: outside the codebase).
- **Intended users** (`users`): Who will use it, and roughly how many people?
- **Intended use** (`usage`): How will people use it during the prototype stage? One of: `demo` (Demo only), `trial` (Trial with users), `working_tool` (Working tool).
- **Data and systems** (`data`): Which data sources and systems will it use? Is the data dummy or real? It is fine to list unknowns.

## Questions

Answer each with Yes, No, or Unsure. Every Yes or Unsure needs a short explanation.

### T1. Does the prototype need data from a system maintained by the tech team?

- **Explain:** Which system, and what data?
- **Note:** The standard company sign-in, the user ID it gives, and the basic profile details it returns, such as name and work email, do not count.
- **Evidence:** Often clear from the idea or plan. Ask which company systems it will get data from. Do not ask about access levels, such as read-only or write. Tech works that out. If code exists, look for API calls, database connections, keys, or SDKs for tech-team systems.
- **If Yes, schedule a check with tech:** before it connects to that system.
- **Skip for Path A:** Path A works inside the main codebase. The tech team accepts this risk and reviews the code.

### T3. Does the workflow have dependent steps, approvals, or handoffs where failures or out-of-order actions could cause problems?

- **Explain:** Describe one example of what could go wrong.
- **Note:** A demo with made-up data counts as No, because nothing real can go wrong.
- **Evidence:** Work it out yourself. Do not ask the owner. Look at what they describe or build: approvals, handoffs, or steps that depend on each other. If code exists, look for status fields and multi-step flows. If you cannot tell, answer Unsure.

### T4. Will other people rely on the prototype, or on what it produces, to do real work?

- **Explain:** Who relies on it, and what work would be affected if it were down or wrong?
- **Note:** The owner using it for their own work counts as No, unless what it produces is used by others, such as payouts, reports, or customer replies. Trying it out during a trial counts as No while the old way still runs alongside it.
- **Evidence:** Ask the owner. Ask who else will depend on it. A plan or code cannot tell you this.

### T5. Will more than one person update the same real data?

- **Explain:** What real data would several people update?
- **Note:** Several people editing dummy data in a demo counts as No.
- **Evidence:** Work it out yourself. Do not ask the owner. Look at what they describe or build, such as several people working on the same real records. If code exists, shared tables and edit screens are a clue. If you cannot tell, answer Unsure.

### T6. If data were lost or changed by mistake, would fixing it take more than resetting the prototype?

- **Explain:** What would need to be restored or undone?
- **Evidence:** Work it out yourself. Do not ask the owner. Look at what they describe or build. If nobody relies on it, or the real data also lives somewhere else, a reset is usually fine. If you cannot tell, answer Unsure.

### T7. Will the prototype store or use PID (personal identifiable data), such as staff bank details?

- **Explain:** What PID is it, and where will it be stored?
- **Note:** PID means personal details that could harm someone if leaked, such as bank details, ID or passport numbers, salaries, home addresses, personal phone numbers, or health details. Real data without PID counts as No, such as product data, sales numbers, or work names. The company sign-in, its user ID, and the basic profile it returns, such as name and work email, count as No. Dummy or test data counts as No.
- **Evidence:** Ask the owner. Only the owner knows if PID will go in. Ask what personal details it will hold, and what the prototype needs each one for. Do not take "yes, just in case". If the purpose does not need it, suggest leaving it out or using something safer, such as the sign-in user ID, a link to the system that already holds it, or only the last 4 digits. If the owner agrees, answer No. Do not ask who can view or change what. Tech works that out. If code exists, the schema and seed data show what is stored.
- **If Yes, schedule a check with tech:** before PID goes in.

## Data storage

Work out how the first version should keep its data, and pick one option. Work it out yourself from the idea, the users and the intended use. Do not ask the owner. It does not change the verdict, but it tells the owner and their coding agent what to build, and tells tech whether a database is coming. Pick json-file only if T6 and T7 are both No. A file is easy to lose, and PID should never sit in one. If you cannot tell between two options, pick the later or lighter one, such as database-later over database.

### `none`: No database

- **When:** Nothing needs to be kept after a page reload, or shared between people. Sample data in the code, or the browser's own storage, is enough. This is usually a demo.
- **What to build:** Use sample data or local state. Leave saving data out.

### `json-file`: JSON file for now

- **When:** It needs to save data, but only a few people use it, they rarely change the same record at the same time, losing the data would only mean resetting it, and it runs on one computer or one server.
- **What to build:** Keep the data in a JSON file on the server, in one data module, so it can be swapped for a database later. Shape the file like the future tables: one list per table, with field names that match the future column names, including `id`, `skycastle_user_id` on records that belong to a user, `created_at`, `updated_at` and a `version` number. Use optimistic locking: each save sends the `version` it read, and the save fails if the record changed since, so the person reloads and tries again. Keep the data file out of git. Hosting such as Vercel cannot keep a file, so it needs a database before it is hosted.

### `database`: Proper database now

- **When:** The idea cannot be proved without one. For example, many people use it at the same time, it is hosted for a trial with real users, the data must not be lost, or it needs searches or links across many records.
- **What to build:** Ask tech for a database now. Until it is ready, build with sample data. Then use the template's server-side database helper, with any tables or migrations written as files for tech to review. Never set up a database yourself.

### `database-later`: Proper database later

- **When:** The first version works with no database or a JSON file, but the plan will need a proper one later, such as when it moves to a trial with real users or becomes a tool people rely on.
- **What to build:** Build the first version as no database or a JSON file. When it needs a database, write the owner a short request for tech: why it is needed now, what data will be stored, and the proposed tables. Wait for the database and its keys before connecting it. Never set up a database yourself.

## Result

Count only the questions that apply. A question is skipped only for Path A, and only when the owner or a plan confirms Path A. Path B, the default, skips nothing. Use the first rule that matches.

1. `schedule-check`: Any question with a schedule-check step (T1, T7) is Yes, Unsure or unanswered. Start building now. Check with tech before that step happens. If the answer is Unsure or unanswered, word the step as a condition, such as "before personal phone numbers go in, if you add them". Post the heads-up in the shared channel.
2. `go-ahead`: Anything else. Go ahead and build. Post the heads-up in the shared channel so tech knows what is coming. No reply is needed.

- Every other Yes or Unsure is a note for tech in the heads-up, not a reason to stop. Unsure means not known yet.
- The file is a draft while any applicable question is unanswered, any required context field is empty, or any Yes or Unsure answer has no explanation. The owner field is optional and never makes the file a draft.
- Work that does not depend on an open item can carry on, such as building the screens and the flow.
- Post the heads-up in the shared Slack channel: #tech-consults.
- There is no score, and no answer moves a prototype into Bucket 2 by itself.

## Changes by version

If an earlier before-you-build.md has an older checklist version, ask again every question listed for the versions after it. Its meaning changed, so the old answer may not fit.

- **Version 1.** Questions changed: none. First version.
- **Version 2.** Questions changed: T4, T6, T7. Questions removed: T2, T8. T2 (private real data) is merged into T7, and T7 now asks only about PID. Claude now works out T6. T4 now counts only other people relying on it. T8 (outside people, messages, payments, costs) is removed, because most apps are internal. The results are now schedule-check, incomplete, and go-ahead. Older results of consult, clarify, or proceed must be worked out again.
- **Version 3.** Questions changed: none. Adds data storage. Claude now works out whether the first version needs no database, a JSON file, a proper database now, or a proper database later. An earlier file has no storage line, so work it out on a re-run.
- **Version 4.** Questions changed: none. The incomplete result is removed. A T1 or T7 that is Unsure or unanswered now gives schedule-check, with the step worded as a condition. Other unanswered questions keep the file a draft but do not change the result. An older result of incomplete must be worked out again.
- **Version 5.** Questions changed: none. The undecided path is removed. Path B is now the default, and Path A is used only when the owner or a plan confirms it. An older file with path: undecided becomes B on a re-run, unless the owner now says Path A. No answers change, because undecided and B both answer every question.
