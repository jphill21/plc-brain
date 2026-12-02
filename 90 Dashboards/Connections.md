# Connections

Where our companies overlap: shared people, shared buyers, shared data.
Ideas start as `idea`; promote them as they become real.

```dataview
TABLE WITHOUT ID file.link AS Connection, status AS Status, companies AS Companies
FROM "40 Connections"
SORT status ASC
```

## People who span more than one company
```dataview
TABLE WITHOUT ID file.link AS Person, companies AS Companies
FROM "20 People"
WHERE length(companies) > 1
```
