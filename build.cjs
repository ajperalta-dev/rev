const fs = require('node:fs');
const path = require('node:path');

// Publish only browser assets; the local HTTP server is not a Vercel Function.
const output = path.join(__dirname, 'dist');
fs.rmSync(output, { recursive: true, force: true });
const files = [
  'index.html', 'styles.css', 'app.js', 'manifest.webmanifest', 'sw.js',
  'assets/revolut-icon.svg', 'assets/apple-icon-from-svg-v1.png', 'assets/account.jpeg', 'assets/login.jpeg', 'assets/splash.jpeg',
];
for (const file of files) {
  const destination = path.join(output, file);
  fs.mkdirSync(path.dirname(destination), { recursive: true });
  fs.copyFileSync(path.join(__dirname, file), destination);
}
console.log(`Static build ready: ${files.length} files in dist/`);
