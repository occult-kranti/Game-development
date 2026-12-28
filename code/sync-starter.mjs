// Inline our small, import-free named exports so file:// and sandboxed srcdoc work.
import {readFileSync, writeFileSync} from 'node:fs';
const file = name => new URL(name, import.meta.url);
const target = file('../starters/dusk-ferry/index.html');
const html = readFileSync(target, 'utf8');
const scripts = ['replay.mjs','clock.mjs','pointer.mjs','../starters/dusk-ferry/rules.mjs'];
const parts = scripts.map(name => {
  const source = readFileSync(file(name), 'utf8').replace(/^export (?=function |const )/gm, '');
  if (/^\s*(?:import|export)\b|<\/script/i.test(source)) throw new Error('Unsupported source in '+name);
  return '// ' + name + '\n' + source;
});
const marker = /\/\/ BEGIN KIT\n[\s\S]*?\/\/ END KIT/g;
if (html.match(marker)?.length !== 1) throw new Error('Expected one marked region');
const rebuilt = html.replace(marker, () => '// BEGIN KIT\n' + parts.join('\n') + '// END KIT');
if (process.argv.includes('--check')) {
  if (rebuilt !== html) throw new Error('Run node code/sync-starter.mjs to update Dusk Ferry');
} else if (rebuilt !== html) writeFileSync(target, rebuilt);
