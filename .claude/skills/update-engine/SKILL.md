---
name: update-engine
description: Pull the latest brain-engine and install it into this brain (rules, skills, templates, dashboards, tools), without overwriting anything changed locally. Use for "update the engine", "pull engine updates", or when the weekly review shows a newer engine version.
---

# Update the engine

The engine lives in a sibling folder, `../brain-engine` (a clone of the
`brain-engine` repo). If it's missing, say so and stop.

1. `git -C ../brain-engine pull --ff-only`.
2. Dry run first:
   `python -I ../brain-engine/scripts/update.py . --dry-run`
3. Show the owner what would change: files added, updated, removed, and any
   **skipped because changed locally**. A locally changed engine file means
   someone improved it here: offer to `promote` it, or keep the local
   version, or overwrite it (`--force <path>`). Don't decide for them.
4. On approval, run it for real (same command without `--dry-run`).
5. Read the engine's `CHANGELOG.md` entries newer than the old version and
   summarize what's new in two or three lines.
6. Log it in today's daily note: `- HH:MM — engine updated vX → vY (summary)`.
7. Commit in this brain: `git add -A && git commit -m "Update engine to vY"`.
   Push only if the owner says so or the venture's `CLAUDE.md` says brains
   push automatically.
