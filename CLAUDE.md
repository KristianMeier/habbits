# Team rules for Habbits

- One issue = one short-lived branch (`feat/12-short-name`) = one small PR. Never push to `main`.
- Code, UI text, commits and PRs are in English. Commits follow Conventional Commits.
- Before pushing: `npm run lint && npm run typecheck && npm test && npm run build`.
- Pure logic lives in `src/*.ts` with tests. Components stay thin.
- Days are local `YYYY-MM-DD` strings from `dayKey()`. Never use `toISOString()` for days.
- Derive values (streak, XP) from `doneOn`; do not store them. Old saved data must keep loading.
- No new runtime dependencies without agreement in the issue.
- The author does not review their own PR: a separate agent with a fresh context does.
- Blocked or behind? Merge `origin/main` into the branch. Never force-push, and never weaken a test to get green.
