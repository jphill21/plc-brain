---
type: person
companies: ["[[Phillips Land and Capital]]", "[[CoverMe]]", "[[CaseVue]]"]
role: 
email:
phone:
last_touch:
created_by: claude
tags: [person]
---
# Taylor Phillips

## Context
CoverMe and CaseVue contact (John David, 2026-11-09). Keep the two brands separate in anything sent to them.

## Meetings
```dataview
TABLE WITHOUT ID file.link AS Meeting, kind AS Kind
FROM "30 Meetings"
WHERE contains(attendees, this.file.link)
SORT date DESC
```

## Notes
