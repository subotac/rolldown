import assert from 'node:assert/strict';
import { increment, value } from './dist/main.js';

assert.equal(value, 1);
increment();
assert.equal(value, 2);
