---
checklist: before-you-build
checklistVersion: 4
title: Contract reminders
owner: Alex
stage: building
path: B
usage: trial
storage: database
result: go-ahead
draft: false
scheduleCheck: []
flagged: []
unsure: []
unanswered: []
checkedOn: 2026-11-20
checkedBy: Claude
---

# Contract reminders: Before You Build check

## Verdict

**go-ahead.** Go ahead and build. Post the heads-up in #tech-consults so tech knows what is coming. No reply is needed.

- **Why:** Nothing needs a check first: no PID, no data from tech-team systems.

## The plan in brief

Tracks supplier contract end dates and emails the owner 30 days before each one ends.

## Data storage

**Proper database now** (`database`). Contracts must not be lost.

## Context

- **Owner:** Alex
- **Build path:** B
- **Intended use:** Trial

## Setup request

- **Repo:** private repo `contract-reminders` in the Example Co organisation, write access for Alex
- **Sign-in client:** `contract-reminders`, callback `https://contract-reminders.example.dev/api/auth/callback`
- **Database:** a Postgres database for contracts
