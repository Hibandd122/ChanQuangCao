// ==UserScript==
// @name         Ultimate Mobile AdBlocker & Pro Experience (OMEGA)
// @namespace    https://github.com/Hibandd122/ChanQuangCao
// @version      8.4
// @description  Modular Universal Engine v8.4: chặn quảng cáo, popunder/tab-hijack, social bar, WASM recovery xoay tên, preroll/TVC/VAST, bypass xác minh tuổi, mở link tải trực tiếp, mở khóa 1080p, tua 10s & chống tắt màn hình cho Pornhub, CosplayTele/Cossora, HentaiZ/Haiten, Rule34, Rule34Video, PhimSexHay/PhimSexMoi/PhimSexViet & XNhau.
// @author       [T]ris
// @homepageURL  https://github.com/Hibandd122/ChanQuangCao
// @supportURL   https://github.com/Hibandd122/ChanQuangCao/issues
// @downloadURL  https://raw.githubusercontent.com/Hibandd122/ChanQuangCao/main/chanquangcao.user.js
// @updateURL    https://raw.githubusercontent.com/Hibandd122/ChanQuangCao/main/chanquangcao.user.js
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
// @match        *://*.phimsexviet35.com/*
// @match        *://phimsexviet35.com/*
// @match        *://*.xnhau.sale/*
// @match        *://xnhau.sale/*
// @match        *://*.xnhau.nz/*
// @match        *://xnhau.nz/*
// @match        *://*.xnhauvn.com/*
// @match        *://xnhauvn.com/*
// @include      *://cosplaytele*.*/*
// @include      *://*.cosplaytele*.*/*
// @include      *://cossora*.*/*
// @include      *://*.cossora*.*/*
// @include      *://hentaiz*.*/*
// @include      *://*.hentaiz*.*/*
// @include      *://hentaivs*.*/*
// @include      *://*.hentaivs*.*/*
// @include      *://haiten*.*/*
// @include      *://*.haiten*.*/*
// @include      *://phimsexhay*.*/*
// @include      *://*.phimsexhay*.*/*
// @include      *://phimsexmoi*.*/*
// @include      *://*.phimsexmoi*.*/*
// @include      *://phimsexviet*.*/*
// @include      *://*.phimsexviet*.*/*
// @include      *://xnhau*.*/*
// @include      *://*.xnhau*.*/*
// @require      https://raw.githubusercontent.com/Hibandd122/ChanQuangCao/main/modules/core.js?v=8.4
// @require      https://raw.githubusercontent.com/Hibandd122/ChanQuangCao/main/modules/engines.js?v=8.4
// @require      https://raw.githubusercontent.com/Hibandd122/ChanQuangCao/main/modules/sites-global.js?v=8.4
// @require      https://raw.githubusercontent.com/Hibandd122/ChanQuangCao/main/modules/sites-vn.js?v=8.4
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
})(window);
