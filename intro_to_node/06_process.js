/**
 * Demonstrating the process object in Node.js
 * 
 * process is a global object that provides information about
 * and control over the current Node.js process
 */

console.log('=== Process Object Demo ===\n');

// ============================================
// Process Information
// ============================================
console.log('--- Process Information ---');
console.log('Process ID (PID):', process.pid);
console.log('Parent Process ID (PPID):', process.ppid);
console.log('Node.js version:', process.version);
console.log('Platform:', process.platform);
console.log('Architecture:', process.arch);
console.log('Current working directory:', process.cwd());
console.log('Node.js executable path:', process.execPath);
console.log('Command line arguments:', process.argv);
console.log('Environment:', process.env.NODE_ENV || 'not set');

// ============================================
// Process Arguments (process.argv)
// ============================================
console.log('\n--- Command Line Arguments ---');
console.log('Full argv:', process.argv);
console.log('Script name:', process.argv[1]);
if (process.argv.length > 2) {
  console.log('Additional arguments:', process.argv.slice(2));
}


// ============================================
// Process Events
// ============================================
console.log('\n--- Process Events ---');

// Exit event
process.on('exit', (code) => {
  console.log(`Process exiting with code: ${code}`);
});

// Uncaught exception
process.on('uncaughtException', (err) => {
  console.error('Uncaught Exception:', err);
  process.exit(1);
});

// Unhandled promise rejection
process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection at:', promise, 'reason:', reason);
});

// Signal handlers
process.on('SIGINT', () => {
  console.log('\nReceived SIGINT (Ctrl+C), exiting gracefully...');
  process.exit(0);
});

process.on('SIGTERM', () => {
  console.log('Received SIGTERM, exiting gracefully...');
  process.exit(0);
});

// ============================================
// Process Control Methods
// ============================================
console.log('\n--- Process Control ---');

// Change working directory
const originalCwd = process.cwd();
console.log('Original CWD:', originalCwd);
// process.chdir('/tmp'); // Uncomment to change directory
// console.log('New CWD:', process.cwd());

// Memory usage
const memoryUsage = process.memoryUsage();
console.log('\nMemory Usage:');
console.log('RSS (Resident Set Size):', formatBytes(memoryUsage.rss));
console.log('Heap Total:', formatBytes(memoryUsage.heapTotal));
console.log('Heap Used:', formatBytes(memoryUsage.heapUsed));
console.log('External:', formatBytes(memoryUsage.external));

// CPU usage (since Node.js v6.1.0)
const cpuUsage = process.cpuUsage();
console.log('\nCPU Usage:');
console.log('User:', cpuUsage.user, 'microseconds');
console.log('System:', cpuUsage.system, 'microseconds');

// Uptime
console.log('\nProcess uptime:', process.uptime(), 'seconds');

// ============================================
// Process Exit
// ============================================
console.log('\n--- Process Exit ---');
console.log('You can exit with:');
console.log('  - process.exit(0) - success');
console.log('  - process.exit(1) - failure');
console.log('  - process.exitCode = 1; process.exit() - set exit code');

// Helper function
function formatBytes(bytes) {
  return (bytes / 1024 / 1024).toFixed(2) + ' MB';
}

// Keep process alive for a bit to see events
setTimeout(() => {
  console.log('\nDemo complete. Process will exit in 1 second...');
  setTimeout(() => {
    process.exit(0);
  }, 1000);
}, 2000);
