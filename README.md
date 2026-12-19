# Ultimate Mobile AdBlocker & Pro Experience (OMEGA v8.0)

Userscript + bộ lọc AdGuard/uBlock kiến trúc **Modular Universal Engine v8.0**: chặn quảng cáo, popunder, social bar, WASM recovery xoay tên, preroll/TVC/VAST, mở link tải trực tiếp, tua 10s & chống tắt màn hình cho 7 hệ web mục tiêu (chạy chặt chẽ theo danh sách domain, không ảnh hưởng các web thường).

## Cài đặt nhanh (1 file chính)

- **Userscript (Tampermonkey / Violentmonkey / AdGuard / Stay / Safari Userscripts)**:
  https://raw.githubusercontent.com/Hibandd122/ChanQuangCao/main/pornhub_mobile_ultimate_adblock.user.js
- **Bộ lọc mạng AdGuard / uBlock Origin (khuyên dùng kèm để chặn ở tầng mạng)**:
  https://raw.githubusercontent.com/Hibandd122/ChanQuangCao/main/pornhub_adblock_filters.txt

## Hệ web được hỗ trợ

| Nhóm web | Tên miền hỗ trợ | Tính năng chính |
|---|---|---|
| **Pornhub** | `pornhub.{com,org,net}`, `pornhubpremium.com` | Bypass age modal (`MG_Modal v2.0.0`, `expiredEnterModalShown`), chặn preroll/pauseroll/postroll/outstream/`/_xa/ads`, bỏ qua `/interstitial`, mở khóa 1080p HLS |
| **CosplayTele & Cossora** | `cosplaytele.*`, `cossora.*` | Chặn popunder (`zesty-career`, `xpopup.js`), giải bọc link rút gọn (`ouo.io`, `ouo.press`, `exe.io`, `shrinkme.io`), stub `devtoolsDetector`, xóa menu/banner rác |
| **HentaiZ & Haiten** | `hentaiz.to`, `hentaiz.*`, `hentaiz2.*`, `hentaivs.*`, `haiten.*` | Chặn Adsterra Popunder/Social Bar (`ppc`, `placementKey`) & Clickadu xoay domain, sửa tương thích ArtPlayer trên `x.haiten.org` |
| **Rule34.xxx** | `rule34.xxx` | Chặn JuicyAds, ExoClick/MagSrv, TrafficStars; dọn khung quảng cáo `.horizontalFlex*` an toàn; tua 10s + WakeLock cho `#gelcomVideoPlayer` |
| **Rule34Video** | `rule34video.com` | Tắt quảng cáo tận gốc qua `r34_consent=1.a0.m0`, lọc VAST/popunder, xóa ô trống `.spot_under`/`.spot-thumb`/`.item.thumb.video_6` |
| **PhimSexHay / PhimSexMoi** | `phimsexhay.*`, `phimsexmoi.*` | Diệt `ol()` (hết trễ 500ms khi bấm link), bỏ qua TVC đầu phim, xóa `#xxbmPopup`, catfish, banner & tracker `waust.at`/`dtscout` |
| **XNhau** | `xnhau.nz`, `xnhau.sale`, `xnhau.*` | Bọc an toàn `xnPlayer` & `xnConf`, xử lý chống xoay vòng `/player/html.php` (`is-ad-visible`/`xnp-cover`), vô hiệu hóa `clkGate` & WASM recovery |

## Cấu trúc mã nguồn tách module (`src/`)

Toàn bộ mã nguồn được tách thành 14 file nhỏ dễ bảo trì, sau đó ghép vào 1 file chính `pornhub_mobile_ultimate_adblock.user.js` qua `build.js`:

```text
├── pornhub_mobile_ultimate_adblock.user.js   # File JS chính (đầy đủ toàn bộ, tự build từ src/)
├── pornhub_adblock_filters.txt               # Bộ lọc AdGuard / uBlock Origin đồng bộ 1-1
├── build.js                                  # Script ghép module & kiểm tra cú pháp (0 dependency)
└── src/
    ├── meta.js                               # Header Userscript (@match, @include, @updateURL)
    ├── core/
    │   ├── env.js                            # Phân loại domain chặt chẽ & helper an toàn
    │   ├── network.js                        # 82 blocked domains, path engine, Dynamic WASM Neutralizer, fetch/XHR/DOM hooks
    │   └── popup.js                          # Chặn window.open, detached <a>.click(), popunder globals & giải bọc link rút gọn
    ├── engines/
    │   ├── ux.js                             # Tua chạm đúp ±10s (hỗ trợ ArtPlayer/JWPlayer/FluidPlayer) & WakeLock
    │   ├── kvs.js                            # Universal KVS Player Engine (kt_player, xnPlayer, /player/html.php)
    │   └── halim.js                          # Universal Halim / WP-XXX Theme Engine (ol(), TVC, popup, catfish)
    └── sites/
        ├── pornhub.js
        ├── cosplaytele.js
        ├── hentaiz.js
        ├── rule34.js
        ├── phimsexhay.js
        ├── xnhau.js
        └── bootstrap.js                      # Auto-detect fallback
```

## Tự build lại file chính sau khi sửa `src/`

```bash
npm run build
npm run check
```
