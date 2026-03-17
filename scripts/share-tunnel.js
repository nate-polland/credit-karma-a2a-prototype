#!/usr/bin/env node
/**
 * Start a localtunnel to the dev server and print the shareable URL.
 * Usage: npm run share
 *        SHARE_PORT=3030 npm run share
 * Keep this process running while sharing; Ctrl+C to stop.
 */
const port = Number(process.env.SHARE_PORT || process.env.PORT || 3030);

const fs = require('fs');
const path = require('path');

async function main() {
  const lt = require('localtunnel');
  const tunnel = await lt({ port });
  const url = tunnel.url;
  console.log('\n  Shareable link: ' + url + '\n');
  console.log('  V2 prototype: ' + url + '/v2\n');
  console.log('  (Tunnel is open. Press Ctrl+C to close.)\n');
  try {
    const dir = path.resolve(__dirname, '..');
    fs.writeFileSync(path.join(dir, '.share-url'), url + '\n', 'utf8');
  } catch (_) {}
  tunnel.on('close', () => process.exit(0));
}

main().catch((err) => {
  console.error('Tunnel error:', err.message);
  process.exit(1);
});
