## Integers

Project setup

```bash
npm init -y
npm install --save-dev jest
```

```node
"scripts": {
  "test": "jest"
}
```

Lets write our first test case


- We import the add function from adder.js.

- We define a test that checks if add(2, 2) returns 4.

- expect(sum).toBe(expected) checks if the result is as expected.

- If the test fails, Jest tells us where and why.

// adder.test.js

```javascript
const add = require('./adder');

test('adds 2 + 2 to equal 4', () => {
  const sum = add(2, 2);
  const expected = 4;

  expect(sum).toBe(expected);
});
```

- run test with `npm test`

```bash
 FAIL  ./adder.test.js
  ● Test suite failed to run

    Cannot find module './adder' from 'adder.test.js'

    However, Jest was able to find:
        './adder.test.js'
```

As expected test is failing, lets write enough code to resolve the error, in this case just create an adder.js file.

- Run test

```bash
 FAIL  ./adder.test.js
  ● adds 2 + 2 to equal 4

    ReferenceError: add is not defined
```

Lets implement the add function
- We define a function add that takes two arguments x and y.

- It returns 0 (for now, just to satisfy the compiler/test runner).

// adder.js

```javascript
function add(a, b) {
    return 0;
}
module.exports = add;
```

We will need to export the function to be able to use it in test file.

- Run test

```bash
 FAIL  ./adder.test.js
 ...

    Expected: 4
    Received: 0
```

As expected test is failing, lets implement the function to make the test pass

```javascript
function add(a, b) {
    return a + b;
}
```

- Run test

```bash
 PASS  ./adder.test.js
  ✓ adds 2 + 2 to equal 4 (5 ms)
```

- add(x, y) takes in two numbers and returns their sum.

- In JavaScript, if two numbers are passed to +, they’re added. If strings are passed, they’re joined; so, make sure inputs are numbers.

- You can write a short doc comment above the function to help anyone using your code:

```
/**
 * Returns the sum of two numbers.
 * @param {number} x
 * @param {number} y
 * @returns {number}
 */
function add(x, y) {
  return x + y;
}
module.exports = add;
```

## Good documentation helps others understand what your function expects and returns.

Now we know how to test, from next chapter we will dive deep into the code. For setup refer to this chapter.
