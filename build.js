#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = __dirname;
const META_FILE = path.join(ROOT, 'src', 'meta.js');
const OUTPUT_FILE = path.join(ROOT, 'pornhub_mobile_ultimate_adblock.user.js');

const MODULES = [
  'src/core/env.js',
  'src/core/network.js',
  'src/core/popup.js',
  'src/engines/ux.js',
  'src/engines/kvs.js',
  'src/engines/halim.js',
  'src/sites/pornhub.js',
  'src/sites/cosplaytele.js',
  'src/sites/hentaiz.js',
  'src/sites/rule34.js',
  'src/sites/phimsexhay.js',
  'src/sites/xnhau.js',
  'src/sites/bootstrap.js'
];

function build() {
  const meta = fs.readFileSync(META_FILE, 'utf8').trimEnd();
  const parts = [];

  for (const rel of MODULES) {
    const abs = path.join(ROOT, rel);
    if (!fs.existsSync(abs)) {
      throw new Error(`Missing module: ${rel}`);
    }
    const code = fs.readFileSync(abs, 'utf8').replace(/\r\n/g, '\n').trimEnd();
    // Validate each module's JS syntax independently inside a function scope
    new vm.Script(`(function () {\n'use strict';\n${code}\n});`, { filename: rel });
    parts.push(code);
  }

  const bundle =
    `${meta}\n\n` +
    `(function () {\n` +
    `  'use strict';\n\n` +
    `${parts.join('\n\n')}\n` +
    `})();\n`;

  // Validate final bundled output syntax before writing
  new vm.Script(bundle, { filename: 'pornhub_mobile_ultimate_adblock.user.js' });
  fs.writeFileSync(OUTPUT_FILE, bundle, 'utf8');

  const lineCount = bundle.split('\n').length - 1;
  console.log(`Built ${path.basename(OUTPUT_FILE)} from ${MODULES.length} modules (${lineCount} lines, ${Buffer.byteLength(bundle, 'utf8')} bytes).`);
}

build();
