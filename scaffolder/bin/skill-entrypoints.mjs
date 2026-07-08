// Shared skill entrypoint bootstrap for the Codex-only JobAutomation fork.
// The canonical skill lives under .agents; this fork intentionally does not
// recreate non-Codex CLI wrapper directories.
import { existsSync } from 'node:fs';
import { join } from 'node:path';

export const CANONICAL_SKILL_PATH = '.agents/skills/career-ops/SKILL.md';
export const SKILL_ENTRYPOINTS = [];

function repoPath(root, path) {
  return join(root, ...path.split('/'));
}

export function materializeSkillEntrypoints(root) {
  return existsSync(repoPath(root, CANONICAL_SKILL_PATH)) ? [] : [];
}

export function ensureSkillEntrypoints(root) {
  return existsSync(repoPath(root, CANONICAL_SKILL_PATH)) ? [] : [];
}
