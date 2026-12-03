import test from 'node:test';
import assert from 'node:assert/strict';
import { lerpUnclamped } from '../src/index.js';

const EPS = 1e-12;

function close(actual, expected, eps = EPS) {
  assert.ok(
    Math.abs(actual - expected) < eps,
    `expected ${actual} to be within ${eps} of ${expected}`,
  );
}

test('returns a when t is 0', () => {
  close(lerpUnclamped(3, 7, 0), 3);
});

test('returns b when t is 1', () => {
  close(lerpUnclamped(3, 7, 1), 7);
});

test('interpolates midway', () => {
  close(lerpUnclamped(3, 7, 0.5), 5);
});

test('extrapolates below zero', () => {
  close(lerpUnclamped(3, 7, -1), -1);
});

test('extrapolates above one', () => {
  close(lerpUnclamped(3, 7, 2), 11);
});

test('handles negative endpoints', () => {
  close(lerpUnclamped(-5, 5, 0.25), -2.5);
});

test('handles a greater than b', () => {
  close(lerpUnclamped(10, 2, 0.5), 6);
});

test('handles equal endpoints', () => {
  close(lerpUnclamped(4, 4, 123), 4);
});

test('propagates NaN parameter', () => {
  assert.ok(Number.isNaN(lerpUnclamped(1, 2, NaN)));
});

test('propagates NaN endpoints', () => {
  assert.ok(Number.isNaN(lerpUnclamped(NaN, 2, 0.5)));
  assert.ok(Number.isNaN(lerpUnclamped(1, NaN, 0.5)));
});

test('produces Infinity when extrapolating with infinite t', () => {
  assert.equal(lerpUnclamped(1, 2, Infinity), Infinity);
  assert.equal(lerpUnclamped(1, 2, -Infinity), -Infinity);
});

test('produces Infinity when an endpoint is infinite', () => {
  assert.equal(lerpUnclamped(1, Infinity, 0.5), Infinity);
  assert.equal(lerpUnclamped(1, -Infinity, 0.5), -Infinity);
});

test('produces negative Infinity when infinite endpoint meets infinite t of opposite sign', () => {
  assert.equal(lerpUnclamped(1, Infinity, -Infinity), -Infinity);
});
