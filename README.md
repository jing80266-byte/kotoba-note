# ことばノート｜日語學習知識庫

一個以灰紫色系與簡約編輯風格設計的日語學習知識庫，整理文法、單字、例句與學習方法。

## 專案特色
- 繁體中文介面，搭配日文讀音與例句。
- 文法程度篩選（N5／N4／N3）。
- 文法卡片、單字清單與學習方法介紹。
- 原生 HTML、CSS、JavaScript，無需建置流程。
- 依照 `AGENTS.md` 規範延伸新內容。

## 專案結構
```text
kotoba-note/
├── index.html
├── AGENTS.md
├── README.md
├── assets/
│   ├── css/style.css
│   └── js/main.js
└── pages/
    ├── grammar/
    ├── vocabulary/
    └── guide.html
```

## 本機預覽
直接以瀏覽器開啟 `index.html` 即可。

## 發布到 GitHub Pages
1. 在 GitHub 建立新的 Repository，例如 `kotoba-note`。
2. 將本資料夾內所有檔案上傳至 Repository 根目錄。
3. 進入 Repository 的 **Settings → Pages**。
4. 在 **Build and deployment** 選擇 **Deploy from a branch**。
5. Branch 選擇 `main`，資料夾選擇 `/(root)`，按下 Save。
6. 等待部署完成，使用 Pages 顯示的網址瀏覽網站。

## AI 開發規則
開始新增或修改內容前，請先閱讀根目錄的 `AGENTS.md`。新增文法頁面時，遵守該文件中的內容格式、命名方式、相對路徑與品質檢查規範。

## AI 模型紀錄
本專案規劃使用 ChatGPT GPT-6 協助規劃、撰寫 `AGENTS.md` 與開發網頁。正式作業報告應依實際使用情況填寫模型名稱與版本。
