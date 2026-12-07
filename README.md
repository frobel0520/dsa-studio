# DSA Studio

結合**互動動畫視覺化**、**結構化演算法筆記**與 **Optional VS Code 風格網頁練習室** 的資料結構與演算法知識庫（Harbor 專案級別：公開級，部署於 Cloudflare Workers Static Assets，支援 PWA 離線安裝）。

- **正式站網址**：https://dsa-studio.curio-lab.workers.dev/
- **目前進度**：已完成 **25 個互動動畫主題**（**NeetCode 150 全 18 大分類 100% 皆有涵蓋**，5 大共用動畫舞台全數建齊）。

## 特色

- **每個主題皆附互動動畫**：溫潤紙感配色（預設淺色＋深色模式）搭配寬螢幕左右並排工作台，支援播放／暫停、單步前後（鍵盤 `←` / `→`）、倍速、時間軸拖曳與程式碼同步高亮。
- **學習優先、練習選配（Optional Practice）**：只看筆記與互動動畫即可學會演算法；想動手寫時再展開 **VS Code 風格網頁練習室**（動態載入 CodeMirror 6 + 獨立 Web Worker 隔離執行 Pyodide WASM Python，具 SHA-384 完整性驗證與 5 秒逾時保護，內建 Sample IO 與隱藏測資）。
- **PWA 支援**：手機瀏覽器按「加入主畫面」即可全螢幕開啟並離線快取筆記與動畫，附全套專屬應用程式圖示。
- **AI 蘇格拉底／教練模式**：定義於 [`AGENTS.md`](AGENTS.md)，練習時只給提示與反例，不直接劇透完整解答。

## 快速開始

```bash
# 安裝依賴
npm install

# 啟動本機筆記與互動動畫網站
npm run dev

# 執行完整驗證（型別檢查 + Vitest 動畫與測資回歸測試 + Python/C++ 參考解測試 + 靜態建置）
npm run check
```

## 本機手寫與重刷流程（已建置本機練習包之主題）

```bash
# 1. 將某主題的 solution 重置為空白骨架
npm run practice:reset -- sorting/quick-sort

# 2. 編輯 practice/sorting/quick-sort/python/solution.py 或 cpp/solution.hpp

# 3. 驗證自己的手寫實作
npm run test:py:practice -- sorting/quick-sort
npm run test:cpp:practice -- sorting/quick-sort
```

## 專案文件與審查紀錄

- [`docs/01-project-plan.md`](docs/01-project-plan.md)：專案目標、Phase 1 藍圖與目前進度（25/34）
- [`docs/03-system-design.md`](docs/03-system-design.md)：系統架構、PWA、零月費評估、安全標頭、效能與 Rollback
- [`security/reports/2026-12-06-baseline-audit.md`](security/reports/2026-12-06-baseline-audit.md)：首次基準資安審查與 Code Review 修復紀錄
- [`AGENTS.md`](AGENTS.md)：Harbor 共用規範與 AI 教練模式規則
