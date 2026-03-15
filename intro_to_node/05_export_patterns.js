/**
 * Demonstrating Export Patterns in CommonJS
 * 
 * This file shows different ways to export from a module
 */

// ============================================
// Pattern 1: Named Exports (module.exports.property)
// ============================================
module.exports.add = (a, b) => a + b;
module.exports.subtract = (a, b) => a - b;
module.exports.multiply = (a, b) => a * b;
module.exports.divide = (a, b) => {
  if (b === 0) throw new Error('Division by zero');
  return a / b;
};

// ============================================
// Pattern 2: Object Export (module.exports = {})
// ============================================
// This would overwrite the above, so commented out
// module.exports = {
//   add: (a, b) => a + b,
//   subtract: (a, b) => a - b,
// };

// ============================================
// Pattern 3: Using exports shorthand
// ============================================
// Note: exports is just a reference to module.exports
exports.PI = 3.14159;
exports.E = 2.71828;

// ============================================
// Pattern 4: Default Export (single value)
// ============================================
// For default export, you typically do:
// module.exports = function() { ... }
// or
// module.exports = class MyClass { ... }

// ============================================
// Pattern 5: Mixed Exports
// ============================================
module.exports.version = '1.0.0';
module.exports.author = 'Node.js Developer';

// You can also export a function as default and add properties
const calculator = (operation, a, b) => {
  switch (operation) {
    case 'add': return a + b;
    case 'subtract': return a - b;
    case 'multiply': return a * b;
    case 'divide': return a / b;
    default: throw new Error('Unknown operation');
  }
};

module.exports.calculator = calculator;
module.exports.default = calculator; // Default export pattern
