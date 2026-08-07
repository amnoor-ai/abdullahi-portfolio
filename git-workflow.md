---
name: git-workflow
description: Guidelines for git commits, conventional commit formatting, atomic commit sizing, and AI branching rules.
---

# Git Workflow & Commit Standards

When Antigravity agents are tasked with working with git or committing code, they must adhere to standard professional practices to keep the repository history clean.

## 1. Conventional & Customer-Facing Commits
All commit messages must follow the Conventional Commits specification with customer-friendly descriptions:
- `feat:` for new features (written in clear, user-facing language for `/changelog`)
- `fix:` for bug fixes
- `refactor:` for internal code restructuring (omitted from public changelog)
- `style:` for formatting, missing semi-colons, UI tweaks, etc.
- `chore:` for updating dependencies, build scripts, etc. (omitted from public changelog)

*Example:* `feat(auth): add two-factor authentication via email`  
*Note:* Avoid raw technical filenames or internal symbols in commit subjects as post-commit hooks auto-derive entries for `changelog.json`.

## 2. Commit Sizing & Atomic Commits
- Agents must strive to make atomic, logical commits.
- Do not group massive, unrelated changes (e.g., fixing a UI bug and adding a new database table for a different feature) into a single "fixed things" commit.

## 3. Descriptive Bodies
- If the change is complex, the commit message should include a body explaining *why* the change was made, not just *what* changed.

## 4. AI Anti-Pattern Warning: The Monolithic Commit
- **Do not commit everything at the end:** As an AI, it is easy to work in multi-file bursts touching backend, frontend, and database migrations. Waiting until the end of a session creates a monolithic commit that violates the atomic rule.
- **Rule of Thumb:** Commit continuously. After completing backend/database changes, commit them. Then build the frontend, and commit that separately. Do not wait until the entire feature is 100% complete across the entire stack.

## 5. Execution Workflow
- When preparing commits, combine these guidelines with the `commit-prep` skill ([SKILL.md](file:///c:/Users/hp/Documents/GitHub/abdullahi-portfolio/.agents/skills/commit-prep/SKILL.md)) to inspect `git status`, categorize diffs, and present the draft for user approval.
