import test from 'node:test';
import assert from 'node:assert/strict';
import { add, subtract, divide } from '../src/calc.js';

test('add', () => assert.equal(add(2, 3), 5));
test('subtract', () => assert.equal(subtract(5, 3), 2));
test('divide', () => assert.equal(divide(6, 3), 2));
test('divide by zero throws', () => assert.throws(() => divide(1, 0), /zero/));
test('divide keeps the sign (not done yet)', () => assert.equal(divide(-6, 3), 2));
