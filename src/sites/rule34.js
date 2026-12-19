  // ==============================================================================
  // 8. PROFILE: RULE34.XXX (JUICYADS, EXOCLICK/MAGSRV, TRAFFICSTARS KILLER)
  // ==============================================================================
  if (isRule34) {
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

    const purgeRule34Ads = (root) => {
      if (!root || !root.querySelectorAll) return;
      // Chỉ xóa .horizontalFlexWithMargins / .horizontalFlex khi thực sự chứa node quảng cáo (không chạm link artist, nav hay Cloudflare Turnstile)
      root.querySelectorAll('.horizontalFlexWithMargins, .horizontalFlex').forEach(box => {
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
      'iframe[src*="trafficjunky"]'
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
  }

  // ==============================================================================
  // 9. PROFILE: RULE34VIDEO.COM (CONSENT AD KILLSWITCH + KVS ENGINE + BANNERS)
  // ==============================================================================
  if (isRule34Video) {
    // Built-in Killswitch: tiêm cookie r34_consent=1.a0.m0.<ts> trên cả .rule34video.com & host-only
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

    // Lưu ý: rule34video đã có sẵn kt_seek.js tua chạm đúp (auto-skipped bởi hasNativeDoubleTapPlayer)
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
  }
