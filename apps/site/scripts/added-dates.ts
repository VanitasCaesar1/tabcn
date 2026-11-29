// Saves the day each design and component was added (its first commit), so the site can say
// what is actually new. Read from git when the checkout has history; a shallow checkout (CI's)
// can't see it, so saved dates are kept and anything without one counts as added on the day of
// the commit being built, which is when it is new. Nothing changes when nothing was added, so a
// rebuild leaves no diff.
import { execFileSync } from 'node:child_process';
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../../../', import.meta.url));
const file = fileURLToPath(new URL('../src/lib/added.json', import.meta.url));

/** Components outside the registry: the docs page and the folder whose first commit dates it. */
const COMPONENTS: Record<string, string> = { menu: 'packages/menu' };

type Added = { designs: Record<string, string>; components: Record<string, string> };

const git = (...args: string[]) =>
  execFileSync('git', args, { cwd: root, encoding: 'utf8' }).trim();

function saved(): Added {
  try {
    const value = JSON.parse(readFileSync(file, 'utf8')) as Partial<Added>;
    return { designs: value.designs ?? {}, components: value.components ?? {} };
  } catch {
    return { designs: {}, components: {} };
  }
}

const prev = saved();
let shallow = true;
let today = new Date().toISOString().slice(0, 10);
try {
  shallow = git('rev-parse', '--is-shallow-repository') === 'true';
  today = git('log', '-1', '--format=%cs');
} catch {}

/** The first commit that added anything under `path`, as YYYY-MM-DD, or the fallback. */
function firstDay(path: string, fallback: string | undefined) {
  if (!shallow) {
    try {
      const days = git('log', '--diff-filter=A', '--format=%cs', '--', path).split('\n');
      const first = days.filter(Boolean).at(-1);
      if (first) return first;
    } catch {}
  }
  return fallback ?? today;
}

const ids = readdirSync(`${root}registry/designs`, { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .map((d) => d.name)
  .sort();

const next: Added = {
  designs: Object.fromEntries(
    ids.map((id) => [id, firstDay(`registry/designs/${id}`, prev.designs[id])]),
  ),
  components: Object.fromEntries(
    Object.entries(COMPONENTS).map(([id, path]) => [id, firstDay(path, prev.components[id])]),
  ),
};

const out = `${JSON.stringify(next, null, 2)}\n`;
if (
  out !==
  (() => {
    try {
      return readFileSync(file, 'utf8');
    } catch {
      return '';
    }
  })()
) {
  writeFileSync(file, out);
}
process.stdout.write(
  `added: ${ids.length} designs dated${shallow ? ' (shallow checkout: kept saved dates)' : ''}\n`,
);
