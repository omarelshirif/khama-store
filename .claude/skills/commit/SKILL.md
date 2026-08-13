---
name: commit
description: Create a well-formatted conventional commit for the KHAMA storefront (Django backend + Next.js frontend). Requires git.
user-invocable: true
argument-hint: [commit type or description]
allowed-tools: Bash
---

Create a git commit following the conventional commits specification. This repo (`D:\Projects\khama-store`) holds both `backend/` (Django) and `frontend/` (Next.js) — scope the commit to whichever side actually changed.

## Commit types
- `feat`: new feature
- `fix`: bug fix
- `refactor`: code refactoring
- `test`: adding/adjusting tests
- `docs`: documentation
- `style`: formatting (no code change)
- `perf`: performance improvement
- `chore`: maintenance tasks

## Process

1. Run `git status` to see changes.
2. Run `git diff --staged` to review — double-check nothing under `backend/venv/`, `backend/db.sqlite3`, `backend/media/`, `backend/staticfiles/`, or `frontend/node_modules/`, `frontend/.next/` is accidentally staged (these should already be gitignored; if `git status` shows them as trackable, fix `.gitignore` before committing, don't just `git add` around it).
3. If nothing is staged, suggest specific files rather than `git add -A`.
4. Generate a commit message from the actual diff:
   - `type(scope): description`, good scopes here: `catalog`, `api`, `import`, `frontend`, `cart`, `contact`
   - Subject line under 72 characters, imperative mood
   - Body for non-trivial changes

## Examples

```bash
git commit -m "feat(catalog): add ProductVariant.is_on_sale property"
git commit -m "fix(frontend): capture form ref before await in ContactForm submit"
git commit -m "fix(frontend): remove root loading.tsx — breaks Turbopack hydration"
git commit -m "feat(import): make import_products idempotent on handle"
```

If argument provided: $ARGUMENTS
