/**
 * Demonstrating CommonJS (require/module.exports)
 * 
 * CommonJS is the traditional Node.js module system
 * - Use require() to import
 * - Use module.exports or exports to export
 */

// Requiring built-in modules
const fs = require('fs');
const path = require('path');
const os = require('os');

// Requiring local modules
const mathUtils = require('./utils/math');
const stringUtils = require('./utils/strings');

// Using required modules
console.log('=== CommonJS Example ===');
console.log('Current directory:', __dirname);
console.log('Current file:', __filename);

// Using imported utilities
console.log('Add 5 + 3:', mathUtils.add(5, 3));
console.log('Multiply 4 * 7:', mathUtils.multiply(4, 7));
console.log('Uppercase "hello":', stringUtils.toUpperCase('hello'));

// Requiring with destructuring
const { add, multiply } = require('./utils/math');
console.log('Destructured add:', add(10, 20));
console.log('Destructured multiply:', multiply(10, 20));

// Requiring JSON files
const config = require('./config.json');
console.log('Config:', config);

// Requiring a default export
const defaultExport = require('./utils/default');
console.log('Default export:', defaultExport);
