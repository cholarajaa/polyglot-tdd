const add = require('./adder');

test('adds 2 + 2 to equal 4', () => {
  const sum = add(2, 2);
  const expected = 4;

  expect(sum).toBe(expected);
});
