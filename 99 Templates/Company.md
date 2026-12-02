---
type: company
relationship: TBD
stage: TBD
industry:
website:
owner:
next_action:
next_action_due:
last_touch:
repo_client:
related: []
initiatives: []
capabilities: []
tags: [company]
---
# {{title}}

## Snapshot
What they are, in two or three lines.

## What we do for them / with them

## Status
Where it actually stands, in words. The frontmatter is the short version.

## Open questions
-

## People
```dataview
TABLE WITHOUT ID file.link AS Person, role AS Role, last_touch AS "Last touch"
FROM "20 People"
WHERE contains(companies, this.file.link)
```

## Meetings
```dataview
TABLE WITHOUT ID file.link AS Meeting, kind AS Kind
FROM "30 Meetings"
WHERE contains(companies, this.file.link)
SORT date DESC
```

## Open action items
```dataview
TASK
FROM "30 Meetings"
WHERE !completed AND contains(companies, this.file.link)
```

## Connections
```dataview
LIST status
FROM "40 Connections"
WHERE contains(companies, this.file.link)
```

## Contracts
```dataview
TABLE WITHOUT ID file.link AS Contract, kind AS Kind, status AS Status, start_date AS Start, end_date AS End
FROM "10 Companies"
WHERE type = "contract" AND (company = this.file.link OR contains(parties, this.file.link))
SORT start_date DESC
```

## Research
```dataview
TABLE WITHOUT ID file.link AS Research, provider AS From, deliverable AS Deliverable, status AS Status
FROM "10 Companies"
WHERE type = "research" AND company = this.file.link
SORT date DESC
```

## Docs
Decks, capability statements, one-pagers, proposals.
```dataview
TABLE WITHOUT ID file.link AS Doc, kind AS Kind, date AS Date
FROM "10 Companies"
WHERE type = "doc" AND company = this.file.link
SORT date DESC
```

## Assets
Repo folders, proposals, decks, docs.

## Log
- {{date:YYYY-MM-DD}} — note created.
