# Ultimate Mobile AdBlocker & Pro Experience (OMEGA v8.1)

Userscript + bộ lọc AdGuard/uBlock kiến trúc **Modular Universal Engine v8.1**: chặn quảng cáo, popunder, social bar, WASM recovery xoay tên, preroll/TVC/VAST, mở link tải trực tiếp, tua 10s & chống tắt màn hình cho 7 hệ web mục tiêu (chạy chặt chẽ theo danh sách domain, không ảnh hưởng các web thường).

## Cài đặt nhanh

- **File chính gọn (~94 dòng, dùng `@require` nạp 4 module từ GitHub — khuyên dùng cho Tampermonkey / Violentmonkey / AdGuard / Stay)**:
  https://raw.githubusercontent.com/Hibandd122/ChanQuangCao/main/pornhub_mobile_ultimate_adblock.user.js
- **Bản gộp full dự phòng (cho trình quản lý Safari/iOS không hỗ trợ `@require`)**:
  https://raw.githubusercontent.com/Hibandd122/ChanQuangCao/main/dist/pornhub_mobile_ultimate_adblock.bundle.user.js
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

## Cấu trúc gọn (1 file chính + 4 module độc lập)

```text
├── pornhub_mobile_ultimate_adblock.user.js       # File chính gọn (~94 dòng): metadata + 4 @require + boot()
├── dist/
│   └── pornhub_mobile_ultimate_adblock.bundle.user.js  # Bản gộp full dự phòng (tự build từ modules/)
├── modules/
│   ├── core.js                                   # Phân loại domain, 82 blocked domains, WASM neutralizer, fetch/XHR/popup shield
│   ├── engines.js                                # Mobile UX (tua ±10s, WakeLock), KVS engine, Halim/WP-XXX engine
│   ├── sites-global.js                           # Pornhub, CosplayTele/Cossora, Rule34.xxx, Rule34Video
│   └── sites-vn.js                               # HentaiZ/Haiten, PhimSexHay/PhimSexMoi, XNhau + auto-detect fallback
├── pornhub_adblock_filters.txt                   # Bộ lọc AdGuard / uBlock Origin đồng bộ 1-1
└── build.js                                      # Đồng bộ file chính, bản dist/ và kiểm tra cú pháp (0 dependency)
```

## Tự đồng bộ lại sau khi sửa `modules/`

```bash
npm run build
npm run check
```
