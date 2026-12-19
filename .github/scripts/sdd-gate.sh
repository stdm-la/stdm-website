#!/usr/bin/env bash
# Strict SDD gate for stdm-website. Invoked by .github/workflows/sdd-gate.yml.
set -euo pipefail

fail() {
  echo "SDD Gate failed: $*" >&2
  exit 1
}

BASE_REF="${BASE_REF:-}"
PR_BODY="${PR_BODY:-}"

if [[ -z "${BASE_REF}" ]]; then
  fail "BASE_REF is required"
fi

if [[ -n "${GITHUB_EVENT_PATH:-}" && -f "${GITHUB_EVENT_PATH}" ]]; then
  PR_BODY="$(python3 -c 'import json,os; event=json.load(open(os.environ["GITHUB_EVENT_PATH"])); print(event.get("pull_request",{}).get("body") or "")')"
fi

is_internal_path() {
  local path="$1"
  case "${path}" in
    docs|docs/*|specs|specs/*|.cursor|.cursor/*) return 0 ;;
    AGENT.md|AGENT.es.md|AGENTS.md) return 0 ;;
    *) return 1 ;;
  esac
}

if [[ "${BASE_REF}" == "main" ]]; then
  if [[ -z "${CHANGED_FILES_FILE:-}" || ! -f "${CHANGED_FILES_FILE}" ]]; then
    fail "CHANGED_FILES_FILE is required when the base branch is main"
  fi
  blocked=0
  while IFS= read -r path || [[ -n "${path}" ]]; do
    [[ -z "${path}" ]] && continue
    if is_internal_path "${path}"; then
      echo "Internal path must not be promoted to main: ${path}" >&2
      blocked=1
    fi
  done < "${CHANGED_FILES_FILE}"
  if [[ "${blocked}" -ne 0 ]]; then
    fail "pull requests targeting main must not add, modify, delete, or rename internal docs, specs, agent guides, or .cursor/ (develop-only rule, Dec 11 2026)"
  fi
  echo "SDD Gate passed: no internal docs/SDD paths changed on a pull request targeting main."
  exit 0
fi

required_files=(
  docs/constitution.md
  docs/constitution.es.md
  docs/processes/sdd.md
  docs/processes/sdd.es.md
  specs/_templates/spec.md
  specs/_templates/spec.es.md
  specs/_templates/plan.md
  specs/_templates/plan.es.md
  specs/_templates/tasks.md
  specs/_templates/tasks.es.md
  specs/active/.gitkeep
  specs/archive/.gitkeep
  .cursor/skills/stdm-sdd/SKILL.md
  AGENT.md
  AGENT.es.md
  .github/pull_request_template.md
  .github/workflows/ci.yml
  .github/workflows/sdd-gate.yml
)

missing=0
for path in "${required_files[@]}"; do
  if [[ ! -f "${path}" ]]; then
    echo "Missing required SDD scaffolding file: ${path}" >&2
    missing=1
  fi
done
if [[ "${missing}" -ne 0 ]]; then
  fail "required SDD scaffolding files are missing"
fi

check_mirror_parity() {
  local root="$1"
  [[ -d "${root}" ]] || return 0
  local file rel dir base
  while IFS= read -r -d '' file; do
    rel="${file#./}"
    dir="$(dirname "${rel}")"
    base="$(basename "${rel}")"
    if [[ "${base}" == *.es.md ]]; then
      local english="${dir}/${base%.es.md}.md"
      if [[ ! -f "${english}" ]]; then
        echo "Spanish mirror has no English source: ${rel} (expected ${english})" >&2
        missing=1
      fi
    elif [[ "${base}" == *.md ]]; then
      local spanish="${dir}/${base%.md}.es.md"
      if [[ ! -f "${spanish}" ]]; then
        echo "English Markdown file has no Spanish mirror: ${rel} (expected ${spanish})" >&2
        missing=1
      fi
    fi
  done < <(find "${root}" -type f -name '*.md' -print0)
}

missing=0
check_mirror_parity "specs/active"
check_mirror_parity "specs/archive"
if [[ "${missing}" -ne 0 ]]; then
  fail "specs/active and specs/archive must keep .md / .es.md mirror parity"
fi

body_file="$(mktemp)"
printf '%s\n' "${PR_BODY}" > "${body_file}"

exempt_re='SDD-Exempt:[[:space:]]*(hotfix|chore|docs-only|deps|bootstrap)[[:space:]]*-[[:space:]]*[^[:space:]].*'
if grep -Eq "${exempt_re}" "${body_file}"; then
  echo "SDD Gate passed: valid SDD-Exempt line found."
  rm -f "${body_file}"
  exit 0
fi

spec_re='specs/(active|archive)/[A-Za-z0-9][A-Za-z0-9._-]*/spec\.md'
mapfile -t spec_refs < <(grep -Eo "${spec_re}" "${body_file}" | sort -u || true)
rm -f "${body_file}"

if [[ "${#spec_refs[@]}" -eq 0 ]]; then
  fail "PR body must reference specs/(active|archive)/<slug>/spec.md or include 'SDD-Exempt: <hotfix|chore|docs-only|deps|bootstrap> - <reason>'"
fi

for spec in "${spec_refs[@]}"; do
  dir="$(dirname "${spec}")"
  for required in spec.md spec.es.md plan.md plan.es.md tasks.md tasks.es.md; do
    if [[ ! -f "${dir}/${required}" ]]; then
      fail "referenced spec is incomplete: missing ${dir}/${required}"
    fi
  done
done

echo "SDD Gate passed: referenced spec artifacts are complete (${spec_refs[*]})."
