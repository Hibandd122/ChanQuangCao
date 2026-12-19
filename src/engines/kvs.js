  // ------------------------------------------------------------------------------
  // 3B. UNIVERSAL KVS PLAYER ENGINE (flashvars / xnConf / kt_player / xnPlayer / html.php)
  // ------------------------------------------------------------------------------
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
      configurable: true,
      enumerable: true,
      get: () => _val,
      set: (val) => {
        _val = scrubKvsConfig(val);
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

  const dismissKvsPlayerAdOverlay = () => {
    const player = document.querySelector('.kt-player');
    if (!player || (!player.classList.contains('is-ad-visible') && !player.classList.contains('xnp-cover'))) return;
    const frames = player.querySelectorAll('iframe[src*="/player/html.php"]');
    frames.forEach(fr => {
      try {
        const doc = fr.contentDocument;
        const btn = doc && doc.querySelector('.kt-api-btn-start, .kt-api-btn-skip, .fxPaneClose, .close-btn');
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
        .fxPaneBody, [data-cl-spot], div[id^="cl-"], iframe {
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

      const isOverlayActive = () => {
        const pane = document.getElementById('fxStartPane') || document.querySelector('.fxPane');
        if (pane && pane.style.display === 'none') return false;
        const pl = getParentPlayer();
        if (pl && !isParentAdOverlayOpen(pl)) return false;
        const btn = document.querySelector('.kt-api-btn-start, .kt-api-btn-skip, .fxPaneClose, .close-btn');
        if (!btn) return false;
        try {
          const r = btn.getBoundingClientRect();
          if (r && r.width === 0 && r.height === 0 && !pl) return false;
        } catch (e) { }
        return true;
      };

      const autoClosePane = () => {
        if (!isOverlayActive()) return false;
        const btn = document.querySelector('.kt-api-btn-start, .kt-api-btn-skip, .fxPaneClose, .close-btn');
        if (!btn) return false;
        try {
          btn.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, cancelable: true }));
        } catch (e) { }
        try {
          btn.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, cancelable: true }));
          btn.click();
        } catch (e) { }
        return true;
      };

      const startCloseLoop = (initialDismissed = false) => {
        let tries = 0;
        let dismissed = !!initialDismissed;
        const timer = setInterval(() => {
          tries++;
          if (!isOverlayActive()) {
            if ((!isPauseFrame && dismissed) || tries >= 40) clearInterval(timer);
            return;
          }
          if (autoClosePane()) dismissed = true;
          if (tries >= 40) clearInterval(timer);
        }, 150);

        // Theo dõi class `is-ad-visible` & `xnp-cover` của `.kt-player` cha để đóng ngay mỗi khi tái xuất hiện
        if (isPauseFrame && typeof MutationObserver === 'function') {
          try {
            const pl = getParentPlayer();
            if (pl) {
              new MutationObserver(() => {
                if (isParentAdOverlayOpen(pl)) {
                  const pane = document.getElementById('fxStartPane') || document.querySelector('.fxPane');
                  if (pane && pane.style.display === 'none') pane.style.display = '';
                  autoClosePane();
                }
              }).observe(pl, { attributes: true, attributeFilter: ['class'] });
            }
          } catch (e) { }
        }
      };

      onReady(() => {
        purgeUniversalAdNode(document.documentElement);
        startCloseLoop(autoClosePane());
      });
      window.addEventListener('load', autoClosePane);

      return {
        isPlayerHtmlFrame: true,
        wrapAll: () => { },
        scrubAll: () => { },
        dismissOverlay: autoClosePane
      };
    }

    configGlobals.forEach(hookKvsGlobalConfig);

    const wrapAll = () => {
      playerFns.forEach(wrapKvsPlayerFn);
    };

    const scrubAll = () => {
      configGlobals.forEach(g => scrubKvsConfig(window[g]));
    };

    const prevHandler = onPlayerScriptCreated;
    onPlayerScriptCreated = (scriptEl, explicitSrc) => {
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

    onReady(() => {
      if (document.querySelectorAll) {
        document.querySelectorAll('script[src], script[data-src]').forEach(sc => {
          onPlayerScriptCreated(sc);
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
