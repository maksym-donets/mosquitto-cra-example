// RC2: the CycloneDX SBOM is bound to the release. Usage: node sbom-check.mjs <sbom.cdx.json> <name> <version>
import { readFileSync } from 'node:fs';

const [file, name, version] = process.argv.slice(2);
const fail = (msg) => { console.error(`RC2 failed: ${msg}`); process.exit(1); };
if (!file || !name || !version) fail('usage: sbom-check.mjs <sbom.cdx.json> <name> <version>');

let bom;
try { bom = JSON.parse(readFileSync(file, 'utf8')); } catch (e) { fail(`cannot read ${file}: ${e.message}`); }

if (bom.bomFormat !== 'CycloneDX') fail(`bomFormat is '${bom.bomFormat}', not CycloneDX`);
const spec = String(bom.specVersion || '').split('.').map(Number);
const min = [1, 5];
const old = (spec[0] || 0) < min[0] || ((spec[0] || 0) === min[0] && (spec[1] || 0) < min[1]);
if (old) fail(`specVersion ${bom.specVersion} is below 1.5`);
const main = bom.metadata && bom.metadata.component;
if (!main || main.name !== name) fail(`metadata.component.name is '${main && main.name}', expected '${name}'`);
if (main.version !== version) fail(`metadata.component.version is '${main.version}', expected '${version}'`);

const parts = (bom.components || []).filter((c) => c.type !== 'file');
if (parts.length === 0) fail('no components besides files');
const bad = parts.filter((c) => !c.version || c.version === 'unknown');
if (bad.length) fail(`${bad.length} component(s) without a version, first: ${bad[0].name}`);

console.log(`RC2 ok: ${name} ${version}, ${parts.length} components`);
