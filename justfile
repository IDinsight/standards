# STANDARDS task runner. Run `just` to list the recipes.
#
# Every JavaScript tool, `just` included, comes from the locked workspace
# (`pnpm-lock.yaml`) through `pnpm`, so recipes, git hooks and CI use the same
# versions. zizmor and detect-secrets are pinned in `.pre-commit-config.yaml`.

set shell := ["bash", "-euo", "pipefail", "-c"]

# List the available recipes
default:
    @just --list

# Pack the npm package into a fresh dist/, then test installing, upgrading and removing a packed copy
build:
    rm -rf dist
    pnpm pack --pack-destination dist
    pnpm run test:package

# Compare the package version with the latest release tag, and test the upgrade if it changed (needs the tags)
check-release:
    pnpm run check:release

# Remove installed packages, caches and build output (run `just install` afterwards)
clean:
    rm -rf node_modules docs/node_modules evals/node_modules
    rm -rf .cache .eslintcache coverage dist docs/.astro docs/dist

# Serve the docs site with live reload
docs:
    pnpm run docs:dev

# Build the docs site from the current tree, then check its internal links and anchors
docs-build:
    pnpm run docs:build
    pnpm run docs:check-links

# Regenerate the docs site's reference pages while `just docs` is running
docs-reference:
    pnpm run docs:sync-reference

# Build the docs site for every released version, then check its internal links and anchors (needs the tags)
docs-versions:
    pnpm run docs:build:versions
    pnpm run docs:check-links

# Install the workspace from pnpm-lock.yaml (fails if the lock is out of date) and the git hooks
install:
    pnpm install --frozen-lockfile
    pnpm exec prek install

# Run every lint recipe
lint: lint-js lint-markdown lint-workflows

# Fix and lint the JavaScript with ESLint
lint-js:
    pnpm exec eslint --fix .

# Format the Markdown with Prettier, then lint it with markdownlint
lint-markdown:
    pnpm exec prettier --write --log-level warn "**/*.md"
    pnpm exec markdownlint-cli2

# Audit the GitHub Actions workflows, the hook config and the Dependabot config with zizmor
lint-workflows:
    pnpm exec prek run zizmor --all-files

# Run every test in test/ (CLI, installer, runtime tools, release checks and packed package)
test:
    pnpm test
