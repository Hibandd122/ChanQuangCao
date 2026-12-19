# Ultimate Mobile AdBlocker & Pro Experience (OMEGA v8.5.0)

Userscript + bộ lọc AdGuard/uBlock kiến trúc **Modular Universal Engine**: chặn quảng cáo, popunder/tab-hijack, social bar, WASM recovery xoay tên, preroll/TVC/VAST, mở link tải trực tiếp, tua 10s & chống tắt màn hình cho 7 hệ web mục tiêu (chạy chặt chẽ theo danh sách domain, không ảnh hưởng các web thường).

## Cài đặt nhanh qua jsDelivr CDN (Tự động cập nhật)

- **File chính gọn (~92 dòng, dùng `@require` sạch qua jsDelivr + `@updateURL` nhẹ `chanquangcao.meta.js`)**:
  https://cdn.jsdelivr.net/gh/Hibandd122/ChanQuangCao@main/chanquangcao.user.js
- **Bản gộp 1 file (khuyên dùng cho Safari/iOS hoặc muốn đồng bộ 100% không phụ thuộc cache `@require`)**:
  https://cdn.jsdelivr.net/gh/Hibandd122/ChanQuangCao@main/dist/chanquangcao.bundle.user.js
- **Bộ lọc mạng AdGuard / uBlock Origin (tự cập nhật mỗi 6 giờ qua `! Expires: 6 hours`)**:
  https://cdn.jsdelivr.net/gh/Hibandd122/ChanQuangCao@main/chanquangcao_filters.txt

## Cơ chế tự động cập nhật (Auto-Update)

1. **`chanquangcao.meta.js` & `dist/chanquangcao.bundle.meta.js`**: Tampermonkey / Violentmonkey / AdGuard chỉ tải file header ~3KB để kiểm tra `@version` mới trước khi tải script.
2. **GitHub Actions (`.github/workflows/auto-build.yml`)**: mỗi lần sửa file trong `modules/` và push lên `main` (kể cả sửa trực tiếp trên web GitHub), workflow tự động:
   - Tăng bản vá version trong `package.json` (nếu chưa tăng tay) và chạy `node build.js` kiểm tra cú pháp.
   - Đồng bộ lại `chanquangcao.meta.js`, `chanquangcao.user.js`, `dist/chanquangcao.bundle.meta.js`, `dist/chanquangcao.bundle.user.js` và `! Version:` trong `chanquangcao_filters.txt`.
   - Gọi `https://purge.jsdelivr.net/gh/Hibandd122/ChanQuangCao@main/...` để xóa cache CDN jsDelivr ngay lập tức.
3. **Mẹo cho Tampermonkey khi dùng bản `@require`**: bật *Settings → Externals → Update Interval = Always* để mỗi lần check update luôn nạp bản `modules/*.js` mới nhất mà không cần `?v=...`.

## Hệ web được hỗ trợ

| Nhóm web | Tên miền hỗ trợ | Tính năng chính |
|---|---|---|
| **Pornhub** | `pornhub.{com,org,net}`, `pornhubpremium.com` | Bypass age modal (`MG_Modal v2.0.0`, `expiredEnterModalShown`), chặn preroll/pauseroll/postroll/outstream/`/_xa/ads`, bỏ qua `/interstitial`, mở khóa 1080p HLS |
| **CosplayTele & Cossora** | `cosplaytele*.*`, `cossora*.*` | Chặn popunder/tab-hijack xoay domain (HilltopAds `s.settings`, Clickadu OnClick `onclopen`/`[data-cl-overlay]`, khóa `window.open` & iframe `contentWindow`), giải bọc link rút gọn (`ouo.io`, `ouo.press`, `exe.io`, `shrinkme.io`), stub `devtoolsDetector`, giữ nguyên nút tải thật |
| **HentaiZ & Haiten** | `hentaiz.to`, `hentaiz*.*`, `hentaivs*.*`, `haiten*.*` | Chặn Adsterra Popunder/Social Bar (`ppc`, `placementKey`) & Clickadu xoay domain, sửa tương thích ArtPlayer trên `x.haiten.org` |
| **Rule34.xxx** | `rule34.xxx` | Chặn JuicyAds, ExoClick/MagSrv, TrafficStars, CrakRevenue/Clickadu; dọn khung quảng cáo `.horizontalFlex*` an toàn; tua 10s + WakeLock cho `#gelcomVideoPlayer` |
| **Rule34Video** | `rule34video.com` | Tắt quảng cáo tận gốc qua `r34_consent=1.a0.m0`, lọc VAST/popunder, xóa ô trống `.spot_under`/`.spot-thumb`/`.item.thumb.video_6` |
| **PhimSexHay / PhimSexMoi / PhimSexViet** | `phimsexhay*.*`, `phimsexmoi*.*`, `phimsexviet35.com`, `phimsexviet*.*` | Diệt `ol()`/`oc()` (hết trễ & popunder khi bấm link), bỏ qua TVC đầu phim, xóa `#xxbmPopup`, catfish, banner & tracker `waust.at`/`dtscout` |
| **XNhau** | `xnhau.nz`, `xnhau.sale`, `xnhauvn.com`, `xnhau*.*` | Khóa `xnConf` + Proxy `window.kvsplayer`, đóng sạch lớp quảng cáo qua `ktPostpauseRollFinished` (hết lỗi xoay liên tục trên mobile), vô hiệu hóa `clkGate` & WASM recovery |

## Cấu trúc gọn

```text
├── chanquangcao.user.js                  # File chính gọn (~92 dòng): metadata + 4 @require (jsDelivr) + boot()
├── chanquangcao.meta.js                  # File header nhẹ (~3KB) cho @updateURL
├── dist/
│   ├── chanquangcao.bundle.user.js       # Bản gộp 1 file (tự build từ modules/)
│   └── chanquangcao.bundle.meta.js       # File header nhẹ cho bản gộp
├── modules/
│   ├── core.js                           # Phân loại domain, 90 blocked domains, WASM neutralizer, fetch/XHR & popup/tab-hijack shield
│   ├── engines.js                        # Mobile UX (tua ±10s, WakeLock), KVS engine, Halim/WP-XXX engine
│   ├── sites-global.js                   # Pornhub, CosplayTele/Cossora, Rule34.xxx, Rule34Video
│   └── sites-vn.js                       # HentaiZ/Haiten, PhimSexHay/PhimSexMoi/PhimSexViet, XNhau + auto-detect fallback
├── chanquangcao_filters.txt              # Bộ lọc AdGuard / uBlock Origin đồng bộ 1-1 (! Expires: 6 hours)
├── build.js                              # Đồng bộ meta/main/bundle & kiểm tra cú pháp (0 dependency)
└── .github/workflows/auto-build.yml      # Tự build, tăng patch version & purge cache jsDelivr khi push
```

## Build thủ công ở máy local

```bash
npm run build
npm run check
```
