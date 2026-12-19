// ==UserScript==
// @name         Ultimate Mobile AdBlocker & Pro Experience (OMEGA)
// @namespace    https://github.com/Hibandd122/ChanQuangCao
// @version      8.1
// @description  Modular Universal Engine v8.1: chặn quảng cáo, popunder, social bar, WASM recovery xoay tên, preroll/TVC/VAST, bypass xác minh tuổi, mở link tải trực tiếp, mở khóa 1080p, tua 10s & chống tắt màn hình cho Pornhub, CosplayTele/Cossora, HentaiZ/Haiten, Rule34, Rule34Video, PhimSexHay/PhimSexMoi & XNhau.
// @author       [T]ris
// @homepageURL  https://github.com/Hibandd122/ChanQuangCao
// @supportURL   https://github.com/Hibandd122/ChanQuangCao/issues
// @downloadURL  https://raw.githubusercontent.com/Hibandd122/ChanQuangCao/main/pornhub_mobile_ultimate_adblock.user.js
// @updateURL    https://raw.githubusercontent.com/Hibandd122/ChanQuangCao/main/pornhub_mobile_ultimate_adblock.user.js
// @match        *://*.pornhub.com/*
// @match        *://pornhub.com/*
// @match        *://*.pornhubpremium.com/*
// @match        *://pornhubpremium.com/*
// @match        *://*.pornhub.org/*
// @match        *://pornhub.org/*
// @match        *://*.pornhub.net/*
// @match        *://pornhub.net/*
// @match        *://*.cosplaytele.com/*
// @match        *://cosplaytele.com/*
// @match        *://*.cossora.stream/*
// @match        *://cossora.stream/*
// @match        *://*.hentaiz.to/*
// @match        *://hentaiz.to/*
// @match        *://*.hentaiz.taxi/*
// @match        *://hentaiz.taxi/*
// @match        *://*.hentaiz.bike/*
// @match        *://hentaiz.bike/*
// @match        *://*.hentaivs.cam/*
// @match        *://hentaivs.cam/*
// @match        *://*.hentaiz2.com/*
// @match        *://hentaiz2.com/*
// @match        *://*.hentaiz.mov/*
// @match        *://hentaiz.mov/*
// @match        *://*.hentaivs.org/*
// @match        *://hentaivs.org/*
// @match        *://*.haiten.org/*
// @match        *://haiten.org/*
// @match        *://*.rule34.xxx/*
// @match        *://rule34.xxx/*
// @match        *://*.rule34video.com/*
// @match        *://rule34video.com/*
// @match        *://*.phimsexhay.ink/*
// @match        *://phimsexhay.ink/*
// @match        *://*.phimsexmoi.love/*
// @match        *://phimsexmoi.love/*
// @match        *://*.xnhau.sale/*
// @match        *://xnhau.sale/*
// @match        *://*.xnhau.nz/*
// @match        *://xnhau.nz/*
// @include      *://cosplaytele.*/*
// @include      *://*.cosplaytele.*/*
// @include      *://cossora.*/*
// @include      *://*.cossora.*/*
// @include      *://hentaiz.*/*
// @include      *://*.hentaiz.*/*
// @include      *://hentaiz2.*/*
// @include      *://*.hentaiz2.*/*
// @include      *://hentaivs.*/*
// @include      *://*.hentaivs.*/*
// @include      *://haiten.*/*
// @include      *://*.haiten.*/*
// @include      *://phimsexhay.*/*
// @include      *://*.phimsexhay.*/*
// @include      *://phimsexmoi.*/*
// @include      *://*.phimsexmoi.*/*
// @include      *://xnhau.*/*
// @include      *://*.xnhau.*/*
// @include      /^https?:\/\/(?:[a-z0-9_\-\.]+\.)?cosplaytele(?:\.(?:co|com|net|org|gov|edu|ac)\.[a-z]{2}|\.[a-z]{2,})(?:\/|:|$)/
// @include      /^https?:\/\/(?:[a-z0-9_\-\.]+\.)?cossora(?:\.(?:co|com|net|org|gov|edu|ac)\.[a-z]{2}|\.[a-z]{2,})(?:\/|:|$)/
// @include      /^https?:\/\/(?:[a-z0-9_\-\.]+\.)?hentai(?:z|vs)[0-9]*(?:\.(?:co|com|net|org|gov|edu|ac)\.[a-z]{2}|\.[a-z]{2,})(?:\/|:|$)/
// @include      /^https?:\/\/(?:[a-z0-9_\-\.]+\.)?haiten(?:\.(?:co|com|net|org|gov|edu|ac)\.[a-z]{2}|\.[a-z]{2,})(?:\/|:|$)/
// @include      /^https?:\/\/(?:[a-z0-9_\-\.]+\.)?phimsex(?:hay|moi)[a-z0-9-]*(?:\.(?:co|com|net|org|gov|edu|ac)\.[a-z]{2}|\.[a-z]{2,})(?:\/|:|$)/
// @include      /^https?:\/\/(?:[a-z0-9_\-\.]+\.)?xnhau[0-9]*(?:\.(?:co|com|net|org|gov|edu|ac)\.[a-z]{2}|\.[a-z]{2,})(?:\/|:|$)/
// @require      https://raw.githubusercontent.com/Hibandd122/ChanQuangCao/main/modules/core.js?v=8.1
// @require      https://raw.githubusercontent.com/Hibandd122/ChanQuangCao/main/modules/engines.js?v=8.1
// @require      https://raw.githubusercontent.com/Hibandd122/ChanQuangCao/main/modules/sites-global.js?v=8.1
// @require      https://raw.githubusercontent.com/Hibandd122/ChanQuangCao/main/modules/sites-vn.js?v=8.1
// @run-at       document-start
// @grant        none
// ==/UserScript==

(function (root) {
  'use strict';

  const AG = root.__AG_OMEGA__;
  if (!AG || !AG.active) return;

  try {
    AG.boot();
  } finally {
    try { delete root.__AG_OMEGA__; } catch (e) { root.__AG_OMEGA__ = undefined; }
  }
})(typeof globalThis !== 'undefined' ? globalThis : window);
