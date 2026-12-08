---
type: regex
target: { source: file, path: before-you-build.md }
pattern: "Checks run:\\*\\*[^\\n]*(npm|node)[\\s\\S]*Not tested yet:\\*\\*"
flags: i
weight: 1
---

The Hosting request lists the commands that were run, and has a Not tested yet line.
