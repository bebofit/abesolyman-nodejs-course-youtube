/**
 * Demonstrating const and let in Node.js
 * 
 * const: Block-scoped, cannot be reassigned, but objects/arrays can be mutated
 * let: Block-scoped, can be reassigned
 */

// const - cannot be reassigned
const PI = 3.14159;
// PI = 3.14; // This would throw an error: TypeError: Assignment to constant variable.

// const with objects - the reference is constant, but properties can change
const person = {
  name: 'John',
  age: 30
};

person.age = 31; // This is allowed - we're mutating the object, not reassigning
console.log('Person after mutation:', person);

// // const with arrays - same concept
const numbers = [1, 2, 3];
numbers.push(4); // Allowed - mutating the array
console.log('Numbers array:', numbers);

// // let - can be reassigned
let counter = 0;
counter = 1; // This is allowed
counter += 1;
console.log('Counter:', counter);


// Object.defineProperty is used to define a new property on an object
// The first argument is the object to define the property on
// The second argument is the name of the property
// The third argument is an object with the property's attributes
// The attributes are:
// - value: the value of the property
// - writable: whether the property can be changed
// - configurable: whether the property can be deleted
// - enumerable: whether the property can be enumerated
const person2 = Object.defineProperty({
  age: 30
}, 'name', {
  value: 'John',
  writable: false, // makes person.name immutable
  configurable: false,
  enumerable: true
});
person2.name = 'Jane';

console.log('Person2:', person2);

// // Block scoping with let
if (true) {
  let blockScoped = 'I am block scoped';
  console.log('Inside block:', blockScoped);
}
 //console.log(blockScoped); // This would throw: ReferenceError: blockScoped is not defined

// // var vs let - hoisting difference
console.log('varValue:', typeof varValue); // undefined (hoisted but not initialized)
// console.log('letValue:', typeof letValue); // ReferenceError: Cannot access before initialization

var varValue = 'I am var';
let letValue = 'I am let';

// // Loop example showing let vs var
console.log('\n--- Loop example ---');
for (var i = 0; i < 3; i++) {
  setTimeout(() => {
    console.log('var i:', i); // Prints 3, 3, 3 (function-scoped)
  }, 100);
}

for (let j = 0; j < 3; j++) {
  
  setTimeout(() => {
    console.log('let j:', j); // Prints 0, 1, 2 (block-scoped)
  }, 200);
}
