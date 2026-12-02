---
checklist: before-you-build
checklistVersion: 4
title: Desk booking
owner: Alex
stage: idea
path: B
usage: working_tool
storage: json-file
result: go-ahead
draft: false
scheduleCheck: []
flagged: []
unsure: []
unanswered: []
checkedOn: 2026-12-01
checkedBy: Claude
---

# Desk booking: Before You Build check

## Verdict

**go-ahead.** Go ahead and build. Post the heads-up in #tech-consults so tech knows what is coming. No reply is needed.

- **Why:** Nothing needs a check first: no PID, no data from tech-team systems.

## The plan in brief

A small desk booking page for the 6 people in our office. It runs on the office computer. People pick a desk for the next day.

## Data storage

**JSON file for now** (`json-file`). Six people on one computer, and bookings are easy to redo. Keep a `bookings` list with `id`, `skycastle_user_id`, `desk`, `date`, `created_at`, `updated_at` and `version`. Move to a proper database before it is hosted online.

## Context

- **Owner:** Alex
- **Build path:** B
- **Intended use:** working_tool
