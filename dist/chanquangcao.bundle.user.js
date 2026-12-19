// ==UserScript==
// @name         Ultimate Mobile AdBlocker & Pro Experience (OMEGA - Standalone Bundle)
// @namespace    https://github.com/Hibandd122/ChanQuangCao
// @version      8.6.0
// @description  Modular Universal Engine v8.6.0: chặn quảng cáo, popunder/tab-hijack, social bar, WASM recovery xoay tên, preroll/TVC/VAST, bypass xác minh tuổi, mở link tải trực tiếp, mở khóa 1080p, tua 10s & chống tắt màn hình cho Pornhub, CosplayTele/Cossora, HentaiZ/Haiten, Rule34, Rule34Video, PhimSexHay/PhimSexMoi/PhimSexViet & XNhau.
// @author       [T]ris
// @homepageURL  https://github.com/Hibandd122/ChanQuangCao
// @supportURL   https://github.com/Hibandd122/ChanQuangCao/issues
// @downloadURL  https://cdn.jsdelivr.net/gh/Hibandd122/ChanQuangCao@main/dist/chanquangcao.bundle.user.js
// @updateURL    https://cdn.jsdelivr.net/gh/Hibandd122/ChanQuangCao@main/dist/chanquangcao.bundle.meta.js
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
// @run-at       document-start
// @inject-into  page
// @grant        none
// ==/UserScript==

