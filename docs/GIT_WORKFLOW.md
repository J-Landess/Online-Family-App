# Git workflow – Composer vs comparator models

## Branch naming convention

Pattern:

```
experiment/slice-<N>/<model-slug>
```

| Slice | Baseline slug | Comparator slug                           |
| ----- | ------------- | ----------------------------------------- |
| 1     | `composer`    | `opus`                                    |
| 2     | `composer`    | `gpt-5_5` (GPT‑5.5 Medium)               |
| 3     | `composer`    | `gpt-5_5`                                 |
| 4     | `composer`    | `opus`                                    |
| 5     | `composer`    | `opus`                                    |

`composer` is always **Composer 2**.

## Spawn comparison pointers from integration `main`

```bash
git checkout main

BASE="$(git rev-parse HEAD)"

declare -a PAIRS=(
  "experiment/slice-1/opus:$BASE"
  "experiment/slice-1/composer:$BASE"
  "experiment/slice-2/composer:$BASE"
  "experiment/slice-2/gpt-5_5:$BASE"
  "experiment/slice-3/composer:$BASE"
  "experiment/slice-3/gpt-5_5:$BASE"
  "experiment/slice-4/opus:$BASE"
  "experiment/slice-4/composer:$BASE"
  "experiment/slice-5/opus:$BASE"
  "experiment/slice-5/composer:$BASE"
)

for entry in "${PAIRS[@]}"; do
  name="${entry%%:*}"
  sha="${entry##*:}"
  git branch -f "$name" "$sha"
done
```

`-f` (force) rewinds/recreates local tracking branches—a quick way to mint fresh experiment pointers after every merge-to-main milestone.

### Usage

Open two Agent chats, each on its branch, paste identical slice-specific prompt snippets from the rollout plan README table.

Never let two chats edit `main` simultaneously—keep changes on **`experiment/**`** until you merge deliberately.

### Promote winner

```bash
git checkout main
git merge --no-ff experiment/slice-2/composer -m 'merge(slice-2): composer transportation winner'
npm ci && npm run build
```

Repeat for each slice winner.

### Parallel safety rule

✅ Two branches + two chats working different trees.
❌ Two Agents both committing to `experiment/slice-2/composer` without coordination—pick one Agent per branch.
