# trip-site

A static page about one trip: `index.html` (page, style and scripts), `itinerary.json` (the days, fetched by the page), `comments.js` (the comments the author has approved) and `photos-test.txt` (a 60 MB test download).

This repo is public, and GitHub Pages publishes `main`: every file, but for names that start with a dot or an underscore and what `_config.yml` excludes. A new file that is not part of the site goes on that list. Anyone can still read the whole repo on GitHub, so put nothing private in a file, a commit or a pull request, and keep the number of files small. This is the only `AGENTS.md`; it covers the folders too.

## CI

`scripts/ci.sh` is the one entry (`--help` has the usage). Turn the pre-push hook on once per clone: `git config core.hooksPath .githooks`. It scans every pushed commit for secrets, then asks the CI queue for the fast tier. Never push with `--no-verify`.

| Tier | Command | When |
|---|---|---|
| fast | `bash scripts/ci.sh --ask --fast` | every push; the hook asks for it |
| medium | `bash scripts/ci.sh --ask --medium --report` | before a pull request merges into `staging` |
| full | `bash scripts/ci.sh --ask --full --report` | only for a release into `main`, on `staging`'s head |

Commit first: `--ask` tests the committed HEAD, and may run in your tree, so change no file until it ends. All three tiers run the same checks today. A check whose inputs have not changed since its last pass is skipped.

| Check | What it proves |
|---|---|
| `secrets` | gitleaks finds no secret in any file, and there is no `.env` file |
| `js` | each `.js` file and each script in `index.html` parses; `comments.js`, the only one that is run, sets `window.COMMENTS` to a list, and each comment has `name`, `date` and `text` |
| `itinerary` | `itinerary.json` is JSON and has the fields that `index.html` reads, each of the right type; not that the plan makes sense |
| `links` | the files that `index.html` links to or loads are in the repo and get published, where the address is written out as plain text; other sites are not asked |

No check opens the page. After a change to `index.html`, look at it in a browser: `python3 -m http.server`.

- When `index.html` reads a new field, add it to the lists in `.bot-ci/site.mjs`.
- What a check runs and reads is in `.bot-ci/checks.json`, its time limit in `.bot-ci/contract.json`; the names in the two must match. A limit is at least 1.5 times the median measured time, and at least 60 seconds.
- `scripts/ci_engine.py`, `ci-secrets.sh`, `ci-push-secrets.sh` and `.colab-ci/` are copies, the same in each of the owner's repos. So are `ci.sh`, but for its usage comment, and `.githooks/pre-push`, but for its `not_docs=` line. Don't edit them here: change the source, then copy.
- Work goes to a branch and a pull request into `staging`. `main` takes no push: it gets a pull request from `staging`, and that publishes the site.
- Add no GitHub Actions workflow. Never loosen a check or a limit to get a pass.

The owner's rules, word for word:

- 2026-12-13: "CI 不要全部重新跑，很蠢; 都要有 staging, let's make the full-project-run CI limited to main branch only"
- 2026-12-14: "the full CI only preserve to go to main, all the other CI will only limit to Tiered CI and incremental path-based CI, think about fast CI, medium CI; full CI only for push to main"

A change is docs-only when this prints nothing: `git -c core.quotePath=false diff --no-renames --name-only origin/staging...HEAD | awk '!/\.md$/'`. The `not_docs=` line of `.githooks/pre-push` has the same filter: change the two together.
