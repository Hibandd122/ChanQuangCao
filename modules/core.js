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
