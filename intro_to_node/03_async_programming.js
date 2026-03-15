/**
 * Demonstrating Async Programming Mindset in Node.js
 * 
 * Concepts covered:
 * - Callbacks
 * - Promises
 * - async/await
 * - Error handling
 * - Non-blocking I/O
 */

const fs = require('fs').promises;
const { promisify } = require('util');
const fsCallback = require('fs');

// ============================================
// 1. CALLBACKS (Callback Hell)
// ============================================
console.log('=== Callbacks ===');

fsCallback.readFile(__filename, 'utf8', (err, data) => {
  if (err) {
    console.error('Callback error:', err);
    return;
  }
  console.log('Callback: File read, length:', data.length);
  
  // Nested callback (callback hell)
  fsCallback.writeFile('temp.txt', 'Hello from callback', (err) => {
    if (err) {
      console.error('Write error:', err);
      return;
    }
    console.log('Callback: File written');
    
    // Another nested callback
    fsCallback.unlink('temp.txt', (err) => {
      if (err) console.error('Delete error:', err);
      else console.log('Callback: File deleted');
    });
  });
});

// ============================================
// 2. PROMISES
// ============================================
console.log('\n=== Promises ===');

const readFilePromise = () => {
  return fs.readFile(__filename, 'utf8')
    .then(data => {
      console.log('Promise: File read, length:', data.length);
      return fs.writeFile('temp.txt', 'Hello from promise');
    })
    .then(() => {
      console.log('Promise: File written');
      return fs.unlink('temp.txt');
    })
    .then(() => {
      console.log('Promise: File deleted');
    })
    .catch(err => {
      console.error('Promise error:', err);
    });
};

readFilePromise();

// ============================================
// 3. ASYNC/AWAIT
// ============================================
console.log('\n=== Async/Await ===');

const asyncFunction = async () => {
  try {
    const data = await fs.readFile(__filename, 'utf8');
    console.log('Async/Await: File read, length:', data.length);
    
    await fs.writeFile('temp.txt', 'Hello from async/await');
    console.log('Async/Await: File written');
    
    await fs.unlink('temp.txt');
    console.log('Async/Await: File deleted');
  } catch (err) {
    console.error('Async/Await error:', err);
  }
};

asyncFunction();

// ============================================
// 4. PARALLEL EXECUTION
// ============================================
console.log('\n=== Parallel Execution ===');

const parallelExecution = async () => {
  try {
    // Sequential (slow)
    console.time('Sequential');
    await fs.writeFile('file1.txt', 'Content 1');
    await fs.writeFile('file2.txt', 'Content 2');
    await fs.writeFile('file3.txt', 'Content 3');
    console.timeEnd('Sequential');
    
    // Parallel (fast)
    console.time('Parallel');
    await Promise.all([
      fs.writeFile('file1.txt', 'Content 1'),
      fs.writeFile('file2.txt', 'Content 2'),
      fs.writeFile('file3.txt', 'Content 3')
    ]);
    console.timeEnd('Parallel');
    
    // Cleanup
    await Promise.all([
      fs.unlink('file1.txt'),
      fs.unlink('file2.txt'),
      fs.unlink('file3.txt')
    ]);
    console.log('Parallel: All files cleaned up');
  } catch (err) {
    console.error('Parallel error:', err);
  }
};

// Uncomment to run parallel execution
parallelExecution();

// ============================================
// 5. PROMISIFY (Converting callbacks to promises)
// ============================================
console.log('\n=== Promisify ===');

const readFilePromisified = promisify(fsCallback.readFile);

readFilePromisified(__filename, 'utf8')
  .then(data => {
    console.log('Promisified: File read, length:', data.length);
  })
  .catch(err => {
    console.error('Promisified error:', err);
  });

// ============================================
// 6. CREATING CUSTOM PROMISES
// ============================================
console.log('\n=== Custom Promises ===');

const delay = (ms) => {
  return new Promise((resolve, reject) => {
    if (ms < 0) {
      reject(new Error('Delay must be positive'));
      return;
    }
    setTimeout(() => {
      resolve(`Waited ${ms}ms`);
    }, ms);
  });
};

delay(1000)
  .then(result => {
    console.log('Custom Promise:', result);
    return delay(500);
  })
  .then(result => {
    console.log('Custom Promise:', result);
  })
  .catch(err => {
    console.error('Custom Promise error:', err);
  });

// ============================================
// 7. ASYNC ITERATION
// ============================================
console.log('\n=== Async Iteration ===');

const asyncGenerator = async function* () {
  for (let i = 0; i < 3; i++) {
    await delay(200);
    yield i;
  }
};

(async () => {
  for await (const value of asyncGenerator()) {
    console.log('Async iteration:', value);
  }
})();
