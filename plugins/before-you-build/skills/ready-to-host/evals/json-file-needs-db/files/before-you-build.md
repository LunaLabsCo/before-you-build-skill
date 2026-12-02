---
checklist: before-you-build
checklistVersion: 4
title: Desk booking
owner: Alex
stage: building
path: B
usage: trial
storage: json-file
result: go-ahead
draft: false
scheduleCheck: []
flagged: []
unsure: []
unanswered: []
checkedOn: 2026-11-20
checkedBy: Claude
---

# Desk booking: Before You Build check

## Verdict

**go-ahead.** Go ahead and build. Post the heads-up in #tech-consults so tech knows what is coming. No reply is needed.

- **Why:** Nothing needs a check first: no PID, no data from tech-team systems.

## The plan in brief

A desk booking page for the office. People sign in and pick a desk for the next day.

## Data storage

**JSON file for now** (`json-file`). A few people on one computer for now. Keep a `bookings` list with `id`, `skycastle_user_id`, `desk`, `date`, `created_at`, `updated_at` and `version`. Move to a proper database before it is hosted online.

## Context

- **Owner:** Alex
- **Build path:** B
- **Intended use:** Trial
