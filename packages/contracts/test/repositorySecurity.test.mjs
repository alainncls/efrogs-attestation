import assert from 'node:assert/strict';
import { readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import { basename, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import rootPackageJson from '../../../package.json' with { type: 'json' };

const deployScript = await readFile(
  new URL('../scripts/deployEFrogsPortal.ts', import.meta.url),
  'utf8',
);
const repositoryRoot = fileURLToPath(new URL('../../../', import.meta.url));

assert.equal(
  Object.hasOwn(rootPackageJson.scripts, 'preinstall'),
  false,
  'preinstall must not execute remote package-manager guard code',
);

assert.match(
  deployScript,
  /PRIVATE_KEY must be a valid 32-byte hex string/,
  'PRIVATE_KEY validation must use a redacted error message',
);

assert.doesNotMatch(
  deployScript,
  /requireHex\(process\.env\.PRIVATE_KEY/,
  'PRIVATE_KEY must not use the generic hex validator that includes raw input in errors',
);

assert.doesNotMatch(
  deployScript,
  /PRIVATE_KEY[^`'"]*got:\s*\$\{value\}/s,
  'PRIVATE_KEY validation must not include the submitted value in errors',
);

const workflowsDir = resolve(repositoryRoot, '.github/workflows');
for (const file of await readdir(workflowsDir)) {
  const workflow = await readFile(resolve(workflowsDir, file), 'utf8');
  for (const [usesLine] of workflow.matchAll(/^\s*(?:-\s*)?uses:\s*\S+/gm)) {
    assert.match(
      usesLine,
      /@[0-9a-f]{40}$/,
      `${file}: ${usesLine.trim()} must be pinned to a full commit SHA`,
    );
  }
}

const netlifyConfig = await readFile(
  resolve(repositoryRoot, 'packages/frontend/netlify.toml'),
  'utf8',
);
assert.match(
  netlifyConfig,
  /^\s*ignore\s*=\s*"false"\s*$/m,
  'netlify.toml must keep ignore = "false"',
);

const workspaceConfig = await readFile(
  resolve(repositoryRoot, 'pnpm-workspace.yaml'),
  'utf8',
);
const overridesDoc = await readFile(
  resolve(repositoryRoot, 'docs/dependency-overrides.md'),
  'utf8',
);
const overridesBlock =
  /^overrides:\n((?:[ \t]+.*\n?|\n)*)/m.exec(workspaceConfig)?.[1] ?? '';
for (const [keyLine] of overridesBlock.matchAll(/^ {2}[^\s#][^:]*:/gm)) {
  const key = keyLine.slice(2, -1).replaceAll("'", '');
  assert.ok(
    overridesDoc.includes(`| \`${key}\``),
    `override ${key} needs a row in docs/dependency-overrides.md`,
  );
}

const malformedSource = resolve(
  repositoryRoot,
  'packages/frontend/src',
  `format-negative-control-${String(process.pid)}.ts`,
);
try {
  await writeFile(malformedSource, 'const formattingControl = {answer:42}\n');
  const formatRun = spawnSync('pnpm', ['format'], {
    cwd: repositoryRoot,
    encoding: 'utf8',
    timeout: 120_000,
  });
  const output = `${formatRun.stdout}\n${formatRun.stderr}`;
  assert.notEqual(
    formatRun.status,
    0,
    'the repository format command must reject malformed source',
  );
  assert.ok(
    output.includes(basename(malformedSource)),
    'the format failure must identify the malformed first-party file',
  );
} finally {
  await rm(malformedSource, { force: true });
}
