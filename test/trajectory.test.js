import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  G,
  timeOfFlight,
  range,
  apex,
  positionAt,
  velocityAt,
  angleForRange,
  degToRad,
  radToDeg,
} from '../src/index.js';

test('45 degrees maximises range for a fixed speed', () => {
  const v = 30;
  const best = range(v, degToRad(45));
  for (const deg of [10, 20, 30, 40, 50, 60, 80]) {
    assert.ok(range(v, degToRad(deg)) <= best + 1e-9);
  }
  // v^2/g exactly, since sin(90deg) = 1
  assert.ok(Math.abs(best - (v * v) / G) < 1e-9);
});

test('range at 30 m/s, 45deg matches closed form', () => {
  const r = range(30, degToRad(45));
  // sin(90deg)=1, so R = v^2/g = 900/9.80665 = 91.7745 m
  assert.ok(Math.abs(r - 91.7745) < 0.01);
});

test('apex of a vertical shot is v^2 / 2g', () => {
  const v = 20;
  const h = apex(v, degToRad(90));
  assert.ok(Math.abs(h - (v * v) / (2 * G)) < 1e-9);
});

test('projectile is back at launch height after timeOfFlight', () => {
  const v = 25;
  const a = degToRad(37);
  const t = timeOfFlight(v, a);
  const { y } = positionAt(v, a, t);
  assert.ok(Math.abs(y) < 1e-9);
});

test('horizontal velocity is constant, vertical is zero at apex', () => {
  const v = 40;
  const a = degToRad(50);
  const t = timeOfFlight(v, a) / 2;
  const { vx, vy } = velocityAt(v, a, t);
  assert.ok(Math.abs(vx - v * Math.cos(a)) < 1e-9);
  assert.ok(Math.abs(vy) < 1e-9);
});

test('angleForRange gives an angle that reproduces the range', () => {
  const v = 50;
  const target = 100;
  const a = angleForRange(v, target);
  assert.ok(!Number.isNaN(a));
  assert.ok(Math.abs(range(v, a) - target) < 1e-6);
});

test('angleForRange returns NaN when unreachable', () => {
  assert.ok(Number.isNaN(angleForRange(5, 10_000)));
});

test('degree/radian round-trips', () => {
  assert.ok(Math.abs(radToDeg(degToRad(123.4)) - 123.4) < 1e-9);
});

test('non-finite input throws', () => {
  assert.throws(() => range(NaN, 1), TypeError);
});
