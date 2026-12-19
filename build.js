#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = __dirname;
const PKG_FILE = path.join(ROOT, 'package.json');
const FILTERS_FILE = path.join(ROOT, 'chanquangcao_filters.txt');
const REPO = 'Hibandd122/ChanQuangCao';
const CDN_BASE = `https://cdn.jsdelivr.net/gh/${REPO}@main`;

const MODULES = [
  'modules/core.js',
  'modules/engines.js',
  'modules/sites-global.js',
  'modules/sites-vn.js'
];

const MAIN_FILE = path.join(ROOT, 'chanquangcao.user.js');
const MAIN_META_FILE = path.join(ROOT, 'chanquangcao.meta.js');
const BUNDLE_DIR = path.join(ROOT, 'dist');
const BUNDLE_FILE = path.join(BUNDLE_DIR, 'chanquangcao.bundle.user.js');
const BUNDLE_META_FILE = path.join(BUNDLE_DIR, 'chanquangcao.bundle.meta.js');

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
  '// @match        *://*.phimsexviet35.com/*',
  '// @match        *://phimsexviet35.com/*',
  '// @match        *://*.xnhau.sale/*',
  '// @match        *://xnhau.sale/*',
  '// @match        *://*.xnhau.nz/*',
  '// @match        *://xnhau.nz/*',
  '// @match        *://*.xnhauvn.com/*',
  '// @match        *://xnhauvn.com/*',
  '// @include      *://cosplaytele*.*/*',
  '// @include      *://*.cosplaytele*.*/*',
  '// @include      *://cossora*.*/*',
  '// @include      *://*.cossora*.*/*',
  '// @include      *://hentaiz*.*/*',
  '// @include      *://*.hentaiz*.*/*',
  '// @include      *://hentaivs*.*/*',
  '// @include      *://*.hentaivs*.*/*',
  '// @include      *://haiten*.*/*',
  '// @include      *://*.haiten*.*/*',
  '// @include      *://phimsexhay*.*/*',
  '// @include      *://*.phimsexhay*.*/*',
  '// @include      *://phimsexmoi*.*/*',
  '// @include      *://*.phimsexmoi*.*/*',
  '// @include      *://phimsexviet*.*/*',
  '// @include      *://*.phimsexviet*.*/*',
  '// @include      *://xnhau*.*/*',
  '// @include      *://*.xnhau*.*/*'
];

const BOOTSTRAP_CODE = `(function (window) {
  'use strict';

  const AG = window.__AG_OMEGA__;
  if (!AG || !AG.active) return;

  try {
    AG.boot();
  } finally {
    try { delete window.__AG_OMEGA__; } catch (e) { window.__AG_OMEGA__ = undefined; }
  }
})(typeof unsafeWindow !== 'undefined' ? unsafeWindow : window);`;

function readVersion({ bumpPatch = false } = {}) {
  const pkg = JSON.parse(fs.readFileSync(PKG_FILE, 'utf8'));
  let version = String(pkg.version || '8.5.0').trim();
  if (bumpPatch) {
    const parts = version.split('.').map(n => parseInt(n, 10) || 0);
    while (parts.length < 3) parts.push(0);
    parts[2] += 1;
    version = parts.join('.');
    pkg.version = version;
    fs.writeFileSync(PKG_FILE, `${JSON.stringify(pkg, null, 2)}\n`, 'utf8');
  }
  return version;
}

function syncFilterVersion(version) {
  if (!fs.existsSync(FILTERS_FILE)) return;
  const raw = fs.readFileSync(FILTERS_FILE, 'utf8').replace(/\r\n/g, '\n');
  const updated = raw.replace(/^!\s*Version:.*$/m, `! Version: ${version}`);
  if (updated !== raw) {
    fs.writeFileSync(FILTERS_FILE, updated, 'utf8');
  }
}

