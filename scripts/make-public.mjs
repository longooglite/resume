// Builds details-public.json (what the site and the public PDF use) from details.json.
// Rule: name only employers Kirk worked for directly (Improving, Mountain Pass
// Solutions, Sharper Image, Nokia Deepfield, DotSignal). Client names are
// generalized. Fails if any blocked name survives, so new copy can't leak one.
// Needs the private details.json and scripts/public-rules.json (both gitignored).
//   node scripts/make-public.mjs
import { readFileSync, writeFileSync } from 'node:fs'

const src = new URL('../details.json', import.meta.url)
const out = new URL('../details-public.json', import.meta.url)

// Rules live in scripts/public-rules.json (gitignored: it names the clients).
// Shape: { "replacements": [[from, to], ...], "blocklist": [{ "source": "clientname", "flags": "i" }, ...] }
const rules = JSON.parse(readFileSync(new URL('./public-rules.json', import.meta.url), 'utf8'))
const REPLACEMENTS = rules.replacements
const BLOCKLIST = rules.blocklist.map((r) => new RegExp(r.source, r.flags))

let text = readFileSync(src, 'utf8')
for (const [from, to] of REPLACEMENTS) text = text.split(from).join(to)

const data = JSON.parse(text)
if (data.preferences) data.preferences.file_name = 'details-public.json'
text = JSON.stringify(data, null, 2) + '\n'

const leaks = BLOCKLIST.flatMap((re) =>
  text.split('\n').filter((l) => re.test(l)).map((l) => `${re}: ${l.trim().slice(0, 160)}`),
)
if (leaks.length) {
  console.error('Blocked names remain in details-public.json; add a replacement:\n' + leaks.join('\n'))
  process.exit(1)
}
writeFileSync(out, text)
console.log('details-public.json written; no blocked names.')
