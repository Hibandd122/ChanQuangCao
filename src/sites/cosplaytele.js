  // ==============================================================================
  // 5. PROFILE: COSPLAYTELE & COSSORA.STREAM (DIRECT DOWNLOAD & POPUP KILL)
  // ==============================================================================
  if (isCosplay) {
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

    // Chỉ mở khóa contextmenu & phím tắt DevTools trên cossora.* (tránh ảnh hưởng FancyBox / Flatsome slider trên cosplaytele.*)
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
  }
