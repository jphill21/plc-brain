# Contracts

## Active
```dataview
TABLE WITHOUT ID file.link AS Contract, company AS Company, kind AS Kind, start_date AS Start, end_date AS End, renewal AS Renewal, value AS Value
FROM "10 Companies"
WHERE type = "contract" AND contains(list("signed", "active"), status)
SORT end_date ASC
```

## Ending or renewing in the next 90 days
Notice periods bite before the end date, so check `notice_days`.
```dataview
TABLE WITHOUT ID file.link AS Contract, company AS Company, end_date AS End, renewal AS Renewal, notice_days AS "Notice (days)"
FROM "10 Companies"
WHERE type = "contract" AND end_date AND end_date <= date(today) + dur(90 days)
  AND !contains(list("expired", "terminated"), status)
SORT end_date ASC
```

## In progress (draft or sent)
```dataview
TABLE WITHOUT ID file.link AS Contract, company AS Company, kind AS Kind, status AS Status
FROM "10 Companies"
WHERE type = "contract" AND contains(list("draft", "sent"), status)
```

## Signed but no file attached
```dataview
LIST company
FROM "10 Companies"
WHERE type = "contract" AND contains(list("signed", "active"), status) AND !file
```

## Clients with no contract on file
```dataview
LIST
FROM "10 Companies"
WHERE type = "company" AND relationship = "client"
  AND length(filter(file.inlinks, (l) => contains(meta(l).path, "/Contracts/"))) = 0
```
