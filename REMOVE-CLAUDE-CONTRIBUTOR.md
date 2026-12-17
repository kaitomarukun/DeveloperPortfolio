# Removing Claude from the GitHub contributors list

GitHub lists someone as a contributor when a commit carries a trailer like:

```
Co-Authored-By: Claude <noreply@anthropic.com>
```

Removing it means rewriting the commits that contain it. This guide is written so the current history stays safe until you choose to do it. **Nothing here runs automatically.**

## 1. Stop it happening again (safe, no history changes)

Add this to `.claude/settings.json` in the repo (or `~/.claude/settings.json` for every repo):

```json
{
  "includeCoAuthoredBy": false
}
```

Newer Claude Code versions may use `"attribution": { "commit": "", "pr": "" }` instead. Check the Claude Code settings docs if the first form has no effect.

You can also tell Claude "no Co-Authored-By lines" in `CLAUDE.md`.

## 2. Find the affected commits (read-only)

```bash
git log --format='%h %s' --grep='Co-Authored-By: Claude'
git shortlog -sne HEAD
```

## 3. Rewrite history (only when you decide to)

Rewriting changes every commit hash from the first affected commit onward. It is fine for a solo repo. Anyone with a clone or fork will need to re-clone.

### 3a. Make a backup first (this is what keeps the current commits safe)

```bash
git fetch origin
git branch backup-before-rewrite        # local backup
git push origin backup-before-rewrite   # optional remote backup
git status                              # must be clean
```

If anything goes wrong, restore with:

```bash
git reset --hard backup-before-rewrite
```

### 3b. Strip the trailer

Option A: `git filter-repo` (recommended, `pip install git-filter-repo`):

```bash
git filter-repo --message-callback '
import re
return re.sub(rb"\n*Co-Authored-By: Claude[^\n]*", b"", message, flags=re.I) + b"\n"
' --force
git remote add origin https://github.com/kaitomarukun/DeveloperPortfolio.git   # filter-repo removes remotes
```

Option B: plain git, no extra tools:

```bash
git filter-branch -f --msg-filter "sed '/^Co-Authored-By: Claude/Id'" -- --all
```

### 3c. Verify before pushing

```bash
git log --format='%h %s' --grep='Co-Authored-By: Claude'   # should print nothing
git diff backup-before-rewrite HEAD --stat                  # should print nothing (file contents identical)
git shortlog -sne HEAD                                      # only you
```

The `git diff` check proves that no file content changed, only commit messages.

### 3d. Push

```bash
git push --force-with-lease origin main
```

`--force-with-lease` refuses to overwrite commits you haven't seen. Do not use plain `--force`.

## 4. After pushing

- The GitHub contributors list can take up to a day to refresh.
- If Claude still appears, the old commits may be cached. Check the repo's Insights → Contributors page again later.
- Once you're happy, delete the backup: `git branch -D backup-before-rewrite` and `git push origin --delete backup-before-rewrite`.
