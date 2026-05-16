'use strict';

const [, , messageFile] = process.argv;
const message = require('fs').readFileSync(messageFile, { encoding: 'utf-8' });

if (!/^[A-Z]+\-[0-9]+/.test(message)) {
  console.error('\x1B[0;1;41m'); // terminal style: red background
  console.error('please start the commit message with a JIRA ticket number');
  console.error('format: <prefix-in-capital>-<number> e.g. ACTVET-123');
  console.error('\x1B[0m'); // clear terminal styles
  process.exit(1);
}
