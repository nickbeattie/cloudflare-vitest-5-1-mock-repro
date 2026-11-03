import { expect, test, vi } from 'vitest';
import { greeting } from './greeting';

vi.mock(import('./greeting'), async (importOriginal) => ({
  ...(await importOriginal()),
  greeting: () => 'mocked',
}));

test('uses the mocked module', () => {
  expect(greeting()).toBe('mocked');
});
