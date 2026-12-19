  // Auto-detect Halim / WP-XXX ad kit trên các target mirrors khác nếu xuất hiện
  onReady(() => {
    if (!halimEngineAttached && !isPH && !isPhimSexHay && document.querySelector('#tvc-wrapper, #xxbmPopup, #xxCatfishMobile, #xxCatfishPc')) {
      const autoHalim = attachHalimEngine();
      autoHalim.bypassHalimAds();
    }
  });
