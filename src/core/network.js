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
    // Rule34Video Rotated Ad/Promo Domains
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
    'vapshortlink.com'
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
  const UNIVERSAL_AD_PATH_RE = /(?:\/(?:on|bn)\.js(?:$|\?)|\/lv\/esnk\/|\/jserror\?type=banner_static|\/sbar\.json|\/sfp\.js|\/dnn2hkn8|\/puclc\?|\/pixel\/(?:ase|sbs|sbe|sbls))/i;
  const SAFE_THIRD_PARTY_CDN_RE = /^(?:challenges\.cloudflare\.com|cdnjs\.cloudflare\.com|cdn\.jsdelivr\.net|unpkg\.com|code\.jquery\.com|ajax\.googleapis\.com|fonts\.googleapis\.com)$/i;

  // Engine armers (idempotent, có thể gọi chủ động theo site profile hoặc tự kích hoạt khi phát hiện ad-network)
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

  // Dynamic WASM-Recovery Auto-Neutralizer: tự động trích xuất & vô hiệu hóa hàm recovery xoay tên trong onerror/onload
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
    // Không bao giờ chặn Cloudflare Turnstile hoặc iframe player nội bộ /player/html.php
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

    // Chặn first-party ad/auction endpoints của Pornhub (/_xa/ads & /_xa/ads_batch)
    if (isPH && /\/_xa\/ads(?:_batch)?(?:$|\?|\/)/i.test(pathAndQuery)) {
      return true;
    }

    // Universal Adsterra / Clickadu / PopAds / PopCash path detection trên mọi target site
    if (ADSTERRA_HEX_PATH_RE.test(pathAndQuery) || ADSTERRA_EXTRA_PATH_RE.test(pathAndQuery)) {
      armAdsterraEngine();
      return true;
    }
    if (UNIVERSAL_AD_PATH_RE.test(pathAndQuery)) {
      if (/\/(?:sbar\.json|sfp\.js)/i.test(pathAndQuery)) {
        armAdsterraEngine();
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

  let onPlayerScriptCreated = null;
  let isSiteBlockedNode = null;

  const isCrossOriginCfAsyncDisabled = (url) => {
    if (!url || isSameSiteUrl(url)) return false;
    const parsed = parseUrlSafe(url);
    return !parsed || !SAFE_THIRD_PARTY_CDN_RE.test(parsed.hostname);
  };

  const isUniversalAdScriptNode = (node) => {
    if (!node || node.tagName !== 'SCRIPT') return false;
    if (node.__agBlockedScript) return true;
    const src = node.getAttribute('src') || node.getAttribute('data-src') || '';
    if (onPlayerScriptCreated && onPlayerScriptCreated(node, src)) {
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
    return false;
  };

  const isNodeBlockedForInsert = (node) => {
    if (!node || node.nodeType !== 1) return false;
    const tag = node.tagName;
    if (tag === 'SCRIPT') {
      const src = node.getAttribute('src') || node.getAttribute('data-src') || '';
      if (onPlayerScriptCreated && onPlayerScriptCreated(node, src)) {
        return false;
      }
      if (isUniversalAdScriptNode(node)) return true;
      if (isSiteBlockedNode && isSiteBlockedNode(node)) return true;
      return false;
    }
    if (tag === 'IFRAME') {
      const src = node.getAttribute('src') || '';
      if (isAdScript(src)) return true;
      if (isSiteBlockedNode && isSiteBlockedNode(node)) return true;
      return false;
    }
    if (tag === 'TEMPLATE' && node.getAttribute('data-r34c') === 'ads') {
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

  // Chặn đồng bộ trước khi trình duyệt tải/chạy script & iframe động (hiệu quả cả trên Chrome & Safari iOS)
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
        if (onPlayerScriptCreated && onPlayerScriptCreated(el, val)) {
          return true;
        }
        if (
          isAdScript(val) ||
          (el.getAttribute('data-cfasync') === 'false' && isCrossOriginCfAsyncDisabled(val))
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

  // Universal script/iframe sweep cho cả SSR HTML & phần tử thêm động (mọi target site đều được bảo vệ WASM-recovery tự động)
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
    if (node.querySelectorAll) {
      node.querySelectorAll('script[src], script[data-src], script[data-clbaid], script[data-clocid], script[data-xnag], script[data-r34c="ads"], script[data-cfasync="false"], iframe[src]').forEach(el => {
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

  // Chặn fetch, XHR & sendBeacon gọi mạng quảng cáo toàn cục (hỗ trợ string, URL & Request)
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
