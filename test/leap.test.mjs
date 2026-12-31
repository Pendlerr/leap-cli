import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

import { isLeapYear } from '../leap.mjs';

const leapPath = fileURLToPath(new URL('../leap.mjs', import.meta.url));

test('isLeapYear follows the Gregorian rule', () => {
  assert.equal(isLeapYear(2024), true);
  assert.equal(isLeapYear(2023), false);
  assert.equal(isLeapYear(1900), false);
  assert.equal(isLeapYear(2000), true);
});

test('node leap.mjs 2024 prints 闰年 and exits 0', () => {
  const result = spawnSync(process.execPath, [leapPath, '2024'], { encoding: 'utf8' });
  assert.equal(result.status, 0);
  assert.equal(result.stdout.trim(), '闰年');
});

test('node leap.mjs 1900 prints 平年 and exits 0', () => {
  const result = spawnSync(process.execPath, [leapPath, '1900'], { encoding: 'utf8' });
  assert.equal(result.status, 0);
  assert.equal(result.stdout.trim(), '平年');
});

test('node leap.mjs abc prints the error and exits 1', () => {
  const result = spawnSync(process.execPath, [leapPath, 'abc'], { encoding: 'utf8' });
  assert.equal(result.status, 1);
  assert.equal(result.stderr.trim(), '错误：年份必须是整数');
});
