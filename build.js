#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = __dirname;
const VERSION = '8.1';
const REPO = 'Hibandd122/ChanQuangCao';
const RAW_BASE = `https://raw.githubusercontent.com/${REPO}/main`;

const MODULES = [
  'modules/core.js',
  'modules/engines.js',
  'modules/sites-global.js',
  'modules/sites-vn.js'
];

const MAIN_FILE = path.join(ROOT, 'pornhub_mobile_ultimate_adblock.user.js');
const BUNDLE_DIR = path.join(ROOT, 'dist');
const BUNDLE_FILE = path.join(BUNDLE_DIR, 'pornhub_mobile_ultimate_adblock.bundle.user.js');

const TARGET_RULES = [
  '// @match        *://*.pornhub.com/*',
  '// @match        *://pornhub.com/*',
  '// @match        *://*.pornhubpremium.com/*',
  '// @match        *://pornhubpremium.com/*',
  '// @match        *://*.pornhub.org/*',
  '// @match        *://pornhub.org/*',
  '// @match        *://*.pornhub.net/*',
  '// @match        *://pornhub.net/*',
  '// @match        *://*.cosplaytele.com/*',
  '// @match        *://cosplaytele.com/*',
  '// @match        *://*.cossora.stream/*',
  '// @match        *://cossora.stream/*',
  '// @match        *://*.hentaiz.to/*',
  '// @match        *://hentaiz.to/*',
  '// @match        *://*.hentaiz.taxi/*',
  '// @match        *://hentaiz.taxi/*',
  '// @match        *://*.hentaiz.bike/*',
  '// @match        *://hentaiz.bike/*',
  '// @match        *://*.hentaivs.cam/*',
  '// @match        *://hentaivs.cam/*',
  '// @match        *://*.hentaiz2.com/*',
  '// @match        *://hentaiz2.com/*',
  '// @match        *://*.hentaiz.mov/*',
  '// @match        *://hentaiz.mov/*',
  '// @match        *://*.hentaivs.org/*',
  '// @match        *://hentaivs.org/*',
  '// @match        *://*.haiten.org/*',
  '// @match        *://haiten.org/*',
  '// @match        *://*.rule34.xxx/*',
  '// @match        *://rule34.xxx/*',
  '// @match        *://*.rule34video.com/*',
  '// @match        *://rule34video.com/*',
  '// @match        *://*.phimsexhay.ink/*',
  '// @match        *://phimsexhay.ink/*',
  '// @match        *://*.phimsexmoi.love/*',
  '// @match        *://phimsexmoi.love/*',
  '// @match        *://*.xnhau.sale/*',
  '// @match        *://xnhau.sale/*',
  '// @match        *://*.xnhau.nz/*',
  '// @match        *://xnhau.nz/*',
  '// @include      *://cosplaytele.*/*',
  '// @include      *://*.cosplaytele.*/*',
  '// @include      *://cossora.*/*',
  '// @include      *://*.cossora.*/*',
  '// @include      *://hentaiz.*/*',
  '// @include      *://*.hentaiz.*/*',
  '// @include      *://hentaiz2.*/*',
  '// @include      *://*.hentaiz2.*/*',
  '// @include      *://hentaivs.*/*',
  '// @include      *://*.hentaivs.*/*',
  '// @include      *://haiten.*/*',
  '// @include      *://*.haiten.*/*',
  '// @include      *://phimsexhay.*/*',
  '// @include      *://*.phimsexhay.*/*',
  '// @include      *://phimsexmoi.*/*',
  '// @include      *://*.phimsexmoi.*/*',
  '// @include      *://xnhau.*/*',
  '// @include      *://*.xnhau.*/*',
  '// @include      /^https?:\\/\\/(?:[a-z0-9_\\-\\.]+\\.)?cosplaytele(?:\\.(?:co|com|net|org|gov|edu|ac)\\.[a-z]{2}|\\.[a-z]{2,})(?:\\/|:|$)/',
  '// @include      /^https?:\\/\\/(?:[a-z0-9_\\-\\.]+\\.)?cossora(?:\\.(?:co|com|net|org|gov|edu|ac)\\.[a-z]{2}|\\.[a-z]{2,})(?:\\/|:|$)/',
  '// @include      /^https?:\\/\\/(?:[a-z0-9_\\-\\.]+\\.)?hentai(?:z|vs)[0-9]*(?:\\.(?:co|com|net|org|gov|edu|ac)\\.[a-z]{2}|\\.[a-z]{2,})(?:\\/|:|$)/',
  '// @include      /^https?:\\/\\/(?:[a-z0-9_\\-\\.]+\\.)?haiten(?:\\.(?:co|com|net|org|gov|edu|ac)\\.[a-z]{2}|\\.[a-z]{2,})(?:\\/|:|$)/',
  '// @include      /^https?:\\/\\/(?:[a-z0-9_\\-\\.]+\\.)?phimsex(?:hay|moi)[a-z0-9-]*(?:\\.(?:co|com|net|org|gov|edu|ac)\\.[a-z]{2}|\\.[a-z]{2,})(?:\\/|:|$)/',
  '// @include      /^https?:\\/\\/(?:[a-z0-9_\\-\\.]+\\.)?xnhau[0-9]*(?:\\.(?:co|com|net|org|gov|edu|ac)\\.[a-z]{2}|\\.[a-z]{2,})(?:\\/|:|$)/'
];

