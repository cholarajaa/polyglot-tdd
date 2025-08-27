It is traditional for your first program in a new language to be [Hello, World](https://en.m.wikipedia.org/wiki/%22Hello,_World!%22_program).


- Create a folder wherever you like

    Initialize npm:

    ```bash
    npm init -y
    ```

    Install Jest as a dev dependency:

    ```bash
    npm install --save-dev jest
    ```

    Add a test script to package.json:

    ```json
    "scripts": {
        "test": "jest"
    }
    ```

- Put a new file in it called `hello.js` and put the following code inside it

    ```node
    function hello(){
        return "Hello, World!";
    }
    ```

- Run it with `node hello.js` and see what happens!

There is no output, because the function hello is defined but never called.

To see the output, we need to call the function and print its return value.

- Modify `hello.js` to call the function and print the result

```node
function hello(){
    return "Hello, World!";
}

console.log(hello());
```

- Run it again `node hello.js`

- The line console.log(hello()); in Node.js does the following:

    - hello(): Calls the function hello (which returns a string such as "Hello, world").

    - console.log(...): Takes the value returned by hello() and prints it out to the console (the terminal or command prompt where the program runs).

    - `Console.log` is a built-in Node.js function used to output information to the console.

        - Useful for displaying messages, debugging, or showing results.

        - Anything passed inside console.log() will be converted to a string (when needed) and printed on its own line.

        - You can see the `Hello, World!` printed on the console.

- Now let's write a test for it.
Create a new file called `hello.test.js` and put the following code inside it

```node
const hello = require("./hello");

test("greets the world", () => {
  expect(hello()).toBe("Hello, World!");
});
```

The test framework Jest provides the test function to define a test case.

The test function takes two arguments:

1. A string describing what the test is about ("greets the world").
2. A callback function containing the actual test code.
Inside the test callback, we use Jest's expect function to create an expectation for the test.
We call expect(hello()) to get an expectation object for the value returned by hello().

Then we chain the matcher toBe("Hello, World!") to specify that we expect the value to be exactly "Hello, World!".

If the value returned by hello() is "Hello, World!", the test will pass.

- Run the test with `npm test`

You should see error as shown below.

```bash
    console.log
        "Hello, world!"
    ...
    TypeError: hello is not a function
```

What happened?, You can see in the output, "Hello, world" so the function is working fine.

The problem is that the test file is trying to import the hello function from hello.js using require('./hello'), but the hello.js file does not export anything.
To fix this, we need to export the hello function from hello.js so that it can be imported in hello.test.js.

- Modify `hello.js` to export the function by adding `module.exports = hello;` at the end of the file

```node
module.exports = hello;
```


- Run the test again with `npm test`
You should see that the test passes successfully.

```bash
 PASS  ./hello.test.js
  ✓ greets the world (5 ms)
```

It passed!, why?

Each file in Node.js is treated as a separate module with its own scope.

The module object represents the current module.

module.exports is the object that will be returned when this module is required in another file. Read all about [modules in node documentation](https://nodejs.org/api/modules.html)

By assigning hello to module.exports, you say: "When someone imports this module, give them this hello function."

Now when hello.test.js does const hello = require('./hello');, it gets the hello function that was exported from hello.js.

Lets proceed with next test, from now on we will write test first and then write enough code to eliminate erorrs and eventually pass the tests. Once test pass, we can optimize the code.

- Add another test in `hello.test.js` to greet a specific name

```node
test("greets a person by name", () => {
    expect(hello("Raju")).toBe("Hello, Raju");
    });
```

- Run the test again with `npm test`

You should see error as shown below.

```bash
 FAIL  ./hello.test.js
  ✕ greets a person by name (5 ms)

    expect(received).toBe(expected) // Object.is equality

    Expected: "Hello, Raju!"
    Received: "Hello, World!"
```

The test is failing because the hello function currently does not accept any parameters and always returns "Hello, World!".

- Modify `hello.js` to accept a name parameter and return a personalized greeting

```node
function hello(name){
    if(name){
        return `Hello, ${name}!`;
    }
    return "Hello, World!";
}
module.exports = hello;
```
- Run the test again with `npm test`

You should see that both tests pass successfully.

```bash
 PASS  ./hello.test.js
  ✓ greets the world (5 ms)
  ✓ greets a person by name (2 ms)
```

Here is the break down of the code

- function hello(name){
    Defines a function named hello that can take one input called name.

- if(name){
    Checks if the name argument is a "truthy" value—meaning it exists and is not empty, null, or undefined.

    - If yes (the user gave a name), the code inside the brackets runs.
    - If no (no name given), it skips to the next return statement.

- return `Hello, ${name}!`;
    Uses template literals (backticks) to create a string that includes the given name inside.

- ${name} is replaced with the actual value of the name variable.
    - For example, if name is "Chris", the returned string will be "Hello, Chris!".
- return "Hello, World!";
    This line executes if the if(name) check is false, meaning no name was given.
    It simply returns the default greeting "Hello, World!".

We want out hello function to greet people in their desired language.

So first we add test to greet in french language.
```node
test("greets a person in french", () => {
    expect(hello("Raju", "French")).toBe("Bonjour, Raju!");
});
```
- Run the test again with `npm test`
You should see error as shown below.
```bash
 FAIL  ./hello.test.js
  ✕ greets a person in french (5 ms)

    expect(received).toBe(expected) // Object.is equality

    Expected: "Bonjour, Raju!"
    Received: "Hello, Raju!"
```

The test is failing because the hello function currently does not handle the language parameter and always returns the greeting in English.

- Modify `hello.js` to accept a language parameter and return a greeting in the specified language

```node
function hello(name, language){
    if(name && language === "French"){
        return `Bonjour, ${name}!`;
    }
    if(name){
        return `Hello, ${name}!`;
    }
    return "Hello, World!";
};
module.exports = hello;
```

- Run the test again with `npm test`
You should see that all tests pass successfully.

Although our code is becoming too messy, we can move code out to another function which return greetings.

```node
function getGreeting(language){
    let greeting;
    switch (language) {
        case "French":
            greeting = "Bonjour";
            break;
        default:
            greeting = "Hello";
    }
    return greeting;
}

function hello(name, language){
    let greet = getGreeting(language);
    return `${greet}, ${name || "World"}!`;
};
```

- Run the test again with `npm test`
You should see that all tests pass successfully.

- getGreeting(language) returns a greeting based on the language.
    - A switch statement lets you make decisions in your code. It's an alternative to using many if...else if...else statements when you want to compare one value against many possible matches.
    - expression is evaluated once.
    - Its value is compared with each case value.
    - If a match is found, the code in that case runs.
    - The break statement stops running more cases. Without break, the code continues to run the next cases ("fall-through", even when language is "French", greeting will be overwritten to "Hello" by the default case. Comment a break and test).
    - The default case runs if nothing else matches (like an "else" in if-else).

- hello(name, language) uses the greeting and appends the name or "World" if name is falsy (undefined, null, or empty).

- ${...} inside backticks is template literal syntax for embedding expressions directly in strings.
    - The whole string is enclosed in backticks (`), not quotes.
    - Inside the backticks, ${...} indicates placeholders, where JavaScript expressions are evaluated and inserted into the string.
    - ${greet} inserts the value of the variable greet (e.g., "Hello" or "Bonjour").
    - ${name || "World"} inserts the value of name if it is truthy (not empty, undefined, null, etc.). Otherwise, it inserts "World".

Now lets test how does our function behave for a new language.

```node
test("greets a person in spanish", () => {
    expect(hello("Raju", "Spanish")).toBe("Hola, Raju!");
});
```

Obviously our tests have to fail.

```bash
 FAIL  ./hello.test.js
  ✕ greets a person in spanish (5 ms)

    expect(received).toBe(expected) // Object.is equality

    Expected: "Hola, Raju!"
    Received: "Hello, Raju!"
```

The test is failing because the getGreeting function currently does not handle the Spanish language and defaults to returning "Hello".

- Modify `hello.js` to handle the Spanish language in getGreeting function

```node
function getGreeting(language){
    let greeting;
    switch (language) {
        case "French":
            greeting = "Bonjour";
            break;
        case "Spanish":
            greeting = "Hola";
            break;
        default:
            greeting = "Hello";
    }
    return greeting;
}
```

- Run the test again with `npm test`

Tests give you the confidence that changes won’t break existing features. Writing code that is easy to extend means you can add new features or fix bugs quickly, without making things more complicated or causing unexpected problems elsewhere.

When your code is simple and well-tested, reading and understanding it becomes easier—
even for you after time has passed, or for other developers joining your project.

This way of working makes coding more enjoyable, reduces bugs, and helps create software you can trust to grow with your needs.

Lets test one usecase where the test is supposed to return default response.

```node
test("greets the world when no name is provided", () => {
    expect(hello('Raju', 'German')).toBe("Hello, Raju!");
});
```

- Run the test again with `npm test`

Does not produce any error, as we expect the default to be english anyway.

Now go ahead and add one more language of your choice and test.
