# 巴伐利亞雪況速覽 (Bavaria Weather & Snow)

12/5–12/12 巴伐利亞行程用的天氣＋雪況單頁網站：依行程日期排列，每天只顯示會去的地區。

- 即時預報：[Open-Meteo](https://open-meteo.com/)（DWD ICON 等模型），依各地海拔計算氣溫與新雪量
- 即時攝影機：foto-webcam.eu、Panomax（影像版權屬原網站）
- 警報連結：DWD、加米施縣警報；Seefeld 位於奧地利
- 行前準備清單：可勾選，記錄存在手機瀏覽器（localStorage）
- 每日提醒與慕尼黑推薦（景點順序、採買、美食，附地圖連結）
- 每日交通卡片：上車位置說明、DB／Google 地圖／FlixBus 查詢連結
- 即時班次：[Transitous](https://transitous.org/sources)（MOTIS API，開放時刻表＋即時資料）。當天打開自動查一次「接下來的班次」（誤點、月台、轉乘），其他天按「查詢班次」預覽；資料 © OpenStreetMap contributors 及各來源
- 離線時會顯示上次存下的預報（localStorage）

## 使用

純靜態 HTML，無需建置。直接用瀏覽器開啟 `index.html`，或開啟 GitHub Pages：
Settings → Pages → Source 選 `main` branch、`/ (root)`。

## 修改行程

編輯 `index.html` 內的兩個資料表：

- `R`：地區（名稱、海拔、經緯度、攝影機、連結）
- `D`：每日行程（日期、說明、當天要看的地區 key）
- `PREP`：行前準備清單；`TIPS`：每日提醒；`SHOP`：慕尼黑採買與美食
- `T`：每日交通路段；`q:[起點,終點]` 為即時查詢用座標（見 `P`）

預報區間由 API 網址中的 `start_date` / `end_date` 決定。

## 授權

MIT。Transitous API 依其[使用政策](https://transitous.org/api/)僅供非商業開源專案、低用量使用。
