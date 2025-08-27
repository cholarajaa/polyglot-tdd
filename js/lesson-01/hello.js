function getGreeting(language){
    let greeting;
    switch (language) {
        case "French":
            greeting = 'Bonjour';
            break;
        case "Spanish":
            greeting = "Hola";
            break;
        default:
            greeting = 'Hello';
    }
    return greeting;
}

function hello(name, language){
    let greeting = getGreeting(language);
    return `${greeting}, ${name || "World"}!`;
};
module.exports = hello;