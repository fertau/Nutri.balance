// Builds dev/index.html: the app page wrapped in a document, with the local platform stub.
// Usage: node dev/build.js && python3 -m http.server 8765 --directory dev
const fs = require('fs'), path = require('path');
const body = fs.readFileSync(path.join(__dirname, '../app/nutribalance.html'), 'utf8');
fs.writeFileSync(path.join(__dirname, 'index.html'),
  '<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
  '<title>Nutribalance (dev)</title><script src="stub.js?v=' + Date.now() + '"></script></head><body>' + body + '</body></html>');
console.log('dev/index.html listo');