function renderHeader({ version, name, downloadPath, updatePath, requires = [] }) {
  const lines = [
    '// ==UserScript==',
    `// @name         ${name}`,
    `// @namespace    https://github.com/${REPO}`,
    `// @version      ${version}`,
    `// @description  Modular Universal Engine v${version}: chặn quảng cáo, popunder/tab-hijack, social bar, WASM recovery xoay tên, preroll/TVC/VAST, bypass xác minh tuổi, mở link tải trực tiếp, mở khóa 1080p, tua 10s & chống tắt màn hình cho Pornhub, CosplayTele/Cossora, HentaiZ/Haiten, Rule34, Rule34Video, PhimSexHay/PhimSexMoi/PhimSexViet & XNhau.`,
    '// @author       [T]ris',
    `// @homepageURL  https://github.com/${REPO}`,
    `// @supportURL   https://github.com/${REPO}/issues`,
    `// @downloadURL  ${CDN_BASE}/${downloadPath}`,
    `// @updateURL    ${CDN_BASE}/${updatePath}`,
    ...TARGET_RULES,
    ...requires.map(rel => `// @require      ${CDN_BASE}/${rel}`),
    '// @run-at       document-start',
    '// @inject-into  page',
    '// @grant        none',
    '// ==/UserScript=='
  ];
  return lines.join('\n');
}

function build({ checkOnly = false, bumpPatch = false } = {}) {
  const version = readVersion({ bumpPatch: !checkOnly && bumpPatch });
  const loaded = [];

  for (const rel of MODULES) {
    const abs = path.join(ROOT, rel);
    if (!fs.existsSync(abs)) {
      throw new Error(`Missing module: ${rel}`);
    }
    const code = fs.readFileSync(abs, 'utf8').replace(/\r\n/g, '\n').trimEnd();
    new vm.Script(code, { filename: rel });
    loaded.push({ rel, code });
  }

  const mainHeader = renderHeader({
    version,
    name: 'Ultimate Mobile AdBlocker & Pro Experience (OMEGA)',
    downloadPath: 'chanquangcao.user.js',
    updatePath: 'chanquangcao.meta.js',
    requires: MODULES
  });
  const mainMetaSource = `${mainHeader}\n`;
  const mainSource = `${mainHeader}\n\n${BOOTSTRAP_CODE}\n`;
  new vm.Script(mainSource, { filename: 'chanquangcao.user.js' });

  const bundleHeader = renderHeader({
    version,
    name: 'Ultimate Mobile AdBlocker & Pro Experience (OMEGA - Standalone Bundle)',
    downloadPath: 'dist/chanquangcao.bundle.user.js',
    updatePath: 'dist/chanquangcao.bundle.meta.js',
    requires: []
  });
  const bundleMetaSource = `${bundleHeader}\n`;
  const bundleSource =
    `${bundleHeader}\n\n` +
    `${loaded.map(m => m.code).join('\n\n')}\n\n` +
    `${BOOTSTRAP_CODE}\n`;
  new vm.Script(bundleSource, { filename: 'dist/chanquangcao.bundle.user.js' });

  if (checkOnly) {
    const targets = [
      [MAIN_META_FILE, mainMetaSource, 'chanquangcao.meta.js'],
      [MAIN_FILE, mainSource, 'chanquangcao.user.js'],
      [BUNDLE_META_FILE, bundleMetaSource, 'dist/chanquangcao.bundle.meta.js'],
      [BUNDLE_FILE, bundleSource, 'dist/chanquangcao.bundle.user.js']
    ];
    for (const [file, expected, label] of targets) {
      const cur = fs.existsSync(file) ? fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n') : '';
      if (cur !== expected) {
        throw new Error(`${label} is out of date. Run \`node build.js\`.`);
      }
    }
    console.log(`Check OK (v${version}): ${MODULES.length} standalone modules, meta files, thin main script, and dist bundle are valid & in sync.`);
    return;
  }

  syncFilterVersion(version);
  fs.mkdirSync(BUNDLE_DIR, { recursive: true });
  fs.writeFileSync(MAIN_META_FILE, mainMetaSource, 'utf8');
  fs.writeFileSync(MAIN_FILE, mainSource, 'utf8');
  fs.writeFileSync(BUNDLE_META_FILE, bundleMetaSource, 'utf8');
  fs.writeFileSync(BUNDLE_FILE, bundleSource, 'utf8');

  const mainLines = mainSource.split('\n').length - 1;
  const bundleLines = bundleSource.split('\n').length - 1;
  console.log(`Built v${version}: chanquangcao.user.js (${mainLines} lines, @require ${MODULES.length} modules via jsDelivr) + meta.js.`);
  console.log(`Built v${version}: dist/chanquangcao.bundle.user.js (${bundleLines} lines, standalone) + meta.js.`);
}

const checkOnly = process.argv.includes('--check');
const bumpPatch = process.argv.includes('--bump-patch');
build({ checkOnly, bumpPatch });
