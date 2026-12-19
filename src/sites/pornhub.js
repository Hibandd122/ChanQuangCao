  // ==============================================================================
  // 4. PROFILE: PORNHUB & PORNHUBPREMIUM MOBILE (AGE MODAL, PREROLL/PAUSEROLL, 1080P)
  // ==============================================================================
  if (isPH) {
    // Lưu ý: KHÔNG set VIDEO_MANAGE = true vì phub.js kiểm tra `typeof VIDEO_MANAGE !== 'undefined' ? VIDEO_MANAGE : VIDEO_SHOW`,
    // gán boolean true sẽ làm hỏng modal Thêm vào Playlist / Watch Later / Thêm Tag. Chỉ cần VIDEO_EDITOR = true là đủ tắt showPrerollVar!
    // LƯU Ý: KHÔNG gọi defineNoopFn('requestHb') ở document-start vì Pornhub inline script #8 khai báo top-level `function requestHb(url)`
    // sẽ ném SyntaxError; XHR /_xa/ads(?:_batch)? blocking đã chặn sạch 100% lời gọi requestHb(), và ta ghi đè an toàn trong onReady.
    defineConst('abp1', 1);
    defineConst('VIDEO_EDITOR', true);

    defineSafe(window, 'relatedAdRollConfig', {
      get: () => undefined,
      set: () => { },
      configurable: true
    });

    defineSafe(window, 'TJ_ADS_TAKEOVER', {
      get: () => ({ preloadAds: () => { }, getAd: () => { } }),
      set: () => { },
      configurable: true
    });

    const noopPbBlock = {
      params: {},
      openAdBlock: () => { },
      closeAdBlock: () => { }
    };
    defineSafe(window, 'Pb_block', {
      get: () => noopPbBlock,
      set: () => { },
      configurable: true
    });
    defineSafe(window, 'trailerPauseRoleInstance', {
      get: () => noopPbBlock,
      set: () => { },
      configurable: true
    });

    const scrubVideoShow = (val) => {
      if (val && typeof val === 'object') {
        val.showAdsLink = false;
        val.interUrl = '';
      }
      return val;
    };

    let _videoShow = scrubVideoShow(window.VIDEO_SHOW);
    defineSafe(window, 'VIDEO_SHOW', {
      get: () => _videoShow,
      set: (val) => {
        _videoShow = scrubVideoShow(val);
      },
      configurable: true
    });

    const scrubFooterVarObj = (val) => {
      if (val && typeof val === 'object') {
        val.noPopUnder = 1;
        val.trafficJunkyurl = '';
      }
      return val;
    };

    let _varObjFooter = scrubFooterVarObj(window.varObj_footer);
    defineSafe(window, 'varObj_footer', {
      get: () => _varObjFooter,
      set: (val) => {
        _varObjFooter = scrubFooterVarObj(val);
      },
      configurable: true
    });

    // Bọc MGP.createPlayer ngay khi mobile-player.min.js nạp để chặn outstream, pause/post roll & gỡ giới hạn 720p HLS mobile
    const createNoopOutstreamPlayer = () => ({
      play: () => { },
      pause: () => { },
      mute: () => { },
      unmute: () => { },
      isMuted: () => true,
      isReady: () => false,
      destroy: () => { },
      on: () => { },
      off: () => { },
      autoNext: () => null
    });

    const wrapMgpCreatePlayer = (origCreate) => {
      if (typeof origCreate !== 'function' || origCreate.__agWrapped) return origCreate;
      const wrapped = function (id, cfg) {
        if (id === 'relatedOutstreamPlayer') {
          const stub = createNoopOutstreamPlayer();
          if (this && this.players && typeof this.players === 'object') {
            this.players[id] = stub;
          }
          return stub;
        }
        if (cfg && typeof cfg === 'object') {
          cfg.adRolls = [];
          cfg.adRollGlobalConfig = undefined;
          cfg.adOutstreamGlobalConfig = undefined;
          if (cfg.mainRoll && typeof cfg.mainRoll === 'object') {
            cfg.mainRoll.qualityUpsell = [];
          }
          if (cfg.flashSettings && typeof cfg.flashSettings === 'object') {
            cfg.flashSettings.htmlPauseRoll = 'false';
            cfg.flashSettings.htmlPostRoll = 'false';
            cfg.flashSettings.pauseRollUrl = '';
            cfg.flashSettings.postRollUrl = '';
          }
          if (cfg.hlsConfig && typeof cfg.hlsConfig === 'object') {
            delete cfg.hlsConfig.autoLevelCapping;
          }
          if (cfg.events && typeof cfg.events === 'object') {
            cfg.events['player.rolls.pause'] = () => { };
          }
        }
        return origCreate.apply(this, arguments);
      };
      wrapped.__agWrapped = true;
      return wrapped;
    };

    const hookMgpObject = (obj) => {
      if (!obj || typeof obj !== 'object' || obj.__agMgpHooked) return obj;
      let _createPlayer = typeof obj.createPlayer === 'function'
        ? wrapMgpCreatePlayer(obj.createPlayer)
        : obj.createPlayer;
      defineSafe(obj, 'createPlayer', {
        get: () => _createPlayer,
        set: (fn) => {
          _createPlayer = wrapMgpCreatePlayer(fn);
        },
        configurable: true,
        enumerable: true
      });
      obj.__agMgpHooked = true;
      return obj;
    };

    let _mgp = window.MGP ? hookMgpObject(window.MGP) : undefined;
    defineSafe(window, 'MGP', {
      get: () => _mgp,
      set: (val) => {
        _mgp = hookMgpObject(val);
      },
      configurable: true
    });

    // Ghi cookie đồng bộ trên cả root domain & host-only (cookieConsent='3' tránh kích hoạt full banner & xóa localStorage!)
    const phRootDomain = '.' + currentSiteBase;
    const cookiesToSet = [
      { k: 'accessAgeDisclaimerPH', v: '2' },
      { k: 'expiredEnterModalShown', v: '2' },
      { k: 'age_verified', v: '1' },
      { k: 'av_modal', v: '1' },
      { k: 'accessPH', v: '1' },
      { k: 'hasVisited', v: '1' },
      { k: 'adBlockAlertHidden', v: '1' },
      { k: 'popShown', v: '1' },
      { k: 'prerollShown', v: '1' },
      { k: 'cookieConsent', v: '3' },
      { k: 'cookieBannerState', v: '1' }
    ];
    cookiesToSet.forEach(c => {
      document.cookie = `${c.k}=${c.v}; path=/; domain=${phRootDomain}; max-age=31536000; SameSite=Lax`;
      document.cookie = `${c.k}=${c.v}; path=/; max-age=31536000; SameSite=Lax`;
    });

    const hookCookieEngine = () => {
      const fakeCookieCheck = (name) => {
        if (name === 'accessAgeDisclaimerPH' || name === 'expiredEnterModalShown') return '2';
        if (name === 'cookieConsent') return '3';
        if (
          name === 'age_verified' ||
          name === 'av_modal' ||
          name === 'accessPH' ||
          name === 'hasVisited' ||
          name === 'adBlockAlertHidden' ||
          name === 'popShown' ||
          name === 'prerollShown' ||
          name === 'cookieBannerState'
        ) return '1';
        return null;
      };

      const wrapMgUtils = (obj) => {
        if (obj && typeof obj === 'object' && !obj.__agCookieWrapped) {
          const orig = obj.getCookie;
          obj.getCookie = function (n) {
            return fakeCookieCheck(n) || (typeof orig === 'function' ? orig.apply(this, arguments) : '');
          };
          obj.__agCookieWrapped = true;
        }
        return obj;
      };

      // Giữ _mgUtils = undefined ban đầu để mg_utils.js (`window.MG_Utils || function(){...}()`) khởi tạo đầy đủ
      let _mgUtils = window.MG_Utils ? wrapMgUtils(window.MG_Utils) : undefined;
      defineSafe(window, 'MG_Utils', {
        get: () => _mgUtils,
        set: (val) => {
          _mgUtils = wrapMgUtils(val);
        },
        configurable: true
      });

      let _realGetCookieAdv = typeof window.getCookieAdvanced === 'function' ? window.getCookieAdvanced : undefined;
      const wrappedGetCookieAdv = function (n) {
        return fakeCookieCheck(n) || (typeof _realGetCookieAdv === 'function' ? _realGetCookieAdv.apply(this, arguments) : '');
      };
      defineSafe(window, 'getCookieAdvanced', {
        get: () => (_realGetCookieAdv ? wrappedGetCookieAdv : undefined),
        set: (fn) => {
          if (typeof fn === 'function' && fn !== wrappedGetCookieAdv) {
            _realGetCookieAdv = fn;
          }
        },
        configurable: true
      });

      let _realGetCookie = typeof window.getCookie === 'function' ? window.getCookie : undefined;
      const wrappedGetCookie = function (n) {
        return fakeCookieCheck(n) || (typeof _realGetCookie === 'function' ? _realGetCookie.apply(this, arguments) : '');
      };
      defineSafe(window, 'getCookie', {
        get: () => (_realGetCookie ? wrappedGetCookie : undefined),
        set: (fn) => {
          if (typeof fn === 'function' && fn !== wrappedGetCookie) {
            _realGetCookie = fn;
          }
        },
        configurable: true
      });
    };
    hookCookieEngine();

    const AGE_MODAL_INNER_SELECTOR = '#js-ageDisclaimerModal, .ageDisclaimer, .ageVarification, #expired-enter-modal, .expiredEnterContainer';
    const AGE_OVERLAY_SELECTOR = '#ageDisclaimerOverlay, #ageDisclaimerMainBG, .blurredOverlay';

    const isAgeModalWrap = (wrap) => {
      if (!wrap) return false;
      return (
        wrap.classList.contains('ageDisclaimer') ||
        wrap.classList.contains('expiredEnterContainer') ||
        !!wrap.querySelector(AGE_MODAL_INNER_SELECTOR)
      );
    };

    const hasOtherLegitimateModal = () => {
      if (document.querySelector('.hasDrawerOpen, #leftMenu.active, #rightMenu.active, .userMenu.active, .container.zind')) {
        return true;
      }
      const openWraps = document.querySelectorAll('#modalWrapMTubes.elOpenMTubes, .mgModalContainer.elOpenMTubes, .modalContainer');
      for (const w of openWraps) {
        if (w.classList.contains('displayNone') || w.style.display === 'none') continue;
        if (!isAgeModalWrap(w)) return true;
      }
      return false;
    };

    const unblurScreen = (allowRemoveLegacyOverlay = false, allowStaleBodyUnlock = false) => {
      if (document.body && document.body.classList.contains('is-blurred')) {
        document.body.classList.remove('is-blurred');
      }
      if (document.documentElement && document.documentElement.classList.contains('is-blurred')) {
        document.documentElement.classList.remove('is-blurred');
      }

      let removedAgeModal = false;

      // Xử lý modal MG_Modal v2.0.0 (#modalWrapMTubes) & PornhubPremium (#expired-enter-modal)
      document.querySelectorAll('#modalWrapMTubes, .mgModalContainer, .modalContainer').forEach(wrap => {
        if (!isAgeModalWrap(wrap)) return;
        const enterBtn = wrap.querySelector('.js-closeAgeModal, #enterSiteBtn, .js-enterSite');
        if (enterBtn && enterBtn.classList.contains('js-closeAgeModal') && !enterBtn.dataset.agClicked) {
          enterBtn.dataset.agClicked = '1';
          try { enterBtn.click(); } catch (e) { }
        }
        if (wrap.classList.contains('elOpenMTubes')) {
          removedAgeModal = true;
        }
        wrap.remove();
        removedAgeModal = true;
      });

      // Xử lý các node age/expired đứng độc lập ngoài #modalWrapMTubes
      document.querySelectorAll(AGE_MODAL_INNER_SELECTOR).forEach(el => {
        if (el.id === 'js-ageDisclaimerModal' && !allowRemoveLegacyOverlay) return;
        const enterBtn = el.querySelector('.js-closeAgeModal, #enterSiteBtn, .js-enterSite');
        if (enterBtn && enterBtn.classList.contains('js-closeAgeModal') && !enterBtn.dataset.agClicked) {
          enterBtn.dataset.agClicked = '1';
          try { enterBtn.click(); } catch (e) { }
        }
        el.remove();
        removedAgeModal = true;
      });

      // Chỉ xóa #ageDisclaimerOverlay / #ageDisclaimerMainBG sau khi DOMContentLoaded inline script chạy xong để tránh uncaught TypeError
      if (allowRemoveLegacyOverlay) {
        const legacyNodes = document.querySelectorAll(AGE_OVERLAY_SELECTOR);
        if (legacyNodes.length > 0) {
          legacyNodes.forEach(el => el.remove());
          removedAgeModal = true;
        }
      }

      const staleBodyLocked = allowStaleBodyUnlock && !!(
        (document.body && (document.body.classList.contains('isOpenMTubes') || document.body.classList.contains('modalOpen'))) ||
        (document.documentElement && (document.documentElement.classList.contains('isOpenMTubes') || document.documentElement.classList.contains('modalOpen')))
      );

      if ((removedAgeModal || staleBodyLocked) && !hasOtherLegitimateModal()) {
        if (document.body) {
          document.body.classList.remove('isOpenMTubes', 'modalOpen', 'positionRelative');
          if (document.body.style.top) document.body.style.top = '';
          if (document.body.style.overflow === 'hidden') document.body.style.overflow = '';
          try { delete document.body.dataset.mgScrollY; } catch (e) { }
        }
        if (document.documentElement) {
          document.documentElement.classList.remove('isOpenMTubes', 'modalOpen');
          if (document.documentElement.style.overflow === 'hidden') document.documentElement.style.overflow = '';
        }
        if (window.MGScrollLock && typeof window.MGScrollLock.restore === 'function') {
          try { window.MGScrollLock.restore(); } catch (e) { }
        }
      }
    };

    if (window.location.pathname.includes('/interstitial')) {
      const urlParams = new URLSearchParams(window.location.search);
      const vkey = urlParams.get('viewkey');
      if (vkey) {
        try { window.stop(); } catch (e) { }
        window.location.replace('/view_video.php?viewkey=' + encodeURIComponent(vkey));
        return;
      }
    }

    let phFlashvarsCleaned = false;
    const cleanPlayerConfig = () => {
      try {
        const keys = Object.keys(window);
        for (let i = 0; i < keys.length; i++) {
          const key = keys[i];
          if (!key.startsWith('flashvars_')) continue;
          const fv = window[key];
          if (fv && typeof fv === 'object' && !fv.__agCleaned) {
            fv.adRollGlobalConfig = undefined;
            fv.adOutstreamGlobalConfig = undefined;
            fv.adRolls = [];
            fv.adrolls = [];
            fv.hasPreRoll = false;
            fv.htmlPauseRoll = 'false';
            fv.htmlPostRoll = 'false';
            fv.pauseroll_url = '';
            fv.postroll_url = '';
            fv.video_unavailable = 'false';
            fv.display_hd_upsell = 0;
            fv.qualityUpsell = [];
            fv.__agCleaned = true;
            phFlashvarsCleaned = true;
          }
        }
      } catch (e) { }
    };
    cleanPlayerConfig();

    // Lưu ý: KHÔNG dùng [class*="adRoll"] vì mobile-player.min.js gắn class `adRollRunning`/`adRollReady` trực tiếp lên khung player chính!
    const PH_AD_SELECTORS = [
      'ins.adsbytrafficjunky',
      '.adRollContainer',
      '.adRollCTA',
      '.adRollCTAButton',
      '.adRollCTAImage',
      '.adRollCTASubtitle',
      '.adRollCTATitle',
      '.adRollEventCatcher',
      '.adRollLink',
      '.adRollSkipButton',
      '.adRollSkipButtonContent',
      '.adRollTimeElapsed',
      '.adRollTitle',
      '.adRollTitleText',
      '.mgp_adRollTitleText',
      '.watchpageAd',
      '.middleVideoAdContainer',
      '.ad-tabSplit',
      '.adsRemoveButtonWrapper',
      '.js-phpAdsRemoveButton',
      '.js-adsRemoveButton',
      '.topRemoveCTA',
      '.bottomRemoveCTA',
      '.interstitialRemoveCTA',
      '.promotionalContent',
      '#relatedOutstreamPlayer',
      '.js-outstreamTJ',
      '#pb_template',
      '#eudsa-banner-container-link',
      '#eudsa-banner-container-big',
      '.eudsaWrapper',
      '.download-poe-premium-modal',
      'div[data-eudsa-url]',
      '.downloadBar.download-blocked',
      '.recommended-carousel-view-all-banner',
      '.turnOnRecommendationsBanner'
    ];

    injectStyle('antigravity-ph-clean', `
      html, body, #page_wrapper, #main-container, .wrapper {
        filter: none !important;
        backdrop-filter: none !important;
        -webkit-backdrop-filter: none !important;
      }
      body.is-blurred {
        overflow: auto !important;
        filter: none !important;
      }
      #ageDisclaimerOverlay, #ageDisclaimerMainBG, #js-ageDisclaimerModal,
      .blurredOverlay, .ageDisclaimer, #expired-enter-modal,
      .ageVarification, .expiredEnterContainer,
      #modalWrapMTubes.ageDisclaimer, #modalWrapMTubes.expiredEnterContainer {
        display: none !important;
        opacity: 0 !important;
        pointer-events: none !important;
        visibility: hidden !important;
        z-index: -9999 !important;
      }
      #modalWrapMTubes:has(.ageDisclaimer, .ageVarification, #js-ageDisclaimerModal, #expired-enter-modal),
      .mgModalContainer:has(.ageDisclaimer),
      .modalContainer:has(.ageDisclaimer) {
        display: none !important;
        opacity: 0 !important;
        pointer-events: none !important;
        visibility: hidden !important;
        z-index: -9999 !important;
      }
      ${PH_AD_SELECTORS.join(',\n      ')} {
        display: none !important;
        height: 0 !important;
        opacity: 0 !important;
        pointer-events: none !important;
      }
      #player, .mgp_player {
        visibility: visible !important;
        opacity: 1 !important;
      }
    `);

    // Lưu ý: mobile-player.min.js đã có sẵn tua chạm đúp 10s + giữ tua 2x (auto-skipped bởi hasNativeDoubleTapPlayer)
    onReady(() => {
      if (typeof window.requestHb === 'function') {
        try { window.requestHb = () => { }; } catch (e) { }
      }
      unblurScreen(false, true);
      cleanPlayerConfig();
      hookWakeLock();
      setTimeout(() => {
        unblurScreen(true, true);
        cleanPlayerConfig();
      }, 50);

      let pollCount = 0;
      setInterval(() => {
        pollCount++;
        unblurScreen(true, false);
        if (!phFlashvarsCleaned && pollCount <= 15) {
          cleanPlayerConfig();
        }
        hookWakeLock();
        const skipBtn = document.querySelector('.mgp_skipAd, .skipAd, .adRollSkipButton, .js-skipAd');
        if (skipBtn && !skipBtn.dataset.agSkipClicked) {
          skipBtn.dataset.agSkipClicked = '1';
          try { skipBtn.click(); } catch (e) { }
        }
      }, 800);
    });
  }
