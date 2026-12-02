# BD Research

Research produced by partners or by us, filed under the client it's for.
The flow is **requested → received → reviewed → applied**; the venture's
research process note (named in `CLAUDE.md`) has the details.

## In flight
```dataview
TABLE WITHOUT ID file.link AS Research, company AS Client, provider AS From, deliverable AS Deliverable, status AS Status, date AS Date
FROM "10 Companies"
WHERE type = "research" AND status != "applied" AND status != "discarded"
SORT date ASC
```

## Applied
```dataview
TABLE WITHOUT ID file.link AS Research, company AS Client, provider AS From, applied_to AS "Applied to"
FROM "10 Companies"
WHERE type = "research" AND status = "applied"
SORT date DESC
```

## By client
```dataview
TABLE WITHOUT ID rows.file.link AS Research
FROM "10 Companies"
WHERE type = "research"
GROUP BY company AS Client
```
