---
type: person
companies: ["[[Retrieve Medical]]"]
role: Chief Executive Officer, Retrieve Medical
email: 
phone: 
last_touch:
created_by: claude
tags: [person]
---
# Jerry Swon

## Context
CEO per retrievemedical.com.

## Meetings
```dataview
TABLE WITHOUT ID file.link AS Meeting, kind AS Kind
FROM "30 Meetings"
WHERE contains(attendees, this.file.link)
SORT date DESC
```

## Notes
