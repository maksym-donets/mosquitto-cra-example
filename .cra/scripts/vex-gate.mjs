// RC3: every OSV finding has a valid OpenVEX statement. Usage: node vex-gate.mjs <osv.json> <vex-dir>
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const [osvFile, vexDir] = process.argv.slice(2);
if (!osvFile || !vexDir) { console.error('RC3 failed: usage: vex-gate.mjs <osv.json> <vex-dir>'); process.exit(1); }

const JUSTIFICATIONS = ['component_not_present', 'vulnerable_code_not_present', 'vulnerable_code_not_in_execute_path',
  'vulnerable_code_cannot_be_controlled_by_adversary', 'inline_mitigations_already_exist'];
const filled = (v) => typeof v === 'string' && v.trim() !== '';

const valid = (s) => {
  switch (s.status) {
    case 'not_affected': return JUSTIFICATIONS.includes(s.justification) && filled(s.impact_statement);
    case 'affected': return filled(s.action_statement);
    case 'under_investigation': return filled(s.status_notes);
    case 'fixed': return true;
    default: return false;
  }
};

const osv = JSON.parse(readFileSync(osvFile, 'utf8'));
const findings = [];
for (const r of osv.results || []) {
  for (const p of r.packages || []) {
    for (const v of p.vulnerabilities || []) {
      findings.push({ id: v.id, aliases: v.aliases || [], pkg: p.package && p.package.name });
    }
  }
}

const statements = [];
for (const f of readdirSync(vexDir).filter((n) => n.endsWith('.openvex.json')).sort()) {
  const doc = JSON.parse(readFileSync(join(vexDir, f), 'utf8'));
  statements.push(...(doc.statements || []));
}

const names = (s) => [s.vulnerability && s.vulnerability.name, ...((s.vulnerability && s.vulnerability.aliases) || [])].filter(Boolean);

let bad = 0;
for (const f of findings) {
  const ids = [f.id, ...f.aliases];
  const hits = statements.filter((s) => names(s).some((n) => ids.includes(n)));
  const good = hits.find(valid);
  const shown = hits.length ? (good || hits[0]).status : 'NONE';
  console.log(`RC3 ${f.id} ${f.pkg} ${shown}`);
  if (!good) bad += 1;
}

if (bad) { console.log(`RC3 failed: ${bad} finding(s) without a valid VEX statement`); process.exit(1); }
console.log(findings.length ? `RC3 ok: ${findings.length} finding(s), all with a VEX statement` : 'RC3 ok: no known vulnerabilities');
