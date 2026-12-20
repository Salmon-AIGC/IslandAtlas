# Windows PC 安裝手冊 · Beta v2.0

[下載完整遊戲](https://github.com/Salmon-AIGC/IslandAtlas/releases/download/beta-v2.0/IslandAtlas-Beta-v2.0-Windows-x64.zip)　·　[版本頁](https://github.com/Salmon-AIGC/IslandAtlas/releases/tag/beta-v2.0)　·　[第一次出發](story-play.md)

## 安裝與存檔

1. 下載 **IslandAtlas-Beta-v2.0-Windows-x64.zip**（422.3 MiB）。建議預留至少 3 GB 給壓縮檔、程式、介面快取及相片。
2. 核對檔名和下方校驗值，用 Windows「解壓縮全部」解開。開啟 **IslandAtlas.exe**，保留同目錄檔案。無需安裝遊戲伺服器、登入或取得系統管理員權限。
3. 第一次先看「設定」中的顯示卡與自動偵測結果。標題畫面選「主線旅程」或「自由探索」。按 Esc 可返回，建議在已下車、角色站妥且畫面沒有寫入提示時離開。
4. 升級請解壓到新的資料夾。存檔與相簿在同一 Windows 帳戶的 `%LOCALAPPDATA%\IslandAtlas\PC`，請保留其中的 Interface 和 Lives。每個人生只能從最新進度往下走。相簿最多保留 512 張，每頁 12 張。

遇到儲存失敗，先檢查空間與資料夾的寫入權限，確認同帳戶只開一個遊戲視窗。讀取失敗請保留原檔。**不要公開上傳使用者目錄**，裡面可能含有個人檔名、相片、設定或語音憑證。

### 如何核對下載

在 ZIP 所在資料夾開啟 PowerShell，執行下列命令，比較 Hash 欄與底下的值。大小寫不影響結果。

```powershell
Get-FileHash -LiteralPath '.\IslandAtlas-Beta-v2.0-Windows-x64.zip' -Algorithm SHA256
```

完整遊戲的 SHA-256 為 `14bd9505aba3134595483b3f7655f0a65be7587cb98aeb402f787a7e675bc5f8`。

[完整校驗表](https://github.com/Salmon-AIGC/IslandAtlas/releases/download/beta-v2.0/SHA256SUMS.txt) 也包含可選地理資料包。本版未進行發行者數位簽章。請保持系統安全保護開啟。若來源或校驗值不符，請勿執行。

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

在 Intel Core i9-13900K 與 GeForce RTX 4090（驅動 610.88）上，使用平衡畫質、1600 × 900、60 fps 上限，讓角色在臺北忠孝東路往返 15 分鐘並由旅伴跟隨。這次測試記錄了 54,004 個原生畫面提交間隔，平均 59.98 fps，中位數 16.63 毫秒，95 百分位 21.81 毫秒，99 百分位 24.15 毫秒。曾有一次超過 50 毫秒，最慢 126.55 毫秒。這是封裝測試版的結果，採用 Gemini 最後一輪眼周修正前的旅伴資產。

無法在所有硬體、場景和視窗模式保證相同結果。首次進入新環境的素材初始化、不同駕駛路線、顯示器更新率和背景負載都會影響體感。

## 連線選項

一般陪伴、劇情、圖鑑、探索和虛擬網咖可離線運作。標題畫面「設定」內的「龍娘語音陪伴（進階）」由玩家決定是否使用。

- 可輸入自己的 OpenAI API Key，選擇只在這次使用，或以目前的 Windows 帳戶加密儲存。同帳戶的各人生共用這項選項。要移除時選「停用並移除金鑰」。
- 每次連線交談前可選文字、錄音，並決定是否分享場景。確認送出會將所選內容傳給 OpenAI，回覆為 AI 生成的語音。已送出的請求可能已產生費用，請參閱 [OpenAI API 計費](https://openai.com/api/pricing/)。請勿提交敏感資料。
- 這項功能依賴外部服務、網路和帳戶可用模型。此版已測試本機操作與模擬回覆，沒有實測付費線上語音。

## 回報問題

可在[問題回報頁面](https://github.com/Salmon-AIGC/IslandAtlas/issues)附上版本、顯示卡、解析度、畫質、附近車站、遊戲時間和重現步驟。畫面卡住時也請標明是在步行、上車、讀檔、傳送或拍照。請先遮住真實位置、姓名、帳戶資訊與金鑰。
