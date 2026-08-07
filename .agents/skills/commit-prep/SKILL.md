---
name: commit-prep
description: Prepare a comprehensive conventional commit message for all recent changes, checking untracked files and summarizing backend, frontend, and tooling updates.
---

# Commit Preparation Workflow

When preparing to commit changes, follow this step-by-step procedure:

1. **Inspect Repository State**:
   - Run `git status` to identify all modified, new (untracked), and deleted files.
   - Verify untracked files to ensure intentional inclusions are staged and temporary/unwanted files are ignored (`.gitignore`).
2. **Review Diffs**:
   - Use `git diff --cached` for staged changes, and `git diff` for unstaged changes.
   - Inspect the content of diffs across controllers, models, components, services, and configs.
3. **Categorize Changes**:
   - **Backend**: Models, Migrations, Controllers, Services, API routes.
   - **Frontend**: Components, Views, CSS/Styling, State management, Hooks.
   - **Tooling & Docs**: Config files, dependencies (`package.json`), documentation, build scripts.
4. **Draft Conventional Commit**:
   - Format subject using Conventional Commits (e.g., `feat(auth): add email verification workflow`).
   - Include a clear, high-level summary followed by a detailed bulleted breakdown of specific enhancements and fixes.
5. **Present to User**:
   - Present the final drafted commit message to the user for review before executing `git commit`.
