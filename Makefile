# Plantsistant developer commands. Everything runs in Docker (see scripts/test.sh).
# Run `make` on its own to list the targets.

# Use Git Bash on Windows. Plain `bash` could resolve to WSL's bash.exe.
ifeq ($(OS),Windows_NT)
SHELL := C:/Progra~1/Git/bin/bash.exe
endif
.SHELLFLAGS := -eu -o pipefail -c

TEST := scripts/test.sh
VOLUMES := plantsistant-venv-min plantsistant-venv-stable plantsistant-pip-cache plantsistant-node-modules

.DEFAULT_GOAL := help
.PHONY: help test test-min test-all lint format shell card card-check screenshots release-beta release clean

help: ## List the targets
	@grep -E '^[a-z-]+:.*## ' $(MAKEFILE_LIST) | awk -F':.*## ' '{printf "  make %-14s %s\n", $$1, $$2}'

test: ## Lint, mypy and tests on current stable HA (Python 3.14)
	@$(TEST) stable $(ARGS)

test-min: ## Tests on the minimum supported HA 2025.8 (Python 3.13)
	@$(TEST) min $(ARGS)

test-all: test-min test ## Both of the above, like CI

lint: ## ruff check + format check only
	@CMD="ruff check . && ruff format --check ." $(TEST) stable

format: ## Auto-format and auto-fix lint issues
	@CMD="ruff format . && ruff check --fix ." $(TEST) stable

shell: ## Open a shell in the stable test environment
	@CMD="bash" $(TEST) stable

card: ## Build the dashboard card (www/plantsistant-card.js)
	@scripts/card.sh build

screenshots: ## README screenshots of the cards (docs/images), from a demo with made-up plants
	@scripts/screenshots.sh

card-check: ## Type-check the dashboard card
	@scripts/card.sh typecheck

# make release-beta V=0.0.1-beta.1   /   make release V=0.1.0
release-beta: ## Tag and push a beta (V=0.0.1-beta.1). CI publishes the pre-release
	@[[ "$(V)" =~ ^[0-9]+\.[0-9]+\.[0-9]+-(alpha|beta|rc)\.[0-9]+$$ ]] || { echo "Use V=X.Y.Z-beta.N"; exit 1; }
	@$(MAKE) --no-print-directory _tag V=$(V)

release: ## Tag and push a release (V=0.1.0) from main
	@[[ "$(V)" =~ ^[0-9]+\.[0-9]+\.[0-9]+$$ ]] || { echo "Use V=X.Y.Z"; exit 1; }
	@[[ "$$(git branch --show-current)" == main ]] || { echo "Releases are tagged on main"; exit 1; }
	@$(MAKE) --no-print-directory _tag V=$(V)

_tag:
	@git diff --quiet && git diff --cached --quiet || { echo "Commit your changes first"; exit 1; }
	@git fetch -q origin
	@[[ -z "$$(git log @{u}..HEAD --oneline)" ]] || { echo "Push your commits first"; exit 1; }
	@! git rev-parse -q --verify "refs/tags/v$(V)" >/dev/null || { echo "Tag v$(V) already exists"; exit 1; }
	git tag -a "v$(V)" -m "Plantsistant $(V)"
	git push origin "v$(V)"
	@echo "Tagged v$(V). GitHub Actions now tests and publishes it: https://github.com/mpandouris/plantsistant/actions"

clean: ## Delete the Docker test volumes (rebuilt on the next run)
	-docker volume rm $(VOLUMES)
