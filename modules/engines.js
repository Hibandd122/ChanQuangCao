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
