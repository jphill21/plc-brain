---
type: daily
date: {{date:YYYY-MM-DD}}
tags: [daily]
---
# {{date:YYYY-MM-DD}}

## Needs you
Decisions, approvals and proposed edits waiting on the owner.
- [ ] 

## Due today or overdue
```dataview
TABLE WITHOUT ID file.link AS Company, next_action AS "Next action", next_action_due AS Due
FROM "10 Companies"
WHERE type = "company" AND next_action_due AND next_action_due <= this.date
SORT next_action_due ASC
```

## Notes
Your own thoughts for the day.

## Activity log
What Claude and you changed today, one line each.
