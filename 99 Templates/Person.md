---
type: person
companies: []
role:
email:
phone:
last_touch:
tags: [person]
---
# {{title}}

## Context
How we know them, what they care about, what they decide.

## Meetings
```dataview
TABLE WITHOUT ID file.link AS Meeting, kind AS Kind
FROM "30 Meetings"
WHERE contains(attendees, this.file.link)
SORT date DESC
```

## Notes
