# Release Process

Releases of `@gvdp/mutator-bot` are managed by [release-plan](https://github.com/release-plan/release-plan). Nobody runs a release command locally.

## How it works

1. Every change reaches `main` through a squash-merged PR with one of the labels below. release-plan reads the labels to pick the version bump and to group the changelog. It finds the PR through the `(#N)` suffix of the squash commit, so commits pushed directly to `main` never show up in a release.
2. On every push to `main` (and whenever a label of a merged PR changes), `.github/workflows/plan-release.yml` opens or updates a PR called **Prepare Release** on the `release-preview` branch. It contains the version bump in `@gvdp/mutator-bot/package.json`, the new `CHANGELOG.md` entry and a `.release-plan.json` file.
3. When you want to ship, merge the Prepare Release PR. `./deploy.sh` does this for you: from a clean `main` it pulls, finds the open PR from `release-preview`, asks for confirmation and squash-merges it.
4. That merge changes `.release-plan.json`, so `.github/workflows/publish.yml` runs `release-plan publish`. It builds the package, publishes it to GitHub Packages (`npm.pkg.github.com`, using `GITHUB_TOKEN`), pushes the `vX.Y.Z` tag and creates a GitHub Release with the release notes.

## Labels

| Label           | Version bump | Changelog section |
| --------------- | ------------ | ----------------- |
| `breaking`      | major        | Breaking Change   |
| `enhancement`   | minor        | Enhancement       |
| `bug`           | patch        | Bug Fix           |
| `documentation` | patch        | Documentation     |
| `internal`      | patch        | Internal          |

The highest bump among the merged PRs wins. If a merged PR has no label, the Prepare Release PR shows an error instead of a plan: add a label to that PR and the plan updates on its own. Renovate PRs get `internal` automatically (see `renovate.json`).

## One-time repository setup

- Create the five labels above in the repository.
- In **Settings → General → Pull Requests**, allow only squash merging (done).
- In **Settings → Actions → General**, enable **Allow GitHub Actions to create and approve pull requests**, so `plan-release.yml` can open the Prepare Release PR with `GITHUB_TOKEN`.

## Changing the plan

To change the version or the notes before releasing, edit the labels of the merged PRs (the plan is regenerated), or edit the Prepare Release PR directly before merging it.
