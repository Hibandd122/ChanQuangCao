  // ------------------------------------------------------------------------------
  // 3C. UNIVERSAL HALIM / WP-XXX THEME ENGINE (ol(), TVC PREROLL, POPUP & CATFISH)
  // ------------------------------------------------------------------------------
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

      // Vô hiệu hóa hoàn toàn hàm ol() & popunder cookie adx33 + popup/catfish flags
      document.cookie = 'adx33=99; path=/; max-age=31536000; SameSite=Lax';
      document.cookie = 'xxbm_popup_seen=1; path=/; max-age=31536000; SameSite=Lax';
      try {
        sessionStorage.setItem('xxCatfishMobile_closed', '1');
        sessionStorage.setItem('xxCatfishPc_closed', '1');
      } catch (e) { }

      defineNoopFn('ol');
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
