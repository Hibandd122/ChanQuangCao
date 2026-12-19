  // ==============================================================================
  // 10. PROFILE: PHIMSEXHAY / PHIMSEXMOI (HALIM / WP-XXX ENGINE)
  // ==============================================================================
  if (isPhimSexHay) {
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
  }
