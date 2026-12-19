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

  const nativeOpen = window.open;
  try {
    window.open = function (url) {
      if (isBlockedPopupUrl(url)) {
        return null;
      }
      return nativeOpen.apply(window, arguments);
    };
  } catch (e) { }

  // Chặn popunder fallback qua thẻ <a> ẩn/detached tự động .click() trên toàn bộ target sites
  if (window.HTMLAnchorElement && window.HTMLAnchorElement.prototype) {
    const origAnchorClick = window.HTMLAnchorElement.prototype.click;
    window.HTMLAnchorElement.prototype.click = function () {
      const href = this.href || this.getAttribute('href') || '';
      const parsedHref = parseUrlSafe(href);
      const isHttpExternal = !!(
        parsedHref &&
        (parsedHref.protocol === 'http:' || parsedHref.protocol === 'https:') &&
        !isSameSiteUrl(href)
      );
      const isHiddenPopAnchor = isPhimSexHay && /^bb\d+$/i.test(this.id || '');
      const hasDownloadAttr = typeof this.hasAttribute === 'function' && this.hasAttribute('download');

      if (
        isAdScript(href) ||
        isHiddenPopAnchor ||
        (!hasDownloadAttr && !this.isConnected && isHttpExternal && this.target === '_blank') ||
        (!hasDownloadAttr && isStrictStreamingSite && isHttpExternal)
      ) {
        return;
      }
      return origAnchorClick.apply(this, arguments);
    };
  }

  // Chặn synthetic MouseEvent('click') popunder & click vào link domain quảng cáo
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
    if (e.isTrusted === false && !hasDownloadAttr && isBlockedPopupUrl(href)) {
      e.preventDefault();
      e.stopImmediatePropagation();
    }
  }, true);

  // Vô hiệu hóa các global popunder hooks phổ biến (configurable: true để không gây xung đột)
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

  // Generalized Direct-Link Unwrapper Engine (ouo.io, ouo.press, exe.io, shrinkme.io với ?s= hoặc ?url=)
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

  const restoreDirectLinks = (root = document) => {
    if (!root || !root.querySelectorAll) return;
    const links = root.querySelectorAll(SHORTENER_LINK_SELECTOR);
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
