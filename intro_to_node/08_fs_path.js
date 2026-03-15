/**
 * Demonstrating fs (File System) and path modules
 * 
 * fs: File system operations (read, write, delete files/directories)
 * path: Utilities for working with file and directory paths
 */

const fs = require('fs');
const fsPromises = require('fs').promises;
const path = require('path');

console.log('=== fs and path Modules Demo ===\n');

// ============================================
// PATH MODULE
// ============================================
console.log('--- Path Module ---');

const filePath = '/Users/john/documents/file.txt';
const dirPath = '/Users/john/documents';

// Getting path components
console.log('Original path:', filePath);
console.log('Directory name:', path.dirname(filePath));
console.log('File name:', path.basename(filePath));
console.log('File name (no ext):', path.basename(filePath, '.txt'));
console.log('Extension:', path.extname(filePath));
console.log('File name (no ext):', path.basename(filePath, path.extname(filePath)));

// Joining paths (cross-platform)
const joinedPath = path.join(__dirname, 'data', 'file.txt');
console.log('\nJoined path:', joinedPath);

// Resolving paths (absolute)
const resolvedPath = path.resolve('data', 'file.txt');
console.log('Resolved path:', resolvedPath);

// Normalizing paths
const normalizedPath = path.normalize('/Users/john/../jane/./documents/file.txt');
console.log('Normalized path:', normalizedPath);

// Parsing paths
const parsed = path.parse(filePath);
console.log('\nParsed path object:');
console.log('  root:', parsed.root);
console.log('  dir:', parsed.dir);
console.log('  base:', parsed.base);
console.log('  ext:', parsed.ext);
console.log('  name:', parsed.name);

// Formatting paths
const formatted = path.format({
  root: '/',
  dir: '/Users/john/documents',
  base: 'file.txt'
});
console.log('\nFormatted path:', formatted);

// Path separators
console.log('\nPath separators:');
console.log('  sep:', path.sep);
console.log('  delimiter:', path.delimiter);

// Relative paths
const relative = path.relative('/Users/john', '/Users/john/documents/file.txt');
console.log('Relative path:', relative);

// ============================================
// FS MODULE - Synchronous Operations
// ============================================
console.log('\n--- File System (Synchronous) ---');

try {
  // Check if file/directory exists
  const exists = fs.existsSync(__filename);
  console.log('Current file exists:', exists);

  // Get file stats
  const stats = fs.statSync(__filename);
  console.log('\nFile stats:');
  console.log('  Size:', stats.size, 'bytes');
  console.log('  Is file:', stats.isFile());
  console.log('  Is directory:', stats.isDirectory());
  console.log('  Created:', stats.birthtime);
  console.log('  Modified:', stats.mtime);

  // Read file synchronously
  const content = fs.readFileSync(__filename, 'utf8');
  console.log('\nFile read (first 100 chars):', content.substring(0, 100) + '...');

  // Write file synchronously
  const testFile = path.join(__dirname, 'test-sync.txt');
  fs.writeFileSync(testFile, 'Hello from synchronous write!');
  console.log('\nFile written:', testFile);

  // Append to file
  fs.appendFileSync(testFile, '\nThis is appended content.');
  console.log('Content appended');

  // Read directory
  const files = fs.readdirSync(__dirname);
  console.log('\nFiles in current directory:', files.slice(0, 5), '...');

  // Delete file
  fs.unlinkSync(testFile);
  console.log('Test file deleted');

} catch (err) {
  console.error('Error:', err.message);
}


// ============================================
// FS MODULE - Promises (Modern Approach)
// ============================================
console.log('\n--- File System (Promises) ---');

(async () => {
  try {
    // Read file with promises
    const data = await fsPromises.readFile(__filename, 'utf8');
    console.log('File read with promises (first 50 chars):', data.substring(0, 50) + '...');

    // Write file with promises
    const testFile = path.join(__dirname, 'test-promise.txt');
    await fsPromises.writeFile(testFile, 'Hello from promises!');
    console.log('File written with promises');

    // Append with promises
    await fsPromises.appendFile(testFile, '\nAppended with promises.');
    console.log('Content appended with promises');

    // Read directory with promises
    const files = await fsPromises.readdir(__dirname);
    console.log('Files in directory (promises):', files.length, 'files');

    // Get stats with promises
    const stats = await fsPromises.stat(testFile);
    console.log('File stats (promises):', stats.size, 'bytes');

    // Delete with promises
    await fsPromises.unlink(testFile);
    console.log('Test file deleted with promises');

  } catch (err) {
    console.error('Promise error:', err);
  }
})();

// ============================================
// DIRECTORY OPERATIONS
// ============================================
console.log('\n--- Directory Operations ---');

(async () => {
  try {
    const testDir = path.join(__dirname, 'test-dir');
    
    // Create directory
    await fsPromises.mkdir(testDir, { recursive: true });
    console.log('Directory created:', testDir);

    // Create nested directories
    const nestedDir = path.join(testDir, 'nested', 'deep');
    await fsPromises.mkdir(nestedDir, { recursive: true });
    console.log('Nested directories created');

    // Write file in directory
    const fileInDir = path.join(testDir, 'test.txt');
    await fsPromises.writeFile(fileInDir, 'Test content');
    console.log('File created in directory');

    // Read directory
    const dirContents = await fsPromises.readdir(testDir);
    console.log('Directory contents:', dirContents);

    // Remove directory (must be empty)
    await fsPromises.unlink(fileInDir);
    await fsPromises.rmdir(nestedDir);
    await fsPromises.rmdir(path.join(testDir, 'nested'));
    await fsPromises.rmdir(testDir);
    console.log('Directory removed');

  } catch (err) {
    console.error('Directory operation error:', err.message);
  }
})();

// ============================================
// WATCHING FILES
// ============================================
console.log('\n--- File Watching ---');

const watchFile = path.join(__dirname, 'watch-test.txt');

// Create a file to watch
fs.writeFileSync(watchFile, 'Initial content');

// Watch for changes
const watcher = fs.watch(watchFile, (eventType, filename) => {
  console.log(`File ${filename} changed: ${eventType}`);
  
  // Stop watching after first change
  watcher.close();
  
  // Cleanup
  setTimeout(() => {
    fs.unlinkSync(watchFile);
    console.log('Watched file deleted');
  }, 1000);
});

// Trigger a change after a delay
setTimeout(() => {
  fs.writeFileSync(watchFile, 'Updated content');
}, 500);
