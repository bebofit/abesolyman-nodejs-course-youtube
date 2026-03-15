/**
 * Demonstrating ES Modules (import/export)
 * 
 * ES Modules are the modern JavaScript module system
 * - Use import to import
 * - Use export to export
 * - File must have .mjs extension OR package.json must have "type": "module"
 */

// Importing named exports
import { add, multiply } from './utils/math.mjs';
import { toUpperCase, toLowerCase } from './utils/strings.mjs';

// Importing default export
import defaultExport from './utils/default.mjs';

// Importing all as namespace
import * as mathUtils from './utils/math.mjs';

// Importing with alias
import { add as sum } from './utils/math.mjs';
 
// Using imported modules
console.log('=== ES Modules Example ===');

console.log('Add 5 + 3:', add(5, 3));
console.log('Multiply 4 * 7:', multiply(4, 7));
console.log('Uppercase "hello":', toUpperCase('hello'));
console.log('Lowercase "WORLD":', toLowerCase('WORLD'));

// Using namespace import
console.log('Namespace add:', mathUtils.add(10, 20));
console.log('Namespace multiply:', mathUtils.multiply(3, 4));

// Using aliased import
console.log('Aliased sum:', sum(15, 25));

// Using default export
console.log('Default export:', defaultExport);

// Dynamic import (async)
(async () => {
  const { add } = await import('./utils/math.mjs');
  console.log('Dynamic import add:', add(100, 200));
})();
