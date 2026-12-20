# Windows PC 安裝手冊 · Beta v2.3

[下載完整遊戲](https://github.com/Salmon-AIGC/IslandAtlas/releases/download/beta-v2.3/IslandAtlas-Beta-v2.3-Windows-x64.zip)　·　[版本頁](https://github.com/Salmon-AIGC/IslandAtlas/releases/tag/beta-v2.3)　·　[第一次出發](story-play.md)

## 安裝與存檔

1. 下載 **IslandAtlas-Beta-v2.3-Windows-x64.zip**（422.5 MiB）。建議預留至少 3 GB 給壓縮檔、程式、介面快取及相片。
2. 核對檔名和下方校驗值，用 Windows「解壓縮全部」解開。開啟 **IslandAtlas.exe**，保留同目錄檔案。無需安裝遊戲伺服器、登入或取得系統管理員權限。
3. 第一次先看「設定」中的顯示卡與自動偵測結果。標題畫面選「主線旅程」或「自由探索」。按 Esc 可返回，建議在已下車、角色站妥且畫面沒有寫入提示時離開。
4. 升級請解壓到新的資料夾。存檔與相簿在同一 Windows 帳戶的 `%LOCALAPPDATA%\IslandAtlas\PC`，請保留其中的 Interface 和 Lives。每個人生只能從最新進度往下走。相簿最多保留 512 張，每頁 12 張。

遇到儲存失敗，先檢查空間與資料夾的寫入權限，確認同帳戶只開一個遊戲視窗。讀取失敗請保留原檔。**不要公開上傳使用者目錄**，裡面可能含有個人檔名、相片、設定或語音憑證。

### 在旅途中看表情

在首卷故事裡靠近旅伴，面向她按 **E**。按 **V** 拉近或拉遠，按「看插畫」暫停在目前的話，再按「看旅伴」切回現場。視線被牆面或人群擋住時仍可透過插畫完成對話。按 **Esc** 關閉視窗。

交談沿用目前的畫質。流暢模式省下背景景深和額外反鋸齒，其他檔位會依渲染尺寸與顯卡支援選擇取樣。開啟動態調整時會根據連續畫面時間降低負載。所有檔位保有同一個角色身分、選項與故事。

### 第一次拍合照

步行時和已經認識的旅伴站在同一層，按 **P → G**。按 **B** 可換表情，等旅伴就位，畫面顯示人數後按空白鍵。合照過程不改變旅伴原本的等候位置。若一直有人擋住鏡頭，試著轉動鏡頭、按 **R** 自動取景，或離開相機站到更寬敞的地方。[完整操作](story-play.md#留一張大家都在的照片)

### 如何核對下載

在 ZIP 所在資料夾開啟 PowerShell，執行下列命令，比較 Hash 欄與底下的值。大小寫不影響結果。

```powershell
Get-FileHash -LiteralPath '.\IslandAtlas-Beta-v2.3-Windows-x64.zip' -Algorithm SHA256
```

完整遊戲的 SHA-256 為 `8d12f109c05023e6d4b2ee2a3f9b98d083959317da73e8b6827d415377a4f67a`。

[完整校驗表](https://github.com/Salmon-AIGC/IslandAtlas/releases/download/beta-v2.3/SHA256SUMS.txt) 也包含可選地理資料包。本版未進行發行者數位簽章。請保持系統安全保護開啟。若來源或校驗值不符，請勿執行。

校驗成功後，可雙擊同資料夾的「驗證遊戲.cmd」，或在解壓後的遊戲目錄用 PowerShell 執行 `.\IslandAtlas.exe --verify`，檢查內容與路網完整性。

## 執行環境與畫質

支援的目標環境為 Windows 10／11 x64，顯示卡與驅動需支援 OpenGL 4.3。程式在本機用 Windows OpenGL 繪製 3D，以 Microsoft Edge WebView2 執行遊戲邏輯與介面。遊戲本體、地圖、角色及劇情已包含在 Windows ZIP 中，正常遊玩不用另外開瀏覽器。

若缺少執行階段，請從 Microsoft 取得 [.NET Framework 4.8 Runtime](https://dotnet.microsoft.com/en-us/download/dotnet-framework/net48) 與 [WebView2 Evergreen Runtime](https://developer.microsoft.com/en-us/microsoft-edge/webview2/#download-section)。離線電腦請預先準備相應的安裝程式並安裝。

| 優化方向 | CPU | GPU | 幀率目標 |
| --- | --- | --- | --- |
| 最低 | 第六代 Intel Core i5 | GeForce GTX 1050 | 30 fps |
| 建議 | 第七代 Intel Core i7 | GeForce GTX 1060 | 穩定 60 fps |

兩組目標配備仍待實機驗證。程式會要求高效能顯卡，實際使用的裝置由驅動與系統決定。若「設定」顯示錯誤的裝置，在 Windows 圖形設定中為 `IslandAtlas.exe` 選擇高效能顯卡，再啟動遊戲。幀率低時可選流暢、720p、30 fps 和動態調整，再依需要調低陰影、人車密度和顯示距離。

### 目前的測試結果

在 i9-13900K、RTX 4090、驅動 610.88 上，用 Beta v2.3 候選版 rc07沿臺北忠孝東路往返 15 分鐘。視窗 1600 × 900、平衡畫質、上限 60 fps。原生視窗記錄 54,019 個畫面提交間隔，平均 60.00 fps。中位 16.60 ms，第 95 百分位 21.38 ms，第 99 百分位 23.46 ms，最慢 45.78 ms，沒有超過 50 ms 的間隔。每分鐘取樣均未觸發方塊人回退。

同一路線 v2.2 的第 99 百分位是 23.39 ms，最慢 49.76 ms，沒有超過 50 ms 的間隔。這組數據只反映這台電腦的這條路線，單次最慢幀會受背景活動與記憶體回收影響。

最終版 rc08 調整了 Gemini 交談時交替眨眼的停頓及自動眨眼時機。四檔畫質共重測 48 次交談。長途步行的數據來自調整前的同版測試。

無法在所有硬體、場景和視窗模式保證相同結果。首次進入新環境的素材初始化、不同駕駛路線、顯示器更新率和背景負載都會影響體感。

## 連線選項

一般陪伴、劇情、圖鑑、探索和虛擬網咖可離線運作。標題畫面「設定」內的「龍娘語音陪伴（進階）」由玩家決定是否使用。

- 可輸入自己的 OpenAI API Key，選擇只在這次使用，或以目前的 Windows 帳戶加密儲存。同帳戶的各人生共用這項選項。要移除時選「停用並移除金鑰」。
- 每次連線交談前可選文字、錄音，並決定是否分享場景。確認送出會將所選內容傳給 OpenAI，回覆為 AI 生成的語音。已送出的請求可能已產生費用，請參閱 [OpenAI API 計費](https://openai.com/api/pricing/)。請勿提交敏感資料。
- 這項功能依賴外部服務、網路和帳戶可用模型。此版已測試本機操作與模擬回覆，沒有實測付費線上語音。

## 回報問題

可在[問題回報頁面](https://github.com/Salmon-AIGC/IslandAtlas/issues)附上版本、顯示卡、解析度、畫質、附近車站、遊戲時間和重現步驟。畫面卡住時也請標明是在步行、上車、讀檔、傳送或拍照。請先遮住真實位置、姓名、帳戶資訊與金鑰。