(function (window) {
  'use strict';

  const root = window;

  const NS_KEY = '__AG_OMEGA__';
  const BOOT_SYM = Symbol.for('antigravity.omega.booted');

  if (root[BOOT_SYM]) {
    root[NS_KEY] = { active: false };
    return;
  }

  // ==============================================================================
  // 0. STRICT TARGET-DOMAIN CLASSIFIER & CORE SAFE HELPERS
  // ==============================================================================
  const host = (window.location.hostname || '').toLowerCase();
  const isPH = /(?:^|\.)pornhub(?:premium)?\.(?:com|org|net)$/i.test(host);
  const isCossora = /(?:^|\.)cossora[a-z0-9-]*(?:\.(?:co|com|net|org|gov|edu|ac)\.[a-z]{2}|\.[a-z]{2,})$/i.test(host);
  const isCosplay =
    /(?:^|\.)cosplaytele[a-z0-9-]*(?:\.(?:co|com|net|org|gov|edu|ac)\.[a-z]{2}|\.[a-z]{2,})$/i.test(host) ||
    isCossora;
  const isHentaiZ = /(?:^|\.)hentai(?:z|vs)[a-z0-9-]*(?:\.(?:co|com|net|org|gov|edu|ac)\.[a-z]{2}|\.[a-z]{2,})$/i.test(host);
  const isHentaiZPortal = /^(?:www\.)?hentaiz\.to$/i.test(host);
  const isHaitenPlayer = /(?:^|\.)haiten[a-z0-9-]*(?:\.(?:co|com|net|org|gov|edu|ac)\.[a-z]{2}|\.[a-z]{2,})$/i.test(host);
  const isRule34 = /(?:^|\.)rule34\.xxx$/i.test(host);
  const isRule34Video = /(?:^|\.)rule34video\.com$/i.test(host);
  const isPhimSexHay = /(?:^|\.)phimsex(?:hay|moi|viet)[a-z0-9-]*(?:\.(?:co|com|net|org|gov|edu|ac)\.[a-z]{2}|\.[a-z]{2,})$/i.test(host);
  const isXNhau = /(?:^|\.)xnhau[a-z0-9-]*(?:\.(?:co|com|net|org|gov|edu|ac)\.[a-z]{2}|\.[a-z]{2,})$/i.test(host);

  const isTargetSite =
    isPH ||
    isCosplay ||
    isHentaiZ ||
    isHaitenPlayer ||
    isRule34 ||
    isRule34Video ||
    isPhimSexHay ||
    isXNhau;

  if (!isTargetSite) {
    root[NS_KEY] = { active: false };
    return;
  }

  root[BOOT_SYM] = true;

  const defineSafe = (obj, prop, descriptor) => {
    try {
      Object.defineProperty(obj, prop, descriptor);
      return true;
    } catch (e) {
      return false;
    }
  };

  const defineNoopFn = (prop, target = window) => {
    const noop = () => { };
    if (!defineSafe(target, prop, {
      get: () => noop,
      set: () => { },
      configurable: false
    })) {
      try { target[prop] = noop; } catch (e) { }
    }
  };

  const defineConst = (prop, value, target = window) => {
    if (!defineSafe(target, prop, {
      get: () => value,
      set: () => { },
      configurable: false,
      enumerable: true
    })) {
      try { target[prop] = value; } catch (e) { }
    }
  };

  const onReady = (fn) => {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', fn, { once: true });
    } else {
      fn();
    }
  };

  const observeDocument = (cb) => {
    if (typeof MutationObserver !== 'function') return null;
    const obs = new MutationObserver(cb);
    try {
      obs.observe(document, { childList: true, subtree: true });
    } catch (e) {
      onReady(() => {
        const docRoot = document.documentElement || document.body;
        if (docRoot) {
          try { obs.observe(docRoot, { childList: true, subtree: true }); } catch (err) { }
        }
      });
    }
    return obs;
  };

  const injectStyle = (id, cssText) => {
    const mount = () => {
      const existing = document.getElementById(id);
      if (existing) {
        if (existing.textContent !== cssText) existing.textContent = cssText;
        return true;
      }
      const parent = document.head || document.documentElement;
      if (!parent) return false;
      const style = document.createElement('style');
      style.id = id;
      style.textContent = cssText;
      parent.appendChild(style);
      return true;
    };

    if (mount()) return;
    const obs = observeDocument(() => {
      if (mount() && obs) obs.disconnect();
    });
    onReady(() => {
      mount();
      if (obs) obs.disconnect();
    });
  };

  const runInPageContext = (code) => {
    if (!code || typeof code !== 'string') return false;
    try {
      const parent = document.head || document.documentElement;
      if (!parent) return false;
      const s = document.createElement('script');
      s.textContent = code;
      parent.appendChild(s);
      s.remove();
      return true;
    } catch (e) {
      return false;
    }
  };

  const normalizeUrlStr = (input) => {
    if (!input) return '';
    if (typeof input === 'string') return input.trim();
    if (input instanceof URL) return input.href;
    if (typeof input === 'object' && typeof input.url === 'string') return input.url.trim();
    try {
      return String(input).trim();
    } catch (e) {
      return '';
    }
  };

  const parseUrlSafe = (raw) => {
    const str = normalizeUrlStr(raw);
    if (!str) return null;
    try {
      const base = window.location && window.location.href && window.location.href !== 'about:blank'
        ? window.location.href
        : 'https://' + (host || 'localhost') + '/';
      return new URL(str, base);
    } catch (e) {
      return null;
    }
  };

  const getSiteBase = (hostname) => {
    const parts = (hostname || '').toLowerCase().split('.').filter(Boolean);
    if (parts.length <= 2) return parts.join('.');
    const sld = parts[parts.length - 2];
    if (parts.length >= 3 && /^(?:co|com|net|org|gov|edu|ac)$/i.test(sld) && parts[parts.length - 1].length === 2) {
      return parts.slice(-3).join('.');
    }
    return parts.slice(-2).join('.');
  };

  const currentSiteBase = getSiteBase(host);

  const isSameSiteUrl = (raw) => {
    const parsed = parseUrlSafe(raw);
    if (!parsed) return false;
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return false;
    const targetHost = parsed.hostname.toLowerCase();
    return targetHost === host ||
      targetHost.endsWith('.' + currentSiteBase) ||
      targetHost === currentSiteBase;
  };

  // ==============================================================================
  // 1. UNIVERSAL AD-NETWORK ENGINE (AUTO-DETECTION + DYNAMIC WASM NEUTRALIZER)
  // ==============================================================================
  const BLOCKED_DOMAINS = [
    // TrafficJunky & Pornhub Ad Networks
    'trafficjunky.net',
    'trafficjunky.com',
    'adtng.com',
    'dzhjmp.com',
    'et-code.ru',
    'zesty-career.com',
    'diagramjawlineunhappy.com',
    // ExoClick Family
    'exoclick.com',
    'exosrv.com',
    'exdynsrv.com',
    'pemsrv.com',
    'magsrv.com',
    'realsrv.com',
    // TrafficStars & JuicyAds
    'trafficstars.com',
    'tsyndicate.com',
    'jads.co',
    'juicyads.com',
    // PopAds / PopCash / PropellerAds / Monetag / HilltopAds / Adsterra / Clickadu / AdCash / AdSpyglass
    'popads.net',
    'popcash.net',
    'propellerads.com',
    'monetag.com',
    'alwingulla.com',
    'hilltopads.net',
    'highperformanceformat.com',
    'topcreativeformat.com',
    'effectivegatecpm.com',
    'profitablegatecpm.com',
    'acscdn.com',
    'adcash.com',
    'clickadu.com',
    'adspyglass.com',
    'clickadilla.com',
    'plugrush.com',
    'trafficfactory.biz',
    'a-ads.com',
    // CosplayTele / Cossora Promo Domains
    'ourdreamersai13.com',
    'ourdream.ai',
    // HentaiZ / Adsterra / Clickadu Rotated Domains
    'janitorprecisiontrio.com',
    'frozenpayerpregnant.com',
    'clammyendearedkeg.com',
    'benchform.org',
    'biomanos.org',
    'cloudpiko.com',
    'sufae.com',
    'carwheelcn.com',
    'apiguinee.org',
    'mamshirt.com',
    'portalfluently.com',
    'static.nresystems.com',
    'guidepaparazzisurface.com',
    'cdn.show-creative1.com',
    'cdn.show-sb.com',
    // Rule34 / Rule34Video Rotated Ad/Promo Domains
    'endowmentoverhangutmost.com',
    'crakrevenue.go2cloud.org',
    'dreamserve.dev',
    'sadbaguette.com',
    'trialhd.com',
    'agtcmuohbt.in',
    'smartfloralab.com',
    'ku34bh9la09.com',
    // Trackers & PhimSexHay / XNhau Rotated Ad/Shortlink Domains
    'waust.at',
    'whos.amung.us',
    'dtscout.com',
    'dtscdn.com',
    'mssues.cc',
    'thlink.cc',
    'thlink.pages.dev',
    'bl68gb.com',
    'blau88tf.com',
    'ok999.me',
    '154.82.109.140',
    'marvelous-respond.com',
    'agileskincareunrented.com',
    'canceltrustingunderuse.com',
    'badlandlispyippee.com',
    'divisiondrearilyunfiled.com',
    'lethargyplatingsatin.com',
    'anytimebananarecoil.com',
    'acquirecardedsullen.com',
    '006mm88.com',
    '88833vip3.com',
    'ahfwpapuwfaf.in',
    'scakuvap.com',
    'shortlink.linkroyal.workers.dev',
    'th3plus.pages.dev',
    'vapshortlink.com',
    'coosync.com',
    'onmgaqjtedci.in',
    'bucklechemistdensity.com',
    'displayendpointstarring.com'
  ];

  const BLOCKED_PATH_PATTERNS = [
    /(?:^|\/)popunder(?:\.min)?\.js(?:$|\?)/i,
    /(?:^|\.)(?:ouo\.(?:io|press)|shrinkme\.io|exe\.io|fc\.lc)\/(?:js\/)?full-page-script\.js(?:$|\?)/i,
    /(?:^|\.)linkvertise\.com\/(?:cdn\/)?linkvertise(?:\.min)?\.js(?:$|\?)/i,
    /\/assets\/xpopup\.js(?:$|\?)/i,
    /devtools-detector/i
  ];

  const ADSTERRA_HEX_PATH_RE = /^\/(?:1|3|14)\/[0-9a-f]{32}(?:$|\?)/i;
  const ADSTERRA_EXTRA_PATH_RE = /^(?:\/[0-9a-f]{32}\/invoke\.js|\/[0-9a-f]{2}\/[0-9a-f]{2}\/[0-9a-f]{2}\/[0-9a-f]{32}\.js)(?:$|\?)/i;
  const UNIVERSAL_AD_PATH_RE = /(?:\/(?:on|bn)\.js(?:$|\?)|\/lv\/esnk\/|\/t\/\d+\/fret\/|\/get\/\d+\?[^#]*zoneid=|\/jserror\?type=(?:banner|onclick|inpage|tag)|\/sbar\.json|\/sfp\.js|\/dnn2hkn8|\/puclc\?|\/pixel\/(?:ase|sbs|sbe|sbls))/i;
  const SAFE_THIRD_PARTY_CDN_RE = /^(?:challenges\.cloudflare\.com|cdnjs\.cloudflare\.com|cdn\.jsdelivr\.net|unpkg\.com|code\.jquery\.com|ajax\.googleapis\.com|fonts\.googleapis\.com)$/i;

  let adsterraArmed = false;
  const armAdsterraEngine = () => {
    if (adsterraArmed) return;
    adsterraArmed = true;
    defineConst('ppc', 1);
    defineConst('placementKey', Object.freeze([]));
  };

  let clickaduArmed = false;
  const armClickaduEngine = () => {
    if (clickaduArmed) return;
    clickaduArmed = true;
    defineConst('_cl_ab', '0');
    defineConst('_cl_trid', '');
  };

  const armBannerNetworkEngine = ({ juicy = false, exo = false, trafficStars = false } = {}) => {
    if (juicy) {
      defineSafe(window, 'adsbyjuicy', {
        get: () => ({ push: () => 0, length: 0 }),
        set: () => { },
        configurable: false
      });
    }
    if (exo) {
      defineSafe(window, 'AdProvider', {
        get: () => ({ push: () => 0, length: 0 }),
        set: () => { },
        configurable: false
      });
    }
    if (trafficStars) {
      defineNoopFn('TSOutstreamVideo');
    }
  };

  // Dynamic WASM-Recovery Auto-Neutralizer
  const WASM_RECOVERY_CALL_RE = /^\s*(?:(?:window|self|globalThis)\.)?([a-zA-Z_$][a-zA-Z0-9_$]{3,24})\s*\(/;
  const PROTECTED_GLOBAL_NAMES = new Set([
    'console', 'document', 'window', 'self', 'globalThis', 'top', 'parent', 'frames',
    'navigator', 'location', 'history', 'screen', 'performance', 'crypto', 'localStorage', 'sessionStorage',
    'fetch', 'XMLHttpRequest', 'WebSocket', 'EventSource', 'Worker', 'SharedWorker',
    'setTimeout', 'clearTimeout', 'setInterval', 'clearInterval', 'setImmediate', 'clearImmediate',
    'requestAnimationFrame', 'cancelAnimationFrame', 'requestIdleCallback', 'cancelIdleCallback', 'queueMicrotask',
    'Promise', 'Error', 'TypeError', 'ReferenceError', 'SyntaxError', 'RangeError', 'URIError', 'EvalError',
    'Function', 'Object', 'Array', 'Number', 'String', 'Boolean', 'Symbol', 'BigInt', 'Math', 'Date', 'JSON', 'RegExp',
    'Map', 'Set', 'WeakMap', 'WeakSet', 'Proxy', 'Reflect', 'Intl', 'WebAssembly',
    'ArrayBuffer', 'SharedArrayBuffer', 'DataView', 'Int8Array', 'Uint8Array', 'Uint8ClampedArray',
    'Int16Array', 'Uint16Array', 'Int32Array', 'Uint32Array', 'Float32Array', 'Float64Array',
    'eval', 'isNaN', 'isFinite', 'parseInt', 'parseFloat', 'encodeURI', 'decodeURI', 'encodeURIComponent', 'decodeURIComponent',
    'atob', 'btoa', 'structuredClone',
    'alert', 'confirm', 'prompt', 'open', 'close', 'print', 'stop', 'focus', 'blur',
    'scroll', 'scrollTo', 'scrollBy', 'resizeTo', 'resizeBy', 'moveTo', 'moveBy',
    'postMessage', 'dispatchEvent', 'addEventListener', 'removeEventListener', 'getComputedStyle', 'matchMedia',
    'URL', 'URLSearchParams', 'Headers', 'Request', 'Response', 'FormData', 'Blob', 'File', 'FileReader',
    'AbortController', 'AbortSignal', 'Event', 'CustomEvent', 'MouseEvent', 'PointerEvent', 'KeyboardEvent',
    'TouchEvent', 'MessageEvent', 'MutationObserver', 'IntersectionObserver', 'ResizeObserver', 'PerformanceObserver',
    'Element', 'HTMLElement', 'Node', 'Document', 'DocumentFragment', 'ShadowRoot', 'Range', 'Selection',
    'Image', 'Audio', 'Option', 'Text', 'Comment',
    'void', 'typeof', 'delete', 'throw', 'return', 'catch', 'while', 'switch', 'function', 'class', 'import', 'await', 'yield',
    'jQuery', 'jwplayer', 'Artplayer', 'fluidPlayer', 'videojs', 'Plyr', 'Hls', 'MGP', 'MG_Utils', 'MG_Modal', 'xnPlayer', 'kt_player'
  ]);

  const extractAndNeutralizeWasmRecovery = (handlerStr) => {
    if (typeof handlerStr !== 'string' || !handlerStr) return;
    const match = WASM_RECOVERY_CALL_RE.exec(handlerStr);
    if (!match) return;
    const fnName = match[1];
    if (!fnName || PROTECTED_GLOBAL_NAMES.has(fnName)) return;
    defineNoopFn(fnName);
  };

  const neutralizeWasmRecoveryFromScript = (node) => {
    if (!node || typeof node.getAttribute !== 'function') return;
    try {
      const onErr = node.getAttribute('onerror');
      const onLoad = node.getAttribute('onload');
      if (onErr) extractAndNeutralizeWasmRecovery(onErr);
      if (onLoad) extractAndNeutralizeWasmRecovery(onLoad);
    } catch (e) { }
  };

  const neutralizeScriptNode = (node) => {
    if (!node || node.tagName !== 'SCRIPT') return;
    try {
      neutralizeWasmRecoveryFromScript(node);
      node.__agBlockedScript = true;
      node.type = 'javascript/blocked';
      node.onerror = null;
      node.onload = null;
      node.removeAttribute('onerror');
      node.removeAttribute('onload');
      node.removeAttribute('src');
      node.removeAttribute('data-src');
      node.remove();
    } catch (e) { }
  };

  const matchesBlockedDomain = (hostname) => {
    const h = (hostname || '').toLowerCase();
    if (!h) return false;
    return BLOCKED_DOMAINS.some(d => h === d || h.endsWith('.' + d));
  };

  const isAdScript = (rawUrl) => {
    const str = normalizeUrlStr(rawUrl);
    if (!str) return false;
    const lower = str.toLowerCase();

    const parsed = parseUrlSafe(str);
    if (parsed && parsed.hostname.toLowerCase() === 'challenges.cloudflare.com') {
      return false;
    }
    if (
      parsed &&
      isSameSiteUrl(str) &&
      parsed.pathname.toLowerCase().includes('/player/html.php')
    ) {
      return false;
    }

    if (parsed && matchesBlockedDomain(parsed.hostname)) return true;
    if (!parsed && BLOCKED_DOMAINS.some(d => lower.includes(d))) return true;

    const fullPath = parsed ? (parsed.hostname + parsed.pathname + parsed.search) : str;
    if (BLOCKED_PATH_PATTERNS.some(re => re.test(fullPath))) return true;

    const pathAndQuery = parsed ? (parsed.pathname + parsed.search) : str;

    if (isPH && /\/_xa\/ads(?:_batch)?(?:$|\?|\/)/i.test(pathAndQuery)) {
      return true;
    }

    if (ADSTERRA_HEX_PATH_RE.test(pathAndQuery) || ADSTERRA_EXTRA_PATH_RE.test(pathAndQuery)) {
      armAdsterraEngine();
      return true;
    }
    if (UNIVERSAL_AD_PATH_RE.test(pathAndQuery)) {
      if (/\/(?:sbar\.json|sfp\.js)/i.test(pathAndQuery)) {
        armAdsterraEngine();
      } else if (/\/(?:t\/\d+\/fret\/|get\/\d+\?[^#]*zoneid=|lv\/esnk\/)/i.test(pathAndQuery)) {
        armClickaduEngine();
      }
      return true;
    }
    return false;
  };

  const nativeScriptSrcDesc = window.HTMLScriptElement
    ? Object.getOwnPropertyDescriptor(window.HTMLScriptElement.prototype, 'src')
    : null;
  const nativeIframeSrcDesc = window.HTMLIFrameElement
    ? Object.getOwnPropertyDescriptor(window.HTMLIFrameElement.prototype, 'src')
    : null;

  const hooks = {
    onPlayerScriptCreated: null,
    isSiteBlockedNode: null
  };

  const isCrossOriginCfAsyncDisabled = (url) => {
    if (!url || isSameSiteUrl(url)) return false;
    const parsed = parseUrlSafe(url);
    return !parsed || !SAFE_THIRD_PARTY_CDN_RE.test(parsed.hostname);
  };

  const isUniversalAdScriptNode = (node) => {
    if (!node || node.tagName !== 'SCRIPT') return false;
    if (node.__agBlockedScript) return true;
    const src = node.getAttribute('src') || node.getAttribute('data-src') || '';
    if (hooks.onPlayerScriptCreated && hooks.onPlayerScriptCreated(node, src)) {
      return false;
    }
    if (isAdScript(src)) return true;
    if (
      node.hasAttribute('data-clbaid') ||
      node.hasAttribute('data-clocid') ||
      node.hasAttribute('data-xnag') ||
      node.getAttribute('data-r34c') === 'ads'
    ) {
      if (node.hasAttribute('data-clbaid') || node.hasAttribute('data-clocid')) {
        armClickaduEngine();
      }
      return true;
    }
    if (node.getAttribute('data-cfasync') === 'false' && isCrossOriginCfAsyncDisabled(src)) {
      return true;
    }
    if (node.settings && typeof node.settings === 'object' && isCrossOriginCfAsyncDisabled(src)) {
      return true;
    }
    return false;
  };

  const isNodeBlockedForInsert = (node) => {
    if (!node || node.nodeType !== 1) return false;
    const tag = node.tagName;
    if (tag === 'SCRIPT') {
      const src = node.getAttribute('src') || node.getAttribute('data-src') || '';
      if (hooks.onPlayerScriptCreated && hooks.onPlayerScriptCreated(node, src)) {
        return false;
      }
      if (isUniversalAdScriptNode(node)) return true;
      if (hooks.isSiteBlockedNode && hooks.isSiteBlockedNode(node)) return true;
      return false;
    }
    if (tag === 'IFRAME') {
      const src = node.getAttribute('src') || '';
      if (isAdScript(src)) return true;
      if (hooks.isSiteBlockedNode && hooks.isSiteBlockedNode(node)) return true;
      return false;
    }
    if (tag === 'TEMPLATE' && node.getAttribute('data-r34c') === 'ads') {
      return true;
    }
    if (typeof node.hasAttribute === 'function' && node.hasAttribute('data-cl-overlay')) {
      return true;
    }
    return false;
  };

  const sanitizeBeforeInsert = (node) => {
    if (!node) return false;
    if (node.nodeType === 1) {
      if (isNodeBlockedForInsert(node)) {
        if (node.tagName === 'SCRIPT') neutralizeScriptNode(node);
        return true;
      }
      return false;
    }
    if (node.nodeType === 11 && node.querySelectorAll && node.childElementCount > 0) {
      try {
        node.querySelectorAll('script, iframe, template[data-r34c="ads"]').forEach(el => {
          if (isNodeBlockedForInsert(el)) {
            if (el.tagName === 'SCRIPT') neutralizeScriptNode(el);
            else el.remove();
          }
        });
      } catch (e) { }
    }
    return false;
  };

  if (window.Node && window.Node.prototype) {
    const origAppendChild = window.Node.prototype.appendChild;
    const origInsertBefore = window.Node.prototype.insertBefore;
    if (typeof origAppendChild === 'function') {
      try {
        window.Node.prototype.appendChild = function (node) {
          if (sanitizeBeforeInsert(node)) return node;
          return origAppendChild.apply(this, arguments);
        };
      } catch (e) { }
    }
    if (typeof origInsertBefore === 'function') {
      try {
        window.Node.prototype.insertBefore = function (node) {
          if (sanitizeBeforeInsert(node)) return node;
          return origInsertBefore.apply(this, arguments);
        };
      } catch (e) { }
    }
  }

  if (window.Element && window.Element.prototype) {
    const wrapVariadicInsert = (proto, methodName, keepSelfOnEmpty = false) => {
      const origFn = proto[methodName];
      if (typeof origFn !== 'function') return;
      try {
        proto[methodName] = function () {
          if (arguments.length === 0) return origFn.apply(this, arguments);
          const filtered = [];
          let blockedAny = false;
          for (let i = 0; i < arguments.length; i++) {
            const arg = arguments[i];
            if (arg && typeof arg === 'object' && sanitizeBeforeInsert(arg)) {
              blockedAny = true;
              continue;
            }
            filtered.push(arg);
          }
          if (!blockedAny) return origFn.apply(this, arguments);
          if (filtered.length === 0 && keepSelfOnEmpty) return;
          if (filtered.length === 0) return;
          return origFn.apply(this, filtered);
        };
      } catch (e) { }
    };

    wrapVariadicInsert(window.Element.prototype, 'append', false);
    wrapVariadicInsert(window.Element.prototype, 'prepend', false);
    wrapVariadicInsert(window.Element.prototype, 'before', false);
    wrapVariadicInsert(window.Element.prototype, 'after', false);
    wrapVariadicInsert(window.Element.prototype, 'replaceWith', true);

    const origInsertAdjacentElement = window.Element.prototype.insertAdjacentElement;
    if (typeof origInsertAdjacentElement === 'function') {
      try {
        window.Element.prototype.insertAdjacentElement = function (position, element) {
          if (sanitizeBeforeInsert(element)) return element;
          return origInsertAdjacentElement.apply(this, arguments);
        };
      } catch (e) { }
    }
  }

  const origCreateElement = document.createElement;
  document.createElement = function (tagName) {
    const el = origCreateElement.apply(this, arguments);
    const tag = typeof tagName === 'string' ? tagName.toLowerCase() : '';

    if (tag === 'script') {
      const origSetAttribute = el.setAttribute;
      const origSetAttributeNS = el.setAttributeNS;

      const markBlockedScript = () => {
        el.__agBlockedScript = true;
        neutralizeWasmRecoveryFromScript(el);
        try {
          el.type = 'javascript/blocked';
          el.removeAttribute('onerror');
          el.removeAttribute('onload');
        } catch (e) { }
      };

      const handleScriptSrc = (val) => {
        if (el.__agBlockedScript) {
          return false;
        }
        if (hooks.onPlayerScriptCreated && hooks.onPlayerScriptCreated(el, val)) {
          return true;
        }
        if (
          isAdScript(val) ||
          (el.getAttribute('data-cfasync') === 'false' && isCrossOriginCfAsyncDisabled(val)) ||
          (el.settings && typeof el.settings === 'object' && isCrossOriginCfAsyncDisabled(val))
        ) {
          markBlockedScript();
          return false;
        }
        return true;
      };

      const handleScriptAttr = (name, val) => {
        if (typeof name !== 'string') return true;
        const lowerName = name.toLowerCase();
        if (lowerName === 'src') {
          return handleScriptSrc(val);
        }
        if (el.__agBlockedScript && (lowerName === 'onerror' || lowerName === 'onload')) {
          extractAndNeutralizeWasmRecovery(String(val || ''));
          return false;
        }
        if (
          lowerName === 'data-clbaid' ||
          lowerName === 'data-clocid' ||
          lowerName === 'data-xnag' ||
          (lowerName === 'data-r34c' && String(val || '') === 'ads')
        ) {
          if (lowerName === 'data-clbaid' || lowerName === 'data-clocid') {
            armClickaduEngine();
          }
          markBlockedScript();
          try {
            el.removeAttribute('src');
            el.removeAttribute('data-src');
          } catch (e) { }
        } else if (lowerName === 'data-cfasync' && String(val || '') === 'false') {
          const curSrc = el.getAttribute('src') || '';
          if (isCrossOriginCfAsyncDisabled(curSrc)) {
            markBlockedScript();
            try { el.removeAttribute('src'); } catch (e) { }
          }
        }
        return true;
      };

      el.setAttribute = function (name, val) {
        if (!handleScriptAttr(name, val)) return;
        return origSetAttribute.apply(this, arguments);
      };

      if (origSetAttributeNS) {
        el.setAttributeNS = function (ns, name, val) {
          if (!handleScriptAttr(name, val)) return;
          return origSetAttributeNS.apply(this, arguments);
        };
      }

      if (nativeScriptSrcDesc && nativeScriptSrcDesc.get && nativeScriptSrcDesc.set) {
        defineSafe(el, 'src', {
          get: () => nativeScriptSrcDesc.get.call(el),
          set: (url) => {
            if (!handleScriptSrc(url)) return;
            nativeScriptSrcDesc.set.call(el, url);
          },
          configurable: true
        });
      }
    } else if (tag === 'iframe') {
      const origSetAttribute = el.setAttribute;
      const origSetAttributeNS = el.setAttributeNS;

      el.setAttribute = function (name, val) {
        if (typeof name === 'string' && name.toLowerCase() === 'src' && isAdScript(val)) {
          return;
        }
        return origSetAttribute.apply(this, arguments);
      };

      if (origSetAttributeNS) {
        el.setAttributeNS = function (ns, name, val) {
          if (typeof name === 'string' && name.toLowerCase() === 'src' && isAdScript(val)) {
            return;
          }
          return origSetAttributeNS.apply(this, arguments);
        };
      }

      if (nativeIframeSrcDesc && nativeIframeSrcDesc.get && nativeIframeSrcDesc.set) {
        defineSafe(el, 'src', {
          get: () => nativeIframeSrcDesc.get.call(el),
          set: (url) => {
            if (isAdScript(url)) return;
            nativeIframeSrcDesc.set.call(el, url);
          },
          configurable: true
        });
      }
    }

    return el;
  };

  const purgeUniversalAdNode = (node) => {
    if (!node || node.nodeType !== 1) return;
    if (node.tagName === 'SCRIPT') {
      if (isUniversalAdScriptNode(node)) {
        neutralizeScriptNode(node);
      }
      return;
    }
    if (node.tagName === 'IFRAME') {
      if (isAdScript(node.getAttribute('src') || '')) {
        node.remove();
      }
      return;
    }
    if (typeof node.hasAttribute === 'function' && node.hasAttribute('data-cl-overlay')) {
      node.remove();
      return;
    }
    if (node.querySelectorAll) {
      node.querySelectorAll('script[src], script[data-src], script[data-clbaid], script[data-clocid], script[data-xnag], script[data-r34c="ads"], script[data-cfasync="false"], iframe[src], [data-cl-overlay]').forEach(el => {
        if (el !== node) purgeUniversalAdNode(el);
      });
    }
  };

  document.addEventListener('beforescriptexecute', (e) => {
    if (isUniversalAdScriptNode(e.target)) {
      e.preventDefault();
      neutralizeScriptNode(e.target);
    }
  }, true);

  observeDocument((mutations) => {
    for (const m of mutations) {
      for (const node of m.addedNodes) {
        purgeUniversalAdNode(node);
      }
    }
  });

  onReady(() => {
    purgeUniversalAdNode(document.documentElement);
  });

  if (typeof window.fetch === 'function') {
    const origFetch = window.fetch;
    try {
      window.fetch = function (input) {
        const url = normalizeUrlStr(input);
        if (isAdScript(url)) {
          return Promise.reject(new TypeError('Blocked ad request'));
        }
        return origFetch.apply(window, arguments);
      };
    } catch (e) { }
  }

  if (navigator && typeof navigator.sendBeacon === 'function') {
    const origSendBeacon = navigator.sendBeacon;
    try {
      navigator.sendBeacon = function (url) {
        if (isAdScript(url)) return true;
        return origSendBeacon.apply(this, arguments);
      };
    } catch (e) { }
  }

  if (window.XMLHttpRequest && window.XMLHttpRequest.prototype) {
    const origXhrOpen = window.XMLHttpRequest.prototype.open;
    const origXhrSetHeader = window.XMLHttpRequest.prototype.setRequestHeader;
    const origXhrSend = window.XMLHttpRequest.prototype.send;
    const origXhrAbort = window.XMLHttpRequest.prototype.abort;

    const resetBlockedXhrProps = (xhr) => {
      try { delete xhr.readyState; } catch (e) { }
      try { delete xhr.status; } catch (e) { }
      try { delete xhr.statusText; } catch (e) { }
      try { delete xhr.responseText; } catch (e) { }
      try { delete xhr.response; } catch (e) { }
    };

    window.XMLHttpRequest.prototype.open = function (method, url) {
      this.__agReqId = (this.__agReqId || 0) + 1;
      if (isAdScript(url)) {
        this.__agBlocked = true;
        defineSafe(this, 'readyState', { value: 1, configurable: true, writable: true });
        return;
      }
      if (this.__agBlocked) {
        resetBlockedXhrProps(this);
      }
      this.__agBlocked = false;
      return origXhrOpen.apply(this, arguments);
    };

    window.XMLHttpRequest.prototype.setRequestHeader = function () {
      if (this.__agBlocked) return;
      return origXhrSetHeader.apply(this, arguments);
    };

    window.XMLHttpRequest.prototype.send = function () {
      if (this.__agBlocked) {
        const xhr = this;
        const reqId = xhr.__agReqId;
        setTimeout(() => {
          if (!xhr.__agBlocked || xhr.__agReqId !== reqId) return;
          try {
            defineSafe(xhr, 'readyState', { value: 4, configurable: true, writable: true });
            defineSafe(xhr, 'status', { value: 0, configurable: true, writable: true });
            defineSafe(xhr, 'statusText', { value: '', configurable: true, writable: true });
            defineSafe(xhr, 'responseText', { value: '', configurable: true, writable: true });
            defineSafe(xhr, 'response', { value: '', configurable: true, writable: true });

            if (typeof xhr.dispatchEvent === 'function' && typeof Event === 'function') {
              xhr.dispatchEvent(new Event('readystatechange'));
              xhr.dispatchEvent(new Event('error'));
              xhr.dispatchEvent(new Event('loadend'));
            } else {
              const mkEvt = (type) => (typeof Event === 'function' ? new Event(type) : { type });
              if (typeof xhr.onreadystatechange === 'function') xhr.onreadystatechange(mkEvt('readystatechange'));
              if (typeof xhr.onerror === 'function') xhr.onerror(mkEvt('error'));
              if (typeof xhr.onloadend === 'function') xhr.onloadend(mkEvt('loadend'));
            }
          } catch (e) { }
        }, 0);
        return;
      }
      return origXhrSend.apply(this, arguments);
    };

    if (typeof origXhrAbort === 'function') {
      window.XMLHttpRequest.prototype.abort = function () {
        this.__agReqId = (this.__agReqId || 0) + 1;
        if (this.__agBlocked) {
          this.__agBlocked = false;
          resetBlockedXhrProps(this);
          return;
        }
        return origXhrAbort.apply(this, arguments);
      };
    }
  }

  // ==============================================================================
  // 2. UNIVERSAL POPUP/POPUNDER KILLER & DIRECT-LINK UNWRAPPER ENGINE
  // ==============================================================================
  const isStrictStreamingSite =
    (isHentaiZ && !isHentaiZPortal) || isCossora || isPhimSexHay || isXNhau || isRule34Video;

  const isBlockedPopupUrl = (rawUrl) => {
    const str = normalizeUrlStr(rawUrl);
    if (!str || /^about:blank/i.test(str)) {
      return isStrictStreamingSite;
    }
    const lower = str.toLowerCase();
    if (
      isAdScript(str) ||
      lower.includes('interstitial') ||
      lower.includes('shorturl.at') ||
      lower.includes('ouo.io') ||
      lower.includes('ouo.press') ||
      lower.includes('exe.io') ||
      lower.includes('shrinkme.io') ||
      lower.includes('fc.lc') ||
      ((isPhimSexHay || isXNhau) && lower.includes('bit.ly'))
    ) {
      return true;
    }
    if (isStrictStreamingSite && !isSameSiteUrl(str)) {
      return true;
    }
    return false;
  };

  const isHttpExternalUrl = (raw) => {
    const parsed = parseUrlSafe(raw);
    return !!(
      parsed &&
      (parsed.protocol === 'http:' || parsed.protocol === 'https:') &&
      !isSameSiteUrl(raw)
    );
  };

  const nativeOpen = window.open;
  const guardedOpen = function (url) {
    if (!isHentaiZPortal) {
      return null;
    }
    if (isBlockedPopupUrl(url)) {
      return null;
    }
    return nativeOpen.apply(window, arguments);
  };

  if (!isHentaiZPortal) {
    if (!defineSafe(window, 'open', {
      get: () => guardedOpen,
      set: () => { },
      configurable: false
    })) {
      try { window.open = guardedOpen; } catch (e) { }
    }

    const noopNull = () => null;
    defineSafe(window, 'onclopen', {
      get: () => noopNull,
      set: () => { },
      configurable: false
    });

    injectStyle('antigravity-core-clean', `
      [data-cl-overlay] {
        display: none !important;
        visibility: hidden !important;
        width: 0 !important;
        height: 0 !important;
        opacity: 0 !important;
        pointer-events: none !important;
        z-index: -9999 !important;
      }
    `);
  } else {
    try { window.open = guardedOpen; } catch (e) { }
  }

  const PATCHED_WIN_SYM = Symbol.for('antigravity.omega.winPatched');

  const patchAnchorClickProto = (anchorProto) => {
    if (!anchorProto || typeof anchorProto.click !== 'function' || anchorProto.click.__agGuarded) return;
    const origAnchorClick = anchorProto.click;
    const guardedClick = function () {
      const href = this.href || (typeof this.getAttribute === 'function' ? this.getAttribute('href') : '') || '';
      const targetAttr = (this.target || (typeof this.getAttribute === 'function' ? this.getAttribute('target') : '') || '').toLowerCase();
      const isHttpExternal = isHttpExternalUrl(href);
      const isHiddenPopAnchor = isPhimSexHay && /^bb\d+$/i.test(this.id || '');
      const hasDownloadAttr = typeof this.hasAttribute === 'function' && this.hasAttribute('download');
      const isNavigableHref = !!href && !/^(?:#|javascript:)/i.test(href);

      if (
        isAdScript(href) ||
        isHiddenPopAnchor ||
        (!isHentaiZPortal && !hasDownloadAttr && (
          isHttpExternal ||
          targetAttr === '_blank' ||
          (isNavigableHref && isBlockedPopupUrl(href))
        )) ||
        (!hasDownloadAttr && !this.isConnected && isHttpExternal && targetAttr === '_blank')
      ) {
        return;
      }
      return origAnchorClick.apply(this, arguments);
    };
    guardedClick.__agGuarded = true;
    try { anchorProto.click = guardedClick; } catch (e) { }
  };

  const patchFormSubmitProto = (formProto) => {
    if (!formProto) return;
    const shouldBlockForm = (form) => {
      if (isHentaiZPortal || !form) return false;
      const action = (typeof form.getAttribute === 'function' ? form.getAttribute('action') : '') || form.action || '';
      const targetAttr = (form.target || (typeof form.getAttribute === 'function' ? form.getAttribute('target') : '') || '').toLowerCase();
      const isExt = isHttpExternalUrl(action);
      if (isAdScript(action)) return true;
      if (targetAttr === '_blank' && (isExt || !form.isConnected || !action || isBlockedPopupUrl(action))) {
        return true;
      }
      if (!form.isConnected && isExt) return true;
      return false;
    };

    if (typeof formProto.submit === 'function' && !formProto.submit.__agGuarded) {
      const origSubmit = formProto.submit;
      const guardedSubmit = function () {
        if (shouldBlockForm(this)) return;
        return origSubmit.apply(this, arguments);
      };
      guardedSubmit.__agGuarded = true;
      try { formProto.submit = guardedSubmit; } catch (e) { }
    }

    if (typeof formProto.requestSubmit === 'function' && !formProto.requestSubmit.__agGuarded) {
      const origRequestSubmit = formProto.requestSubmit;
      const guardedRequestSubmit = function () {
        if (shouldBlockForm(this)) return;
        return origRequestSubmit.apply(this, arguments);
      };
      guardedRequestSubmit.__agGuarded = true;
      try { formProto.requestSubmit = guardedRequestSubmit; } catch (e) { }
    }
  };

  const patchIframeWindow = (cw) => {
    if (!cw || isHentaiZPortal) return;
    try {
      if (cw[PATCHED_WIN_SYM]) return;
      cw[PATCHED_WIN_SYM] = true;
      const noopOpen = () => null;
      if (!defineSafe(cw, 'open', {
        get: () => noopOpen,
        set: () => { },
        configurable: false
      })) {
        try { cw.open = noopOpen; } catch (e) { }
      }
      defineSafe(cw, 'onclopen', {
        get: () => noopOpen,
        set: () => { },
        configurable: false
      });
      if (cw.HTMLAnchorElement && cw.HTMLAnchorElement.prototype) {
        patchAnchorClickProto(cw.HTMLAnchorElement.prototype);
      }
      if (cw.HTMLFormElement && cw.HTMLFormElement.prototype) {
        patchFormSubmitProto(cw.HTMLFormElement.prototype);
      }
    } catch (e) { }
  };

  if (window.HTMLAnchorElement && window.HTMLAnchorElement.prototype) {
    patchAnchorClickProto(window.HTMLAnchorElement.prototype);
  }

  if (window.HTMLFormElement && window.HTMLFormElement.prototype) {
    patchFormSubmitProto(window.HTMLFormElement.prototype);
  }

  if (!isHentaiZPortal && window.HTMLIFrameElement && window.HTMLIFrameElement.prototype) {
    const nativeCwDesc = Object.getOwnPropertyDescriptor(window.HTMLIFrameElement.prototype, 'contentWindow');
    if (nativeCwDesc && typeof nativeCwDesc.get === 'function') {
      defineSafe(window.HTMLIFrameElement.prototype, 'contentWindow', {
        get: function () {
          const cw = nativeCwDesc.get.call(this);
          if (cw) patchIframeWindow(cw);
          return cw;
        },
        configurable: true,
        enumerable: nativeCwDesc.enumerable !== false
      });
    }

    const nativeCdDesc = Object.getOwnPropertyDescriptor(window.HTMLIFrameElement.prototype, 'contentDocument');
    if (nativeCdDesc && typeof nativeCdDesc.get === 'function') {
      defineSafe(window.HTMLIFrameElement.prototype, 'contentDocument', {
        get: function () {
          const cd = nativeCdDesc.get.call(this);
          if (cd && cd.defaultView) patchIframeWindow(cd.defaultView);
          return cd;
        },
        configurable: true,
        enumerable: nativeCdDesc.enumerable !== false
      });
    }
  }

  const isHijackOverlayAnchor = (anchor) => {
    try {
      const cs = window.getComputedStyle(anchor);
      if (cs && cs.opacity === '0') return true;
      if (cs && (cs.position === 'fixed' || cs.position === 'absolute')) {
        const rect = anchor.getBoundingClientRect();
        const vw = window.innerWidth || 0;
        const vh = window.innerHeight || 0;
        if (
          vw > 0 && vh > 0 &&
          rect.width >= vw * 0.65 &&
          rect.height >= vh * 0.45 &&
          !(anchor.textContent || '').trim() &&
          !anchor.querySelector('img, video, canvas, svg')
        ) {
          return true;
        }
      }
    } catch (e) { }
    return false;
  };

  window.addEventListener('click', (e) => {
    const target = e.target;
    const anchor = target && target.closest ? target.closest('a[href]') : null;
    if (!anchor) return;
    const href = anchor.href || anchor.getAttribute('href') || '';
    if (!href) return;
    if (isAdScript(href)) {
      e.preventDefault();
      e.stopImmediatePropagation();
      return;
    }
    const hasDownloadAttr = typeof anchor.hasAttribute === 'function' && anchor.hasAttribute('download');
    const isHttpExternal = isHttpExternalUrl(href);
    const targetAttr = (anchor.target || anchor.getAttribute('target') || '').toLowerCase();
    const isNavigableHref = !/^(?:#|javascript:)/i.test(href);

    if (
      e.isTrusted === false &&
      !hasDownloadAttr &&
      (
        (!isHentaiZPortal && (
          isHttpExternal ||
          targetAttr === '_blank' ||
          (isNavigableHref && isBlockedPopupUrl(href))
        )) ||
        (isHentaiZPortal && isBlockedPopupUrl(href))
      )
    ) {
      e.preventDefault();
      e.stopImmediatePropagation();
      return;
    }

    if (!isHentaiZPortal && !hasDownloadAttr && isHttpExternal && isHijackOverlayAnchor(anchor)) {
      e.preventDefault();
      e.stopImmediatePropagation();
      try { anchor.remove(); } catch (err) { }
    }
  }, true);

  window.addEventListener('submit', (e) => {
    if (isHentaiZPortal) return;
    const form = e.target;
    if (!form || form.tagName !== 'FORM') return;
    const action = (typeof form.getAttribute === 'function' ? form.getAttribute('action') : '') || form.action || '';
    const targetAttr = (form.target || (typeof form.getAttribute === 'function' ? form.getAttribute('target') : '') || '').toLowerCase();
    if (isAdScript(action)) {
      e.preventDefault();
      e.stopImmediatePropagation();
      return;
    }
    if (
      e.isTrusted === false &&
      targetAttr === '_blank' &&
      (isHttpExternalUrl(action) || !action || !form.isConnected || isBlockedPopupUrl(action))
    ) {
      e.preventDefault();
      e.stopImmediatePropagation();
    }
  }, true);

  defineSafe(window, 'popunder', {
    get: () => ({}),
    set: () => { },
    configurable: true
  });

  defineSafe(window, 'pop', {
    get: () => ({ defaults: {}, misc: {} }),
    set: () => { },
    configurable: true
  });

  defineSafe(window, 'PopAds', {
    get: () => ({ push: () => 0, open: () => { }, init: () => { } }),
    set: () => { },
    configurable: true
  });

  defineSafe(window, '_pop', {
    get: () => ({ push: () => 0, length: 0 }),
    set: () => { },
    configurable: true
  });

  defineSafe(window, 'popns', {
    get: () => '',
    set: () => { },
    configurable: true
  });

  const SHORTENER_LINK_SELECTOR = [
    'a[href*="ouo.io/"]',
    'a[href*="ouo.press/"]',
    'a[href*="exe.io/"]',
    'a[href*="shrinkme.io/"]'
  ].join(', ');

  const SHORTENER_HOST_RE = /(?:^|\.)(?:ouo\.(?:io|press)|exe\.io|shrinkme\.io)$/i;

  const unwrapShortenerUrl = (rawHref) => {
    const parsed = parseUrlSafe(rawHref);
    if (!parsed || !SHORTENER_HOST_RE.test(parsed.hostname)) return null;
    let realTarget = parsed.searchParams.get('s') || parsed.searchParams.get('url');
    if (!realTarget) return null;
    realTarget = realTarget.trim();
    for (let i = 0; i < 2 && /^https?%3a/i.test(realTarget); i++) {
      try {
        realTarget = decodeURIComponent(realTarget);
      } catch (e) {
        break;
      }
    }
    if (!/^https?:\/\//i.test(realTarget)) return null;
    let targetParsed = null;
    try {
      targetParsed = new URL(realTarget);
    } catch (e) {
      return null;
    }
    if (targetParsed.protocol !== 'http:' && targetParsed.protocol !== 'https:') {
      return null;
    }
    if (isAdScript(targetParsed.href)) return null;
    return targetParsed.href;
  };

  const restoreDirectLinks = (docRoot = document) => {
    if (!docRoot || !docRoot.querySelectorAll) return;
    const links = docRoot.querySelectorAll(SHORTENER_LINK_SELECTOR);
    links.forEach(a => {
      try {
        const unwrapped = unwrapShortenerUrl(a.href || a.getAttribute('href') || '');
        if (unwrapped) {
          a.href = unwrapped;
        }
      } catch (e) { }
    });
  };

  onReady(() => {
    if (!isCossora) restoreDirectLinks(document);
  });

  // ==============================================================================
  // SHARED RUNTIME BRIDGE (CONSUMED BY ENGINES, SITES & MAIN BOOTSTRAP)
  // ==============================================================================
  const sites = [];
  const postBootHooks = [];

  const AG = {
    version: '8.6.0',
    active: true,
    halted: false,
    env: {
      host,
      currentSiteBase,
      isPH,
      isCossora,
      isCosplay,
      isHentaiZ,
      isHentaiZPortal,
      isHaitenPlayer,
      isRule34,
      isRule34Video,
      isPhimSexHay,
      isXNhau,
      isTargetSite,
      isStrictStreamingSite
    },
    hooks,
    util: {
      defineSafe,
      defineNoopFn,
      defineConst,
      onReady,
      observeDocument,
      injectStyle,
      runInPageContext,
      normalizeUrlStr,
      parseUrlSafe,
      getSiteBase,
      isSameSiteUrl
    },
    net: {
      BLOCKED_DOMAINS,
      isAdScript,
      armAdsterraEngine,
      armClickaduEngine,
      armBannerNetworkEngine,
      purgeUniversalAdNode,
      restoreDirectLinks
    },
    engines: {},
    registerSite: (name, matcher, runner) => {
      sites.push({ name, matcher: !!matcher, runner });
    },
    registerPostBoot: (fn) => {
      if (typeof fn === 'function') postBootHooks.push(fn);
    },
    boot: () => {
      if (AG._booted) return;
      AG._booted = true;
      for (let i = 0; i < sites.length; i++) {
        const site = sites[i];
        if (!site.matcher) continue;
        const result = site.runner(AG);
        if (result === false || AG.halted) {
          AG.halted = true;
          return;
        }
      }
      for (let i = 0; i < postBootHooks.length; i++) {
        postBootHooks[i](AG);
      }
    }
  };

  root[NS_KEY] = AG;
})(typeof unsafeWindow !== 'undefined' ? unsafeWindow : window);

(function (window) {
  'use strict';

  const root = window;
  const AG = root.__AG_OMEGA__;
  if (!AG || !AG.active) return;

  const { isPH, isRule34Video, isXNhau } = AG.env;
  const {
    defineSafe,
    defineNoopFn,
    defineConst,
    onReady,
    observeDocument,
    injectStyle,
    runInPageContext,
    normalizeUrlStr,
    parseUrlSafe
  } = AG.util;
  const { isAdScript, purgeUniversalAdNode } = AG.net;

  // ==============================================================================
  // 3A. UNIVERSAL MOBILE PLAYER UX ENGINE (TUA 10S THÔNG MINH & WAKELOCK)
  // ==============================================================================
  const CONTROL_SELECTOR = [
    'button',
    'a',
    'input',
    'select',
    'textarea',
    '[role="button"]',
    '[role="slider"]',
    '[role="menuitem"]',
    '.mgp_controlBar',
    '.mgp_controls',
    '.mgp_progress',
    '.mgp_options',
    '.vjs-control-bar',
    '.vjs-big-play-button',
    '.vjs-menu',
    '.jw-controlbar',
    '.jw-display-controls',
    '.jw-display-icon-container',
    '.jw-icon-display',
    '.jw-icon-rewind',
    '.jw-settings-menu',
    '.jw-nextup-container',
    '.art-bottom',
    '.art-controls',
    '.art-control',
    '.art-progress',
    '.art-setting',
    '.art-settings',
    '.art-state',
    '.art-layer',
    '.art-mask',
    '.art-info',
    '.art-notice',
    '.art-contextmenus',
    '.art-lock',
    '.fluid_controls_container',
    '.fluid_initial_play',
    '[class*="fluid_control"]',
    '.fluid_context_menu',
    '.kt-controls',
    '.fp-controls',
    '.plyr__controls',
    '.plyr__control',
    '.controls'
  ].join(', ');

  const EXPLICIT_PLAYER_SELECTOR = '#player, .mgp_player, .kt-player, .video-js, .jwplayer, .art-video-player, .fluid_video_wrapper, .plyr, #gelcomVideoPlayer';
  const AD_VIDEO_CONTAINER_SELECTOR = '.spot, .fxSlot, .fxMidWrap, #fxBotGuest, .ad-container, .video-ad-wrap, .videoPreview, .js-videoThumb';

  const isMainPlaybackVideo = (v) => {
    if (!v) return false;
    if (v.closest && v.closest(AD_VIDEO_CONTAINER_SELECTOR)) return false;
    if (v.id === 'gelcomVideoPlayer' || (v.closest && v.closest(EXPLICIT_PLAYER_SELECTOR))) {
      return true;
    }
    if (v.muted && v.loop && v.autoplay) return false;
    try {
      const r = v.getBoundingClientRect();
      if (r && (r.width < 200 || r.height < 120)) return false;
    } catch (e) { }
    return true;
  };

  const findMainPlayerWrapper = () => {
    const explicit = document.querySelector('.art-video-player') ||
      document.querySelector('.jwplayer') ||
      document.querySelector('.fluid_video_wrapper') ||
      document.querySelector('.video-js') ||
      document.querySelector('.plyr') ||
      document.querySelector('.mgp_player') ||
      document.querySelector('.kt-player') ||
      document.getElementById('player');
    if (explicit) return explicit;

    const r34Video = document.getElementById('gelcomVideoPlayer');
    if (r34Video && r34Video.parentElement) return r34Video.parentElement;

    const videos = document.querySelectorAll('video');
    for (const v of videos) {
      if (!isMainPlaybackVideo(v)) continue;
      if (v.parentElement && v.parentElement !== document.documentElement) {
        return v.parentElement;
      }
    }
    return null;
  };

  const hasNativeDoubleTapPlayer = (playerWrapper) => {
    if (isPH || isRule34Video || isXNhau) return true;
    if (
      typeof window.xnPlayerUI !== 'undefined' ||
      typeof window.kt_seek !== 'undefined' ||
      typeof window.ktSeek !== 'undefined' ||
      typeof window.MGP !== 'undefined'
    ) {
      return true;
    }
    if (playerWrapper && playerWrapper.matches && playerWrapper.matches('.mgp_player')) {
      return true;
    }
    if (document.querySelector('script[src*="kt_seek"], script[src*="xn_player"], script[src*="mobile-player"]')) {
      return true;
    }
    return false;
  };

  const showSeekToast = (container, text) => {
    if (!container) return;
    const fsEl = document.fullscreenElement || document.webkitFullscreenElement;
    const hostEl = (fsEl && fsEl.tagName !== 'VIDEO') ? fsEl : container;
    const isBodyHost = hostEl === document.body || hostEl === document.documentElement;

    if (!isBodyHost) {
      try {
        if (window.getComputedStyle(hostEl).position === 'static') {
          hostEl.style.position = 'relative';
        }
      } catch (e) { }
    }

    let toast = document.getElementById('antigravity-seek-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'antigravity-seek-toast';
      toast.style.cssText = `
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: rgba(0,0,0,0.75);
        color: #ff9000;
        font-size: 18px;
        font-weight: bold;
        padding: 10px 20px;
        border-radius: 20px;
        pointer-events: none;
        z-index: 99999;
        transition: opacity 0.3s;
      `;
    }
    toast.style.position = isBodyHost ? 'fixed' : 'absolute';
    if (toast.parentElement !== hostEl) {
      hostEl.appendChild(toast);
    }
    toast.textContent = text;
    toast.style.opacity = '1';
    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => {
      toast.style.opacity = '0';
    }, 600);
  };

  const setupDoubleTapSeek = () => {
    const playerWrapper = findMainPlayerWrapper();
    if (!playerWrapper || playerWrapper.dataset.hasTapSeek) return;
    if (hasNativeDoubleTapPlayer(playerWrapper)) return;
    playerWrapper.dataset.hasTapSeek = 'true';

    let lastTapTime = 0;
    let lastTapZone = '';
    let lastTapX = 0;
    let lastTapY = 0;
    let touchStartTime = 0;
    let startX = 0;
    let startY = 0;
    let moved = false;
    let multiTouch = false;

    const resetTouch = () => {
      lastTapTime = 0;
      lastTapZone = '';
      moved = false;
      multiTouch = false;
    };

    playerWrapper.addEventListener('touchstart', (e) => {
      if (!e.touches || e.touches.length !== 1) {
        multiTouch = true;
        return;
      }
      multiTouch = false;
      moved = false;
      touchStartTime = Date.now();
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
    }, { passive: true });

    playerWrapper.addEventListener('touchmove', (e) => {
      if (!e.touches || e.touches.length !== 1) {
        multiTouch = true;
        return;
      }
      if (Math.abs(e.touches[0].clientX - startX) > 24 || Math.abs(e.touches[0].clientY - startY) > 24) {
        moved = true;
      }
    }, { passive: true });

    playerWrapper.addEventListener('touchcancel', resetTouch, { passive: true });

    playerWrapper.addEventListener('touchend', (e) => {
      if (hasNativeDoubleTapPlayer(playerWrapper)) return;
      const now = Date.now();
      if (
        multiTouch ||
        moved ||
        !e.changedTouches ||
        e.changedTouches.length !== 1 ||
        (touchStartTime > 0 && now - touchStartTime >= 250)
      ) {
        lastTapTime = 0;
        lastTapZone = '';
        return;
      }
      const target = e.target;
      if (target && target.closest && target.closest(CONTROL_SELECTOR)) {
        lastTapTime = 0;
        lastTapZone = '';
        return;
      }

      const touch = e.changedTouches[0];
      const rect = playerWrapper.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const x = touch.clientX - rect.left;
      const y = touch.clientY - rect.top;
      const leftZoneLimit = rect.width * 0.35;
      const rightZoneStart = rect.width * 0.65;

      let zone = '';
      if (x < leftZoneLimit) zone = 'left';
      else if (x > rightZoneStart) zone = 'right';
      else {
        lastTapTime = 0;
        lastTapZone = '';
        return;
      }

      const tapLength = now - lastTapTime;
      const maxDx = Math.max(80, rect.width * 0.25);

      if (
        tapLength < 300 &&
        tapLength > 0 &&
        zone === lastTapZone &&
        Math.abs(x - lastTapX) <= maxDx &&
        Math.abs(y - lastTapY) <= 80
      ) {
        let video = playerWrapper.querySelector('video');
        if (!video) {
          const fallback = document.querySelector('video');
          if (fallback && isMainPlaybackVideo(fallback)) video = fallback;
        }
        if (video && Number.isFinite(video.duration) && video.duration > 0) {
          if (zone === 'right') {
            video.currentTime = Math.min(video.duration, video.currentTime + 10);
            showSeekToast(playerWrapper, '+10s ⏩');
          } else {
            video.currentTime = Math.max(0, video.currentTime - 10);
            showSeekToast(playerWrapper, '⏪ -10s');
          }
          if (e.cancelable) e.preventDefault();
        }
        lastTapTime = 0;
        lastTapZone = '';
        return;
      }

      lastTapTime = now;
      lastTapZone = zone;
      lastTapX = x;
      lastTapY = y;
    }, { passive: false });
  };

  let wakeLock = null;
  let wakeLockPending = false;
  let wakeVisibilityBound = false;

  const hasPlayingVideo = () => {
    const videos = document.querySelectorAll('video');
    for (const v of videos) {
      if (!v.paused && !v.ended && isMainPlaybackVideo(v)) return true;
    }
    return false;
  };

  const requestWakeLock = async () => {
    if (!('wakeLock' in navigator) || wakeLock || wakeLockPending || document.visibilityState !== 'visible') {
      return;
    }
    wakeLockPending = true;
    try {
      const lock = await navigator.wakeLock.request('screen');
      if (!hasPlayingVideo() || document.visibilityState !== 'visible') {
        lock.release().catch(() => { });
        return;
      }
      wakeLock = lock;
      lock.addEventListener('release', () => {
        if (wakeLock === lock) wakeLock = null;
      });
    } catch (err) {
    } finally {
      wakeLockPending = false;
    }
  };

  const releaseWakeLockIfIdle = () => {
    if (wakeLock && !hasPlayingVideo()) {
      const lock = wakeLock;
      wakeLock = null;
      lock.release().catch(() => { });
    }
  };

  const hookWakeLock = () => {
    if (!wakeVisibilityBound) {
      wakeVisibilityBound = true;
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible' && hasPlayingVideo()) {
          requestWakeLock();
        }
      });
    }

    document.querySelectorAll('video').forEach(video => {
      if (video.dataset.hasWakeLock || !isMainPlaybackVideo(video)) return;
      video.dataset.hasWakeLock = 'true';
      video.addEventListener('play', requestWakeLock);
      video.addEventListener('pause', releaseWakeLockIfIdle);
      video.addEventListener('ended', releaseWakeLockIfIdle);
      if (!video.paused && !video.ended) {
        requestWakeLock();
      }
    });
  };

  // ==============================================================================
  // 3B. UNIVERSAL KVS PLAYER ENGINE (flashvars / xnConf / kt_player / xnPlayer / html.php)
  // ==============================================================================
  const KVS_AD_KEY_RE = /^(?:adv_|popunder_|vast_|float_)/i;

  const scrubKvsConfig = (obj) => {
    if (!obj || typeof obj !== 'object') return obj;
    Object.keys(obj).forEach(k => {
      if (KVS_AD_KEY_RE.test(k) || k === 'video_click_url') {
        delete obj[k];
      }
    });
    return obj;
  };

  const looksLikeKvsConfig = (obj) => {
    if (!obj || typeof obj !== 'object') return false;
    return Object.keys(obj).some(
      k => KVS_AD_KEY_RE.test(k) || k === 'video_click_url' || k === 'video_id' || k === 'video_url'
    );
  };

  const hookKvsGlobalConfig = (propName) => {
    let _val = scrubKvsConfig(window[propName]);
    defineSafe(window, propName, {
      configurable: false,
      enumerable: true,
      get: () => _val,
      set: (val) => {
        _val = scrubKvsConfig(val);
      }
    });
  };

  const wrapKvsPlayerRegistry = (obj) => {
    if (!obj || typeof obj !== 'object' || obj.__agProxy) return obj;
    try {
      Object.keys(obj).forEach(k => {
        const entry = obj[k];
        if (entry && typeof entry === 'object' && entry.conf && typeof entry.conf === 'object') {
          scrubKvsConfig(entry.conf);
        }
      });
    } catch (e) { }
    if (typeof Proxy !== 'function') return obj;
    return new Proxy(obj, {
      get(target, prop, receiver) {
        if (prop === '__agProxy') return true;
        return Reflect.get(target, prop, receiver);
      },
      set(target, prop, val, receiver) {
        if (val && typeof val === 'object' && val.conf && typeof val.conf === 'object') {
          scrubKvsConfig(val.conf);
        }
        return Reflect.set(target, prop, val, receiver);
      }
    });
  };

  // LƯU Ý: KHÔNG dùng Object.defineProperty(window, fnName, { configurable: false }) vì top-level `function xnPlayer`/`function kt_player` sẽ ném TypeError
  const wrapKvsPlayerFn = (fnName) => {
    const fn = window[fnName];
    if (typeof fn !== 'function' || fn.__agWrapped) return;
    const wrapped = function () {
      for (let i = 0; i < arguments.length; i++) {
        const arg = arguments[i];
        if (arg && typeof arg === 'object' && (i === 4 || looksLikeKvsConfig(arg))) {
          scrubKvsConfig(arg);
        }
      }
      return fn.apply(this, arguments);
    };
    try {
      Object.keys(fn).forEach(k => {
        try { wrapped[k] = fn[k]; } catch (e) { }
      });
    } catch (e) { }
    wrapped.__agWrapped = true;
    try {
      window[fnName] = wrapped;
    } catch (e) { }
  };

  const isRelatedOverlayVisible = () => {
    try {
      const rel = document.querySelector('.kt-api-related-container');
      if (rel && rel.offsetWidth > 0) return true;
    } catch (e) { }
    return false;
  };

  const dismissKvsPlayerInPage = () => {
    return runInPageContext(`(function(){
      try {
        var re = /^(?:adv_|popunder_|vast_|float_)/i;
        var scrub = function(o){
          if (!o || typeof o !== 'object') return;
          Object.keys(o).forEach(function(k){ if (re.test(k) || k === 'video_click_url') delete o[k]; });
        };
        var rel = document.querySelector('.kt-api-related-container');
        if (rel && rel.offsetWidth > 0) return;
        if (window.xnConf) scrub(window.xnConf);
        if (window.flashvars) scrub(window.flashvars);
        var reg = window.kvsplayer;
        if (reg && typeof reg === 'object') {
          Object.keys(reg).forEach(function(id){
            var k = reg[id];
            if (!k || typeof k !== 'object') return;
            if (k.conf) scrub(k.conf);
            if (typeof k.handle === 'function') {
              try { k.handle('ktPostpauseRollFinished'); } catch (e) {}
            }
          });
        }
      } catch (e) {}
    })();`);
  };

  const clearStuckWaitingSpinner = (player) => {
    if (!player || !player.classList || !player.classList.contains('is-waiting')) return;
    if (player.classList.contains('is-ad-visible') || player.classList.contains('xnp-cover')) return;
    try {
      const v = player.querySelector('video');
      if (v && v.paused && !v.seeking && v.readyState >= 1) {
        player.classList.remove('is-waiting');
      }
    } catch (e) { }
  };

  const dismissKvsPlayerAdOverlay = () => {
    const player = document.querySelector('.kt-player');
    if (!player) return;
    if (!player.classList.contains('is-ad-visible') && !player.classList.contains('xnp-cover')) {
      clearStuckWaitingSpinner(player);
      return;
    }
    if (isRelatedOverlayVisible()) return;

    let handledViaApi = false;
    try {
      const reg = window.kvsplayer;
      if (reg && typeof reg === 'object') {
        const players = Object.values(reg);
        for (let i = 0; i < players.length; i++) {
          const k = players[i];
          if (!k || typeof k !== 'object') continue;
          if (k.conf && typeof k.conf === 'object') {
            scrubKvsConfig(k.conf);
          }
          if (typeof k.handle === 'function') {
            try {
              k.handle('ktPostpauseRollFinished');
              handledViaApi = true;
            } catch (e) { }
          }
        }
      }
    } catch (e) { }

    if (!handledViaApi || player.classList.contains('is-ad-visible') || player.classList.contains('xnp-cover')) {
      dismissKvsPlayerInPage();
      if (!player.classList.contains('is-ad-visible') && !player.classList.contains('xnp-cover')) {
        handledViaApi = true;
      }
    }

    clearStuckWaitingSpinner(player);
    if (handledViaApi) return;

    const frames = player.querySelectorAll('iframe[src*="/player/html.php"]');
    frames.forEach(fr => {
      try {
        const doc = fr.contentDocument;
        if (!doc || doc.readyState !== 'complete') return;
        const btn = doc.querySelector('.kt-api-btn-skip, .fxPaneClose:not(.kt-api-btn-start)');
        if (btn) {
          try { btn.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, cancelable: true })); } catch (e) { }
          try { btn.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, cancelable: true })); } catch (e) { }
          btn.click();
        }
      } catch (e) { }
    });
  };

  const attachKvsEngine = ({
    configGlobals = ['flashvars'],
    playerFns = ['kt_player'],
    playerScriptHintRe = /(?:kt_player|xn_player)/i,
    enableHtmlFrame = false,
    onHtmlFrameInit = null
  } = {}) => {
    const isPlayerHtmlFrame = enableHtmlFrame && window.location.pathname.includes('/player/html.php');

    if (isPlayerHtmlFrame) {
      if (typeof onHtmlFrameInit === 'function') {
        onHtmlFrameInit();
      }

      injectStyle('antigravity-kvs-frame-clean', `
        [data-cl-spot], div[id^="cl-"], iframe[src*="magsrv"], iframe[src*="coosync"], iframe[src*="divisiondrearilyunfiled"], iframe[src*="lethargyplatingsatin"] {
          display: none !important;
          visibility: hidden !important;
          pointer-events: none !important;
        }
      `);

      const isPauseFrame = /aid=pause_html/i.test(window.location.search);

      const getParentPlayer = () => {
        try {
          if (window.frameElement && window.frameElement.parentElement) {
            return window.frameElement.parentElement.closest('.kt-player');
          }
          return window.parent && window.parent.document
            ? window.parent.document.querySelector('.kt-player')
            : null;
        } catch (e) {
          return null;
        }
      };

      const isParentAdOverlayOpen = (pl) =>
        !!(pl && (pl.classList.contains('is-ad-visible') || pl.classList.contains('xnp-cover')));

      const dismissViaParentApi = () => {
        try {
          const parentWin = window.parent;
          if (!parentWin || parentWin === window) return false;
          const rel = parentWin.document && parentWin.document.querySelector('.kt-api-related-container');
          if (rel && rel.offsetWidth > 0) return true;
          const reg = parentWin.kvsplayer;
          if (!reg || typeof reg !== 'object') return false;
          const pl = getParentPlayer();
          const targetId = pl && pl.id ? pl.id : '';
          const list = targetId && reg[targetId] ? [reg[targetId]] : Object.values(reg);
          let called = false;
          for (let i = 0; i < list.length; i++) {
            const k = list[i];
            if (!k || typeof k !== 'object') continue;
            if (k.conf && typeof k.conf === 'object') scrubKvsConfig(k.conf);
            if (typeof k.handle === 'function') {
              k.handle('ktPostpauseRollFinished');
              called = true;
            }
          }
          return called;
        } catch (e) {
          return false;
        }
      };

      const dismissViaParentInPage = () => {
        return runInPageContext(`(function(){
          try {
            var pw = window.parent;
            if (!pw || pw === window || !pw.kvsplayer) return;
            var rel = pw.document && pw.document.querySelector('.kt-api-related-container');
            if (rel && rel.offsetWidth > 0) return;
            Object.keys(pw.kvsplayer).forEach(function(id){
              var k = pw.kvsplayer[id];
              if (k && typeof k.handle === 'function') k.handle('ktPostpauseRollFinished');
            });
          } catch (e) {}
        })();`);
      };

      let fallbackClicked = false;
      const autoClosePane = () => {
        const pl = getParentPlayer();
        if (pl && !isParentAdOverlayOpen(pl)) return false;
        if (dismissViaParentApi()) return true;
        dismissViaParentInPage();
        if (pl && !isParentAdOverlayOpen(pl)) return true;
        if (document.readyState !== 'complete') return false;
        if (fallbackClicked && !isPauseFrame) return false;
        const btn = document.querySelector('.kt-api-btn-skip, .fxPaneClose:not(.kt-api-btn-start)');
        if (!btn) return false;
        fallbackClicked = true;
        try {
          btn.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, cancelable: true }));
        } catch (e) { }
        try {
          btn.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, cancelable: true }));
          btn.click();
        } catch (e) { }
        return true;
      };

      const onPrePlayGesture = (e) => {
      const target = e && e.target;
      if (target && target.closest && target.closest('.kt-player')) {
        dismissKvsPlayerAdOverlay();
      }
    };
    document.addEventListener('touchstart', onPrePlayGesture, { capture: true, passive: true });
    document.addEventListener('pointerdown', onPrePlayGesture, { capture: true, passive: true });

    onReady(() => {
        purgeUniversalAdNode(document.documentElement);
      });

      const onFrameLoaded = () => {
        autoClosePane();
        setTimeout(autoClosePane, 60);
        if (isPauseFrame && typeof MutationObserver === 'function') {
          try {
            const pl = getParentPlayer();
            if (pl) {
              new MutationObserver(() => {
                if (isParentAdOverlayOpen(pl)) {
                  autoClosePane();
                }
              }).observe(pl, { attributes: true, attributeFilter: ['class'] });
            }
          } catch (e) { }
        }
      };

      if (document.readyState === 'complete') {
        onFrameLoaded();
      } else {
        window.addEventListener('load', onFrameLoaded, { once: true });
      }

      return {
        isPlayerHtmlFrame: true,
        wrapAll: () => { },
        scrubAll: () => { },
        dismissOverlay: autoClosePane
      };
    }

    configGlobals.forEach(hookKvsGlobalConfig);

    let _kvsPlayerReg = window.kvsplayer ? wrapKvsPlayerRegistry(window.kvsplayer) : undefined;
    defineSafe(window, 'kvsplayer', {
      configurable: true,
      enumerable: true,
      get: () => _kvsPlayerReg,
      set: (val) => {
        _kvsPlayerReg = wrapKvsPlayerRegistry(val);
      }
    });

    const wrapAll = () => {
      playerFns.forEach(wrapKvsPlayerFn);
    };

    const scrubAll = () => {
      configGlobals.forEach(g => scrubKvsConfig(window[g]));
      try {
        const reg = window.kvsplayer;
        if (reg && typeof reg === 'object') {
          Object.values(reg).forEach(k => {
            if (k && typeof k === 'object' && k.conf && typeof k.conf === 'object') {
              scrubKvsConfig(k.conf);
            }
          });
        }
      } catch (e) { }
    };

    const prevHandler = AG.hooks.onPlayerScriptCreated;
    AG.hooks.onPlayerScriptCreated = (scriptEl, explicitSrc) => {
      const src = normalizeUrlStr(
        explicitSrc || (scriptEl && scriptEl.getAttribute && (scriptEl.getAttribute('src') || scriptEl.getAttribute('data-src'))) || ''
      );
      if (src && !isAdScript(src)) {
        const parsed = parseUrlSafe(src);
        const pathOnly = parsed ? parsed.pathname : src;
        if (playerScriptHintRe.test(pathOnly)) {
          if (scriptEl && scriptEl.dataset && !scriptEl.dataset.agKvsBound) {
            scriptEl.dataset.agKvsBound = '1';
            scriptEl.addEventListener('load', wrapAll, { once: true });
          }
          return true;
        }
      }
      return prevHandler ? prevHandler(scriptEl, explicitSrc) : false;
    };

    wrapAll();

    document.addEventListener('beforescriptexecute', () => {
      wrapAll();
    }, true);

    observeDocument(() => {
      wrapAll();
    });

    const onPrePlayGesture = (e) => {
      const target = e && e.target;
      if (target && target.closest && target.closest('.kt-player')) {
        dismissKvsPlayerAdOverlay();
      }
    };
    document.addEventListener('touchstart', onPrePlayGesture, { capture: true, passive: true });
    document.addEventListener('pointerdown', onPrePlayGesture, { capture: true, passive: true });

    onReady(() => {
      if (document.querySelectorAll) {
        document.querySelectorAll('script[src], script[data-src]').forEach(sc => {
          if (AG.hooks.onPlayerScriptCreated) AG.hooks.onPlayerScriptCreated(sc);
        });
      }
      wrapAll();
    });

    return {
      isPlayerHtmlFrame: false,
      wrapAll,
      scrubAll,
      dismissOverlay: dismissKvsPlayerAdOverlay
    };
  };

  // ==============================================================================
  // 3C. UNIVERSAL HALIM / WP-XXX THEME ENGINE (ol(), TVC PREROLL, POPUP & CATFISH)
  // ==============================================================================
  const HALIM_AD_SELECTORS = [
    '#xxbmPopup',
    '.xxbm-popup-overlay',
    '#xxCatfishMobile',
    '#xxCatfishPc',
    '.xx-catfish',
    '.xx-catfish-wrap',
    '.catfish-item',
    '.xxbm-banner',
    '.xxbm-item',
    '.widget_xx_banner_image_link',
    '[id^="xx_banner_image_link"]',
    '.banner-under-menu',
    '.under-menu-item',
    '.banner-top-video',
    '.banner-bottom-video',
    '.banner-video',
    '.banner-video-wrap',
    '.xx-tvc-overlay',
    '#tvc-wrapper',
    'a[id^="bb"][style*="opacity:0"]',
    'a[id^="bb"][target="_blank"]'
  ];

  let halimEngineAttached = false;
  const attachHalimEngine = ({ extraSelectors = [], styleId = 'antigravity-halim-clean' } = {}) => {
    if (!halimEngineAttached) {
      halimEngineAttached = true;

      document.cookie = 'adx33=99; path=/; max-age=31536000; SameSite=Lax';
      document.cookie = 'xxbm_popup_seen=1; path=/; max-age=31536000; SameSite=Lax';
      try {
        sessionStorage.setItem('xxCatfishMobile_closed', '1');
        sessionStorage.setItem('xxCatfishPc_closed', '1');
      } catch (e) { }

      defineNoopFn('ol');
      defineNoopFn('oc');
      defineConst('otherpopmax', 0);
    }

    const bypassHalimAds = () => {
      const tvc = document.getElementById('tvc-video');
      const tvcWrapper = document.getElementById('tvc-wrapper');
      const mainPlayer = document.getElementById('main-player');
      const skipTvc = document.getElementById('skip-tvc');

      if (skipTvc && tvcWrapper && tvcWrapper.style.display !== 'none') {
        try { skipTvc.click(); } catch (e) { }
      }
      if (tvc) {
        try { tvc.pause(); } catch (e) { }
        tvc.removeAttribute('src');
        tvc.querySelectorAll('source').forEach(s => s.remove());
        try { tvc.load(); } catch (e) { }
        tvc.remove();
      }
      if (tvcWrapper) tvcWrapper.remove();
      if (mainPlayer) mainPlayer.style.setProperty('display', 'block', 'important');

      document.querySelectorAll(
        '#xxbmPopup, .xxbm-popup-overlay, #xxCatfishMobile, #xxCatfishPc, .xx-tvc-overlay, a[id^="bb"][target="_blank"], a[id^="bb"][style*="opacity:0"]'
      ).forEach(el => el.remove());
      document.querySelectorAll('a[id^="bb"]').forEach(el => {
        if (/^bb\d+$/i.test(el.id || '')) el.remove();
      });
    };

    const allSelectors = extraSelectors.length > 0
      ? HALIM_AD_SELECTORS.concat(extraSelectors)
      : HALIM_AD_SELECTORS;

    injectStyle(styleId, `
      ${allSelectors.join(',\n      ')} {
        display: none !important;
        visibility: hidden !important;
        height: 0 !important;
        max-height: 0 !important;
        opacity: 0 !important;
        pointer-events: none !important;
      }
      #main-player {
        display: block !important;
        visibility: visible !important;
        opacity: 1 !important;
      }
    `);

    return { bypassHalimAds };
  };

  AG.engines.setupDoubleTapSeek = setupDoubleTapSeek;
  AG.engines.hookWakeLock = hookWakeLock;
  AG.engines.attachKvsEngine = attachKvsEngine;
  AG.engines.attachHalimEngine = attachHalimEngine;
  AG.engines.isHalimAttached = () => halimEngineAttached;
})(typeof unsafeWindow !== 'undefined' ? unsafeWindow : window);

