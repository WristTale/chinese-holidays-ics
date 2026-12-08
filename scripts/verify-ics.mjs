/**
 * Zero-dependency RFC 5545 & data integrity verifier for all 2027 .ics feeds
 * and data/2027-holidays.json.
 *
 * Run: `node scripts/verify-ics.mjs`
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');

const EXPECTED_FILES = {
  'cn-holidays-2027.ics': 58,
  'tw-holidays-2027.ics': 48,
  'hk-holidays-2027.ics': 41,
  'lunar-almanac-2027-hans.ics': 396,
  'lunar-almanac-2027-hant.ics': 396,
};

function unfoldLines(raw) {
  return raw.replace(/\r\n[ \t]/g, '').split('\r\n');
}

async function verifyIcs(file, expectedCount) {
  const full = path.join(root, 'ics', file);
  const raw = await fs.readFile(full, 'utf8');

  if (raw.replace(/\r\n/g, '').includes('\n')) {
    throw new Error(`${file}: non-CRLF line ending detected`);
  }
  const physicalLines = raw.split('\r\n');
  for (let i = 0; i < physicalLines.length; i++) {
    const octets = Buffer.byteLength(physicalLines[i], 'utf8');
    if (octets > 75) {
      throw new Error(`${file}:${i + 1}: line exceeds 75 octets (${octets})`);
    }
  }

  const lines = unfoldLines(raw);
  if (lines[0] !== 'BEGIN:VCALENDAR' || !lines.includes('END:VCALENDAR')) {
    throw new Error(`${file}: invalid VCALENDAR framing`);
  }

  const uids = new Set();
  let inEvent = false;
  let eventCount = 0;
  let hasUrl = false;
  let hasTransp = false;

  for (const line of lines) {
    if (line === 'BEGIN:VEVENT') {
      inEvent = true;
      eventCount++;
      hasUrl = false;
      hasTransp = false;
    } else if (line === 'END:VEVENT') {
      if (!hasUrl) throw new Error(`${file}: VEVENT #${eventCount} missing huangli.wristtale.com URL`);
      if (!hasTransp) throw new Error(`${file}: VEVENT #${eventCount} missing TRANSP:TRANSPARENT`);
      inEvent = false;
    } else if (inEvent) {
      if (line.startsWith('UID:')) {
        const uid = line.slice(4);
        if (uids.has(uid)) throw new Error(`${file}: duplicate UID ${uid}`);
        uids.add(uid);
      } else if (line.startsWith('URL:https://huangli.wristtale.com/')) {
        hasUrl = true;
      } else if (line === 'TRANSP:TRANSPARENT') {
        hasTransp = true;
      }
    }
  }

  if (eventCount !== expectedCount) {
    throw new Error(`${file}: expected ${expectedCount} VEVENTs, got ${eventCount}`);
  }
  return { file, eventCount, bytes: Buffer.byteLength(raw, 'utf8') };
}

async function main() {
  const results = [];
  for (const [file, count] of Object.entries(EXPECTED_FILES)) {
    results.push(await verifyIcs(file, count));
  }

  const json = JSON.parse(await fs.readFile(path.join(root, 'data/2027-holidays.json'), 'utf8'));
  const cnH = json.regions.CN.days.filter((d) => d.kind === 'holiday').length;
  const cnW = json.regions.CN.days.filter((d) => d.kind === 'workday').length;
  const twW = json.regions.TW.days.filter((d) => d.kind === 'workday').length;
  const hkH = json.regions.HK.days.filter((d) => d.kind === 'holiday').length;
  if (cnH !== 29 || cnW !== 5) throw new Error(`CN 2027 mismatch: holidays=${cnH}, workdays=${cnW}`);
  if (twW !== 0) throw new Error(`TW 2027 expected 0 make-up workdays, got ${twW}`);
  if (hkH !== 17) throw new Error(`HK 2027 expected 17 holidays, got ${hkH}`);
  if (json.solarTerms2027.length !== 24) throw new Error(`Expected 24 solar terms`);

  console.log('ALL CHECKS PASSED (0 MISMATCHES):');
  console.table(results);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
