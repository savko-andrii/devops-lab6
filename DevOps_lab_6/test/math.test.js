const { add, multiply } = require('../src/math');

test('add складає два числа', () => {
  expect(add(2, 3)).toBe(5);
});

test('multiply множить два числа', () => {
  expect(multiply(4, 5)).toBe(20);
});
