// ==UserScript==
// @name         Ultimate Mobile AdBlocker & Pro Experience (OMEGA)
// @namespace    https://github.com/Hibandd122/ChanQuangCao
// @version      8.6.0
// @description  Modular Universal Engine v8.6.0: chặn quảng cáo, popunder/tab-hijack, social bar, WASM recovery xoay tên, preroll/TVC/VAST, bypass xác minh tuổi, mở link tải trực tiếp, mở khóa 1080p, tua 10s & chống tắt màn hình cho Pornhub, CosplayTele/Cossora, HentaiZ/Haiten, Rule34, Rule34Video, PhimSexHay/PhimSexMoi/PhimSexViet & XNhau.
// @author       [T]ris
// @homepageURL  https://github.com/Hibandd122/ChanQuangCao
// @supportURL   https://github.com/Hibandd122/ChanQuangCao/issues
// @downloadURL  https://cdn.jsdelivr.net/gh/Hibandd122/ChanQuangCao@main/chanquangcao.user.js
// @updateURL    https://cdn.jsdelivr.net/gh/Hibandd122/ChanQuangCao@main/chanquangcao.meta.js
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
// @require      https://cdn.jsdelivr.net/gh/Hibandd122/ChanQuangCao@main/modules/core.js
// @require      https://cdn.jsdelivr.net/gh/Hibandd122/ChanQuangCao@main/modules/engines.js
// @require      https://cdn.jsdelivr.net/gh/Hibandd122/ChanQuangCao@main/modules/sites-global.js
// @require      https://cdn.jsdelivr.net/gh/Hibandd122/ChanQuangCao@main/modules/sites-vn.js
// @run-at       document-start
// @inject-into  page
// @grant        none
// ==/UserScript==

(function (window) {
  'use strict';

  const AG = window.__AG_OMEGA__;
  if (!AG || !AG.active) return;

  try {
    AG.boot();
  } finally {
    try { delete window.__AG_OMEGA__; } catch (e) { window.__AG_OMEGA__ = undefined; }
  }
})(typeof unsafeWindow !== 'undefined' ? unsafeWindow : window);
