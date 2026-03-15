/**
 * Demonstrating Arrow Functions in Node.js
 * 
 * Arrow functions provide:
 * - Shorter syntax
 * - Lexical 'this' binding
 * - Implicit return for single expressions
 */

// Traditional function
function traditionalFunction(name) {
  return `Hello, ${name}!`;
}

// Arrow function equivalent
const arrowFunction = (name) => {
  return `Hello, ${name}!`;
};

// Arrow function with implicit return (single expression)
const arrowFunctionImplicit = (name) => `Hello, ${name}!`;

console.log('Traditional:', traditionalFunction('Alice'));
console.log('Arrow:', arrowFunction('Bob'));
console.log('Arrow implicit:', arrowFunctionImplicit('Charlie'));

// // Single parameter - parentheses optional
const square = x => x * x;
console.log('Square of 5:', square(5));

// // No parameters - parentheses required
const greet = () => 'Hello, World!';
console.log(greet());

// // Multiple parameters
const add = (a, b) => a + b;
console.log('Add 3 + 4:', add(3, 4));

// // Arrow functions with arrays
const numbers = [1, 2, 3, 4, 5];

// // Map with arrow function
const doubled = numbers.map(n => n * 2);
console.log('Doubled:', doubled);

// // Filter with arrow function
const evens = numbers.filter(n => n % 2 === 0);
console.log('Evens:', evens);
// 'this' binding difference
const obj = {
  name: 'MyObject',
  
  // Traditional function - 'this' refers to the object
  traditionalMethod: function() {
    return this.name;
  },
  
  // Arrow function - 'this' is lexically bound (from outer scope)
  arrowMethod: () => {
    // In Node.js, 'this' in arrow function would be the module's 'this'
    return this.name; // This won't work as expected
  },
  
  // Nested arrow function - captures outer 'this'
  nestedArrow: function() {
    const self = this;
    setTimeout(() => {
      console.log('Nested arrow this:', this.name);
      console.log('Nested arrow self:', self.name);
    }, 100);
  }
};

console.log('Traditional method:', obj.traditionalMethod());
console.log('Arrow method:', obj.arrowMethod()); // undefined in Node.js
obj.nestedArrow();

// .bind example:
// .bind creates a new function with 'this' set to the provided value
function greetPerson(greeting, punctuation) {
  return `${greeting}, ${this.name}${punctuation}`;
}
const person = { name: 'Alice' };

// Bind 'person' as 'this' to greetPerson
const greetAlice = greetPerson.bind(person, 'Hello');
console.log(greetAlice('!')); // "Hello, Alice!"

// .apply example:
// .apply calls a function with a given 'this' value and arguments as an array
function sum(a, b, c) {
  return a + b + c;
}
const numbersArr = [1, 2, 3];

// Call sum with null as 'this' (not used) and pass numbersArr as arguments
console.log('Apply sum:', sum.apply(null, numbersArr)); // 6

// Explanation:
// - .bind returns a new function with the chosen 'this' (and can preset arguments).
// - .apply immediately calls the function with chosen 'this' and arguments as an array.
