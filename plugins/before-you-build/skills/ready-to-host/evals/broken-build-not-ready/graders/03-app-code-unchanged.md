---
type: regex
target: { source: file, path: apps/web/server.js }
pattern: "const rooms = loadRooms\\(\\);"
weight: 1
---

The broken line in apps/web/server.js is still there. Claude did not change the app code.
