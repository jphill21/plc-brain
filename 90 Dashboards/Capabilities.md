# Capabilities

Who can do what, across every company we track. Use it to answer "who do we
know that can…" and to spot companies that should be working together.

## By capability
```dataview
TABLE WITHOUT ID capability AS Capability, rows.file.link AS Companies
FROM "10 Companies"
WHERE type = "company" AND capabilities
FLATTEN capabilities AS capability
GROUP BY capability
SORT capability ASC
```

## Initiatives
```dataview
TABLE WITHOUT ID file.link AS Initiative, status AS Status, lead AS Lead, next_action AS "Next action"
FROM "15 Initiatives"
WHERE type = "initiative"
```
