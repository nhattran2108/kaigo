// UI E2E: opens index.html?selftest=1 in headless Chrome (local file, no network) and reads the result.
import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const CHROME =
  process.env.CHROME_PATH ||
  ['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium', '/usr/bin/chromium-browser'].find((p) =>
    existsSync(p)
  ) ||
  '';
const INDEX = fileURLToPath(new URL('../index.html', import.meta.url));

test('UI self-test in headless Chrome', { skip: !CHROME && 'Chrome not found (set CHROME_PATH)' }, () => {
  const profile = mkdtempSync(join(process.env.TMPDIR || tmpdir(), 'kaigoshi-chrome-'));
  try {
    const dom = execFileSync(
      CHROME,
      [
        '--headless=new',
        ...(process.env.CI ? ['--no-sandbox', '--disable-dev-shm-usage'] : []),
        '--disable-gpu',
        '--no-first-run',
        '--no-default-browser-check',
        '--disable-background-networking',
        '--disable-component-update',
        '--disable-sync',
        `--user-data-dir=${profile}`,
        '--allow-file-access-from-files',
        '--virtual-time-budget=120000',
        '--window-size=1200,900',
        '--dump-dom',
        `file://${INDEX}?selftest=1`
      ],
      { encoding: 'utf8', timeout: 180000, maxBuffer: 64 * 1024 * 1024, stdio: ['ignore', 'pipe', 'ignore'] }
    );
    const m = dom.match(/<pre id="selftest-out">([\s\S]*?)<\/pre>/);
    assert.ok(m, 'self-test output not found (did the page crash?)');
    const txt = m[1].replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
    const out = JSON.parse(txt);
    for (const r of out.results) console.log(`${r.ok ? '  ✓' : '  ✗'} ${r.name}${r.ok ? '' : ' — ' + r.error}`);
    for (const e of out.errors) console.log('  ! ' + e);
    assert.equal(out.failed.length, 0, JSON.stringify(out.failed, null, 1));
    assert.equal(out.errors.length, 0, out.errors.join('\n'));
  } finally {
    rmSync(profile, { recursive: true, force: true });
  }
});
