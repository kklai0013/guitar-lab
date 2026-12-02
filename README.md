# Guitar Lab

繁體中文的吉他 PWA。以全四度調音 E–A–D–G–C–F 為預設，亦支援標準、降半音全四度、全大三度及自訂六弦音高。

## 功能
- 單音麥克風調音：YIN 類型音高偵測、Hz、音名/八度、cents、自動或手動選弦、參考音、可調 A4。
- 和弦：以實際調音計算音集合、相鄰弦組、低音/轉位、跨度及估計手指數；支援省略五度、試聽與收藏。
- 音階：相對根音半音、相鄰音距、完整指板與一個八度的緊湊指型。
- Pat Martino 幾何和聲：增三/減七母和弦半音轉換及小調素材示例。
- PWA：首次載入後可快取離線使用；設定與收藏保存在瀏覽器內。

## GitHub Pages
在 repository Settings → Pages → Build and deployment 選 Deploy from a branch，Branch 選 main，目錄選 / (root)，按 Save。部署完成後網址預期為 https://kklai0013.github.io/guitar-lab/ 。

iPhone 使用 Safari 分享 → 加入主畫面；Android 使用 Chrome 選單的安裝或加入主畫面；桌面使用 Chrome / Edge。麥克風必須授權並在 HTTPS 或 localhost 上使用。

## 本機開發
無編譯、無套件依賴、無伺服器 API。以 `python -m http.server 8080` 啟動本機靜態網站後開啟 http://localhost:8080 。執行 `node tests/core.test.cjs` 進行核心測試。

## 限制
音高偵測為單音，不適合多弦同時刷奏。幾何指型排序與手指數是近似估計，仍需實際試按。自訂調音時請留意弦徑與張力。瀏覽器本機收藏不跨裝置同步。Pat Martino 頁面為獨立的數學和聲示例，不是原教材全文。每次修改離線資源時請同步更新 sw.js 的 CACHE 版本。
