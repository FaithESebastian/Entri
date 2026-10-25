
const greeting = "Hello"; // global scope

function outer() {
    const name = "Priya"; // outer function scope

    function inner() {
        const punctuation = "!"; // inner function scope
        // inner can see: punctuation, name, greeting
        console.log(greeting + ", " + name + punctuation);
    }

    inner();
}

outer();