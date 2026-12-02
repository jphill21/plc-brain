# Follow-ups

The "don't drop the ball" page. Check it every morning.

## Overdue or due this week
```dataview
TABLE WITHOUT ID file.link AS Company, next_action AS "Next action", next_action_due AS Due
FROM "10 Companies"
WHERE type = "company" AND next_action_due AND next_action_due <= date(today) + dur(7 days)
SORT next_action_due ASC
```

## No next action set
Live relationships with nothing scheduled.
```dataview
TABLE WITHOUT ID file.link AS Company, relationship AS Relationship, stage AS Stage
FROM "10 Companies"
WHERE type = "company" AND !next_action AND !contains(list("completed", "closed-lost", "paused"), stage)
```

## Gone quiet (no touch in 14+ days)
```dataview
TABLE WITHOUT ID file.link AS Company, stage AS Stage, last_touch AS "Last touch"
FROM "10 Companies"
WHERE type = "company"
  AND (!last_touch OR last_touch < date(today) - dur(14 days))
  AND !contains(list("completed", "closed-lost", "paused"), stage)
SORT last_touch ASC
```

## Contracts waiting on a signature
```dataview
TABLE WITHOUT ID file.link AS Contract, company AS Company, status AS Status
FROM "10 Companies"
WHERE type = "contract" AND contains(list("draft", "sent"), status)
```

## Research waiting on us
Delivered but not yet reviewed or applied to the client.
```dataview
TABLE WITHOUT ID file.link AS Research, company AS Client, provider AS From, status AS Status
FROM "10 Companies"
WHERE type = "research" AND contains(list("received", "reviewed"), status)
SORT date ASC
```

## Open action items
```dataview
TASK
FROM "30 Meetings" OR "10 Companies"
WHERE !completed
GROUP BY file.link
```
