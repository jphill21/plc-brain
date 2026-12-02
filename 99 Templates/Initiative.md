---
type: initiative
status: active
lead:
owner:
next_action:
next_action_due:
tags: [initiative]
---
# {{title}}

## What it is
The program or effort, in two or three lines.

## Who's involved
| Company | Role in this initiative |
|---|---|
| | |

```dataview
TABLE WITHOUT ID file.link AS Company, relationship AS Relationship, stage AS Stage, capabilities AS Capabilities
FROM "10 Companies"
WHERE type = "company" AND contains(initiatives, this.file.link)
```

## Workstreams
-

## Contracts across the initiative
```dataview
TABLE WITHOUT ID file.link AS Contract, company AS Company, parties AS Parties, status AS Status
FROM "10 Companies"
WHERE type = "contract" AND (contains(initiatives, this.file.link) OR contains(parties, this.lead))
```

## Open questions
-

## Log
