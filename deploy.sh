#!/usr/bin/env bash
#
# deploy.sh: release @gvdp/mutator-bot to GitHub Packages (npm.pkg.github.com).
#
# Releases are managed by release-plan (see RELEASE.md). On every push to main,
# .github/workflows/plan-release.yml opens or updates a "Prepare Release" PR from
# the `release-preview` branch with the version bump and CHANGELOG entry.
# Shipping means merging that PR. This script finds it and squash-merges it,
# after which .github/workflows/publish.yml builds the package, publishes it,
# pushes the vX.Y.Z tag and creates the GitHub Release.
#
# Nothing is published from your machine: this script never runs
# `release-plan publish` or `npm publish`.
#
# Prerequisites:
#   - git, and the GitHub CLI `gh`, logged in (`gh auth login`) as a user who
#     can merge PRs in this repository
#   - a clean working tree with `main` checked out
#
# Usage:
#   ./deploy.sh
#
set -euo pipefail

cd "$(dirname "$0")"

if [[ -n "$(git status --porcelain)" ]]; then
  echo "Working tree is not clean. Commit or stash your changes first." >&2
  exit 1
fi

branch="$(git rev-parse --abbrev-ref HEAD)"
if [[ "$branch" != "main" ]]; then
  echo "You are on '$branch'. Check out main first." >&2
  exit 1
fi

git pull --ff-only

pr_number="$(gh pr list --head release-preview --base main --state open --json number --jq '.[0].number // empty')"
if [[ -z "$pr_number" ]]; then
  echo "There is no open Prepare Release PR (head: release-preview). Nothing to release." >&2
  echo "plan-release.yml opens one after a labelled PR is merged into main." >&2
  exit 1
fi

title="$(gh pr view "$pr_number" --json title --jq .title)"
url="$(gh pr view "$pr_number" --json url --jq .url)"

echo "Found #$pr_number: $title"
echo "$url"
read -r -p "Squash-merge it and release? [y/N] " answer
if [[ "$answer" != "y" && "$answer" != "Y" ]]; then
  echo "Aborted."
  exit 1
fi

gh pr merge "$pr_number" --squash

echo "Merged. .github/workflows/publish.yml now publishes the package and creates the GitHub Release:"
echo "  gh run list --workflow publish.yml"
