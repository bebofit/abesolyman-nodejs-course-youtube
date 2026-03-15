/**
 * Demonstrating Environment Variables in Node.js
 * 
 * Environment variables are accessed via process.env
 * They're useful for configuration that changes between environments
 */

console.log('=== Environment Variables Demo ===\n');

// ============================================
// Reading Environment Variables
// ============================================
console.log('--- Reading Environment Variables ---');

// Built-in Node.js environment variables
console.log('NODE_ENV:', process.env.NODE_ENV || 'not set');
console.log('PATH:', process.env.PATH ? process.env.PATH.substring(0, 50) + '...' : 'not set');
console.log('HOME:', process.env.HOME || process.env.USERPROFILE || 'not set');
console.log('USER:', process.env.USER || process.env.USERNAME || 'not set');

// Custom environment variables
console.log('\nCustom variables:');
console.log('MY_VAR:', process.env.MY_VAR || 'not set');
console.log('API_KEY:', process.env.API_KEY || 'not set');
console.log('PORT:', process.env.PORT || 'not set');

// ============================================
// Setting Environment Variables (in code)
// ============================================
console.log('\n--- Setting Environment Variables ---');
process.env.DEMO_VAR = 'Hello from Node.js';
console.log('DEMO_VAR:', process.env.DEMO_VAR);

// Note: Changes to process.env only affect current process
// They don't persist after the process exits

// ============================================
// Using dotenv Package (Common Pattern)
// ============================================
console.log('\n--- Using dotenv Pattern ---');
console.log('To use .env files, install dotenv:');
console.log('  npm install dotenv');
console.log('\nThen in your code:');
console.log("  require('dotenv').config();");
console.log('\nCreate a .env file with:');
console.log('  PORT=3000');
console.log('  API_KEY=your-secret-key');
console.log('  NODE_ENV=development');

// Example of how dotenv would work (if installed)
// Uncomment if you have dotenv installed:
require('dotenv').config();
console.log('From .env - PORT:', process.env.PORT);

// ============================================
// Environment-Specific Configuration
// ============================================
console.log('\n--- Environment-Specific Config ---');

const config = {
  development: {
    apiUrl: 'http://localhost:3000',
    debug: true,
    logLevel: 'verbose'
  },
  production: {
    apiUrl: 'https://api.example.com',
    debug: false,
    logLevel: 'error'
  },
  test: {
    apiUrl: 'http://test-api.example.com',
    debug: true,
    logLevel: 'warn'
  }
};

const env = process.env.NODE_ENV || 'development';
const currentConfig = config[env] || config.development;

console.log('Current environment:', env);
console.log('Current config:', currentConfig);

// ============================================
// Best Practices
// ============================================
console.log('\n--- Best Practices ---');
console.log('1. Never commit .env files to version control');
console.log('2. Use .env.example to document required variables');
console.log('3. Provide default values: const port = process.env.PORT || 3000');
console.log('4. Validate required environment variables on startup');
console.log('5. Use different .env files for different environments');

// Example: Validating required variables
const requiredEnvVars = ['API_KEY', 'DATABASE_URL'];
const missingVars = requiredEnvVars.filter(varName => !process.env[varName]);

if (missingVars.length > 0 && process.env.NODE_ENV === 'production') {
  console.error('\n❌ Missing required environment variables:', missingVars);
  process.exit(1);
} else if (missingVars.length > 0) {
  console.log('\n⚠️  Missing environment variables (non-production):', missingVars);
}

// ============================================
// Setting Variables from Command Line
// ============================================
console.log('\n--- Setting from Command Line ---');
console.log('You can set environment variables when running:');
console.log('  NODE_ENV=production node script.js');
console.log('  PORT=3000 API_KEY=secret node script.js');
console.log('\nOr on Windows:');
console.log('  set NODE_ENV=production && node script.js');
console.log('  $env:PORT=3000; node script.js (PowerShell)');
