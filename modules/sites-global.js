(function (window) {
  'use strict';

  const root = window;

  const AG = root.__AG_OMEGA__;
  if (!AG || !AG.active) return;

  const {
    currentSiteBase,
    isPH,
    isCosplay,
    isCossora,
    isRule34,
    isRule34Video
  } = AG.env;
  const {
    defineSafe,
    defineNoopFn,
    defineConst,
    onReady,
    observeDocument,
    injectStyle
  } = AG.util;
  const {
    isAdScript,
    armBannerNetworkEngine,
    restoreDirectLinks
  } = AG.net;
  const {
    setupDoubleTapSeek,
    hookWakeLock,
    attachKvsEngine
  } = AG.engines;

  // ==============================================================================
  // 4. PROFILE: PORNHUB & PORNHUBPREMIUM MOBILE (AGE MODAL, PREROLL/PAUSEROLL, 1080P)
  // ==============================================================================
  AG.registerSite('pornhub', isPH, () => {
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
        return false;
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
  });

  // ==============================================================================
  // 5. PROFILE: COSPLAYTELE & COSSORA.STREAM (DIRECT DOWNLOAD & POPUP KILL)
  // ==============================================================================
  AG.registerSite('cosplaytele', isCosplay, () => {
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
  });

  // ==============================================================================
  // 6. PROFILE: RULE34.XXX (JUICYADS, EXOCLICK/MAGSRV, TRAFFICSTARS KILLER)
  // ==============================================================================
  AG.registerSite('rule34', isRule34, () => {
    armBannerNetworkEngine({ juicy: true, exo: true, trafficStars: true });

    const R34_AD_INNER_SELECTOR = 'ins.adsbyjuicy, ins[data-zoneid], ins[data-width][data-height], [id^="ts_ad_"], [data-cl-spot]';
    const R34_INLINE_AD_RE = /\b(?:adsbyjuicy|AdProvider|TSOutstreamVideo)\b/;

    const isRule34AdFlexBox = (box) => {
      if (!box || box.querySelector('.thumb, #image, video, .content, iframe[src*="challenges.cloudflare.com"]')) {
        return false;
      }
      if (box.querySelector(R34_AD_INNER_SELECTOR)) return true;
      const frames = box.querySelectorAll('iframe[src]');
      for (const fr of frames) {
        if (isAdScript(fr.getAttribute('src') || '')) return true;
      }
      const scripts = box.querySelectorAll('script');
      for (const sc of scripts) {
        const src = sc.getAttribute('src') || '';
        if (src && isAdScript(src)) return true;
        if (!src && R34_INLINE_AD_RE.test(sc.textContent || '')) return true;
      }
      return false;
    };

    const purgeRule34Ads = (docRoot) => {
      if (!docRoot || !docRoot.querySelectorAll) return;
      docRoot.querySelectorAll('.horizontalFlexWithMargins, .horizontalFlex').forEach(box => {
        if (isRule34AdFlexBox(box)) {
          box.remove();
        }
      });
    };

    observeDocument((mutations) => {
      for (const m of mutations) {
        for (const node of m.addedNodes) {
          if (node.nodeType === 1) {
            if (node.matches && node.matches('.horizontalFlexWithMargins, .horizontalFlex') && isRule34AdFlexBox(node)) {
              node.remove();
            } else {
              purgeRule34Ads(node);
            }
          }
        }
      }
    });

    const R34_AD_SELECTORS = [
      '.ad-box',
      '.header-banner',
      '.sidebar-ad',
      'div[class*="sidebar-ad"]',
      'ins.adsbyjuicy',
      'ins[data-zoneid]',
      'ins[data-width][data-height]',
      '[id^="ts_ad_"]',
      '[data-cl-spot]',
      'iframe[src*="jads.co"]',
      'iframe[src*="juicyads"]',
      'iframe[src*="exoclick"]',
      'iframe[src*="exosrv"]',
      'iframe[src*="pemsrv"]',
      'iframe[src*="magsrv"]',
      'iframe[src*="realsrv"]',
      'iframe[src*="exdynsrv"]',
      'iframe[src*="tsyndicate"]',
      'iframe[src*="trafficstars"]',
      'iframe[src*="a-ads.com"]',
      'iframe[src*="trafficjunky"]',
      'iframe[src*="go2cloud.org"]'
    ];

    injectStyle('antigravity-r34-clean', `
      ${R34_AD_SELECTORS.join(',\n      ')} {
        display: none !important;
        visibility: hidden !important;
        height: 0 !important;
        max-height: 0 !important;
        opacity: 0 !important;
        pointer-events: none !important;
      }
    `);

    onReady(() => {
      purgeRule34Ads(document);
      setupDoubleTapSeek();
      hookWakeLock();
      setInterval(() => {
        setupDoubleTapSeek();
        hookWakeLock();
      }, 1000);
    });
  });

  // ==============================================================================
  // 7. PROFILE: RULE34VIDEO.COM (CONSENT AD KILLSWITCH + KVS ENGINE + BANNERS)
  // ==============================================================================
  AG.registerSite('rule34video', isRule34Video, () => {
    const ts = Math.floor(Date.now() / 1000);
    document.cookie = `r34_consent=1.a0.m0.${ts}; path=/; domain=.rule34video.com; max-age=15552000; SameSite=Lax; Secure`;
    document.cookie = `r34_consent=1.a0.m0.${ts}; path=/; max-age=15552000; SameSite=Lax; Secure`;
    document.cookie = `r34_region=eu; path=/; domain=.rule34video.com; max-age=604800; SameSite=Lax; Secure`;
    document.cookie = `r34_region=eu; path=/; max-age=604800; SameSite=Lax; Secure`;

    armBannerNetworkEngine({ juicy: true, exo: true, trafficStars: true });
    defineNoopFn('fhxkudmv');

    const kvsEngine = attachKvsEngine({
      configGlobals: ['flashvars'],
      playerFns: ['kt_player'],
      playerScriptHintRe: /kt_player/i,
      enableHtmlFrame: false
    });

    const R34V_EMPTY_WRAPPER_SELECTOR = '.item.thumb.video_6:not([data-video-card-id]), .spot-thumb, .spot_under';

    const purgeR34VNode = (node) => {
      if (!node || node.nodeType !== 1) return;
      if (node.tagName === 'TEMPLATE' && node.getAttribute('data-r34c') === 'ads') {
        const parent = node.parentElement;
        node.remove();
        if (parent && parent.matches && parent.matches(R34V_EMPTY_WRAPPER_SELECTOR)) {
          parent.remove();
        }
        return;
      }
      if (node.matches && node.matches(R34V_EMPTY_WRAPPER_SELECTOR)) {
        node.remove();
        return;
      }
      if (node.querySelectorAll) {
        node.querySelectorAll('template[data-r34c="ads"], .spot_under, .spot-thumb, .item.thumb.video_6:not([data-video-card-id])').forEach(el => {
          if (el !== node) purgeR34VNode(el);
        });
      }
    };

    observeDocument((mutations) => {
      for (const m of mutations) {
        for (const node of m.addedNodes) {
          purgeR34VNode(node);
        }
      }
    });

    const R34V_AD_SELECTORS = [
      '#r34c',
      '.panel_header--promo',
      '.sidebar_ad_buttons',
      '.sidebar_ad',
      '.rd-ad-cap',
      '.footer_spots',
      '.columns_spots',
      '.spots',
      '.spot_under',
      '.spot-thumb',
      '.item.thumb.video_6:not([data-video-card-id])',
      '[id^="ts_ad_video"]',
      '[data-cl-spot]',
      'ins[data-width][data-height]',
      'iframe[src*="dreamserve.dev"]',
      'iframe[src*="sadbaguette.com"]',
      'iframe[src*="trialhd.com"]',
      'a[href*="smartfloralab.com"]',
      'a[href*="ku34bh9la09.com"]'
    ];

    injectStyle('antigravity-r34v-clean', `
      ${R34V_AD_SELECTORS.join(',\n      ')} {
        display: none !important;
        visibility: hidden !important;
        height: 0 !important;
        max-height: 0 !important;
        opacity: 0 !important;
        pointer-events: none !important;
      }
    `);

    onReady(() => {
      purgeR34VNode(document.documentElement);
      kvsEngine.wrapAll();
      kvsEngine.scrubAll();
      hookWakeLock();
      setInterval(() => {
        kvsEngine.wrapAll();
        hookWakeLock();
      }, 1000);
    });
  });
})(typeof unsafeWindow !== 'undefined' ? unsafeWindow : window);
