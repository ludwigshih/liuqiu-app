# 小琉球你了！

「只看不拿」貼圖相機網頁 App（海洋保護區經營管理創意提案競賽展示用）。照片與 AI 辨識全部在手機瀏覽器內執行，不會上傳。

網址：https://ludwigshih.github.io/liuqiu-app/　版本：1.17.0（2026-12-28）

- `index.html`：App 本體（含中英介面、隱私權政策、關於、授權頁）
- `sw.js`：離線快取（App 本體預先快取；字型與 AI 模型用到才快取）
- `mp/`：MediaPipe 姿態與人臉辨識（Apache-2.0），選照片後才載入
- `manifest.webmanifest`、`icon-*.png`、`favicon.*`：加到主畫面用
- `og-image.jpg`：社群分享預覽圖
- `story.mp4`、`story.jpg`：54 秒故事動畫「一顆貝殼的家」與封面（影片不預先快取）
- `sign.html`：現場立牌（6 個地點各有 QR Code，A4 列印）；`lesson.html`：40 分鐘教案與學習單
- `guide.html`：評審用 1 頁操作說明（含 QR Code，可列印）
- `IMPROVEMENTS.md`：商品化改善清單與驗證紀錄

捷徑網址：`#isle` 走進立體小琉球、`#data` 全島數據地圖、`#snap` 直接進彎腰抓拍、`#demo` 免相機示範模式、`#story` 故事動畫、`#pledge` 約定卡、`#help` 放回小幫手、`#talk` 溝通卡、`#judge` 評審導覽、`#stats` 巡守隊統計示範、`#kids` 學生貼圖專區示範。

發新版時請同步修改 `index.html` 裡的 `APP.ver` 與 `sw.js` 的 `VER`，使用者就會看到「有新版本」提示。
匿名統計：https://countapi.mileshilliard.com/api/v1/get/liuqiu-app-open （另有 open_app、photo、done、share、quiz、install 等）
立牌網址參數：`?p=baisha|zhongao|vase|beauty|shanfu|stay`，計次事件為 `site_<地點>` 與 `site_<地點>_h<時段>`；問答事件為 `q_pre_ok/no`、`q_post_ok/no`。

雷聲：「Lightning strike 2」，alexdarek 錄音，CC0 公眾領域貢獻，https://freesound.org/people/alexdarek/sounds/646912/ ；「Lightning Strike」，Turrus 錄音，CC0，https://freesound.org/people/Turrus/sounds/242048/ （剪輯並調整音色）
- `coin-real.jpg`：開場圓球的實體半球。以虛擬面 `coin-v.jpg` 的構圖為底稿製作的仿照片示意畫面，不是實地拍攝的照片，畫面中沒有真實人物
