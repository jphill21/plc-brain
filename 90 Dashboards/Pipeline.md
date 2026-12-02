# Pipeline

Every company, grouped by relationship. Edit a company's frontmatter to move it;
this page updates itself.

## Clients
```dataview
TABLE WITHOUT ID file.link AS Company, stage AS Stage, next_action AS "Next action", next_action_due AS Due, last_touch AS "Last touch"
FROM "10 Companies"
WHERE type = "company" AND relationship = "client"
SORT next_action_due ASC
```

## Prospects
```dataview
TABLE WITHOUT ID file.link AS Company, stage AS Stage, next_action AS "Next action", next_action_due AS Due, last_touch AS "Last touch"
FROM "10 Companies"
WHERE type = "company" AND relationship = "prospect"
SORT next_action_due ASC
```

## Partners
```dataview
TABLE WITHOUT ID file.link AS Company, partner_role AS Role, stage AS Stage, next_action AS "Next action", next_action_due AS Due, last_touch AS "Last touch"
FROM "10 Companies"
WHERE type = "company" AND relationship = "partner"
SORT next_action_due ASC
```

## Our ventures & affiliates
```dataview
TABLE WITHOUT ID file.link AS Company, relationship AS Relationship, stage AS Stage, next_action AS "Next action"
FROM "10 Companies"
WHERE type = "company" AND (relationship = "internal" OR relationship = "affiliate")
```

## Needs classifying
```dataview
TABLE WITHOUT ID file.link AS Company, relationship AS Relationship, stage AS Stage
FROM "10 Companies"
WHERE type = "company" AND (relationship = "TBD" OR stage = "TBD")
```
