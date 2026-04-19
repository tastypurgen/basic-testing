import { simpleCalculator, Action } from './index';

describe('simpleCalculator tests', () => {
  test('should add two numbers', () => {
    expect(simpleCalculator({ a: 8, b: 4, action: Action.Add })).toBe(12);
  });

  test('should subtract two numbers', () => {
    expect(simpleCalculator({ a: 8, b: 4, action: Action.Subtract })).toBe(4);
  });

  test('should multiply two numbers', () => {
    expect(simpleCalculator({ a: 8, b: 4, action: Action.Multiply })).toBe(32);
  });

  test('should divide two numbers', () => {
    expect(simpleCalculator({ a: 8, b: 4, action: Action.Divide })).toBe(2);
  });

  test('should exponentiate two numbers', () => {
    expect(simpleCalculator({ a: 2, b: 4, action: Action.Exponentiate })).toBe(
      16,
    );
  });

  test('should return null for invalid action', () => {
    expect(simpleCalculator({ a: 8, b: 4, action: '%' })).toBeNull();
  });

  test('should return null for invalid arguments', () => {
    expect(simpleCalculator({ a: '8', b: 4, action: Action.Add })).toBeNull();
  });
});
