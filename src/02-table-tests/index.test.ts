import { simpleCalculator, Action } from './index';

const validTestCases = [
  { a: 1, b: 2, action: Action.Add, expected: 3 },
  { a: 7, b: 5, action: Action.Subtract, expected: 2 },
  { a: 3, b: 4, action: Action.Multiply, expected: 12 },
  { a: 12, b: 3, action: Action.Divide, expected: 4 },
  { a: 2, b: 5, action: Action.Exponentiate, expected: 32 },
];

const invalidTestCases = [
  { a: 1, b: 2, action: 'modulo' },
  { a: '1', b: 2, action: Action.Add },
  { a: 1, b: null, action: Action.Subtract },
];

describe('simpleCalculator', () => {
  test.each(validTestCases)(
    'should return $expected for $a $action $b',
    ({ a, b, action, expected }) => {
      expect(simpleCalculator({ a, b, action })).toBe(expected);
    },
  );

  test.each(invalidTestCases)(
    'should return null for invalid input %#',
    ({ a, b, action }) => {
      expect(simpleCalculator({ a, b, action })).toBeNull();
    },
  );
});
