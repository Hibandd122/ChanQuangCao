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
