# 全覽台灣 · IslandAtlas

**Windows PC　／　Beta v2.3　／　繁體中文**

在臺北陪人走一段雨中的忠孝東路，到福隆吃個便當。回程在猴硐下車，聽貓橋上那位女孩說說她的地圖。

**[下載 Windows x64 完整版（ZIP，422.5 MiB）](https://github.com/Salmon-AIGC/IslandAtlas/releases/download/beta-v2.3/IslandAtlas-Beta-v2.3-Windows-x64.zip)**　·　[版本說明](https://github.com/Salmon-AIGC/IslandAtlas/releases/tag/beta-v2.3)　·　[SHA-256 校驗檔](https://github.com/Salmon-AIGC/IslandAtlas/releases/download/beta-v2.3/SHA256SUMS.txt)

下載一個 Windows ZIP 就能玩。完整解壓縮後開啟 **IslandAtlas.exe**。遊戲已包含地圖、角色和故事，日常探索與主線皆可離線遊玩。

![福隆傍晚的石花凍攤和站前街景，Windows 實機畫面](screenshots/fulong.png)

*福隆，傍晚五點。遊戲內第一人稱實拍。地圖 © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright)。*

## 金眼睛記出發，紅眼睛記回來

猴硐貓橋上，跟 Gemini 貓娘說話時試著按 **V**。她提到兩種顏色的時候，會輪流把一隻眼睛留給你。按「上一句」還能再看一回。

![猴硐貓橋實機對話，近距離看 Gemini 貓娘](screenshots/gemini.png)

*靠近她按 E 交談，按 V 看近景或拉遠。想看手繪造型，點「看插畫」就能在同一句切換。地圖 © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright)。*

<details>
<summary>看看另外兩位旅伴的交談畫面，含後期造型</summary>

![白喵一番屋裡的龍娘](screenshots/dragon.png)

![Claude 娘的近景對話](screenshots/claude.png)

</details>

## 合照前，大家約好要怎麼笑了嗎？

和已經認識的旅伴站在一起，按 **P → G** 開合照，再按 **B** 選「默契」。貓娘眨了單眼、龍娘笑瞇了眼。Claude 娘抿著嘴笑，還留了一隻手跟你打招呼。

選「近景」看表情，或切到「留景」讓山和鐵道一起入鏡。按 **R** 重新取景，按 **空白鍵** 拍照。看完再決定要不要收進底片盒。

<details>
<summary>打開一張猴硐的合照，包含旅伴後期造型</summary>

![猴硐貓橋的四人合照，身後是車站和月台](screenshots/houtong.jpg)

*直接取自遊戲內相簿。地圖 © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright)。*

</details>

## 選一段旅程

在標題畫面選 **主線旅程**，從臺北南陽街出發。想先去家附近晃晃，選 **自由探索**，用「位置」搜尋車站、地點或座標。可以直接步行跨過站區，也能騎 YouBike、叫計程車，或搭台鐵、捷運和高鐵出發。

| 第一次見面 | 怎麼找到她 |
| --- | --- |
| GPT 龍娘 | 去白喵一番屋 B1，找在玩音遊的銀髮旅伴。她想帶你走一段雨中的忠孝東路。 |
| Claude 娘 | 先跟白喵門口那隻橘色方螃蟹說話。如果她突然變成紫色，留意魔法棒。 |
| Gemini 貓娘 | 從猴硐車站走上貓橋，往貓村方向去。她手上有張透明地圖，只差幾道光。 |

在標題畫面打開 **旅伴圖鑑**。按 B 切換自然、淺笑、笑眼和眨單眼。按 V 切換正面、斜側和側面，X 換邊，1 至 3 換光。

靠近人物按 **E** 交談，按 **J** 找下一站。完成任一位旅伴的首卷後，按 **N** 打開長篇《歸途》。每位旅伴各有十二章，三條路在《還有一班車》的十二章合流。走完一章，記得回信箋逛逛，還能玩一局、讀一封回信。

**一份存檔只往前走。** 重要選擇會先讓你確認。決定後，想試另一段人生，請在標題的「人生存檔」開新檔。原檔仍能接著玩。

[第一次出發](docs/story-play.md)　·　[各線攻略與轉乘提示（含劇情）](docs/story-guide-public.md)　·　[安裝、校驗與效能](docs/windows.md)

## 開始之前

- 使用 64 位元的 Windows 10 或 11、支援 OpenGL 4.3 的顯示卡與原廠驅動。需有 [.NET Framework 4.8](https://dotnet.microsoft.com/en-us/download/dotnet-framework/net48) 和 [Microsoft Edge WebView2 Evergreen](https://developer.microsoft.com/en-us/microsoft-edge/webview2/#download-section)。建議預留至少 3 GB 空間。
- 本版為未簽章的測試版。請從此倉庫的 Releases 下載，核對檔名和校驗值，保留 Windows 安全防護。GitHub 自動產生的 Source code 壓縮檔只有發行說明和圖片。
- 一般遊玩不需要帳號或金鑰。設定中的「龍娘語音陪伴（進階）」可選用自己的 OpenAI API Key，連網產生語音，會依實際用量計費。請勿在截圖或問題回報中留下金鑰。
- 有些街廓、建築外觀、室內空間與人物故事是創作或推估。交通、店家及營業時間供遊戲體驗，現實出行請另查當地資訊。

## 地圖與來源

[下載獨立地理資料包（可選）](https://github.com/Salmon-AIGC/IslandAtlas/releases/download/beta-v2.3/IslandAtlas-MapData-Beta-v2.3.zip)　·　[OpenStreetMap](https://www.openstreetmap.org/copyright)　·　[Overture Maps](https://overturemaps.org/)　·　[交通部觀光署景點資料](https://data.gov.tw/dataset/7777)

本倉庫提供 Windows PC 版下載與玩家指南。地圖包內有機讀資料、步行路網、取材記錄、來源及讀取工具。OpenStreetMap 衍生資料庫以 [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/) 提供。請參閱隨附的「資料與授權.txt」及「來源」資料夾，分別確認每份資料的條件。角色、劇情、音樂及其他獨立創作各有其權利歸屬。
