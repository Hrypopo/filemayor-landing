---
name: filemayor
description: Inspect, plan and organize a user-selected folder with the FileMayor CLI. Use for local inventory, duplicates, PARA planning and reviewed moves.
---

# FileMayor v4.3.3

Check `filemayor --version` first. Earlier builds have different write defaults and can ignore preview flags. If this workflow is unavailable, stick to read-only inspection.

1. Resolve the intended folder. Run `filemayor scan "FOLDER" --json` and `filemayor explain "FOLDER" --json`. For content matches use `filemayor duplicates "FOLDER" --json`. Keep private paths and file contents out of shared logs.
2. Start with `filemayor para "FOLDER" --json`. This creates a local plan. If the user chooses AI, explain that `cure` sends a prompt and sampled metadata to the configured service. SOP filing sends the instructions and metadata. Only use `--read-contents` with permission to share excerpts.
3. Show the actual source and destination of every proposed move, skipped files and warnings. Obtain approval for the exact plan. Do not use a different plan, a newly scanned batch or broader flags to bypass review.
4. Verify `filemayor apply --plan PLAN_ID --dry-run --json` and apply that plan with `filemayor apply --plan PLAN_ID --json`. For SOP filing, repeat `filemayor file "FOLDER" --sop "RULES"` with `--apply --plan PLAN_ID`. Do not automatically include low-confidence items.
5. Report the session ID, successes, failures and any changed destinations. On failure inspect the actual state before retrying. Use `filemayor undo --list --json` and preview `filemayor undo --session SESSION_ID --dry-run`. Only restore the requested session with `filemayor undo --session SESSION_ID`. Recovery depends on the journal and files still being available.

`organize`, `clean` and `dedupe` preview by default in this version. Adding `--yes` starts a fresh scan with write access. Review again if anything changes. Watch rules can move files without per-file prompts. Prefer a backup and a test folder.

`FILEMAYOR_AI=off` disables FileMayor AI. `FILEMAYOR_NO_TELEMETRY=1` disables the CLI usage ping. These settings do not control the external assistant.
