  // ==============================================================================
  // 6. PROFILE: HENTAIZ (ADSTERRA POPUNDER/SOCIAL BAR & CLICKADU ZONE KILLER)
  // ==============================================================================
  if (isHentaiZ) {
    armAdsterraEngine();
    armClickaduEngine();

    // Chặn postMessage 'hz:adsterra-filled' để SvelteKit tự thu gọn khung quảng cáo rỗng (giữ nguyên #mobile-comments-drawer)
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

    isSiteBlockedNode = (node) => isHentaiZAdIframeNode(node);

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
  }

  // ==============================================================================
  // 7. PROFILE: HAITEN EMBED PLAYER (x.haiten.org — ArtPlayer TUA 10S & WAKELOCK)
  // ==============================================================================
  if (isHaitenPlayer) {
    onReady(() => {
      setupDoubleTapSeek();
      hookWakeLock();
      setInterval(() => {
        setupDoubleTapSeek();
        hookWakeLock();
      }, 800);
    });
  }
