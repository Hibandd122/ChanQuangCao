  // ==============================================================================
  // 11. PROFILE: XNHAU (xnhau.nz / xnhau.sale — KVS ENGINE + MULTI-POPUNDER KILL)
  // ==============================================================================
  if (isXNhau) {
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
      }
    });

    if (kvsEngine.isPlayerHtmlFrame) {
      return;
    }

    // Khóa killswitch + vô hiệu hóa bộ chặn click `clkGate` bằng xn_in_app & cooldown tương lai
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

    const purgeXNhauNode = (node) => {
      if (!node || node.nodeType !== 1) return;
      if (node.tagName === 'IFRAME') {
        const src = node.getAttribute('src') || '';
        if (src.includes('/player/html.php')) {
          if (!node.dataset.agBound) {
            node.dataset.agBound = '1';
            node.addEventListener('load', kvsEngine.dismissOverlay, { once: true });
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

    // Lưu ý: xnhau đã có sẵn tua chạm đúp 10s trong modern.js + setupPlayer() (auto-skipped bởi hasNativeDoubleTapPlayer)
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
  }
