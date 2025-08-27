const hello = require('./hello');

test('greets the world"', () => {
    expect(hello()).toBe("Hello, World!");
});

test("greets a person by name", () => {
    expect(hello("Raju")).toBe("Hello, Raju!");
});

test("greets a person in french", () => {
    expect(hello("Raju", "French")).toBe("Bonjour, Raju!");
});

test("greets a person in spanish", () => {
    expect(hello("Raju", "Spanish")).toBe("Hola, Raju!");
});

test("greets a person in english when language is not supported", () => {
    expect(hello('Raju', 'German')).toBe("Hello, Raju!");
});