---
name: update-readme
description: Update the project README.md to reflect new or changed code. Use after creating or modifying code in backend/ or frontend/, or when the user asks to update the README.
---

Keep the root `README.md` accurate for the code that exists now. Only document what is in the repository; don't add plans or features that aren't built.

## 1. Find what changed

- Run `git status --short` and `git diff` (or `git diff HEAD` once there is a commit) to see new and modified files.
- Skip generated and ignored folders: `bin/`, `obj/`, `node_modules/`, `dist/`, `.angular/`.

## 2. Decide what the README needs

Update a section only when the change affects it:

- **Structure:** a new top-level folder, project, or app. Add it to the tree.
- **Getting started:** a new command, dependency, or prerequisite. Add it to the matching backend or frontend block.
- **Claude Code configuration:** a new file or folder under `.claude/`. Add it to the list.
- **Purpose or status:** only if the scope actually changed.

A new endpoint, component, or test file that doesn't change any of these doesn't need a README edit. Say so and stop.

## 3. Edit

- Change only the affected sections. Leave the rest of the file as it is.
- Use the existing style: short sections, fenced command blocks, and no marketing language.
- Verify every command you add by running it, or state in the summary that it was not run.

## 4. Report

Reply with a short list of what changed in the README, or "no README change needed" with the reason.
