#!/usr/bin/env node
/**
 * normalize-statuses.mjs â€” Clean non-canonical states in applications.md
 *
 * Maps all non-canonical statuses to canonical ones per states.yml:
 *   Evaluated, Applied, Responded, Interview, Offer, Rejected, Discarded, SKIP
 *
 * Also strips markdown bold (**) and dates from the status field,
 * moving DUPLICADO info to the notes column.
 *
 * Run: node normalize-statuses.mjs [--dry-run]
 */

import { readFileSync, writeFileSync, copyFileSync, existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const CAREER_OPS = dirname(fileURLToPath(import.meta.url));
// Support both layouts: data/applications.md (boilerplate) and applications.md (original)
const APPS_FILE = existsSync(join(CAREER_OPS, 'data/applications.md'))
  ? join(CAREER_OPS, 'data/applications.md')
  : join(CAREER_OPS, 'applications.md');
const DRY_RUN = process.argv.includes('--dry-run');

// Canonical status mapping
function normalizeStatus(raw) {
  // Strip markdown bold
  let s = raw.replace(/\*\*/g, '').trim();
  const lower = s.toLowerCase();

  // DUP variants â†’ Discarded
  if (/^(duplicado|dup)\b/i.test(s)) {
    return { status: 'Discarded', moveToNotes: raw.trim() };
  }

  // Closed/cancelled â†’ Discarded
  if (/^(cerrada|closed|cancelled|cancelada)$/i.test(s)) return { status: 'Discarded' };

  // Discarded variants
  if (/^(descartada|descartado)$/i.test(s)) return { status: 'Discarded' };

  // Rejected variants
  if (/^(rechazada|rechazado)$/i.test(s)) return { status: 'Rejected' };

  // Rejected/Applied with date â†’ strip date
  if (/^(rejected|rechazado)\s+\d{4}/i.test(s)) return { status: 'Rejected' };
  if (/^(applied|aplicado)\s+\d{4}/i.test(s)) return { status: 'Applied' };

  // Hold/conditional/pending â†’ Evaluated
  if (/^(condicional|conditional|hold|monitor|pending)$/i.test(s)) return { status: 'Evaluated' };

  // Evaluar/verify â†’ Evaluated
  if (/^(evaluar|verificar|evaluate)$/i.test(s)) return { status: 'Evaluated' };

  // GEO BLOCKER â†’ SKIP
  if (/geo.?blocker/i.test(s)) return { status: 'SKIP' };

  // Repost â†’ Discarded
  if (/^repost/i.test(s)) return { status: 'Discarded', moveToNotes: raw.trim() };

  // "â€”" (em dash, no status) â†’ Discarded
  if (s === 'â€”' || s === '-' || s === '') return { status: 'Discarded' };

  // Already canonical â€” just fix casing/bold
  const canonical = [
    'Evaluated', 'Applied', 'Responded', 'Interview',
    'Offer', 'Rejected', 'Discarded', 'SKIP',
  ];
  for (const c of canonical) {
    if (lower === c.toLowerCase()) return { status: c };
  }

  // Aliases (English + legacy Spanish)
  const aliases = {
    'sent': 'Applied', 'submitted': 'Applied', 'enviada': 'Applied', 'aplicada': 'Applied',
    'evaluada': 'Evaluated', 'respondido': 'Responded', 'entrevista': 'Interview',
    'oferta': 'Offer', 'offered': 'Offer',
    'no aplicar': 'SKIP', 'no_aplicar': 'SKIP', 'skip': 'SKIP', 'ignore': 'SKIP',
  };
  if (aliases[lower]) return { status: aliases[lower] };

  // Unknown â€” flag it
  return { status: null, unknown: true };
}

// Read applications.md
if (!existsSync(APPS_FILE)) {
  console.log('No applications.md found. Nothing to normalize.');
  process.exit(0);
}
const content = readFileSync(APPS_FILE, 'utf-8');
const lines = content.split('\n');

let changes = 0;
let unknowns = [];

for (let i = 0; i < lines.length; i++) {
  const line = lines[i];
  if (!line.startsWith('|')) continue;

  const parts = line.split('|').map(s => s.trim());
  // Format: ['', '#', 'date', 'company', 'role', 'score', 'STATUS', 'pdf', 'report', 'notes', '']
  if (parts.length < 9) continue;
  if (parts[1] === '#' || parts[1] === '---' || parts[1] === '') continue;

  const num = parseInt(parts[1]);
  if (isNaN(num)) continue;

  const rawStatus = parts[6];
  const result = normalizeStatus(rawStatus);

  if (result.unknown) {
    unknowns.push({ num, rawStatus, line: i + 1 });
    continue;
  }

  if (result.status === rawStatus) continue; // Already canonical

  // Apply change
  const oldStatus = rawStatus;
  parts[6] = result.status;

  // Move DUP info to notes if needed
  if (result.moveToNotes && parts[9]) {
    const existing = parts[9] || '';
    if (!existing.includes(result.moveToNotes)) {
      parts[9] = result.moveToNotes + (existing ? '. ' + existing : '');
    }
  } else if (result.moveToNotes && !parts[9]) {
    parts[9] = result.moveToNotes;
  }

  // Also strip bold from score field
  if (parts[5]) {
    parts[5] = parts[5].replace(/\*\*/g, '');
  }

  // Reconstruct line
  const newLine = '| ' + parts.slice(1, -1).join(' | ') + ' |';
  lines[i] = newLine;
  changes++;

  console.log(`#${num}: "${oldStatus}" â†’ "${result.status}"`);
}

if (unknowns.length > 0) {
  console.log(`\nâš ï¸  ${unknowns.length} unknown statuses:`);
  for (const u of unknowns) {
    console.log(`  #${u.num} (line ${u.line}): "${u.rawStatus}"`);
  }
}

console.log(`\nðŸ“Š ${changes} statuses normalized`);

if (!DRY_RUN && changes > 0) {
  // Backup first
  copyFileSync(APPS_FILE, APPS_FILE + '.bak');
  writeFileSync(APPS_FILE, lines.join('\n'));
  console.log('âœ… Written to applications.md (backup: applications.md.bak)');
} else if (DRY_RUN) {
  console.log('(dry-run â€” no changes written)');
} else {
  console.log('âœ… No changes needed');
}
