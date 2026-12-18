'use strict';

const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..', 'dist');
const required = [
  'index.html',
  'pages/changelog.html',
  'pages/help.html',
  'pages/privacy.html',
  'pages/status.html',
  'pages/terms.html',
  'assets/css/main.css',
  'assets/css/pages.css',
  'assets/js/main.js',
  'assets/favicon.svg'
];

const missing = required.filter((file) => !fs.existsSync(path.join(root, file)));
if (missing.length) {
  console.error('Missing build output:', missing.join(', '));
  process.exit(1);
}

const htmlFiles = required.filter((file) => file.endsWith('.html'));
for (const file of htmlFiles) {
  const html = fs.readFileSync(path.join(root, file), 'utf8');
  if (!html.includes('<!doctype html>') || !html.includes('<title>')) {
    console.error('Invalid HTML output:', file);
    process.exit(1);
  }
}
console.log('OK: ' + htmlFiles.length + ' rendered pages and all required assets exist.');
