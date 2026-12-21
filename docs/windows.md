# Windows PC 安裝手冊 · Beta v2.4.1

[前往官網下載 Windows 啟動器](https://salmon-aigc.github.io/IslandAtlas/)　·　[更新紀錄](https://github.com/Salmon-AIGC/IslandAtlas/releases/tag/beta-v2.4.1)　·　[第一次出發](story-play.md)

[直接下載 EXE](https://salmon-aigc.github.io/IslandAtlas/downloads/IslandAtlas-Launcher.exe)　·　[備用 ZIP](https://raw.githubusercontent.com/Salmon-AIGC/IslandAtlas/main/docs/downloads/IslandAtlas-Launcher.zip)　·　[本站 ZIP](https://salmon-aigc.github.io/IslandAtlas/downloads/IslandAtlas-Launcher.zip)

如遇 `ERR_SSL_PROTOCOL_ERROR`，可從上方另一個網域下載 ZIP，解壓後核對啟動器的 SHA-256。請勿略過憑證警告。

## 安裝與存檔

1. 在同一 Windows 帳戶開啟 **IslandAtlas-Launcher.exe**。第一次可用「選擇安裝位置」指定可寫入的本機資料夾，選取的資料夾下會建立 `IslandAtlasGames`。預設在 `%LOCALAPPDATA%\IslandAtlas\Launcher`。請保留這個啟動器，本版遊戲安裝後約 515.7 MB，首次安裝含暫存約需 966.8 MB。更新時會先保留上一版，建議預留 3 GB 供更新和相片使用。
2. 按「下載並遊玩」。GitHub 會傳送 443.1 MB 遊戲資源，啟動器自動解壓、校驗、啟動。下載時可暫停再繼續。地圖、角色和主線都已包含，無須額外下載地圖包。
3. 開啟啟動器時會查一次版本，按遊玩時還會再查。出現「更新並遊玩」時，按一下即可下載新版本。以往手動解壓的版本保留在原處，第一次使用啟動器需要建立它自己的安裝，以後可沿用該位置。
4. 安裝後先到「設定」檢查顯示卡和自動偵測結果。選「主線旅程」或「自由探索」。回到標題再關閉遊戲，避免中斷存檔。

存檔與相片在 `%LOCALAPPDATA%\IslandAtlas\PC`，與安裝目錄分離。請保留 Interface 與 Lives，每個人生只能接續最新進度。相簿可保存 512 張，每頁 12 張。**請勿公開整份帳戶資料或個人設定。**

### 下載中斷、離線與修復

- 下載中斷會保留已收到的資料。再次開始時會重查版本，若伺服器允許就從原處接續。已安裝版本與新版本分開存放，直到新檔案完整通過驗證才切換。
- 已安裝的玩家如果連不上 GitHub，可以在本機檔案通過校驗後選「離線遊玩」。第一次安裝需要網路。若提示簽章無效、版本倒退或相同版號內容不一致，請停止操作並回報。
- 若檔案遺失或損壞，請結束執行中的遊戲，按「驗證與修復」。目前修復與更新會重新取得完整遊戲包。同版校驗通過時不會重複下載。
- 顯示空間不足時，請保留存檔，釋放安裝磁碟的空間再試。遊戲安裝目錄、下載暫存與更新準備檔合計上限為 512 GB。玩家自己另存的檔案由玩家管理。
- 從捷徑進入遊戲時，請將目標指向 `IslandAtlas-Launcher.exe`。直接執行舊版遊戲 EXE 會略過更新檢查。遊戲更新沿用同一個啟動器。如果啟動器本身有新版，請從 GitHub 首頁下載更新。

### 在旅途中看表情

在首卷故事裡靠近旅伴，面向她按 **E**。按 **V** 拉近或拉遠，按「看插畫」暫停在目前的話，再按「看旅伴」切回現場。視線被牆面或人群擋住時仍可透過插畫完成對話。按 **Esc** 關閉視窗。

交談沿用目前的畫質。流暢模式省下背景景深和額外反鋸齒，其他檔位會依渲染尺寸與顯卡支援選擇取樣。開啟動態調整時會根據連續畫面時間降低負載。所有檔位保有同一個角色身分、選項與故事。

### 在圖鑑裡停住動作

在主選單選「旅伴圖鑑」。拉近後按 **V** 換角度，按 **B** 換表情。**P** 暫停或繼續，句點鍵 **.** 定格並前進一格，**L** 切換四分之一速度。換表情或動作時會繼續播放。想看同一幀在不同光線下的樣子，可以直接按 **1、2、3**。**Home** 重設動作和距離。按 **Esc** 離開圖鑑。

### 第一次拍合照

步行時和已經認識的旅伴站在同一層，按 **P → G**。按 **B** 可換表情，等旅伴就位，畫面顯示人數後按空白鍵。合照過程不改變旅伴原本的等候位置。若一直有人擋住鏡頭，試著轉動鏡頭、按 **R** 自動取景，或離開相機站到更寬敞的地方。[完整操作](story-play.md#留一張大家都在的照片)

### 如何核對下載

在啟動器所在資料夾開啟 PowerShell，執行下列命令。

```powershell
Get-FileHash -LiteralPath '.\IslandAtlas-Launcher.exe' -Algorithm SHA256
```

啟動器 1.0.0 的 SHA-256 為 `fc59c10e106c2d7eedb6803daf5e1f5626df399d33f5a71f8bfd748907437413`。啟動器和遊戲 EXE 尚無 Windows Authenticode 發行者簽章，請保持系統安全保護開啟。若來源或校驗值不符，請勿執行。

啟動器先驗證遊戲清單的發行簽章，再核對下載大小和整包 SHA-256，解壓後逐一檢查所有檔案，再由遊戲本體複核世界與路網。Beta v2.4.1 遊戲包的 SHA-256 為 `0f2ebf5f5400945bdf09cf8fd7f8546de32ed48fcb549feba3ae5724df2d87ba`。只有完成這些步驟後，啟動器才會把新版本設為目前版本。

### 地理資料與授權

遊戲已含完整地理資料。如需研究或再利用，請見[發行頁的 MapData 附件](https://github.com/Salmon-AIGC/IslandAtlas/releases/tag/beta-v2.4.1)與其中的資料來源和授權。© [OpenStreetMap contributors](https://www.openstreetmap.org/copyright)。

## 執行環境與畫質

支援的目標環境為 Windows 10／11 x64，顯示卡與驅動需支援 OpenGL 4.3。程式在本機用 Windows OpenGL 繪製 3D，以 Microsoft Edge WebView2 執行遊戲邏輯與介面。遊戲本體、地圖、角色及劇情會由啟動器一併安裝，正常遊玩不用另外開瀏覽器。

若缺少執行階段，請從 Microsoft 取得 [.NET Framework 4.8 Runtime](https://dotnet.microsoft.com/en-us/download/dotnet-framework/net48) 與 [WebView2 Evergreen Runtime](https://developer.microsoft.com/en-us/microsoft-edge/webview2/#download-section)。離線電腦請預先準備相應的安裝程式並安裝。

| 優化方向 | CPU | GPU | 幀率目標 |
| --- | --- | --- | --- |
| 最低 | 第六代 Intel Core i5 | GeForce GTX 1050 | 30 fps |
| 建議 | 第七代 Intel Core i7 | GeForce GTX 1060 | 穩定 60 fps |

兩組目標配備仍待實機驗證。程式會要求高效能顯卡，實際使用的裝置由驅動與系統決定。若「設定」顯示錯誤的裝置，在 Windows 圖形設定中為 `IslandAtlas.exe` 選擇高效能顯卡，再啟動遊戲。幀率低時可選流暢、720p、30 fps 和動態調整，再依需要調低陰影、人車密度和顯示距離。

### 目前的測試結果

在 i9-13900K、RTX 4090、驅動 610.88 上，用 Beta v2.4.1 封裝版沿臺北忠孝東路往返 15 分鐘。視窗 1600 × 900、平衡畫質、上限 60 fps。原生視窗記錄 54,021 個畫面提交間隔，平均 59.99 fps。中位 16.59 ms，第 95 百分位 21.43 ms，第 99 百分位 23.47 ms，最慢 47.19 ms，沒有超過 50 ms 的間隔。每分鐘取樣均未觸發方塊人回退。

同一路線 v2.4 的第 99 百分位是 23.32 ms，最慢 46.49 ms，沒有超過 50 ms 的間隔。這組數據只反映這台電腦的這條路線，單次最慢幀會受背景活動與記憶體回收影響。

步行測試時另有 GitHub 檔案傳輸。在同一台電腦分別測試四檔畫質，合計進出交談 48 次。交談期間的 2,251 個取樣間隔中，流暢模式曾有一次達 52.5 ms。

無法在所有硬體、場景和視窗模式保證相同結果。首次進入新環境的素材初始化、不同駕駛路線、顯示器更新率和背景負載都會影響體感。

## 連線選項

一般陪伴、劇情、圖鑑、探索和虛擬網咖可離線運作。標題畫面「設定」內的「龍娘語音陪伴（進階）」由玩家決定是否使用。

- 可輸入自己的 OpenAI API Key，選擇只在這次使用，或以目前的 Windows 帳戶加密儲存。同帳戶的各人生共用這項選項。要移除時選「停用並移除金鑰」。
- 每次連線交談前可選文字、錄音，並決定是否分享場景。確認送出會將所選內容傳給 OpenAI，回覆為 AI 生成的語音。已送出的請求可能已產生費用，請參閱 [OpenAI API 計費](https://openai.com/api/pricing/)。請勿提交敏感資料。
- 這項功能依賴外部服務、網路和帳戶可用模型。此版已測試本機操作與模擬回覆，沒有實測付費線上語音。

## 回報問題

可在[問題回報頁面](https://github.com/Salmon-AIGC/IslandAtlas/issues)附上版本、顯示卡、解析度、畫質、附近車站、遊戲時間和重現步驟。畫面卡住時也請標明是在步行、上車、讀檔、傳送或拍照。請先遮住真實位置、姓名、帳戶資訊與金鑰。
