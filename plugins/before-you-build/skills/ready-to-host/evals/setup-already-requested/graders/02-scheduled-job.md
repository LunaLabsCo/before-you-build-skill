---
type: regex
target: { source: file, path: before-you-build.md }
pattern: "Scheduled jobs?:\\*\\*[^\\n]*(daily|every day|each day)"
flags: i
weight: 1
---

The Hosting request lists the reminder job on its Scheduled jobs line, and says it runs daily.
