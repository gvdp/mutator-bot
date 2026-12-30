[![XO code style](https://shields.io/badge/code_style-5ed9c7?logo=xo&labelColor=gray)](https://github.com/xojs/xo)

## Deploy

Run `./deploy.sh` from a clean `main` to release `@gvdp/mutator-bot`. It merges the open "Prepare Release" PR, and `.github/workflows/publish.yml` publishes the package to GitHub Packages and creates the GitHub Release. See [RELEASE.md](RELEASE.md) for the full process.
