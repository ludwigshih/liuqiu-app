# 小琉球你了！

「只看不拿」貼圖相機網頁 App（海洋保護區經營管理創意提案競賽展示用）。照片與 AI 辨識全部在手機瀏覽器內執行，不會上傳。

網址：https://ludwigshih.github.io/liuqiu-app/　版本：1.1.0（2026-12-10）

- `index.html`：App 本體（含中英介面、隱私權政策、關於、授權頁）
- `sw.js`：離線快取（App 本體預先快取；字型與 AI 模型用到才快取）
- `mp/`：MediaPipe 姿態與人臉辨識（Apache-2.0），選照片後才載入
- `manifest.webmanifest`、`icon-*.png`、`favicon.*`：加到主畫面用
- `og-image.jpg`：社群分享預覽圖
- `IMPROVEMENTS.md`：商品化改善清單與驗證紀錄

發新版時請同步修改 `index.html` 裡的 `APP.ver` 與 `sw.js` 的 `VER`，使用者就會看到「有新版本」提示。
匿名統計：https://countapi.mileshilliard.com/api/v1/get/liuqiu-app-open （另有 open_app、photo、done、share、quiz、install 等）