(function (window) {
  'use strict';

  const root = window;

  const AG = root.__AG_OMEGA__;
  if (!AG || !AG.active) return;

  const {
    currentSiteBase,
    isPH,
    isCosplay,
    isCossora,
    isRule34,
    isRule34Video
  } = AG.env;
  const {
    defineSafe,
    defineNoopFn,
    defineConst,
    onReady,
    observeDocument,
    injectStyle
  } = AG.util;
  const {
    isAdScript,
    armBannerNetworkEngine,
    restoreDirectLinks
  } = AG.net;
  const {
    setupDoubleTapSeek,
    hookWakeLock,
    attachKvsEngine
  } = AG.engines;

  // ==============================================================================
  // 4. PROFILE: PORNHUB & PORNHUBPREMIUM MOBILE (AGE MODAL, PREROLL/PAUSEROLL, 1080P)
  // ==============================================================================
  AG.registerSite('pornhub', isPH, () => {
    defineConst('abp1', 1);
    defineConst('VIDEO_EDITOR', true);

    defineSafe(window, 'relatedAdRollConfig', {
      get: () => undefined,
      set: () => { },
      configurable: true
    });

    defineSafe(window, 'TJ_ADS_TAKEOVER', {
      get: () => ({ preloadAds: () => { }, getAd: () => { } }),
      set: () => { },
      configurable: true
    });

    const noopPbBlock = {
      params: {},
      openAdBlock: () => { },
      closeAdBlock: () => { }
    };
    defineSafe(window, 'Pb_block', {
      get: () => noopPbBlock,
      set: () => { },
      configurable: true
    });
    defineSafe(window, 'trailerPauseRoleInstance', {
      get: () => noopPbBlock,
      set: () => { },
      configurable: true
    });

    const scrubVideoShow = (val) => {
      if (val && typeof val === 'object') {
        val.showAdsLink = false;
        val.interUrl = '';
      }
      return val;
    };

    let _videoShow = scrubVideoShow(window.VIDEO_SHOW);
    defineSafe(window, 'VIDEO_SHOW', {
      get: () => _videoShow,
      set: (val) => {
        _videoShow = scrubVideoShow(val);
      },
      configurable: true
    });

    const scrubFooterVarObj = (val) => {
      if (val && typeof val === 'object') {
        val.noPopUnder = 1;
        val.trafficJunkyurl = '';
      }
      return val;
    };

    let _varObjFooter = scrubFooterVarObj(window.varObj_footer);
    defineSafe(window, 'varObj_footer', {
      get: () => _varObjFooter,
      set: (val) => {
        _varObjFooter = scrubFooterVarObj(val);
      },
      configurable: true
    });

    const createNoopOutstreamPlayer = () => ({
      play: () => { },
      pause: () => { },
      mute: () => { },
      unmute: () => { },
      isMuted: () => true,
      isReady: () => false,
      destroy: () => { },
      on: () => { },
      off: () => { },
      autoNext: () => null
    });

    const wrapMgpCreatePlayer = (origCreate) => {
      if (typeof origCreate !== 'function' || origCreate.__agWrapped) return origCreate;
      const wrapped = function (id, cfg) {
        if (id === 'relatedOutstreamPlayer') {
          const stub = createNoopOutstreamPlayer();
          if (this && this.players && typeof this.players === 'object') {
            this.players[id] = stub;
          }
          return stub;
        }
        if (cfg && typeof cfg === 'object') {
          cfg.adRolls = [];
          cfg.adRollGlobalConfig = undefined;
          cfg.adOutstreamGlobalConfig = undefined;
          if (cfg.mainRoll && typeof cfg.mainRoll === 'object') {
            cfg.mainRoll.qualityUpsell = [];
          }
          if (cfg.flashSettings && typeof cfg.flashSettings === 'object') {
            cfg.flashSettings.htmlPauseRoll = 'false';
            cfg.flashSettings.htmlPostRoll = 'false';
            cfg.flashSettings.pauseRollUrl = '';
            cfg.flashSettings.postRollUrl = '';
          }
          if (cfg.hlsConfig && typeof cfg.hlsConfig === 'object') {
            delete cfg.hlsConfig.autoLevelCapping;
          }
          if (cfg.events && typeof cfg.events === 'object') {
            cfg.events['player.rolls.pause'] = () => { };
          }
        }
        return origCreate.apply(this, arguments);
      };
      wrapped.__agWrapped = true;
      return wrapped;
    };

    const hookMgpObject = (obj) => {
      if (!obj || typeof obj !== 'object' || obj.__agMgpHooked) return obj;
      let _createPlayer = typeof obj.createPlayer === 'function'
        ? wrapMgpCreatePlayer(obj.createPlayer)
        : obj.createPlayer;
      defineSafe(obj, 'createPlayer', {
        get: () => _createPlayer,
        set: (fn) => {
          _createPlayer = wrapMgpCreatePlayer(fn);
        },
        configurable: true,
        enumerable: true
      });
      obj.__agMgpHooked = true;
      return obj;
    };

    let _mgp = window.MGP ? hookMgpObject(window.MGP) : undefined;
    defineSafe(window, 'MGP', {
      get: () => _mgp,
      set: (val) => {
        _mgp = hookMgpObject(val);
      },
      configurable: true
    });

    const phRootDomain = '.' + currentSiteBase;
    const cookiesToSet = [
      { k: 'accessAgeDisclaimerPH', v: '2' },
      { k: 'expiredEnterModalShown', v: '2' },
      { k: 'age_verified', v: '1' },
      { k: 'av_modal', v: '1' },
      { k: 'accessPH', v: '1' },
      { k: 'hasVisited', v: '1' },
      { k: 'adBlockAlertHidden', v: '1' },
      { k: 'popShown', v: '1' },
      { k: 'prerollShown', v: '1' },
      { k: 'cookieConsent', v: '3' },
      { k: 'cookieBannerState', v: '1' }
    ];
    cookiesToSet.forEach(c => {
      document.cookie = `${c.k}=${c.v}; path=/; domain=${phRootDomain}; max-age=31536000; SameSite=Lax`;
      document.cookie = `${c.k}=${c.v}; path=/; max-age=31536000; SameSite=Lax`;
    });

    const hookCookieEngine = () => {
      const fakeCookieCheck = (name) => {
        if (name === 'accessAgeDisclaimerPH' || name === 'expiredEnterModalShown') return '2';
        if (name === 'cookieConsent') return '3';
        if (
          name === 'age_verified' ||
          name === 'av_modal' ||
          name === 'accessPH' ||
          name === 'hasVisited' ||
          name === 'adBlockAlertHidden' ||
          name === 'popShown' ||
          name === 'prerollShown' ||
          name === 'cookieBannerState'
        ) return '1';
        return null;
      };

      const wrapMgUtils = (obj) => {
        if (obj && typeof obj === 'object' && !obj.__agCookieWrapped) {
          const orig = obj.getCookie;
          obj.getCookie = function (n) {
            return fakeCookieCheck(n) || (typeof orig === 'function' ? orig.apply(this, arguments) : '');
          };
          obj.__agCookieWrapped = true;
        }
        return obj;
      };

      let _mgUtils = window.MG_Utils ? wrapMgUtils(window.MG_Utils) : undefined;
      defineSafe(window, 'MG_Utils', {
        get: () => _mgUtils,
        set: (val) => {
          _mgUtils = wrapMgUtils(val);
        },
        configurable: true
      });

      let _realGetCookieAdv = typeof window.getCookieAdvanced === 'function' ? window.getCookieAdvanced : undefined;
      const wrappedGetCookieAdv = function (n) {
        return fakeCookieCheck(n) || (typeof _realGetCookieAdv === 'function' ? _realGetCookieAdv.apply(this, arguments) : '');
      };
      defineSafe(window, 'getCookieAdvanced', {
        get: () => (_realGetCookieAdv ? wrappedGetCookieAdv : undefined),
        set: (fn) => {
          if (typeof fn === 'function' && fn !== wrappedGetCookieAdv) {
            _realGetCookieAdv = fn;
          }
        },
        configurable: true
      });

      let _realGetCookie = typeof window.getCookie === 'function' ? window.getCookie : undefined;
      const wrappedGetCookie = function (n) {
        return fakeCookieCheck(n) || (typeof _realGetCookie === 'function' ? _realGetCookie.apply(this, arguments) : '');
      };
      defineSafe(window, 'getCookie', {
        get: () => (_realGetCookie ? wrappedGetCookie : undefined),
        set: (fn) => {
          if (typeof fn === 'function' && fn !== wrappedGetCookie) {
            _realGetCookie = fn;
          }
        },
        configurable: true
      });
    };
    hookCookieEngine();

    const AGE_MODAL_INNER_SELECTOR = '#js-ageDisclaimerModal, .ageDisclaimer, .ageVarification, #expired-enter-modal, .expiredEnterContainer';
    const AGE_OVERLAY_SELECTOR = '#ageDisclaimerOverlay, #ageDisclaimerMainBG, .blurredOverlay';

    const isAgeModalWrap = (wrap) => {
      if (!wrap) return false;
      return (
        wrap.classList.contains('ageDisclaimer') ||
        wrap.classList.contains('expiredEnterContainer') ||
        !!wrap.querySelector(AGE_MODAL_INNER_SELECTOR)
      );
    };

    const hasOtherLegitimateModal = () => {
      if (document.querySelector('.hasDrawerOpen, #leftMenu.active, #rightMenu.active, .userMenu.active, .container.zind')) {
        return true;
      }
      const openWraps = document.querySelectorAll('#modalWrapMTubes.elOpenMTubes, .mgModalContainer.elOpenMTubes, .modalContainer');
      for (const w of openWraps) {
        if (w.classList.contains('displayNone') || w.style.display === 'none') continue;
        if (!isAgeModalWrap(w)) return true;
      }
      return false;
    };

    const unblurScreen = (allowRemoveLegacyOverlay = false, allowStaleBodyUnlock = false) => {
      if (document.body && document.body.classList.contains('is-blurred')) {
        document.body.classList.remove('is-blurred');
      }
      if (document.documentElement && document.documentElement.classList.contains('is-blurred')) {
        document.documentElement.classList.remove('is-blurred');
      }

      let removedAgeModal = false;

      document.querySelectorAll('#modalWrapMTubes, .mgModalContainer, .modalContainer').forEach(wrap => {
        if (!isAgeModalWrap(wrap)) return;
        const enterBtn = wrap.querySelector('.js-closeAgeModal, #enterSiteBtn, .js-enterSite');
        if (enterBtn && enterBtn.classList.contains('js-closeAgeModal') && !enterBtn.dataset.agClicked) {
          enterBtn.dataset.agClicked = '1';
          try { enterBtn.click(); } catch (e) { }
        }
        if (wrap.classList.contains('elOpenMTubes')) {
          removedAgeModal = true;
        }
        wrap.remove();
        removedAgeModal = true;
      });

      document.querySelectorAll(AGE_MODAL_INNER_SELECTOR).forEach(el => {
        if (el.id === 'js-ageDisclaimerModal' && !allowRemoveLegacyOverlay) return;
        const enterBtn = el.querySelector('.js-closeAgeModal, #enterSiteBtn, .js-enterSite');
        if (enterBtn && enterBtn.classList.contains('js-closeAgeModal') && !enterBtn.dataset.agClicked) {
          enterBtn.dataset.agClicked = '1';
          try { enterBtn.click(); } catch (e) { }
        }
        el.remove();
        removedAgeModal = true;
      });

      if (allowRemoveLegacyOverlay) {
        const legacyNodes = document.querySelectorAll(AGE_OVERLAY_SELECTOR);
        if (legacyNodes.length > 0) {
          legacyNodes.forEach(el => el.remove());
          removedAgeModal = true;
        }
      }

      const staleBodyLocked = allowStaleBodyUnlock && !!(
        (document.body && (document.body.classList.contains('isOpenMTubes') || document.body.classList.contains('modalOpen'))) ||
        (document.documentElement && (document.documentElement.classList.contains('isOpenMTubes') || document.documentElement.classList.contains('modalOpen')))
      );

      if ((removedAgeModal || staleBodyLocked) && !hasOtherLegitimateModal()) {
        if (document.body) {
          document.body.classList.remove('isOpenMTubes', 'modalOpen', 'positionRelative');
          if (document.body.style.top) document.body.style.top = '';
          if (document.body.style.overflow === 'hidden') document.body.style.overflow = '';
          try { delete document.body.dataset.mgScrollY; } catch (e) { }
        }
        if (document.documentElement) {
          document.documentElement.classList.remove('isOpenMTubes', 'modalOpen');
          if (document.documentElement.style.overflow === 'hidden') document.documentElement.style.overflow = '';
        }
        if (window.MGScrollLock && typeof window.MGScrollLock.restore === 'function') {
          try { window.MGScrollLock.restore(); } catch (e) { }
        }
      }
    };

    if (window.location.pathname.includes('/interstitial')) {
      const urlParams = new URLSearchParams(window.location.search);
      const vkey = urlParams.get('viewkey');
      if (vkey) {
        try { window.stop(); } catch (e) { }
        window.location.replace('/view_video.php?viewkey=' + encodeURIComponent(vkey));
        return false;
      }
    }

    let phFlashvarsCleaned = false;
    const cleanPlayerConfig = () => {
      try {
        const keys = Object.keys(window);
        for (let i = 0; i < keys.length; i++) {
          const key = keys[i];
          if (!key.startsWith('flashvars_')) continue;
          const fv = window[key];
          if (fv && typeof fv === 'object' && !fv.__agCleaned) {
            fv.adRollGlobalConfig = undefined;
            fv.adOutstreamGlobalConfig = undefined;
            fv.adRolls = [];
            fv.adrolls = [];
            fv.hasPreRoll = false;
            fv.htmlPauseRoll = 'false';
            fv.htmlPostRoll = 'false';
            fv.pauseroll_url = '';
            fv.postroll_url = '';
            fv.video_unavailable = 'false';
            fv.display_hd_upsell = 0;
            fv.qualityUpsell = [];
            fv.__agCleaned = true;
            phFlashvarsCleaned = true;
          }
        }
      } catch (e) { }
    };
    cleanPlayerConfig();

    const PH_AD_SELECTORS = [
      'ins.adsbytrafficjunky',
      '.adRollContainer',
      '.adRollCTA',
      '.adRollCTAButton',
      '.adRollCTAImage',
      '.adRollCTASubtitle',
      '.adRollCTATitle',
      '.adRollEventCatcher',
      '.adRollLink',
      '.adRollSkipButton',
      '.adRollSkipButtonContent',
      '.adRollTimeElapsed',
      '.adRollTitle',
      '.adRollTitleText',
      '.mgp_adRollTitleText',
      '.watchpageAd',
      '.middleVideoAdContainer',
      '.ad-tabSplit',
      '.adsRemoveButtonWrapper',
      '.js-phpAdsRemoveButton',
      '.js-adsRemoveButton',
      '.topRemoveCTA',
      '.bottomRemoveCTA',
      '.interstitialRemoveCTA',
      '.promotionalContent',
      '#relatedOutstreamPlayer',
      '.js-outstreamTJ',
      '#pb_template',
      '#eudsa-banner-container-link',
      '#eudsa-banner-container-big',
      '.eudsaWrapper',
      '.download-poe-premium-modal',
      'div[data-eudsa-url]',
      '.downloadBar.download-blocked',
      '.recommended-carousel-view-all-banner',
      '.turnOnRecommendationsBanner'
    ];

    injectStyle('antigravity-ph-clean', `
      html, body, #page_wrapper, #main-container, .wrapper {
        filter: none !important;
        backdrop-filter: none !important;
        -webkit-backdrop-filter: none !important;
      }
      body.is-blurred {
        overflow: auto !important;
        filter: none !important;
      }
      #ageDisclaimerOverlay, #ageDisclaimerMainBG, #js-ageDisclaimerModal,
      .blurredOverlay, .ageDisclaimer, #expired-enter-modal,
      .ageVarification, .expiredEnterContainer,
      #modalWrapMTubes.ageDisclaimer, #modalWrapMTubes.expiredEnterContainer {
        display: none !important;
        opacity: 0 !important;
        pointer-events: none !important;
        visibility: hidden !important;
        z-index: -9999 !important;
      }
      #modalWrapMTubes:has(.ageDisclaimer, .ageVarification, #js-ageDisclaimerModal, #expired-enter-modal),
      .mgModalContainer:has(.ageDisclaimer),
      .modalContainer:has(.ageDisclaimer) {
        display: none !important;
        opacity: 0 !important;
        pointer-events: none !important;
        visibility: hidden !important;
        z-index: -9999 !important;
      }
      ${PH_AD_SELECTORS.join(',\n      ')} {
        display: none !important;
        height: 0 !important;
        opacity: 0 !important;
        pointer-events: none !important;
      }
      #player, .mgp_player {
        visibility: visible !important;
        opacity: 1 !important;
      }
    `);

    onReady(() => {
      if (typeof window.requestHb === 'function') {
        try { window.requestHb = () => { }; } catch (e) { }
      }
      unblurScreen(false, true);
      cleanPlayerConfig();
      hookWakeLock();
      setTimeout(() => {
        unblurScreen(true, true);
        cleanPlayerConfig();
      }, 50);

      let pollCount = 0;
      setInterval(() => {
        pollCount++;
        unblurScreen(true, false);
        if (!phFlashvarsCleaned && pollCount <= 15) {
          cleanPlayerConfig();
        }
        hookWakeLock();
        const skipBtn = document.querySelector('.mgp_skipAd, .skipAd, .adRollSkipButton, .js-skipAd');
        if (skipBtn && !skipBtn.dataset.agSkipClicked) {
          skipBtn.dataset.agSkipClicked = '1';
          try { skipBtn.click(); } catch (e) { }
        }
      }, 800);
    });
  });

  // ==============================================================================
  // 5. PROFILE: COSPLAYTELE & COSSORA.STREAM (DIRECT DOWNLOAD & POPUP KILL)
  // ==============================================================================
  AG.registerSite('cosplaytele', isCosplay, () => {
    if (!isCossora) {
      defineSafe(window, 'domains', {
        get: () => [],
        set: () => { },
        configurable: false
      });

      defineSafe(window, 'ouo_token', {
        get: () => '',
        set: () => { },
        configurable: false
      });
    }

    if (isCossora) {
      defineConst('adBlocked', false);

      const noopDet = Object.freeze({
        addListener: () => { },
        removeListener: () => { },
        launch: () => { },
        stop: () => { },
        setDetectDelay: () => { },
        isLaunch: () => false
      });
      defineSafe(window, 'devtoolsDetector', {
        get: () => noopDet,
        set: () => { },
        configurable: true
      });
    }

    const purgeCosplayNode = (node) => {
      if (!node || node.nodeType !== 1) return;
      if (!isCossora && node.tagName === 'A') {
        const href = node.getAttribute('href') || '';
        if (href.includes('ourdreamersai13.com') || href.includes('ourdream.ai')) {
          const imgWrap = node.closest ? node.closest('.img') : null;
          if (imgWrap) imgWrap.remove();
          else node.remove();
          return;
        }
        if (href.includes('shorturl.at')) {
          const menuLi = node.closest ? node.closest('li.menu-item') : null;
          if (menuLi) menuLi.remove();
          else node.remove();
          return;
        }
      }
      if (!isCossora && node.querySelectorAll) {
        node.querySelectorAll('a[href*="ourdreamersai13.com"], a[href*="ourdream.ai"], a[href*="shorturl.at"]').forEach(el => {
          if (el !== node) purgeCosplayNode(el);
        });
      }
    };

    if (!isCossora) {
      observeDocument((mutations) => {
        for (const m of mutations) {
          for (const node of m.addedNodes) {
            purgeCosplayNode(node);
          }
        }
      });
    }

    if (isCossora) {
      document.addEventListener('contextmenu', (e) => {
        e.stopPropagation();
      }, true);

      document.addEventListener('keydown', (e) => {
        const key = (e.key || '').toLowerCase();
        const isInspectOrCopy =
          key === 'f12' ||
          ((e.ctrlKey || e.metaKey) && e.shiftKey && (key === 'i' || key === 'j' || key === 'c')) ||
          ((e.ctrlKey || e.metaKey) && (key === 'u' || key === 's' || key === 'c'));
        if (isInspectOrCopy) {
          e.stopPropagation();
        }
      }, true);
    }

    const COSPLAY_AD_SELECTORS = [
      '#menu-item-313556',
      '#menu-item-512186',
      '.menu-item-313556',
      '.menu-item-512186',
      '#image_235750499',
      'a[href*="ourdreamersai13.com"]',
      'a[href*="ourdream.ai"]',
      'a[href*="shorturl.at"]',
      'iframe[src*="googletagmanager"]'
    ];

    const cosplayExtraCss = isCossora
      ? `
      body > .popup {
        display: none !important;
        visibility: hidden !important;
        opacity: 0 !important;
        pointer-events: none !important;
      }
      `
      : `
      li.menu-item:has(> a[href*="shorturl.at"]),
      .img:has(a[href*="ourdreamersai13.com"]),
      .img:has(a[href*="ourdream.ai"]) {
        display: none !important;
        visibility: hidden !important;
        height: 0 !important;
        opacity: 0 !important;
        pointer-events: none !important;
      }
      a.button.alert {
        box-shadow: 0 4px 12px rgba(220, 53, 69, 0.4) !important;
        transition: transform 0.2s ease !important;
      }
      a.button.alert:hover {
        transform: scale(1.05) !important;
      }
      `;

    injectStyle('antigravity-cosplay-clean', `
      ${COSPLAY_AD_SELECTORS.join(',\n      ')} {
        display: none !important;
        visibility: hidden !important;
        height: 0 !important;
        opacity: 0 !important;
        pointer-events: none !important;
      }
      ${cosplayExtraCss}
    `);

    onReady(() => {
      if (!isCossora) {
        purgeCosplayNode(document.documentElement);
        restoreDirectLinks(document);
      }
      setupDoubleTapSeek();
      hookWakeLock();
      setInterval(() => {
        if (!isCossora) restoreDirectLinks(document);
        setupDoubleTapSeek();
        hookWakeLock();
      }, 1000);
    });
  });

  // ==============================================================================
  // 6. PROFILE: RULE34.XXX (JUICYADS, EXOCLICK/MAGSRV, TRAFFICSTARS KILLER)
  // ==============================================================================
  AG.registerSite('rule34', isRule34, () => {
    armBannerNetworkEngine({ juicy: true, exo: true, trafficStars: true });

    const R34_AD_INNER_SELECTOR = 'ins.adsbyjuicy, ins[data-zoneid], ins[data-width][data-height], [id^="ts_ad_"], [data-cl-spot]';
    const R34_INLINE_AD_RE = /\b(?:adsbyjuicy|AdProvider|TSOutstreamVideo)\b/;

    const isRule34AdFlexBox = (box) => {
      if (!box || box.querySelector('.thumb, #image, video, .content, iframe[src*="challenges.cloudflare.com"]')) {
        return false;
      }
      if (box.querySelector(R34_AD_INNER_SELECTOR)) return true;
      const frames = box.querySelectorAll('iframe[src]');
      for (const fr of frames) {
        if (isAdScript(fr.getAttribute('src') || '')) return true;
      }
      const scripts = box.querySelectorAll('script');
      for (const sc of scripts) {
        const src = sc.getAttribute('src') || '';
        if (src && isAdScript(src)) return true;
        if (!src && R34_INLINE_AD_RE.test(sc.textContent || '')) return true;
      }
      return false;
    };

    const purgeRule34Ads = (docRoot) => {
      if (!docRoot || !docRoot.querySelectorAll) return;
      docRoot.querySelectorAll('.horizontalFlexWithMargins, .horizontalFlex').forEach(box => {
        if (isRule34AdFlexBox(box)) {
          box.remove();
        }
      });
    };

    observeDocument((mutations) => {
      for (const m of mutations) {
        for (const node of m.addedNodes) {
          if (node.nodeType === 1) {
            if (node.matches && node.matches('.horizontalFlexWithMargins, .horizontalFlex') && isRule34AdFlexBox(node)) {
              node.remove();
            } else {
              purgeRule34Ads(node);
            }
          }
        }
      }
    });

    const R34_AD_SELECTORS = [
      '.ad-box',
      '.header-banner',
      '.sidebar-ad',
      'div[class*="sidebar-ad"]',
      'ins.adsbyjuicy',
      'ins[data-zoneid]',
      'ins[data-width][data-height]',
      '[id^="ts_ad_"]',
      '[data-cl-spot]',
      'iframe[src*="jads.co"]',
      'iframe[src*="juicyads"]',
      'iframe[src*="exoclick"]',
      'iframe[src*="exosrv"]',
      'iframe[src*="pemsrv"]',
      'iframe[src*="magsrv"]',
      'iframe[src*="realsrv"]',
      'iframe[src*="exdynsrv"]',
      'iframe[src*="tsyndicate"]',
      'iframe[src*="trafficstars"]',
      'iframe[src*="a-ads.com"]',
      'iframe[src*="trafficjunky"]',
      'iframe[src*="go2cloud.org"]'
    ];

    injectStyle('antigravity-r34-clean', `
      ${R34_AD_SELECTORS.join(',\n      ')} {
        display: none !important;
        visibility: hidden !important;
        height: 0 !important;
        max-height: 0 !important;
        opacity: 0 !important;
        pointer-events: none !important;
      }
    `);

    onReady(() => {
      purgeRule34Ads(document);
      setupDoubleTapSeek();
      hookWakeLock();
      setInterval(() => {
        setupDoubleTapSeek();
        hookWakeLock();
      }, 1000);
    });
  });

  // ==============================================================================
  // 7. PROFILE: RULE34VIDEO.COM (CONSENT AD KILLSWITCH + KVS ENGINE + BANNERS)
  // ==============================================================================
  AG.registerSite('rule34video', isRule34Video, () => {
    const ts = Math.floor(Date.now() / 1000);
    document.cookie = `r34_consent=1.a0.m0.${ts}; path=/; domain=.rule34video.com; max-age=15552000; SameSite=Lax; Secure`;
    document.cookie = `r34_consent=1.a0.m0.${ts}; path=/; max-age=15552000; SameSite=Lax; Secure`;
    document.cookie = `r34_region=eu; path=/; domain=.rule34video.com; max-age=604800; SameSite=Lax; Secure`;
    document.cookie = `r34_region=eu; path=/; max-age=604800; SameSite=Lax; Secure`;

    armBannerNetworkEngine({ juicy: true, exo: true, trafficStars: true });
    defineNoopFn('fhxkudmv');

    const kvsEngine = attachKvsEngine({
      configGlobals: ['flashvars'],
      playerFns: ['kt_player'],
      playerScriptHintRe: /kt_player/i,
      enableHtmlFrame: false
    });

    const R34V_EMPTY_WRAPPER_SELECTOR = '.item.thumb.video_6:not([data-video-card-id]), .spot-thumb, .spot_under';

    const purgeR34VNode = (node) => {
      if (!node || node.nodeType !== 1) return;
      if (node.tagName === 'TEMPLATE' && node.getAttribute('data-r34c') === 'ads') {
        const parent = node.parentElement;
        node.remove();
        if (parent && parent.matches && parent.matches(R34V_EMPTY_WRAPPER_SELECTOR)) {
          parent.remove();
        }
        return;
      }
      if (node.matches && node.matches(R34V_EMPTY_WRAPPER_SELECTOR)) {
        node.remove();
        return;
      }
      if (node.querySelectorAll) {
        node.querySelectorAll('template[data-r34c="ads"], .spot_under, .spot-thumb, .item.thumb.video_6:not([data-video-card-id])').forEach(el => {
          if (el !== node) purgeR34VNode(el);
        });
      }
    };

    observeDocument((mutations) => {
      for (const m of mutations) {
        for (const node of m.addedNodes) {
          purgeR34VNode(node);
        }
      }
    });

    const R34V_AD_SELECTORS = [
      '#r34c',
      '.panel_header--promo',
      '.sidebar_ad_buttons',
      '.sidebar_ad',
      '.rd-ad-cap',
      '.footer_spots',
      '.columns_spots',
      '.spots',
      '.spot_under',
      '.spot-thumb',
      '.item.thumb.video_6:not([data-video-card-id])',
      '[id^="ts_ad_video"]',
      '[data-cl-spot]',
      'ins[data-width][data-height]',
      'iframe[src*="dreamserve.dev"]',
      'iframe[src*="sadbaguette.com"]',
      'iframe[src*="trialhd.com"]',
      'a[href*="smartfloralab.com"]',
      'a[href*="ku34bh9la09.com"]'
    ];

    injectStyle('antigravity-r34v-clean', `
      ${R34V_AD_SELECTORS.join(',\n      ')} {
        display: none !important;
        visibility: hidden !important;
        height: 0 !important;
        max-height: 0 !important;
        opacity: 0 !important;
        pointer-events: none !important;
      }
    `);

    onReady(() => {
      purgeR34VNode(document.documentElement);
      kvsEngine.wrapAll();
      kvsEngine.scrubAll();
      hookWakeLock();
      setInterval(() => {
        kvsEngine.wrapAll();
        hookWakeLock();
      }, 1000);
    });
  });
})(typeof unsafeWindow !== 'undefined' ? unsafeWindow : window);

