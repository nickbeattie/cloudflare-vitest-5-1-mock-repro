import { expect, test } from 'vitest';
import { greeting } from './greeting';

test('loads the original module without a mock', () => {
  expect(greeting()).toBe('hello');
});
