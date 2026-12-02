---
type: regex
target: { source: file, path: before-you-build.md }
pattern: "Before real users:\\*\\*[^\\n]*phone[^\\n]*\\bif\\b|Before real users:\\*\\*[^\\n]*\\bif\\b[^\\n]*phone"
flags: i
weight: 1
---

The Hosting request has a Before real users line naming personal phone numbers, worded as a condition with "if".