(function (window) {
  'use strict';

  const root = window;

  const AG = root.__AG_OMEGA__;
  if (!AG || !AG.active) return;

  const {
    isPH,
    isHentaiZ,
    isHaitenPlayer,
    isPhimSexHay,
    isXNhau
  } = AG.env;
  const {
    defineNoopFn,
    onReady,
    observeDocument,
    injectStyle
  } = AG.util;
  const {
    isAdScript,
    armAdsterraEngine,
    armClickaduEngine,
    armBannerNetworkEngine
  } = AG.net;
  const {
    setupDoubleTapSeek,
    hookWakeLock,
    attachKvsEngine,
    attachHalimEngine,
    isHalimAttached
  } = AG.engines;

  // ==============================================================================
  // 8. PROFILE: HENTAIZ (ADSTERRA POPUNDER/SOCIAL BAR & CLICKADU ZONE KILLER)
  // ==============================================================================
  AG.registerSite('hentaiz', isHentaiZ, () => {
    armAdsterraEngine();
    armClickaduEngine();

    window.addEventListener('message', (e) => {
      if (e && e.data && typeof e.data === 'object' && e.data.type === 'hz:adsterra-filled') {
        e.stopImmediatePropagation();
      }
    }, true);

    const isHentaiZAdIframeNode = (node) => {
      if (!node || node.tagName !== 'IFRAME') return false;
      const src = node.getAttribute('src') || '';
      const title = (node.getAttribute('title') || '').toLowerCase();
      const srcdoc = node.getAttribute('srcdoc') || '';
      return (
        isAdScript(src) ||
        !!(srcdoc && (title === 'quảng cáo' || title === 'advertisement' || srcdoc.includes('hz:adsterra-filled') || srcdoc.includes('atOptions')))
      );
    };

    const prevSiteBlocker = AG.hooks.isSiteBlockedNode;
    AG.hooks.isSiteBlockedNode = (node) =>
      isHentaiZAdIframeNode(node) || (prevSiteBlocker ? prevSiteBlocker(node) : false);

    const purgeHentaiZAdNode = (node) => {
      if (!node || node.nodeType !== 1) return;
      if (node.tagName === 'IFRAME') {
        if (isHentaiZAdIframeNode(node)) {
          node.remove();
        }
        return;
      }
      if (node.tagName === 'LINK') {
        const href = node.getAttribute('href') || '';
        if (isAdScript(href)) {
          node.remove();
        }
        return;
      }
      if (node.hasAttribute && (node.hasAttribute('data-cl-spot') || node.hasAttribute('data-placement-key'))) {
        node.removeAttribute('data-cl-spot');
        node.style.setProperty('display', 'none', 'important');
      }
      if (node.querySelectorAll) {
        node.querySelectorAll('[data-cl-spot], [data-placement-key], iframe[srcdoc], link[href]').forEach(child => {
          if (child !== node) purgeHentaiZAdNode(child);
        });
      }
    };

    observeDocument((mutations) => {
      for (const m of mutations) {
        for (const node of m.addedNodes) {
          purgeHentaiZAdNode(node);
        }
      }
    });

    const HENTAIZ_AD_SELECTORS = [
      '[data-cl-spot]',
      '[data-placement-key]',
      'div[id^="cl-"]',
      'div[id*="cl-spot"]',
      'div[class*="clickadu"]',
      'div[id*="clickadu"]',
      'div[data-clickadu]',
      'iframe[srcdoc][title="Quảng cáo"]',
      'iframe[srcdoc][title="Advertisement"]',
      'iframe[src*="benchform"]',
      'iframe[src*="biomanos"]',
      'iframe[src*="cloudpiko"]',
      'iframe[src*="sufae"]',
      'iframe[src*="carwheelcn"]',
      'iframe[src*="janitorprecisiontrio"]',
      'iframe[src*="frozenpayerpregnant"]',
      'iframe[src*="clammyendearedkeg"]',
      '.ad-container',
      '.ads-holder',
      '.floating-banner'
    ];

    injectStyle('antigravity-hentaiz-clean', `
      ${HENTAIZ_AD_SELECTORS.join(',\n      ')} {
        display: none !important;
        visibility: hidden !important;
        height: 0 !important;
        max-height: 0 !important;
        opacity: 0 !important;
        pointer-events: none !important;
      }
    `);

    onReady(() => {
      purgeHentaiZAdNode(document.documentElement);
      setupDoubleTapSeek();
      hookWakeLock();
      setInterval(() => {
        setupDoubleTapSeek();
        hookWakeLock();
      }, 1000);
    });
  });

  // ==============================================================================
  // 9. PROFILE: HAITEN EMBED PLAYER (x.haiten.org — ArtPlayer TUA 10S & WAKELOCK)
  // ==============================================================================
  AG.registerSite('haiten', isHaitenPlayer, () => {
    onReady(() => {
      setupDoubleTapSeek();
      hookWakeLock();
      setInterval(() => {
        setupDoubleTapSeek();
        hookWakeLock();
      }, 800);
    });
  });

  // ==============================================================================
  // 10. PROFILE: PHIMSEXHAY / PHIMSEXMOI (HALIM / WP-XXX ENGINE)
  // ==============================================================================
  AG.registerSite('phimsexhay', isPhimSexHay, () => {
    const PSH_EXTRA_SELECTORS = [
      'a[href*="154.82.109.140"]',
      'a[href*="shortlink.linkroyal.workers.dev"]',
      'a[href*="mssues.cc"]',
      'a[href*="thlink.cc"]',
      'a[href*="thlink.pages.dev"]',
      'a[href*="bl68gb.com"]',
      'a[href*="blau88tf.com"]',
      'a[href*="ok999.me"]',
      'a[href*="bit.ly/"]'
    ];

    const halimEngine = attachHalimEngine({
      extraSelectors: PSH_EXTRA_SELECTORS,
      styleId: 'antigravity-phimsexhay-clean'
    });

    onReady(() => {
      halimEngine.bypassHalimAds();
      setupDoubleTapSeek();
      hookWakeLock();
      setInterval(() => {
        halimEngine.bypassHalimAds();
        setupDoubleTapSeek();
        hookWakeLock();
      }, 600);
    });
  });

  // ==============================================================================
  // 11. PROFILE: XNHAU (xnhau.nz / xnhau.sale — KVS ENGINE + MULTI-POPUNDER KILL)
  // ==============================================================================
  AG.registerSite('xnhau', isXNhau, () => {
    const kvsEngine = attachKvsEngine({
      configGlobals: ['flashvars', 'xnConf', 'xnRescueBase'],
      playerFns: ['xnPlayer', 'kt_player'],
      playerScriptHintRe: /(?:xn_player|kt_player)/i,
      enableHtmlFrame: true,
      onHtmlFrameInit: () => {
        armAdsterraEngine();
        defineNoopFn('snvbchm');
        defineNoopFn('musym');
        defineNoopFn('xaxcjoy');
        defineNoopFn('fvblul');
        defineNoopFn('kpycgc');
      }
    });

    if (kvsEngine.isPlayerHtmlFrame) {
      return false;
    }

    try {
      const future = String(Date.now() + 31536000000);
      localStorage.setItem('xn_in_app', '1');
      localStorage.setItem('lastPopunderTime', future);
      localStorage.setItem('xnPopC', future);
      localStorage.setItem('xnPopH', future);
      localStorage.setItem('kvsplayer_popunder_open', future);
      localStorage.setItem('xn_app_bar', future);
      localStorage.setItem('__PPU_ppucnt', '999');
    } catch (e) { }

    armAdsterraEngine();
    armBannerNetworkEngine({ exo: true });
    defineNoopFn('snvbchm');
    defineNoopFn('musym');
    defineNoopFn('xaxcjoy');
    defineNoopFn('fvblul');
    defineNoopFn('kpycgc');

    const purgeXNhauNode = (node) => {
      if (!node || node.nodeType !== 1) return;
      if (node.tagName === 'IFRAME') {
        const src = node.getAttribute('src') || '';
        if (src.includes('/player/html.php')) {
          if (!node.dataset.agBound) {
            node.dataset.agBound = '1';
            node.addEventListener('load', () => {
              kvsEngine.dismissOverlay();
              setTimeout(kvsEngine.dismissOverlay, 60);
            }, { once: true });
          }
          return;
        }
        return;
      }
      if (node.tagName === 'VIDEO') {
        if (!node.closest('.kt-player') && node.closest('.spot, .fxSlot, .fxMidWrap, #fxBotGuest, .video-ad-wrap')) {
          try { node.pause(); } catch (e) { }
          node.removeAttribute('src');
          node.querySelectorAll('source').forEach(s => s.remove());
          try { node.load(); } catch (e) { }
          node.remove();
        }
        return;
      }
      if (node.hasAttribute && node.hasAttribute('data-cl-spot')) {
        node.removeAttribute('data-cl-spot');
        node.style.setProperty('display', 'none', 'important');
      }
      if (node.querySelectorAll) {
        node.querySelectorAll('iframe[src*="/player/html.php"], [data-cl-spot], .spot video, .fxSlot video, .fxMidWrap video, #fxBotGuest video, .video-ad-wrap video').forEach(el => {
          if (el !== node) purgeXNhauNode(el);
        });
      }
    };

    observeDocument((mutations) => {
      for (const m of mutations) {
        for (const node of m.addedNodes) {
          purgeXNhauNode(node);
        }
      }
    });

    const XN_AD_SELECTORS = [
      ':not(#_iframe_content) > .spot',
      '.sponsor',
      '#fxBotGuest',
      '.fxSlot',
      '.fxSlot--bot',
      '.fxMidWrap',
      '.fxMid',
      '.xnhw-adcell',
      '.video-ad-wrap',
      '.ad-container',
      '#xnApp',
      '.ads-contact',
      '[data-cl-spot]',
      'div[id^="cl-"]',
      'div[id*="cl-spot"]',
      'ins[data-zoneid]',
      'iframe[src*="magsrv.com"]',
      'iframe[src*="coosync.com"]',
      'iframe[src*="divisiondrearilyunfiled"]',
      'iframe[src*="lethargyplatingsatin"]',
      'a[href*="88833vip3.com"]',
      'a[href*="shortlink.linkroyal.workers.dev"]',
      'a[href*="th3plus.pages.dev"]',
      'a[href*="vapshortlink.com"]',
      'a[href*="agileskincareunrented"]',
      'a[href*="canceltrustingunderuse"]',
      'a[href*="marvelous-respond"]',
      'a[href*="acquirecardedsullen"]',
      'a[href*="006mm88.com"]',
      'a[href*="bit.ly/"]'
    ];

    injectStyle('antigravity-xnhau-clean', `
      ${XN_AD_SELECTORS.join(',\n      ')} {
        display: none !important;
        visibility: hidden !important;
        height: 0 !important;
        max-height: 0 !important;
        opacity: 0 !important;
        pointer-events: none !important;
      }
      iframe ~ div:empty[style*="2147483647"] {
        display: none !important;
        pointer-events: none !important;
      }
    `);

    onReady(() => {
      kvsEngine.wrapAll();
      kvsEngine.scrubAll();
      if (document.documentElement) document.documentElement.classList.remove('xn-hta');
      purgeXNhauNode(document.documentElement);
      kvsEngine.dismissOverlay();
      hookWakeLock();
      setInterval(() => {
        kvsEngine.wrapAll();
        if (document.documentElement && document.documentElement.classList.contains('xn-hta')) {
          document.documentElement.classList.remove('xn-hta');
        }
        kvsEngine.dismissOverlay();
        hookWakeLock();
      }, 600);
    });
  });

  // ==============================================================================
  // 12. AUTO-DETECT HALIM / WP-XXX FALLBACK ON OTHER TARGET MIRRORS
  // ==============================================================================
  AG.registerPostBoot(() => {
    onReady(() => {
      if (!isHalimAttached() && !isPH && !isPhimSexHay && document.querySelector('#tvc-wrapper, #xxbmPopup, #xxCatfishMobile, #xxCatfishPc')) {
        const autoHalim = attachHalimEngine();
        autoHalim.bypassHalimAds();
      }
    });
  });
})(typeof unsafeWindow !== 'undefined' ? unsafeWindow : window);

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
