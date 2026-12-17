// Checks the course content with real Python:
//  - every exercise's reference solution passes its tests
//  - every starter fails (so the tests are not trivially green)
//  - ids are unique, quiz answers point at real options, plan steps are consistent
// Usage: node scripts/verify.mjs
import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { days } from '../src/content/index.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const srcDir = join(here, '..', 'src');

const RUNNER = `
import json, sys
sys.path.insert(0, ${JSON.stringify(srcDir)})
import harness
payload = json.load(sys.stdin)
print(json.dumps(harness.run(payload["code"], payload["tests"])))
`;

function runPython(code, tests) {
  const cwd = mkdtempSync(join(tmpdir(), 'course-verify-'));
  try {
    const proc = spawnSync('python3', ['-I', '-c', RUNNER], {
      cwd,
      input: JSON.stringify({ code, tests }),
      encoding: 'utf8',
      timeout: 15000,
    });
    if (proc.error) throw proc.error;
    if (proc.status !== 0) throw new Error(proc.stderr || 'python exited with ' + proc.status);
    return JSON.parse(proc.stdout.trim().split('\n').pop());
  } finally {
    rmSync(cwd, { recursive: true, force: true });
  }
}

let failures = 0;
const fail = (msg) => {
  failures += 1;
  console.log('  FAIL ' + msg);
};

const seen = new Set();
for (const day of days) {
  console.log(`Day ${day.n}: ${day.title}`);
  if (seen.has(day.id)) fail(`duplicate day id ${day.id}`);
  seen.add(day.id);

  const stepIds = new Set();
  for (const step of day.plan) {
    if (stepIds.has(step.id)) fail(`duplicate plan step id ${step.id}`);
    stepIds.add(step.id);
    if (step.auto === 'exercises' && day.exercises.length === 0) fail('plan expects exercises but there are none');
    for (const v of day.videos) {
      if (!/^[A-Za-z0-9_-]{11}$/.test(v.id)) fail(`bad video id ${v.id}`);
      if (v.end && v.start && v.end <= v.start) fail(`video ${v.id} end before start`);
    }
    if (step.auto === 'videos' && !day.videos.some((v) => v.core)) fail('plan expects videos but none are core');
    if (step.auto === 'quiz' && day.quiz.length === 0) fail('plan expects a quiz but there is none');
  }
  if (!day.plan.some((s) => s.auto === 'exercises')) fail('plan has no exercises step');
  if (!day.plan.some((s) => s.auto === 'quiz')) fail('plan has no quiz step');

  day.quiz.forEach((q, i) => {
    if (!(q.answer >= 0 && q.answer < q.options.length)) fail(`quiz ${i + 1}: answer index out of range`);
    if (new Set(q.options).size !== q.options.length) fail(`quiz ${i + 1}: duplicate options`);
    if (!q.why) fail(`quiz ${i + 1}: missing explanation`);
  });

  for (const ex of day.exercises) {
    if (seen.has(ex.id)) fail(`duplicate exercise id ${ex.id}`);
    seen.add(ex.id);

    const good = runPython(ex.solution, ex.tests);
    if (!good.ok) {
      const bad = good.error || good.results.filter((r) => !r.pass).map((r) => `${r.label}: ${r.msg}`).join(' | ');
      fail(`${ex.id}: reference solution does not pass -> ${bad}`);
    }
    const starter = runPython(ex.starter, ex.tests);
    if (starter.ok) fail(`${ex.id}: the starter code already passes all tests`);
    console.log(
      `  ${good.ok ? 'ok  ' : 'FAIL'} ${ex.id} (${good.results.length} checks, starter ${starter.ok ? 'PASSES' : 'fails'} as expected)`
    );
  }
}

console.log(failures ? `\n${failures} problem(s) found` : '\nAll content checks passed');
process.exit(failures ? 1 : 0);
