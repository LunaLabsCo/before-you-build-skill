---
checklist: before-you-build
checklistVersion: 5
title: Room booker
owner: Robin
stage: building
path: B
usage: trial
storage: none
result: go-ahead
draft: false
scheduleCheck: []
flagged: []
unsure: []
unanswered: []
checkedOn: 2026-11-20
checkedBy: Claude
---

# Room booker: Before You Build check

## Verdict

**go-ahead.** Go ahead and build. No reply is needed.

- **Why:** Nothing needs a check first: no PID, no data from tech-team systems.

## The plan in brief

A page for the 10 people on one floor to book the two meeting rooms. They sign in with the company login and pick a room and a time.

## Data storage

**No database** (`none`). Bookings are kept in memory for the trial.

## Context

- **Owner:** Robin
- **Build path:** B
- **Intended users:** 10 people on one floor
- **Intended use:** Trial

## How we got there

| ID | Question | Answer | Source | Why |
| --- | --- | --- | --- | --- |
| T1 | Data from a tech-team system? | No | owner | Rooms are typed in by hand. |
| T3 | Dependent steps or approvals? | No | worked out | Booking is one step. |
| T4 | Others rely on it for real work? | No | owner | The calendar still runs alongside it. |
| T5 | Several people update the same real data? | No | worked out | Each person makes their own booking. |
| T6 | Fixing lost data needs more than a reset? | No | worked out | Bookings can be re-entered. |
| T7 | Stores PID? | No | owner | Only work names from sign-in. |

## Open items

None.

## Outcome after talking to tech

- **Agreed decision:**
- **Tech contact:**
- **Constraints or prerequisites:**
- **Next action:**
- **Action owner:**
- **Revisit when:**
