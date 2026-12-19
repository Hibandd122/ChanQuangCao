  // ==============================================================================
  // 0. STRICT TARGET-DOMAIN CLASSIFIER & CORE SAFE HELPERS
  // ==============================================================================
  const host = (window.location.hostname || '').toLowerCase();
  const isPH = /(?:^|\.)pornhub(?:premium)?\.(?:com|org|net)$/i.test(host);
  const isCossora = /(?:^|\.)cossora(?:\.(?:co|com|net|org|gov|edu|ac)\.[a-z]{2}|\.[a-z]{2,})$/i.test(host);
  const isCosplay =
    /(?:^|\.)cosplaytele(?:\.(?:co|com|net|org|gov|edu|ac)\.[a-z]{2}|\.[a-z]{2,})$/i.test(host) ||
    isCossora;
  const isHentaiZ = /(?:^|\.)hentai(?:z|vs)[0-9]*(?:\.(?:co|com|net|org|gov|edu|ac)\.[a-z]{2}|\.[a-z]{2,})$/i.test(host);
  const isHentaiZPortal = /^(?:www\.)?hentaiz\.to$/i.test(host);
  const isHaitenPlayer = /(?:^|\.)haiten(?:\.(?:co|com|net|org|gov|edu|ac)\.[a-z]{2}|\.[a-z]{2,})$/i.test(host);
  const isRule34 = /(?:^|\.)rule34\.xxx$/i.test(host);
  const isRule34Video = /(?:^|\.)rule34video\.com$/i.test(host);
  const isPhimSexHay = /(?:^|\.)phimsex(?:hay|moi)[a-z0-9-]*(?:\.(?:co|com|net|org|gov|edu|ac)\.[a-z]{2}|\.[a-z]{2,})$/i.test(host);
  const isXNhau = /(?:^|\.)xnhau[0-9]*(?:\.(?:co|com|net|org|gov|edu|ac)\.[a-z]{2}|\.[a-z]{2,})$/i.test(host);

  const isTargetSite =
    isPH ||
    isCosplay ||
    isHentaiZ ||
    isHaitenPlayer ||
    isRule34 ||
    isRule34Video ||
    isPhimSexHay ||
    isXNhau;

  if (!isTargetSite) return;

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
        const root = document.documentElement || document.body;
        if (root) {
          try { obs.observe(root, { childList: true, subtree: true }); } catch (err) { }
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