const BOOTSTRAP_CODE = `(function (root) {
  'use strict';

  const AG = root.__AG_OMEGA__;
  if (!AG || !AG.active) return;

  try {
    AG.boot();
  } finally {
    try { delete root.__AG_OMEGA__; } catch (e) { root.__AG_OMEGA__ = undefined; }
  }
})(typeof globalThis !== 'undefined' ? globalThis : window);`;

function renderHeader({ name, downloadPath, requires = [] }) {
  const lines = [
    '// ==UserScript==',
    `// @name         ${name}`,
    `// @namespace    https://github.com/${REPO}`,
    `// @version      ${VERSION}`,
    '// @description  Modular Universal Engine v8.1: chặn quảng cáo, popunder, social bar, WASM recovery xoay tên, preroll/TVC/VAST, bypass xác minh tuổi, mở link tải trực tiếp, mở khóa 1080p, tua 10s & chống tắt màn hình cho Pornhub, CosplayTele/Cossora, HentaiZ/Haiten, Rule34, Rule34Video, PhimSexHay/PhimSexMoi & XNhau.',
    '// @author       [T]ris',
    `// @homepageURL  https://github.com/${REPO}`,
    `// @supportURL   https://github.com/${REPO}/issues`,
    `// @downloadURL  ${RAW_BASE}/${downloadPath}`,
    `// @updateURL    ${RAW_BASE}/${downloadPath}`,
    ...TARGET_RULES,
    ...requires.map(rel => `// @require      ${RAW_BASE}/${rel}?v=${VERSION}`),
    '// @run-at       document-start',
    '// @grant        none',
    '// ==/UserScript=='
  ];
  return lines.join('\n');
}

function build({ checkOnly = false } = {}) {
  const loaded = [];
  for (const rel of MODULES) {
    const abs = path.join(ROOT, rel);
    if (!fs.existsSync(abs)) {
      throw new Error(`Missing module: ${rel}`);
    }
    const code = fs.readFileSync(abs, 'utf8').replace(/\r\n/g, '\n').trimEnd();
    // Validate each standalone module independently
    new vm.Script(code, { filename: rel });
    loaded.push({ rel, code });
  }

  const mainHeader = renderHeader({
    name: 'Ultimate Mobile AdBlocker & Pro Experience (OMEGA)',
    downloadPath: 'pornhub_mobile_ultimate_adblock.user.js',
    requires: MODULES
  });
  const mainSource = `${mainHeader}\n\n${BOOTSTRAP_CODE}\n`;
  new vm.Script(mainSource, { filename: 'pornhub_mobile_ultimate_adblock.user.js' });

  const bundleHeader = renderHeader({
    name: 'Ultimate Mobile AdBlocker & Pro Experience (OMEGA - Standalone Bundle)',
    downloadPath: 'dist/pornhub_mobile_ultimate_adblock.bundle.user.js',
    requires: []
  });
  const bundleSource =
    `${bundleHeader}\n\n` +
    `${loaded.map(m => m.code).join('\n\n')}\n\n` +
    `${BOOTSTRAP_CODE}\n`;
  new vm.Script(bundleSource, { filename: 'dist/pornhub_mobile_ultimate_adblock.bundle.user.js' });

  if (checkOnly) {
    const curMain = fs.existsSync(MAIN_FILE) ? fs.readFileSync(MAIN_FILE, 'utf8').replace(/\r\n/g, '\n') : '';
    const curBundle = fs.existsSync(BUNDLE_FILE) ? fs.readFileSync(BUNDLE_FILE, 'utf8').replace(/\r\n/g, '\n') : '';
    if (curMain !== mainSource) {
      throw new Error('pornhub_mobile_ultimate_adblock.user.js is out of date. Run `node build.js`.');
    }
    if (curBundle !== bundleSource) {
      throw new Error('dist/pornhub_mobile_ultimate_adblock.bundle.user.js is out of date. Run `node build.js`.');
    }
    console.log(`Check OK: ${MODULES.length} standalone modules, thin main script, and dist bundle are valid & in sync.`);
    return;
  }

  fs.mkdirSync(BUNDLE_DIR, { recursive: true });
  fs.writeFileSync(MAIN_FILE, mainSource, 'utf8');
  fs.writeFileSync(BUNDLE_FILE, bundleSource, 'utf8');

  const mainLines = mainSource.split('\n').length - 1;
  const bundleLines = bundleSource.split('\n').length - 1;
  console.log(`Built pornhub_mobile_ultimate_adblock.user.js (${mainLines} lines, @require ${MODULES.length} modules).`);
  console.log(`Built dist/pornhub_mobile_ultimate_adblock.bundle.user.js (${bundleLines} lines, standalone).`);
}

const checkOnly = process.argv.includes('--check');
build({ checkOnly });
